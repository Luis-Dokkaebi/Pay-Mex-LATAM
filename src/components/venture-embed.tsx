import Script from "next/script";

/**
 * Shared PAY MEX × KIILONOVA venture component (web component, Shadow DOM).
 * Source copy lives in public/n4/venture-n4.js; venture "21" is Pay Mex LATAM.
 */
export function VentureEmbed({ venture }: { venture: string }) {
  return (
    <>
      <Script src="/n4/venture-n4.js" strategy="afterInteractive" />
      <venture-n4 venture={venture} style={{ display: "block", minHeight: "100svh", background: "#07080d" }} />
    </>
  );
}
