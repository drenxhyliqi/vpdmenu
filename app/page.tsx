import { MenuView } from "@/components/MenuView";
import { menu } from "@/data/menu";

// Rebuild daily so the year in the footer stays current.
export const revalidate = 86400;

export default function HomePage() {
  return <MenuView key="all" menu={menu} />;
}
