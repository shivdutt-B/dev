import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shivdutt Bhadakwad",
    short_name: "Shivdutt B",
    description:
      "Full stack developer and DevOps engineer building deployment platforms, monitoring tools, and scalable web applications.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f4f3",
    theme_color: "#f5f4f3",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
