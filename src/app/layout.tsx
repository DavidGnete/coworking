// app/layout.tsx
import "./globals.css";// ✅ Import your Tailwind/global styles here
import { CartProvider } from "@/context/CartContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My App",
  description: "Auth and Dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
    
      <body>
        <script src="https://upload-widget.cloudinary.com/latest/global/all.js"
        type="text/javascript" />
        <CartProvider>
          {children}
        </CartProvider>
      </body>
      
  </html>
  );
}

