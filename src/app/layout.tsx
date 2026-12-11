import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import MobileContactBar from "@/components/MobileContactBar";
import Header from "@/components/Header";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

export const metadata: Metadata = {
  title: {
    default: "EDM & Spark Erosion Job Work in Delhi",
    template: "%s | Your Business Name",
  },

  description:
    "EDM, spark erosion and precision machining job work in Delhi for dies, moulds, tools and engineering components.",

  metadataBase: new URL("https://www.example.com"),

  openGraph: {
    title: "EDM & Spark Erosion Job Work in Delhi",
    description:
      "Precision EDM, spark erosion and machining job work in Delhi.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LocalBusinessSchema />
        <header className="siteHeader">
          <div className="headerInner">
            <Link href="/" className="logo">
              <span className="logoMain">GAURAV ENTERPRISES / SAINI SPARK</span>
              <span className="logoSub">EDM & PRECISION MACHINING</span>
            </Link>

            <Header />
          </div>
        </header>

        {children}
        <MobileContactBar />
        <footer className="siteFooter">
          <div className="footerInner">
            <div>
              <h3>GAURAV ENTERPRISES / SAINI SPARK</h3>

              <p>EDM & Spark Erosion Job Work in Delhi</p>
            </div>

            <div>
              <h4>Services</h4>

              <Link href="/services/edm-job-work">EDM Job Work</Link>

              <Link href="/services/spark-erosion">Spark Erosion</Link>
            </div>

            <div>
              <h4>Contact</h4>

              <p>Delhi, India</p>

              <a href="tel:+919810337076">+91 9810337076</a>
            </div>
          </div>

          <div className="copyright">
            © {new Date().getFullYear()} GAURAV ENTERPRISES. All rights
            reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
