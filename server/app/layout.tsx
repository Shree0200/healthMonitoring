export const metadata = {
  title: "Server",
  description: "Next.js backend for the Vite frontend",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


