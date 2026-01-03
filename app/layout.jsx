export const metadata = {
  title: 'Product Maturity Assessment',
  description: 'Evaluate discovery, metrics, GTM, execution and PMF maturity.'
}

import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}