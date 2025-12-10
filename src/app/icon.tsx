import { ImageResponse } from 'next/og'
import { BookHeart } from 'lucide-react'

export const runtime = 'edge'
export const size = { width: 32, height: 32 }

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: '#E6E6FA', // Soft Lavender
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#333',
          borderRadius: 6,
        }}
      >
        <BookHeart style={{ width: 20, height: 20 }}/>
      </div>
    ),
    {
      ...size,
    }
  )
}
