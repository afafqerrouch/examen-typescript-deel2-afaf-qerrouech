// Examen TypeScript, deel 2: praktijk
// Naam: Afaf Qerrouech
// Datum: 17/12/2026
//
// Hernoem dit bestand naar examen-typescript-deel2-voornaam-familienaam.ts
//
// Uitvoeren:        npx tsx examen-typescript-deel2-voornaam-familienaam.ts
// Types nakijken:   npx tsc --strict --noEmit --target es2022 examen-typescript-deel2-voornaam-familienaam.ts
//
// Wijzig de gegevens en de testblokken niet.

// ---------- Deel A: Types en data verwerken ----------

// A1: schrijf hier de types Categorie en Bestelling.
type Categorie = "friet" | "snack" | "drank";

type Bestelling = {
  id: number;
  klant: string;
  gerecht: string;
  categorie: Categorie;
  prijs: number;
  aantal: number;
  betaald: boolean;
  opmerking?: string;
};

// Zolang die types ontbreken, geeft de lijst hieronder een typefout. Dat is normaal.

// Gegevens (niet wijzigen)
const bestellingen: Bestelling[] = [
  {
    id: 1,
    klant: "Noor",
    gerecht: "Friet groot",
    categorie: "friet",
    prijs: 4.5,
    aantal: 2,
    betaald: true,
  },
  {
    id: 2,
    klant: "Sam",
    gerecht: "Bicky burger",
    categorie: "snack",
    prijs: 5,
    aantal: 1,
    betaald: false,
    opmerking: "zonder ui",
  },
  {
    id: 3,
    klant: "Noor",
    gerecht: "Cola",
    categorie: "drank",
    prijs: 2.5,
    aantal: 2,
    betaald: true,
  },
  {
    id: 4,
    klant: "Lotte",
    gerecht: "Friet klein",
    categorie: "friet",
    prijs: 3,
    aantal: 4,
    betaald: false,
  },
  {
    id: 5,
    klant: "Emir",
    gerecht: "Frikandel",
    categorie: "snack",
    prijs: 2.5,
    aantal: 3,
    betaald: true,
    opmerking: "extra mayo",
  },
  {
    id: 6,
    klant: "Sam",
    gerecht: "Water",
    categorie: "drank",
    prijs: 2,
    aantal: 1,
    betaald: true,
  },
  {
    id: 7,
    klant: "Lotte",
    gerecht: "Kaaskroket",
    categorie: "snack",
    prijs: 3,
    aantal: 2,
    betaald: true,
  },
  {
    id: 8,
    klant: "Jef",
    gerecht: "Friet groot",
    categorie: "friet",
    prijs: 4.5,
    aantal: 1,
    betaald: false,
  },
];

// A2: bedrag
function bedrag(bestelling: Bestelling): number {
  return bestelling.prijs * bestelling.aantal;
}

// A3: openstaand
function openstaand(lijst: Bestelling[]): number[] {
  return lijst
    .filter((bestelling) => !bestelling.betaald)
    .sort((eerste, tweede) => bedrag(tweede) - bedrag(eerste)) // hoogste bedrag eerst
    .map((bestelling) => bestelling.id);
}

// A4: omzet
function omzet(lijst: Bestelling[]): number {
  return lijst
    .filter((bestelling) => bestelling.betaald)
    .reduce((totaal, bestelling) => totaal + bedrag(bestelling), 0);
}

// A5: label
function label(bestelling: Bestelling): string {
  const basis = `#${bestelling.id} ${bestelling.klant}: ${bestelling.aantal} x ${bestelling.gerecht} (€${bedrag(bestelling).toFixed(2)})`;

  if (bestelling.opmerking === undefined) {
    return basis;
  }
  return `${basis} [${bestelling.opmerking}]`;
}

// ---------- Deel B: Unions, Record, Set en Map ----------

// B1: type Betaling en functie beschrijf
type Betaling =
  | { soort: "cash"; ontvangen: number }
  | { soort: "kaart"; laatste4: string }
  | { soort: "bon"; code: string; waarde: number };

