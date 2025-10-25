// Definice třídy
export class Kniha {
  constructor(nazev, autor, cena) {
    this.nazev = nazev;
    this.autor = autor;
    this.cena = cena;
  }

  // Metoda vrátí popis knihy
  popis() {
    return `${this.nazev} napsal ${this.autor}. Cena: ${this.cena} Kč.`;
  }

  // Metoda pro zlevnění knihy
  zlevni(procento) {
    const sleva = this.cena * (procento / 100);
    this.cena -= sleva;
    return `Kniha byla zlevněna o ${procento} %. Nová cena: ${this.cena.toFixed(2)} Kč.`;
  }
}

// --- Spouštěcí skript --- //
const kniha1 = new Kniha("1984", "George Orwell", 299);

console.log(kniha1.popis());
console.log(kniha1.zlevni(20));
console.log(kniha1.popis());
