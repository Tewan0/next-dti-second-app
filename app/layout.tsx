import type { Metadata } from "next";
// import { Playpen_Sans_Thai } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// const playpenSansThai = Playpen_Sans_Thai({
//   subsets: ["latin"],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
// });

const jaoMilkTea = localFont({
  src: "./fonts/JaoMilk Tea Extra Bold.ttf",
})



export const metadata: Metadata = {
  title: "DTI-SAU Wow Wow Wow",
  description: "เว็บไซต์ตัวอย่างสำหรับการเรียนรู้ Next.js",
  keywords: ["DTI", "SAU", "Next.js", "Web Development"],
  icons: {
    icon: [
      {
        url: "next.svg",
        type: "image/svg+xml",
      },
    ],
  },
  authors: [
    {
      name: "DTI SAU Team",
      url: "https://dti.sau.ac.th",
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={jaoMilkTea.className}
      >
        {children}
      </body>
    </html>
  );
}
