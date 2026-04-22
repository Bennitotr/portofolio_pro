export const metadata = {
  title: "Portfolio Bennito",
  description: "Industrial Software Engineer Portfolio",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