function beschrijf(betaling: Betaling, teBetalen: number): string {
  switch (betaling.soort) {
    case "cash": {
      const wisselgeld = betaling.ontvangen - teBetalen;
      return `Cash: €${wisselgeld.toFixed(2)} terug`;
    }
    case "kaart":
      return `Kaart eindigend op ${betaling.laatste4}: €${teBetalen.toFixed(2)}`;
    case "bon": {
      const resterend = Math.max(0, teBetalen - betaling.waarde); // bon kan niet meer dan het totaal dekken
      return `Bon ${betaling.code}: nog te betalen €${resterend.toFixed(2)}`;
    }
  }
}

// B2: omzetPerCategorie
function omzetPerCategorie(lijst: Bestelling[]): Record<Categorie, number> {
  const resultaat: Record<Categorie, number> = { friet: 0, snack: 0, drank: 0 };

  for (const bestelling of lijst) {
    if (bestelling.betaald) {
      resultaat[bestelling.categorie] += bedrag(bestelling);
    }
  }
  return resultaat;
}

// B3: aantalKlanten en stuksPerKlant
function aantalKlanten(lijst: Bestelling[]): number {
  const uniekeKlanten = new Set(lijst.map((bestelling) => bestelling.klant));
  return uniekeKlanten.size;
}

function stuksPerKlant(lijst: Bestelling[]): Map<string, number> {
  const resultaat = new Map<string, number>();

  for (const bestelling of lijst) {
    const huidigAantal = resultaat.get(bestelling.klant) ?? 0; // 0 als de klant nog niet in de Map staat
    resultaat.set(bestelling.klant, huidigAantal + bestelling.aantal);
  }
  return resultaat;
}

// ---------- Deel C: Klassen ----------

// C1: MenuItem en Gerecht
abstract class MenuItem {
  constructor(
    public readonly naam: string,
    protected readonly basisprijs: number,
  ) {}

  abstract prijs(): number;

  toString(): string {
    return `${this.naam}: €${this.prijs().toFixed(2)}`;
  }
}

const PRIJS_PER_SAUS = 0.8;

class Gerecht extends MenuItem {
  constructor(
    naam: string,
    basisprijs: number,
    private readonly sauzen: string[],
  ) {
    super(naam, basisprijs);
  }

  prijs(): number {
    return this.basisprijs + this.sauzen.length * PRIJS_PER_SAUS;
  }
}

// C2: Drank
const STATIEGELD = 0.25;

class Drank extends MenuItem {
  constructor(
    naam: string,
    basisprijs: number,
    private readonly metStatiegeld: boolean,
  ) {
    super(naam, basisprijs);
  }

  prijs(): number {
    if (this.metStatiegeld) {
      return this.basisprijs + STATIEGELD;
    }
    return this.basisprijs;
  }

  toString(): string {
    if (this.metStatiegeld) {
      return `${super.toString()} (incl. statiegeld)`;
    }
    return super.toString();
  }
}

// C3: Menukaart
class Menukaart {
  private readonly items: MenuItem[] = [];

  voegToe(item: MenuItem): void {
    this.items.push(item);
  }

  aantal(): number {
    return this.items.length;
  }

  totaal(): number {
    return this.items.reduce((som, item) => som + item.prijs(), 0);
  }

  duurste(): MenuItem | undefined {
    if (this.items.length === 0) {
      return undefined;
    }
    return this.items.reduce((duurste, item) =>
      item.prijs() > duurste.prijs() ? item : duurste,
    );
  }

  namen(): string[] {
    return this.items.map((item) => item.naam);
  }
}

// ---------- Deel D: Toelichting (schrijf je antwoorden als commentaar) ----------

