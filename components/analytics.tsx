import Script from "next/script";

import {
  CLARITY_PROJECT_ID,
  GTM_CONTAINER_ID,
  STAPE_GTM_CONTAINER_ID,
  STAPE_GTM_KEY,
  STAPE_GTM_LOADER,
  STAPE_GTM_ORIGIN,
} from "@/lib/analytics";

/** Stape's "body code": goes right after the opening body tag, for visitors with scripts turned off. */
export function AnalyticsNoScript() {
  return (
    <noscript>
      <iframe
        src={`${STAPE_GTM_ORIGIN}/ns.html?id=${STAPE_GTM_CONTAINER_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}

export function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`}
        strategy="beforeInteractive"
      />
      <Script id="ga4-setup" strategy="beforeInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`}
      </Script>
      <Script id="gtm-stape" strategy="beforeInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="${STAPE_GTM_LOADER}?"+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${STAPE_GTM_KEY}');`}
      </Script>
      <Script id="microsoft-clarity" strategy="beforeInteractive">
        {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`}
      </Script>
    </>
  );
}
