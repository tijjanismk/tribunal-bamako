import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminAvailable } from "@/lib/keystatic";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

export default function KeystaticLayout() {
  if (!adminAvailable()) notFound();
  return <KeystaticApp />;
}
