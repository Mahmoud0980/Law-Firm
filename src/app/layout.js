import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata = {
  title: "الظهير للمحاماة والاستشارات القانونية",
  description:
    "الموقع الرسمي لشركة الظهير للمحاماة والاستشارات القانونية.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full scroll-smooth`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
