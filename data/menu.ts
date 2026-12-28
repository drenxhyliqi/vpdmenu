/*
  VPD Restaurant: menyja / menu data
  ------------------------------------------------------------------
  This is the only file you need to edit to change the menu.

  - price: 3.5                      one price
  - price: { medium: 3, large: 4 }  pizza sizes
  - price: { from: 5, to: 7.5 }     price range
  - price: null                     not known yet, shows "Pyesni kamarierin"
  - "description", "image" and "details" are optional. A dish with an image
    or details opens its own page when tapped. Photos go in public/images/menu/
  - A category with no dishes yet shows "Pyesni kamarierin për ofertën e sotme."
  - "icon" picks the drawing beside the category name. The drawings are in
    components/CategoryEmblem.tsx
*/

export type Price =
  | number
  | { medium: number; large: number }
  | { from: number; to: number }
  | null;

export interface Dish {
  name: string;
  description?: string;
  price: Price;
  image?: string;
  details?: Record<string, string>;
}

export type CategoryIcon =
  | "soup"
  | "salad"
  | "pot"
  | "pasta"
  | "flame"
  | "pizza"
  | "cake"
  | "glass"
  | "cup";

export interface Category {
  /** Used in links and must be unique, e.g. "pizza". */
  id: string;
  name: string;
  icon: CategoryIcon;
  /** Optional offer or remark shown under the category name. */
  note?: string;
  dishes: Dish[];
}

/** Shown in the footer as a tap-to-call link, e.g. "+383 44 000 000". Hidden while empty. */
export const phone: string = "";

export const footerNote = "Ju lutemi njoftoni kamarierin për çdo alergji.";

