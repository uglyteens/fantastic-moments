import "./globals.css";

export const metadata = {
  title: "Fantastic Moments",
  description: "那些值得留下的瞬间。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
