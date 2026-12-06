import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "نبض خبر | اخبار فوتبال، سینما و گیم",
  description: "تازه‌ترین اخبار فوتبال، سینما و بازی‌های ویدیویی؛ با ذکر منبع و وضعیت اعتبار خبر."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
