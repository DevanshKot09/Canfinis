import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CANFINIS | CAR-T Cell Therapy & Oncology Research",
  description:
    "CanFinis Therapeutics is a life sciences start-up pioneering CAR-T cell therapy for solid tumors. Founded in Kolkata, we're transforming oncology with innovative tumor microenvironment platforms.",
  keywords:
    "CAR-T therapy, oncology, cell therapy, cancer research, tumor microenvironment, CanFinis, Kolkata, biotech, precision medicine",
  authors: [{ name: "CanFinis Therapeutics" }],
  openGraph: {
    title: "CANFINIS | Pioneering CAR-T Cell Therapy",
    description:
      "An oncology research and cell therapy start-up building innovative CAR-T therapies targeting solid tumors in India and Southeast Asia.",
    url: "https://canfinis.com",
    siteName: "CANFINIS",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
