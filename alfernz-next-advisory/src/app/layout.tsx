import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";
import JarvisAssistant from "@/components/JarvisAssistant";
import WhatsAppFloater from "@/components/WhatsAppFloater";

export const metadata: Metadata = {
  title: "ALFERNZ | Consultoría Tecnológica, IA y SRE de Élite",
  description: "Consultoría tecnológica revolucionaria de próxima generación. Transformación digital, arquitectura de sistemas, cloud computing y orquestación SRE autónoma impulsada por Inteligencia Artificial para corporaciones globales.",
  keywords: ["Consultoría Tecnológica", "Inteligencia Artificial", "Transformación Digital", "Cloud Computing", "SRE de Élite", "Arquitectura Empresarial", "Desarrollo de Software"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Permite que el contenido use toda la pantalla del iPhone (debajo del notch).
  viewportFit: "cover",
  themeColor: "#030014",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <head>
        {/* Elimina atributos inyectados por extensiones del navegador (p. ej. Bitdefender
            añade bis_skin_checked) antes de que React hidrate, evitando el falso error de
            hydration mismatch. No afecta a usuarios sin esas extensiones. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var ATTRS=['bis_skin_checked','bis_register','__processed_by_react_on_rails','__gcruniqueid','data-gr-ext-installed','data-new-gr-c-s-check-loaded','data-new-gr-c-s-loaded','data-gramm','data-gramm_editor'];function strip(el){if(el&&el.removeAttribute){ATTRS.forEach(function(a){if(el.hasAttribute&&el.hasAttribute(a))el.removeAttribute(a);});}}ATTRS.forEach(function(a){document.querySelectorAll('['+a+']').forEach(strip);});new MutationObserver(function(muts){for(var i=0;i<muts.length;i++){var m=muts[i];if(m.type==='attributes')strip(m.target);}}).observe(document.documentElement,{attributes:true,subtree:true,attributeFilter:ATTRS});}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className="min-h-full bg-[#030014] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200"
        suppressHydrationWarning
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <JarvisAssistant />
        <WhatsAppFloater />
      </body>
    </html>
  );
}
