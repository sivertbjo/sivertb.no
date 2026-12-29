import { ImageResponse } from 'next/og'

export const alt = 'Sivert Bjørnerås. Founder of eusend. Oslo, Norway.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 96,
        background: '#fcfcfc',
        color: '#1a1a1a',
        fontSize: 48,
        lineHeight: 1.4,
      }}
    >
      <div>Sivert Bjørnerås</div>
      <div style={{ color: '#6b6b6b' }}>Founder of eusend. Oslo, Norway.</div>
    </div>,
    size,
  )
}
