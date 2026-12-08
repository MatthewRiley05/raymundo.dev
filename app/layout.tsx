import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const siteUrl = "https://raymundo.dev";

export const viewport: Viewport = {
    themeColor: "#000000",
    colorScheme: "dark",
};

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: "Matthew Raymundo",
    description: "Software Developer - Building minimal and practical tools",
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Matthew Raymundo",
        description: "Software Developer - Building minimal and practical tools",
        url: siteUrl,
        siteName: "Matthew Raymundo",
        images: [
            {
                url: "/OpenGraph.png",
                width: 1200,
                height: 630,
                alt: "Matthew Raymundo - Software Developer",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Matthew Raymundo",
        description: "Software Developer - Building minimal and practical tools",
        images: ["/OpenGraph.png"],
    },
};

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Matthew Riley Chun Raymundo",
    alternateName: "Matthew Raymundo",
    url: siteUrl,
    jobTitle: "Software Developer",
    alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "The Hong Kong Polytechnic University",
        url: "https://www.polyu.edu.hk/en/",
    },
    sameAs: ["https://github.com/MatthewRiley05", "https://www.linkedin.com/in/matthewriley05"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
                {children}
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
