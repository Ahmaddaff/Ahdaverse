import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ahmad Dafanda Abdullah — Information Technology Student & Web Developer",
    template: "%s | Ahmad Dafanda Abdullah",
  },
  description:
    "Personal portfolio of Ahmad Dafanda Abdullah — Information Technology student at Universitas Amikom Purwokerto, web developer, IoT engineer, and legislative leader.",
  keywords: [
    "Ahmad Dafanda Abdullah",
    "Portfolio",
    "Web Developer",
    "IoT Engineer",
    "Amikom Purwokerto",
    "Teknologi Informasi",
    "Personal Branding",
  ],
  authors: [{ name: "Ahmad Dafanda Abdullah" }],
  openGraph: {
    title: "Ahmad Dafanda Abdullah — Information Technology Student",
    description:
      "Web developer, IoT engineer, and legislative leader. Information Technology student at Universitas Amikom Purwokerto.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0B14",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Ahmad Dafanda Abdullah",
    alternateName: "Ahmaddaff",
    jobTitle: "Web Developer & IoT Engineer",
    description:
      "Web Developer & IoT Engineer (Smart Spirometry), Universitas Amikom Purwokerto. Legislative Leader, Senat Mahasiswa 2026.",
    url: "https://ahdaverse.vercel.app",
    sameAs: [
      "https://github.com/Ahmaddaff",
      "https://github.com/Ahmaddaff/smart-spirometry-web",
      "https://github.com/Ahmaddaff/spiro-rakyat-web",
      "https://www.linkedin.com/in/ahmad-da-b1a960357",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
