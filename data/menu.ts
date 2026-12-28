/*
  VPD Restaurant: menyja / menu data
  ------------------------------------------------------------------
  This is the only file you need to edit to change the menu.

  - price: 3.5                      one price
  - price: { small: 3, large: 4 }   small and large (pizza)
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
  | { small: number; large: number }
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
  | "glass";

export interface Category {
  /** Used in links and must be unique, e.g. "pizza". */
  id: string;
  name: string;
  icon: CategoryIcon;
  dishes: Dish[];
}

export const footerNote = "Ju lutemi njoftoni kamarierin për çdo alergji.";

export const menu: Category[] = [
  {
    id: "supa",
    name: "Supa",
    icon: "soup",
    dishes: [
      { name: "Supë pule", price: 1.5 },
      { name: "Krem pule", price: null },
    ],
  },
  {
    id: "sallatat",
    name: "Sallatat dhe Pogaqe",
    icon: "salad",
    dishes: [
      { name: "Pogaqe", price: 0.5 },
      { name: "Speca me gjizë", price: 3 },
      { name: "Sallatë shope", price: 2 },
      { name: "Djathë 1 copë", price: 0.5 },
      { name: "Sallatë të gjelbërt", price: 2 },
      { name: "Sallat Pule", price: 4.5, image: "/images/menu/cezar.webp" },
    ],
  },
  {
    id: "gjellat",
    name: "Gjellat",
    icon: "pot",
    dishes: [
      { name: "Pasul me mish", price: 3 },
      { name: "Pasul pa mish", price: 2.5 },
      { name: "Gullash", price: 3 },
      { name: "Gjyveq me mish", price: 3 },
      { name: "Pilaf me mish te bardh", price: 3.5 },
    ],
  },
  {
    id: "pastat",
    name: "Pastat",
    icon: "pasta",
    dishes: [
      { name: "Makarona Boloneze", description: "sosë domate, mishë i bluar", price: 3.5 },
      { name: "Makarona Napoli", description: "sosë domate", price: 3 },
      { name: "Makarona Karbonara", description: "sosë bardh, proshut, vezë", price: 3.5 },
      { name: "Makarona Tavë", price: 4 },
      { name: "Shpageta Napoli", description: "sosë domate", price: 3 },
      { name: "Shpageta Boloneze", description: "sosë domate, mishë i bluar", price: 3.5 },
    ],
  },
  {
    id: "skara",
    name: "Nga Skara",
    icon: "flame",
    dishes: [
      { name: "Pomfrit", price: 1.5 },
      { name: "Omlet", price: 2.5 },
      { name: "Pulë 1/2", price: 4 },
      { name: "Pulë me sos", price: 7 },
      { name: "Hamburger", price: 1.5 },
      { name: "Hamburger me vezë", price: 2 },
      { name: "Kombinim nga skara", price: { from: 5, to: 7.5 } },
      { name: "Qebapa (5 copë)", price: 3.5 },
      { name: "Qebapa (7 copë)", price: 4 },
      { name: "Qebapa (10 copë)", price: 4.5 },
      { name: "Mish i bardhë", price: 4.5 },
      { name: "Shnicell", price: 4.5 },
      { name: "Mish i bardhë", description: "me sos të kerpudhave dhe perime", price: 4.5 },
      { name: "Suxhuk shtëpiak nga skara", price: 3.5 },
      { name: "Virshlle (4 copë)", price: null },
      { name: "Pleskavicë", price: 3 },
      { name: "Pleskavicë sharri", price: 4.5 },
      { name: "Mish viçi", price: 8 },
      { name: "Ramstek", description: "me perime", price: 9 },
      { name: "Ramstek me sosë Kërpudhav", price: 9 },
      { name: "Biftek", price: 15, image: "/images/menu/biftek.webp" },
      { name: "Biftek me sosë Kërpudhav", price: 15 },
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
        price: { small: 2.5, large: 4 },
      },
      {
        name: "Pizza Proshut, Këpurdh",
        description: "me sosë, kaqkavall, proshut dhe këpurdh",
        price: { small: 3, large: 4 },
      },
      {
        name: "Pizza PROSHUTË",
        description: "sosë, kaqkavall dhe proshutë",
        price: { small: 3, large: 4 },
      },
      {
        name: "Pizza TONO",
        description: "sosë, kaqkavall, mishë peshku me vezë në mes",
        price: { small: 3.5, large: 4.5 },
      },
      {
        name: "Pizza Këpurdh",
        description: "sosë, domate, kaqkavall, kërpudha",
        price: { small: 3, large: 4 },
      },
      {
        name: "Pizza Vegjetariane",
        description: "sosë, domate, kaqkavall, perime të freskta",
        price: { small: 3, large: 4 },
      },
      {
        name: "Pizza Katër Stinor",
        description: "sosë, domate, kaqkavall, 4 mbushje të ndryshme",
        price: { small: 3.5, large: 4.5 },
      },
      {
        name: "Pizza Shtëpiake",
        description: "me të gjitha sipas porosisë",
        price: { small: 3.5, large: 4.5 },
      },
      { name: "Pizza Familjare", price: null },
      { name: "Samun me Proshut", price: 3 },
      { name: "Samun me Suxhuk", price: 3 },
    ],
  },
  {
    id: "embelsira",
    name: "Ëmbëlsira",
    icon: "cake",
    dishes: [],
  },
];
