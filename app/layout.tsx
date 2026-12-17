import type { Metadata } from "next";
import { Outfit, Ovo } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const outfit = Outfit({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-outfit-family",
});

const ovo = Ovo({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-ovo-family",
});

const description =
  "Emmanuel Bamiduro is a software engineer building cross-platform mobile apps with Flutter, web frontends with React and Next.js, and backend services with Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL("https://emmabams.netlify.app"),
  title: {
    default: "Emmanuel Bamiduro | Software Engineer, Flutter, Node.js, Next.js",
    template: "%s | Emmanuel Bamiduro",
  },
  description,
  keywords: ["Emmanuel Bamiduro", "EmmaBams", "Flutter developer", "Software engineer", "Mobile developer", "Node.js", "Next.js", "Nigeria", "Remote"],
  authors: [{ name: "Emmanuel Bamiduro" }],
  openGraph: {
    type: "website",
    title: "Emmanuel Bamiduro | Software Engineer",
    description,
    siteName: "Emmanuel Bamiduro",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emmanuel Bamiduro | Software Engineer",
    description,
    creator: "@EmmaBamz",
  },
};

// Runs before paint so there is no light/dark flash
const themeScript = `
  try {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${ovo.variable} scroll-smooth`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased leading-8 overflow-x-hidden bg-white text-gray-800 dark:bg-dark-theme dark:text-white">
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
