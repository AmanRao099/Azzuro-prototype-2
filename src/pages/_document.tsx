import { Head, Html, Main, NextScript } from "next/document";
import { styles } from "@/lib/inline";

export default function Document() {
  return (
    <Html lang="en-AU">
      <Head>
        {/* Inlined, so the first paint needs one request */}
        <style dangerouslySetInnerHTML={{ __html: styles() }} />
        <link rel="preload" href="/fonts/cormorant.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.azzurrohotels.com" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
