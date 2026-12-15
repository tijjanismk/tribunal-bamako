import { NewsManager } from "@/components/NewsManager";
export const metadata = {
  title: "Gestion des publications",
  robots: { index: false, follow: false },
};
export default function Gestion() {
  return <NewsManager />;
}
