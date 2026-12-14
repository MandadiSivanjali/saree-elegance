import "./style.css";

export const metadata = {
  title: "Saree Elegance | Silk, Cotton, Banarasi & Bridal Sarees Online",
  description:
    "Shop authentic Kanchipuram silk, Banarasi, cotton, designer and bridal sarees online at Saree Elegance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Poppins:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}