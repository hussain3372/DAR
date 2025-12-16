import { Inter } from "next/font/google";
import "./globals.css";
import { FooterSection } from "./layout/Footer";
import { LanguageProvider } from "./i18n/LanguageProvider";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: "DAR - Premium Design & Architecture Solutions",
  description:
    "Leading design and architectural consultancy in Kuwait. Expert interior design, project management, and architectural services.",
  icons: {
    icon: "/images/dar-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <LanguageProvider>
          {children}
          <FooterSection />
        </LanguageProvider>
      </body>
    </html>
  );
}
