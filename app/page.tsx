import { MenuView } from "@/components/MenuView";
import { menu } from "@/data/menu";

export default function HomePage() {
  return <MenuView key="all" menu={menu} />;
}
