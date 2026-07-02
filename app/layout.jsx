import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://mnanimat.xyz"),
  title: { default: "MN Animat | Tecnologia, mobilidade e criação", template: "%s | MN Animat" },
  description: "Produtos, projetos e experiências digitais em mobilidade, robótica, aeroespacial, vestuário e tecnologia.",
  openGraph: {
    title: "MN Animat",
    description: "Tecnologia, mobilidade e criação em uma experiência digital premium.",
    url: "https://mnanimat.xyz",
    siteName: "MN Animat",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
