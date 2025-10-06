import { Injectable } from '@angular/core';
import { RegexConstante } from './constantes/regex-constante';
import { Constante } from './constantes/constante';

@Injectable({
  providedIn: 'root'
})
export class Utilerias {

  /**
   * 
   * @param frase 
   */
  public eliminarSimbolos(frase: string) {
    const palabra = frase.split(' ').map(word =>
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');

    return palabra.replace(/[^a-zA-Z0-9]/g, '');
  }

  public easeInOutQuad(t: number, b: number, c: number, d: number): number {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  smoothScroll(element: HTMLElement, to: number, duration: number): void {
    const start = element.scrollLeft;
    const change = to - start;
    const increment = 15;
    let currentTime = 0;
    const animateScroll = () => {
      currentTime += increment;
      const val = this.easeInOutQuad(currentTime, start, change, duration);
      element.scrollLeft = val;
      if (currentTime < duration) {
        setTimeout(animateScroll, increment);
      }
    };
    animateScroll();
  }

  preparationUrl(url: string) {
    if (url !== undefined && url !== null && !RegexConstante.urlPrefix.test(url)) {
      const origin = window.location.origin;
      return `${origin}${url}`;
    } else if (url !== undefined && url !== null) {
      return url;
    } else {
      return Constante.EMPTY;
    }
  }

  formatDateddMMyyyy(value: string | Date): string{
    const d = new Date(value);
    const day = d.getDate().toString().padStart(2, '0');
    const month = (d.getMonth() + 1 ).toString().padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`; 
  }

  formatCurrency(valor: number, tipo: 'MXN' | 'USD' = 'MXN'): string { 
    const locales = { 
      MXN: 'es-MX', 
      USD: 'en-US' 
    }; 

    const simbolo = { 
      MXN: 'MXN', 
      USD: 'USD' 
    }; 

    const locale = locales[tipo] || 'es-MX'; 
    const currency = simbolo[tipo] || 'MXN'; 

    const formatted = new Intl.NumberFormat(locale, { 
      style: 'currency', 
      currency: currency, 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    }).format(valor); 

    return formatted;
  } 

  formatCurrencyTipoCambio(valor: number, tipo: 'MXN' | 'USD' = 'MXN'): string { 
    const locales = { 
      MXN: 'es-MX', 
      USD: 'en-US' 
    }; 

    const simbolo = { 
      MXN: 'MXN', 
      USD: 'USD' 
    }; 

    const locale = locales[tipo] || 'es-MX'; 
    const currency = simbolo[tipo] || 'MXN'; 

    const formatted = new Intl.NumberFormat(locale, { 
      style: 'currency', 
      currency: currency, 
      minimumFractionDigits: 6, 
      maximumFractionDigits: 6 
    }).format(valor); 

    return formatted;
  } 

}
