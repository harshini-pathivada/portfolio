import { Josefin_Sans } from "next/font/google";
import "./globals.css";

// Josefin Sans is used for both headings and body text.
const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Harshini Pathivada",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={josefin.variable}>
      <body>{children}</body>
    </html>
  );
}
