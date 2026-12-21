import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'PT Nusa Quanta Indonesia'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/images/home/main_logo.svg'), 'base64')
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          backgroundColor: '#050505',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(184,233,48,0.18) 0%, rgba(184,233,48,0) 45%), radial-gradient(circle at 10% 90%, rgba(96,31,235,0.22) 0%, rgba(96,31,235,0) 50%)',
          padding: 80,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginBottom: 28,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders the embedded logo directly. */}
          <img src={`data:image/svg+xml;base64,${logo}`} alt="" width={78} height={82} />
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 700, color: '#ffffff' }}>
            Nusa Quanta
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 64,
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.15,
            maxWidth: 950,
          }}
        >
          Technology &amp; Engineering Partner
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 30,
            color: 'rgba(255,255,255,0.65)',
            marginTop: 28,
          }}
        >
          nusaquanta.tech
        </div>
      </div>
    ),
    { ...size }
  )
}
