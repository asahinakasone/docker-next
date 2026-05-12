import "./globals.css";

export const metadata = {
  title: "Next Docker App",
  description: "Docker + Next.js App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
