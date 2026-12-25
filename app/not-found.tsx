import Link from "next/link";
import { BackIcon } from "@/components/BackIcon";

export default function NotFound() {
  return (
    <main className="not-found">
      <p>Kjo faqe nuk u gjet.</p>
      <Link href="/" className="back-button">
        <BackIcon />
        Kthehu te menyja
      </Link>
    </main>
  );
}
