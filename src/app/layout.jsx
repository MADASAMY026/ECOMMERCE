import "./globals.css";

export const metadata = {
  title: "FitBegin — Premium Fitness Club & Personal Training",
  description:
    "A healthier, stronger and happier you starts here. Join FitBegin and achieve your goals with expert trainers and modern facilities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#17152B] antialiased selection:bg-[#7028F5] selection:text-white">
        {children}
      </body>
    </html>
  );
}
