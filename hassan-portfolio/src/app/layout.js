import './globals.css';

export const metadata = {
  title: 'Hassan Nasir | Video Editor & Motion Designer',
  description: 'Professional video editor specializing in After Effects, Premiere Pro, and DaVinci Resolve. Cinematic storytelling for brands and creators.',
  keywords: 'video editor, motion graphics, after effects, premiere pro, davinci resolve, Hassan Nasir',
  openGraph: {
    title: 'Hassan Nasir | Video Editor',
    description: 'Cinematic video editing & motion design portfolio',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay">
        {children}
      </body>
    </html>
  );
}
