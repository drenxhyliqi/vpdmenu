import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MenuView } from "@/components/MenuView";
import { menu } from "@/data/menu";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return menu.map(({ id }) => ({ category: id }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: id } = await params;
  const category = menu.find((entry) => entry.id === id);
  return { title: category && `${category.name} | VPD Restaurant` };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: id } = await params;
  if (!menu.some((entry) => entry.id === id)) notFound();
  return <MenuView key={id} menu={menu} filterId={id} />;
}