export const menu: Category[] = [
  {
    id: "supa",
    name: "Supa",
    icon: "soup",
    dishes: [
      { name: "Supë pule", price: 1.5, image: "/images/menu/supe-pule.webp" },
    ],
  },
  {
    id: "sallatat",
    name: "Sallatat dhe Pogaqe",
    icon: "salad",
    dishes: [
      { name: "Pogaqe", price: 0.5, image: "/images/menu/pogaqe.webp" },
      { name: "Speca me gjizë", price: 3, image: "/images/menu/speca-me-gjize.webp" },
      {
        name: "Speca me gjizë me sugjuke",
        price: 3.5,
        image: "/images/menu/speca-me-gjize-suxhuk.webp",
      },
      { name: "Sallatë shope", price: 2, image: "/images/menu/sallate-shope.webp" },
      { name: "Djathë 1 copë", price: 0.5, image: "/images/menu/djathe-i-bardhe.webp" },
      { name: "Sallatë të gjelbërt", price: 2, image: "/images/menu/sallate-e-gjelber.webp" },
      { name: "Sallat Pule", price: 4.5, image: "/images/menu/cezar.webp" },
    ],
  },
  {
    id: "gjellat",
    name: "Gjellat",
    icon: "pot",
    dishes: [
      { name: "Pasul me mish", price: 3, image: "/images/menu/pasul-me-mish.webp" },
      { name: "Pasul pa mish", price: 2.5, image: "/images/menu/pasul-pa-mish.webp" },
      { name: "Gullash", price: 3, image: "/images/menu/gullash.webp" },
      { name: "Gjyveq me mish", price: 3, image: "/images/menu/gjyveq-me-mish.webp" },
      {
        name: "Rizoto (Oriz) me mish te bardh",
        price: 3.5,
        image: "/images/menu/rizoto-me-mish-te-bardhe.webp",
      },
    ],
  },
  {
    id: "pastat",
    name: "Pastat",
    icon: "pasta",
    dishes: [
      {
        name: "Makarona Boloneze",
        description: "sosë domate, mishë i bluar",
        price: 3.5,
        image: "/images/menu/makarona-boloneze.webp",
      },
      {
        name: "Makarona Napoli",
        description: "sosë domate",
        price: 3,
        image: "/images/menu/makarona-napoli.webp",
      },
      {
        name: "Makarona Karbonara",
        description: "sosë bardh, proshut, vezë",
        price: 3.5,
        image: "/images/menu/makarona-karbonara.webp",
      },
      { name: "Makarona Tavë", price: 4, image: "/images/menu/makarona-tave.webp" },
    ],
  },
  {
    id: "skara",
    name: "Nga Skara",
    icon: "flame",
    dishes: [
      { name: "Pomfrit", price: 1.5, image: "/images/menu/pomfrit.webp" },
      { name: "Omlet", price: 2.5, image: "/images/menu/omlet.webp" },
      { name: "Pulë 1/2", price: 4 },
      { name: "Pulë me sos", price: 7, image: "/images/menu/pule-me-sos.webp" },
      { name: "Hamburger", price: 1.5, image: "/images/menu/hamburger.webp" },
      { name: "Hamburger me vezë", price: 2, image: "/images/menu/hamburger-me-veze.webp" },
      {
        name: "Kombinim nga skara",
        price: { from: 5, to: 7.5 },
        image: "/images/menu/kombinim-nga-skara.webp",
      },
      { name: "Qebapa (5 copë)", price: 3.5, image: "/images/menu/qebapa-5-cope.webp" },
      { name: "Qebapa (7 copë)", price: 4, image: "/images/menu/qebapa-7-cope.webp" },
      { name: "Qebapa (10 copë)", price: 4.5, image: "/images/menu/qebapa-10-cope.webp" },
      {
        name: "Mish i bardhë me oriz",
        price: 4.5,
        image: "/images/menu/mish-i-bardhe-me-oriz.webp",
      },
      { name: "Shnicell", price: 4.5, image: "/images/menu/shnicell.webp" },
      {
        name: "Mish i bardhë",
        description: "me sos të kerpudhave dhe perime",
        price: 4.5,
        image: "/images/menu/mish-i-bardhe-me-perime.webp",
      },
      {
        name: "Suxhuk shtëpiak nga skara",
        price: 3.5,
        image: "/images/menu/suxhuk-shtepiak.webp",
      },
      { name: "Pleskavicë", price: 3, image: "/images/menu/pleskavice.webp" },
      { name: "Pleskavicë sharri", price: 4.5, image: "/images/menu/pleskavice-sharri.webp" },
      { name: "Mish viçi", price: 8, image: "/images/menu/mish-vici.webp" },
      {
        name: "Ramstek me sosë Kërpudhav",
        price: 9,
        image: "/images/menu/ramstek-me-sose.webp",
      },
      { name: "Biftek me sosë Kërpudhav", price: 15, image: "/images/menu/biftek-me-sose.webp" },
      {
        name: "Meny VPD",
        description: "Biftek, supë pule, sallatë, perime, sos VPD, pomfrit",
        price: 15,
      },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    icon: "pizza",
    dishes: [
      {
        name: "Pizza MARGARITA",
        description: "me sosë dhe kaqkavall",
        price: { medium: 2.5, large: 4 },
        image: "/images/menu/pizza-margarita.webp",
      },
      {
        name: "Pizza Proshut, Këpurdh",
        description: "me sosë, kaqkavall, proshut dhe këpurdh",
        price: { medium: 3, large: 4 },
        image: "/images/menu/pizza-proshute-kerpudha.webp",
      },
      {
        name: "Pizza PROSHUTË",
        description: "sosë, kaqkavall dhe proshutë",
        price: { medium: 3, large: 4 },
        image: "/images/menu/pizza-proshute.webp",
      },
      {
        name: "Pizza TONO",
        description: "sosë, kaqkavall, mishë peshku me vezë në mes",
        price: { medium: 3.5, large: 4.5 },
        image: "/images/menu/pizza-tono.webp",
      },
      {
        name: "Pizza Këpurdh",
        description: "sosë, domate, kaqkavall, kërpudha",
        price: { medium: 3, large: 4 },
        image: "/images/menu/pizza-kerpudha.webp",
      },
      {
        name: "Pizza Vegjetariane",
        description: "sosë, domate, kaqkavall, perime të freskta",
        price: { medium: 3, large: 4 },
        image: "/images/menu/pizza-me-perime.webp",
      },
      {
        name: "Pizza Katër Stinor",
        description: "sosë, domate, kaqkavall, 4 mbushje të ndryshme",
        price: { medium: 3.5, large: 4.5 },
        image: "/images/menu/pizza-kater-stinet.webp",
      },
      {
        name: "Pizza Shtëpiake",
        description: "me të gjitha sipas porosisë",
        price: { medium: 3.5, large: 4.5 },
        image: "/images/menu/pizza-shtepiake.webp",
      },
      { name: "Samun me Proshut", price: 3, image: "/images/menu/samun-me-proshute.webp" },
      { name: "Samun me Suxhuk", price: 3, image: "/images/menu/samun-me-suxhuk.webp" },
    ],
  },
  {
    id: "embelsira",
    name: "Ëmbëlsira",
    icon: "cake",
    dishes: [
      { name: "Tortë Frutamali", price: 2, image: "/images/menu/torte-frutamali.webp" },
      { name: "Tortë Rafaello", price: 2, image: "/images/menu/torte-rafaello.webp" },
      { name: "Tortë Qokollatë", price: 2, image: "/images/menu/torte-qokollate.webp" },
      { name: "Trileqe", price: 2, image: "/images/menu/trileqe.webp" },
      { name: "Tiramisu", price: 2, image: "/images/menu/tiramisu.webp" },
      { name: "Lotus", price: 2, image: "/images/menu/lotus.webp" },
      { name: "Sheqerpare", price: 1.5, image: "/images/menu/sheqerpare.webp" },
      { name: "Bombica", price: 0.5, image: "/images/menu/bombica.webp" },
      { name: "Kifle me nutella", price: 0.5, image: "/images/menu/kifle-me-nutella.webp" },
      { name: "Kifle me djathë", price: 0.5 },
    ],
  },
  {
    id: "pije-te-ftohta",
    name: "Pije të ftohta",
    icon: "glass",
    dishes: [
      { name: "Ujë natyral 0.33ml", price: 0.8 },
      { name: "Ujë natyral 0.75ml", price: 1.5},
      { name: "Ujë mineral 0.25ml", price: 1},
      { name: "Ujë me limon 0.5ml", price: 1},
      { name: "Coca-Cola", price: 1.5 },
      { name: "Fanta", price: 1.5 },
      { name: "Sprite", price: 1.5 },
      { name: "Sola Ice Tea", price: 1.5 },
      { name: "Golden Eagle", price: 1.5 },
      { name: "Sola multivitamin", price: 1.5 },
      { name: "Red Bull", price: 2},
      { name: "Lemon Soda", price: 1.5},
      { name: "Schwepss", price: 1.5 },
      { name: "Leng Natural", price: 1.5 },
      { name: "Laqin", price: 0.7 },
      { name: "Lasko Malt 0% (Pa Alkool)", price: 1.5 },
    ],
  },
  {
    id: "pije-te-ngrohta",
    name: "Pije të ngrohta",
    icon: "cup",
    note: "Deri në orën 08:00, të gjitha kafetë janë 0,50 €.",
    dishes: [
      { name: "Makiato e vogël", price: 1 },
      { name: "Makiato e madhe", price: 1 },
      { name: "Espresso", price: 1 },
      { name: "Çaj", price: 0.7 },
      { name: "Bambi", price: 1 },
      { name: "Cappuccino", price: 1 },
      { name: "Pa Plum", price: 1 },
      { name: "Nes Vanille", price: 1 },
      { name: "Nes Classic", price: 1 },
      { name: "Nes Kafe 3N1", price: 0.7 },
      { name: "Amerikane", price: 1 },
    ],
  },
];
