import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthProvider";
// import { Toaster } from "sonner";
import { Toaster } from "@/components/Toast";
import { seoConfig } from "@/configs/metadata";
import { headers } from "next/headers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: seoConfig.site.themeColor,
  colorScheme: "dark",
};

export const metadata = seoConfig.global;

export const generateStructuredData = () => {
  const personData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": seoConfig.site.name,
    "jobTitle": seoConfig.site.profession,
    "url": seoConfig.site.domain,
    "email": seoConfig.site.email,
    "sameAs": [
      "https://twitter.com/Ishan_Rastogi__",
      // Add your LinkedIn/GitHub URLs here as they appear in your data
    ],
    "description": seoConfig.global.description,
    "knowsAbout": [
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "Web Development",
      "Full Stack Development"
    ]
  };

  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": seoConfig.global.applicationName,
    "url": seoConfig.site.domain,
    "author": {
      "@type": "Person",
      "name": seoConfig.site.name
    },
    "description": seoConfig.global.description
  };

  return {
    __html: JSON.stringify([personData, websiteData]),
  };
};

export default async function RootLayout({ children }) {
  const headersList = await headers();
  const nonce = headersList.get("x-nonce") || "";;

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
        <script
          nonce={nonce}
          suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={generateStructuredData()}
        />
      </body>
    </html>
  );
}
