/*
  VPD Restaurant: menyja / menu data
  ------------------------------------------------------------------
  This is the only file you need to edit to change the menu.

  - Dish photos go in     public/images/menu/
  - "icon" picks the drawing on the category card: bread, salad, cloche,
    cake or glass. Add new drawings in components/CategoryEmblem.tsx
  - "details" is optional. Each line appears on the dish page.
  - A dish without a photo shows a branded placeholder.
*/

export interface Dish {
  name: string;
  description?: string;
  price: number;
  image?: string;
  details?: Record<string, string>;
}

export type CategoryIcon = "bread" | "salad" | "cloche" | "cake" | "glass";

export interface Category {
  /** Used in links and must be unique, e.g. "sallata". */
  id: string;
  name: string;
  icon: CategoryIcon;
  dishes: Dish[];
}

export const footerNote =
  "Çmimet përfshijnë TVSH-në. Ju lutemi njoftoni kamarierin për çdo alergji.";

/** 3.5 → "3,50 €" */
export function formatPrice(price: number): string {
  return `${price.toFixed(2).replace(".", ",")} €`;
}

export const menu: Category[] = [
  {
    id: "antipasta",
    name: "Antipasta",
    icon: "bread",
    dishes: [
      {
        name: "Bruschetta",
        description: "Bukë e thekur me domate, hudhër, borzilok të freskët dhe vaj ulliri.",
        price: 3.5,
        image: "/images/menu/bruschetta.webp",
        details: {
          Përbërësit: "Bukë, domate, hudhër, borzilok, vaj ulliri",
          Porcioni: "4 copë",
          Alergjenët: "Gluten",
        },
      },
      {
        name: "Supa e Ditës",
        description: "Pyesni kamarierin për supën e sotme të shtëpisë.",
        price: 3,
        image: "/images/menu/supa.webp",
      },
    ],
  },
  {
    id: "sallata",
    name: "Sallata",
    icon: "salad",
    dishes: [
      {
        name: "Sallatë Cezar",
        description: "Marule, pulë e pjekur në skarë, parmixhan, krutona dhe salcë Cezar.",
        price: 6.5,
        image: "/images/menu/cezar.webp",
        details: {
          Përbërësit: "Marule, pulë, parmixhan, krutona, salcë Cezar",
          Gramazhi: "300 g",
          Alergjenët: "Gluten, qumësht, vezë, peshk",
        },
      },
      {
        name: "Sallatë Greke",
        description: "Domate, kastravec, qepë e kuqe, ullinj dhe djathë i bardhë.",
        price: 5,
        image: "/images/menu/greke.webp",
      },
    ],
  },
  {
    id: "pjata-kryesore",
    name: "Pjata Kryesore",
    icon: "cloche",
    dishes: [
      {
        name: "Biftek Viçi",
        description: "Mish viçi në skarë me perime stinore dhe salcë piperi.",
        price: 15,
        image: "/images/menu/biftek.webp",
        details: {
          Gramazhi: "300 g",
          Garnitura: "Perime stinore",
          Gatimi: "Sipas dëshirës suaj",
        },
      },
      {
        name: "Pulë në Skarë",
        description: "Gjoks pule i marinuar me patate të skuqura dhe sallatë.",
        price: 8.5,
      },
      {
        name: "Pasta Karbonara",
        description: "Shpageta, pançeta, vezë, parmixhan dhe piper i zi.",
        price: 7.5,
        details: { Gramazhi: "350 g", Alergjenët: "Gluten, qumësht, vezë" },
      },
    ],
  },
  {
    id: "embelsira",
    name: "Ëmbëlsira",
    icon: "cake",
    dishes: [
      {
        name: "Tiramisu",
        description: "Biskota të njomura në kafe me krem maskarpone.",
        price: 3.5,
        image: "/images/menu/tiramisu.webp",
        details: { Alergjenët: "Gluten, qumësht, vezë" },
      },
    ],
  },
  {
    id: "pije",
    name: "Pije",
    icon: "glass",
    dishes: [
      { name: "Ekspres", price: 1 },
      {
        name: "Lëng Portokalli i Freskët",
        description: "I shtrydhur në çast.",
        price: 2.5,
      },
    ],
  },
];
