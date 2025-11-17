import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Midas Marketing - Tráfego para Casas de Apostas',
  description: 'Elite do tráfego para apostas online. Depositantes todo dia na sua casa de apostas.',
  keywords: ['marketing digital', 'casas de apostas', 'tráfego pago', 'cassino online', 'afiliados'],
  authors: [{ name: 'Midas Marketing' }],
  openGraph: {
    title: 'Midas Marketing - Tráfego para Casas de Apostas',
    description: 'Elite do tráfego para apostas online. Depositantes todo dia na sua casa de apostas.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" 
          rel="stylesheet" 
        />
        
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1628527401063108');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1628527401063108&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

