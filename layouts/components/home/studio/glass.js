import { ExtrudeGeometry, Mesh, ShaderMaterial } from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

// Refract a virtual studio environment instead of rendering a second scene per frame.
const vertexShader = `
  varying vec3 vNormal;
  varying vec3 vEye;
  varying vec3 vPoint;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.);
    vNormal = normalize(normalMatrix * normal);
    vEye = -view.xyz;
    vPoint = position / 20.;
    gl_Position = projectionMatrix * view;
  }
`;

const fragmentShader = `
  varying vec3 vNormal;
  varying vec3 vEye;
  varying vec3 vPoint;

  float studio(vec3 ray) {
    float band = ray.y + .46*ray.x + .28*sin(5.*ray.x + 2.*ray.z);
    return .12 + .63*smoothstep(-.31,.12,band)
      + .5*exp(-80.*pow(abs(band+.52),2.))
      + .7*exp(-280.*pow(abs(band-.18),2.));
  }

  void main() {
    vec3 eye = normalize(vEye);
    vec3 n = normalize(vNormal);
    // The slight curvature across the face catches the softboxes as the logo tilts.
    n = normalize(n + vec3(vPoint.xy*.32 + sin(vPoint.yx*7.)*.055,0.));
    vec3 r = reflect(-eye,n);
    float edge = pow(1.-abs(dot(n,eye)), 2.);
    vec3 through = vec3(
      studio(refract(-eye,n,.72)),
      studio(refract(-eye,n,.65)),
      studio(refract(-eye,n,.56))
    );
    float stripe = r.x*.52 + r.y + .3*sin(4.*r.x);
    vec3 spectrum = .54+.46*cos(6.28*(stripe*.62 + vPoint.y*.32 + vec3(0.,.67,.34)));
    vec3 tint = mix(vec3(.69,.98,.16),vec3(.42,.25,.97),smoothstep(-.55,.75,vPoint.y-.52*vPoint.x));
    vec3 glass = through * mix(tint, spectrum, .38) + .085;
    glass += spectrum * (.12+.54*edge);
    glass += vec3(.84,.93,1.) * (pow(studio(r),4.)*.49 + edge*.61);
    glass += vec3(1.) * (.85*smoothstep(.88,.99,abs(sin(stripe*4.))) + .34*smoothstep(.95,1.,cos(stripe*19.)));
    gl_FragColor = vec4(glass, .94);
  }
`;

export async function makeGlass(signal) {
  const response = await fetch('/images/home/main_logo.svg', { signal });
  if (!response.ok) throw new Error('Logo unavailable');
  const { paths } = new SVGLoader().parse(await response.text());
  const shapes = paths.flatMap((path) => SVGLoader.createShapes(path));
  const geometry = new ExtrudeGeometry(shapes, {
    depth: 2.2, curveSegments: 8, bevelThickness: .48, bevelSize: .32, bevelSegments: 5,
  });
  geometry.center();
  geometry.scale(1 / 41, -1 / 41, -1 / 41);
  return new Mesh(geometry, new ShaderMaterial({ vertexShader, fragmentShader, transparent: true }));
}
