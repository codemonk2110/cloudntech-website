import "../styles/globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "CLOUDnTECH | Hosting & Cloud Services",
  description: "Professional hosting and cloud services by CLOUDnTECH.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-background text-white antialiased">{children}</body>
    </html>
  );
}


