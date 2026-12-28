import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "FitBegin — Premium Fitness Club & Personal Training",
  description:
    "A healthier, stronger and happier you starts here. Join FitBegin and achieve your goals with expert trainers and modern facilities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="bg-white text-[#17152B] antialiased selection:bg-[#7028F5] selection:text-white">
        {children}
      </body>
    </html>
  );
}
