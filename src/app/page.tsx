import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://futuremindsai.com",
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
