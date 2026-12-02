import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.futuremindsai.online",
  },
};

export default function Home() {
  return (
    <>
      <JsonLd />
      <HomeClient />
    </>
  );
}
