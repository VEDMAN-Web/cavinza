import '../globals.css';
import './admin.css';

export const metadata = {
  title: { default: 'Cavinza admin', template: '%s | Cavinza admin' },
  robots: { index: false, follow: false }, formatDetection: { telephone: false },
};
export const viewport = { themeColor: '#FBDDE5', viewportFit: 'cover' };

export default function Layout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preload" href="/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/hedvig-letters-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body><div className="cv adm">{children}</div></body>
    </html>
  );
}
