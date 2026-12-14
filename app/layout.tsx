import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = { title: 'Afterlight — Find your light', description: 'Golden hour and blue hour, wherever you are.' }

export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html> }
