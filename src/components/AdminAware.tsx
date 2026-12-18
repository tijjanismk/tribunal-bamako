"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

// L'admin Keystatic (/keystatic) partage le layout racine du site : l'en-tête
// et le pied de page s'y retirent pour lui laisser tout l'écran.
export function isAdminPath(path: string) {
  return path === "/keystatic" || path.startsWith("/keystatic/");
}

export function HiddenInAdmin({ children }: { children: ReactNode }) {
  return isAdminPath(usePathname()) ? null : children;
}
