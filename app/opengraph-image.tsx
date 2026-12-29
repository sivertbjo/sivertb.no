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
        background: '#fbfaf8',
        color: '#1c1a18',
        fontSize: 48,
        lineHeight: 1.4,
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          marginBottom: 48,
          borderRadius: 48,
          background: '#e5352b',
        }}
      />
      <div>Sivert Bjørnerås</div>
      <div style={{ color: '#6b6762' }}>Founder of eusend. Oslo, Norway.</div>
    </div>,
    size,
  )
}
