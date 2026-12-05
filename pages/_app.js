import { Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "../styles/site.scss";

// Font Awesome's CSS is imported above, so don't inject it at runtime.
config.autoAddCss = false;

// Archivo with its width axis (62–125), so headlines can use the
// extra-condensed cut and body text the normal width.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${archivo.variable} site-root`}>
      <Component {...pageProps} />
      <Analytics />
    </div>
  );
}
