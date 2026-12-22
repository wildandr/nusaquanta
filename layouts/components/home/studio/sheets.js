import {
  CatmullRomCurve3, DoubleSide, MathUtils, Mesh, PlaneGeometry, ShaderMaterial,
  SRGBColorSpace, Texture, Vector2, Vector3,
} from 'three';

const { smoothstep, clamp } = MathUtils;

const vertexShader = `
  uniform float clockTime, force, hover, wind;
  uniform vec2 cursor;
  varying vec2 vUv;
  varying float shade;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = length((uv - cursor) * vec2(1.5, 1.));
    float wave = sin(uv.x*5. - clockTime*1.6 + uv.y*2.);
    float fold = sin(uv.y*5. + clockTime*1.2 + wave);
    float ripple = sin(dist*12.-clockTime*4.) * exp(-dist*3.);
    float dent = exp(-dist*dist*18.);
    float drag = force * (pos.x*pos.x*1.8 + pos.y*pos.x);
    pos.z += drag + (.028*wave+.019*fold)*wind + hover*(ripple*.11-dent*.16);
    pos.y += .025*wave*wind + drag*.28 + hover*ripple*.038;
    shade = 1. + wind*(wave*.06 + fold*.035) + hover*(ripple*.3 - dent*.22) + drag*.4;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos,1.);
  }
`;

const fragmentShader = `
  uniform sampler2D photo;
  uniform float hover, loopTime, brightness;
  varying vec2 vUv;
  varying float shade;
  void main() {
    vec2 p = abs(vUv-.5) - vec2(.476, .462);
    if (length(max(p,0.) * vec2(1.58,1.)) > .038) discard;
    vec4 color = texture2D(photo,vUv);
    if (hover > .002) {
      float phase = loopTime*1.32;
      vec2 pan = vec2(.105*sin(phase), .065*cos(phase));
      vec2 uv = (vUv-.5)*(.64+.08*cos(phase))+.5+pan;
      color = mix(color,texture2D(photo,uv),hover);
    }
    gl_FragColor = vec4(color.rgb * max(.04,shade*brightness),color.a);
    #include <colorspace_fragment>
  }
`;

export function createSheets(links, scene) {
  const surface = new PlaneGeometry(1, 1, 26, 16);
  const sheets = links.map((link, i) => {
    const image = link.querySelector('img');
    image.loading = 'eager';
    const texture = new Texture(image);
    texture.colorSpace = SRGBColorSpace;
    const uniforms = {
      photo: { value: texture }, clockTime: { value: 0 }, force: { value: 0 },
      hover: { value: 0 }, loopTime: { value: 0 }, cursor: { value: new Vector2(.5,.5) },
      brightness: { value: 1 }, wind: { value: 1 },
    };
    const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: DoubleSide });
    const mesh = new Mesh(surface, material);
    mesh.visible = false;
    scene.add(mesh);
    return { i, link, image, mesh, texture, uniforms, bend: 0, velocity: 0, previous: 0 };
  });

  // Coordinates are in viewport heights, with the camera one unit from the grid.
  let aspect, path;
  function resize(stage) {
    const frame = stage.getBoundingClientRect();
    aspect = frame.width / frame.height;
    const span = Math.min(aspect, 2);
    path = new CatmullRomCurve3([
      [ .18*span, -1.4, -.6], [-.29*span, -.43, -.2], [-.24*span, -.12, .10],
      [.09*span, -.09, .37], [.23*span, .04, .55], [.21*span, .23, .24],
      [-.06*span, .28, -.04], [-.34*span, .56, -.57], [.04*span, 2.9, -2.8],
    ].map((v) => new Vector3(...v)), false, 'catmullrom', .53);
    for (const sheet of sheets) {
      const box = sheet.link.getBoundingClientRect();
      sheet.x = (box.left + box.width/2 - frame.left - frame.width/2) / frame.height;
      sheet.y = .5 - (box.top + box.height/2 - frame.top) / frame.height;
      sheet.width = box.width / frame.height;
      sheet.height = box.height / frame.height;
    }
  }

  function draw(progress, time, dt, active, pointer) {
    const sphere = progress >= .81;
    const small = aspect < .85;
    for (const sheet of sheets) {
      const { i, mesh, uniforms, image, texture, width, height, x, y } = sheet;
      if (!texture.version && image.complete && image.naturalWidth) texture.needsUpdate = true;
      const u = (progress - .041) * 5.1 - i * .096;
      const entry = smoothstep(progress, .277 + i*.014, .483 + i*.009);
      mesh.visible = !!texture.version && (sphere || entry > 0 || (u > 0 && u < 1));
      if (!mesh.visible) continue;
      if (sphere) {
        const lat = Math.asin(1 - (i + .5) * 2 / sheets.length);
        const a = i * 2.39996 + time * .18 + (progress-.81)*3;
        const radius = small ? .44 : .56;
        const depth = Math.cos(a)*Math.cos(lat);
        mesh.position.set(radius*Math.sin(a)*Math.cos(lat), radius*Math.sin(lat), radius*depth-.34);
        mesh.rotation.set(-lat*.58, a, Math.sin(a)*.14, 'YXZ');
        mesh.scale.set(.39, .245, .24);
        uniforms.brightness.value = .18 + depth*.10;
      } else if (entry > 0) {
        const angle = i * 2.39996;
        const off = 1 - entry;
        mesh.position.set(x + Math.cos(angle)*off*aspect*1.4, y + Math.sin(angle)*off*1.25, off*.32);
        mesh.rotation.set(off*Math.sin(angle)*2, off*Math.cos(angle)*2, off*Math.sin(i*5), 'XYZ');
        mesh.scale.set(width, height, height);
        uniforms.brightness.value = 1;
      } else {
        path.getPoint(u, mesh.position);
        const w = Math.min(.32, aspect*.47);
        mesh.scale.set(w, w/1.6, w/1.6);
        mesh.rotation.set(.28*Math.cos(u*10), .7*Math.sin(u*9)-.15, .38*Math.sin(u*8), 'XYZ');
        uniforms.brightness.value = 1;
      }
      const speed = clamp((progress-sheet.previous)/dt, -1.5, 1.5);
      sheet.previous = progress;
      // Each trailing edge catches up independently after the sheet changes speed.
      const stiffness = 75 + i%5*9;
      sheet.velocity += (stiffness * (speed * .84 - sheet.bend) - 11*sheet.velocity)*dt;
      sheet.bend += sheet.velocity*dt;
      uniforms.force.value = sheet.bend;
      uniforms.clockTime.value = time + i * 1.3;
      uniforms.wind.value = entry === 1 ? .8 : 1.4;
      const hovering = active === i && entry === 1 && !sphere;
      uniforms.hover.value = MathUtils.damp(uniforms.hover.value, hovering ? 1 : 0, 8, dt);
      uniforms.loopTime.value = hovering ? uniforms.loopTime.value + dt : 0;
      if (hovering) {
        const dx = (pointer.x - x) / width + .5;
        const dy = (pointer.y - y) / height + .5;
        const inside = dx >= 0 && dx <= 1 && dy >= 0 && dy <= 1;
        const cursor = uniforms.cursor.value;
        cursor.x = MathUtils.damp(cursor.x, inside ? dx : .5, 12, dt);
        cursor.y = MathUtils.damp(cursor.y, inside ? dy : .5, 12, dt);
      }
    }
  }

  return {
    draw, resize,
    dispose() {
      surface.dispose();
      for (const sheet of sheets) {
        sheet.mesh.material.dispose();
        sheet.texture.dispose();
      }
    },
  };
}
