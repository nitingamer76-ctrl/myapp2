import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ForgeTrades | Elite Trading Journal',
    short_name: 'ForgeTrades',
    description: 'Master your trading psychology with ForgeTrades.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d1117',
    theme_color: '#3b82f6',
    icons: [
      {
        src: 'https://picsum.photos/seed/forge-icon/192/192',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: 'https://picsum.photos/seed/forge-icon/512/512',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
