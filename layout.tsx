import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Parliament of Greenwick",
  description: "Simulated bicameral parliamentary proceedings of Greenwick"
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}