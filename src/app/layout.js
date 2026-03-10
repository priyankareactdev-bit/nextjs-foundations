import Link from "next/link";
import { Inter, Roboto } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });
const roboto = Roboto({ subsets: ["latin"], weight: "400" });

export const metadata = {
  title: {
    default: "My Next App",
    template: "%s | My Next App",
  },
  description: "Learning Next.js SEO",
  keywords: ["Next.js", "React", "SEO"],
  authors: [{ name: "Priyanka" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />

        <main className="p-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
