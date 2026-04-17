import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${manrope.className} min-h-screen flex flex-col`}>
        <main className="flex-1 max-w-7xl mx-auto p-4 w-full">
          <Header />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