// D1: AI-logboek
// Prompt 1: "functie openstaand krijgt een lijst van bestellingen en geeft de id's terug van de
//   bestellingen die nog niet betaald zijn, gesorteerd van het hoogste naar het laagste bedrag"
// Wat ik met het antwoord deed: AANGEPAST. De AI gaf een oplossing met filter, sort en map. De logica klopte,
//   maar de parameters heetten a en b, en b betekende in filter/map iets anders dan in sort.
//   Ik vroeg of dat clean code was en liet de namen veranderen naar bestelling, eerste en tweede,
//   met een commentaar "hoogste bedrag eerst". Ik controleerde de uitkomst [4, 2, 8] zelf:
//   bestelling 4 = 12 euro, 2 = 5 euro, 8 = 4.50 euro.
//
// Prompt 2: Ik plakte de verwachte uitvoer van deel C (bv. "C1a: 6.1 Friet groot: €6.10" en
//   "C2b: Cola: €2.75 (incl. statiegeld)").
// Wat ik met het antwoord deed: Eerste versie VERWORPEN, tweede OVERGENOMEN. De eerste versie van de
//   AI was gegokt en fout: 0.50 euro per saus en een "gekoelde" drank. Met de verwachte uitvoer
//   werd het 0.80 euro per saus en 0.25 euro statiegeld. Ik voerde npx tsx uit en vergeleek elke regel met de verwachte uitvoer. Zo had ik
//   ook bij A5 gezien dat het bedrag tussen haakjes moest staan in plaats van na een "=".

// D2a: Betaling is een union waarin elke variant een vast veld soort heeft met een eigen waarde
//   ("cash", "kaart" of "bon"). In de switch controleer ik betaling.soort. Binnen case "kaart"
//   weet TypeScript dat het alleen de variant soort: "kaart"; laatste4: string kan zijn
//   dus bestaat laatste4 daar wel en ontvangen of code niet.
//
// D2b: TypeScript meldt een fout.
//   MenuItem is abstract: het is alleen een basis voor Gerecht en Drank, en prijs() heeft in
//   MenuItem geen inhoud. Een los MenuItem zou dus geen prijs kunnen berekenen, daarom mag je er
//   geen object van maken.

// ---------- Testblokken ----------
// Haal de commentaartekens /* en */ rond een testblok weg zodra je dat deel af hebt.

console.log("--- Deel A ---");
console.log("A2:", bedrag(bestellingen[0]), bedrag(bestellingen[4]));
console.log("A3:", openstaand(bestellingen));
console.log("A4:", omzet(bestellingen));
console.log("A5a:", label(bestellingen[0]));
console.log("A5b:", label(bestellingen[1]));

console.log("--- Deel B ---");
console.log("B1a:", beschrijf({ soort: "cash", ontvangen: 20 }, 12.5));
console.log("B1b:", beschrijf({ soort: "kaart", laatste4: "4417" }, 9));
console.log("B1c:", beschrijf({ soort: "bon", code: "KERMIS", waarde: 5 }, 12));
console.log("B2:", omzetPerCategorie(bestellingen));
console.log("B3a:", aantalKlanten(bestellingen));
const perKlant = stuksPerKlant(bestellingen);
console.log(
  "B3b:",
  perKlant.get("Lotte"),
  perKlant.get("Sam"),
  perKlant.has("Mila"),
);

console.log("--- Deel C ---");
const friet = new Gerecht("Friet groot", 4.5, ["mayo", "stoofvleessaus"]);
const cola = new Drank("Cola", 2.5, true);
const water = new Drank("Water", 2, false);
console.log("C1a:", friet.prijs(), friet.toString());
console.log("C2a:", cola.prijs(), water.prijs());
console.log("C2b:", cola.toString());
const kaart = new Menukaart();
console.log("C3a:", kaart.duurste());
kaart.voegToe(cola);
kaart.voegToe(friet);
kaart.voegToe(water);
console.log("C3b:", kaart.aantal(), kaart.totaal());
const top = kaart.duurste();
console.log("C3c:", top === undefined ? "leeg" : top.toString());
console.log("C3d:", kaart.namen());

export {};
