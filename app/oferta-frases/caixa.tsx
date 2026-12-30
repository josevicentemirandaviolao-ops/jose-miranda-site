"use client";

// Caixa de compra do Funil de Vendas da Hotmart. Só carrega de verdade para quem
// chega aqui no meio de uma compra; fora disso ela mostra um aviso da Hotmart.

import { useEffect } from "react";

const SCRIPT = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";
const ALVO = "hotmart-sales-funnel";

declare global {
  interface Window {
    checkoutElements?: { init: (tipo: "salesFunnel") => { mount: (alvo: string) => void } };
  }
}

export function CaixaHotmart() {
  useEffect(() => {
    const montar = () => {
      const alvo = document.getElementById(ALVO);
      if (alvo && !alvo.childElementCount) window.checkoutElements?.init("salesFunnel").mount(`#${ALVO}`);
    };
    if (window.checkoutElements) return montar();
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT;
      document.head.appendChild(script);
    }
    script.addEventListener("load", montar);
    return () => script.removeEventListener("load", montar);
  }, []);

  return <div id={ALVO} className="[&_iframe]:!max-w-full" />;
}
