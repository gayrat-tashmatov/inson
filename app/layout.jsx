import './globals.css';

export const metadata = {
  title: 'INSON · Senior Business Analyst — Conceptual Prototype | G. Tashmatov',
  description:
    'Conceptual prototype in response to ToR UZ-INSON-CS-IC-1.1.3.1 — Senior Business Analyst & Service Designer for the World Bank-financed INSON Project (NASP, Uzbekistan). Service blueprint, mobile app, supervisor dashboard, system architecture, and methodology library.',
  keywords: [
    'INSON', 'NASP', 'Uzbekistan', 'World Bank', 'Social Protection',
    'Business Analyst', 'Service Designer', 'Service Blueprint',
    'Digitalization', 'CommCare', 'OpenSPP', 'Case Management',
  ],
  authors: [{ name: 'Gayrat Tashmatov' }],
  openGraph: {
    title: 'INSON Senior BA Prototype — G. Tashmatov',
    description:
      'Conceptual prototype demonstrating approach to ToR UZ-INSON-CS-IC-1.1.3.1 — re-designing the operating model of "Inson" Centers for full digital traceability.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0A1628" />
      </head>
      <body>{children}</body>
    </html>
  );
}
