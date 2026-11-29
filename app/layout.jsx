import "./globals.css";

export const metadata = {
  title: "Vu Duc An - Portfolio",
  description:
    "Portfolio of Vu Duc An, Computer Science master's student and Research Assistant at HUST: network protocols for large IoT and sensor networks (IEEE WCNC 2026, ICCE 2026), plus web apps and games with their own servers.",
  metadataBase: new URL("https://vuducan.qzz.io"),
  openGraph: {
    title: "Vu Duc An - Portfolio",
    description:
      "Research Assistant at HUST working on network protocols, Software-Defined Networking, IoT communications, and software development.",
    url: "https://vuducan.qzz.io",
    siteName: "Vu Duc An Portfolio",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Vu Duc An: network systems, IoT research and software" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vu Duc An - Portfolio",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
