export function thermalHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Térmica Market` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Térmica Market` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
