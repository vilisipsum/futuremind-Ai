"use client";

import { useEffect } from "react";
import { AGRA_LOCALITIES, SITE_CONFIG } from "@/lib/config";

interface ModelContextLike {
  registerTool?: (
    tool: {
      name: string;
      title?: string;
      description: string;
      inputSchema: Record<string, unknown>;
      annotations?: Record<string, boolean>;
      execute: (input: Record<string, unknown>) => Promise<unknown>;
    },
    options?: { signal?: AbortSignal }
  ) => Promise<void> | void;
}

export function WebMcpRegistration() {
  useEffect(() => {
    const doc = document as Document & { modelContext?: ModelContextLike };
    const nav = navigator as Navigator & { modelContext?: ModelContextLike };
    const mc = doc.modelContext ?? nav.modelContext;
    if (!mc?.registerTool) return;

    const controller = new AbortController();

    try {
      mc.registerTool(
        {
          name: "get_agra_tuition_programs",
          title: "Get FutureMinds AI Agra Tuition Programs",
          description:
            "Returns FutureMinds AI 1-on-1 in-home AI, Python, and coding tuition plans, pricing in INR, and Agra neighborhoods served.",
          inputSchema: {
            type: "object",
            properties: {
              locality: {
                type: "string",
                description: "Optional Agra locality name (e.g., Civil Lines, Dayalbagh, Tajganj)",
              },
            },
          },
          annotations: { readOnlyHint: true },
          async execute(input) {
            const loc = typeof input?.locality === "string" ? input.locality.toLowerCase() : "";
            const matching = loc
              ? AGRA_LOCALITIES.filter(
                  (l) => l.name.toLowerCase().includes(loc) || l.slug.includes(loc)
                )
              : AGRA_LOCALITIES;

            return {
              content: [
                {
                  type: "text",
                  text: JSON.stringify({
                    brand: SITE_CONFIG.name,
                    city: "Agra, Uttar Pradesh, India",
                    phone: SITE_CONFIG.displayPhone,
                    website: SITE_CONFIG.siteUrl,
                    offers: [
                      { name: "Free 60-Min In-Home Discovery Class", priceINR: 0 },
                      { name: "3-Class In-Home Starter Pack", priceINR: 999 },
                      { name: "2-Week December Winter AI Bootcamp", priceINR: 4999 },
                      { name: "VIP In-Home 1-to-1 (Quarterly)", priceINRMonthly: 5949 },
                      { name: "Boutique Sibling Cohort (Quarterly)", priceINRMonthly: 3399 },
                    ],
                    localities: matching,
                  }),
                },
              ],
            };
          },
        },
        { signal: controller.signal }
      );
    } catch {
      // Progressive enhancement only; ignore unsupported host contexts
    }

    return () => {
      controller.abort();
    };
  }, []);

  return null;
}
