


"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from '../app/Footer/page'
import Link from "next/link";
import { usePathname } from "next/navigation";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const navLinks = [
  {
    name:"about", href: "/about"
  },
  {
    name:"ForgotPassword", href: "/ForgotPassword"
  },
  {
    name:"SignOut", href: "/SignOut"
  },
]



export default function RootLayout({ children }) {
  const pathName=usePathname();
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

        <header>This is the header section of the website</header> <br></br>
      {navLinks.map((links)=>{
        let isActive = pathName === links.href || (pathName.startsWith(links.href) && links.href!= "/") ;
        return(
           <Link href={links.href} key={links.name} className={isActive? "m-10 text-blue-600 font-bold": "m-10 text-black"}>{links.name}</Link>
        
        )
      })}  <br></br><br></br><br></br>
        {children}
        <Footer></Footer>
      </body>
    </html>
  );
}
