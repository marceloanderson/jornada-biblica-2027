import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { siteConfig } from "@/config/siteConfig";
import { Route as IndexRoute } from "@/routes/index";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("configures absolute URLs for Open Graph share image and URL", () => {
    expect(siteConfig.url).toMatch(/^https:\/\//);

    type HeadFn = NonNullable<typeof IndexRoute.options.head>;
    type HeadContext = Parameters<HeadFn>[0];

    const head =
      typeof IndexRoute.options.head === "function"
        ? IndexRoute.options.head({} as HeadContext)
        : IndexRoute.options.head;

    const meta = head?.meta ?? [];

    const ogImage = meta.find((m) => "property" in m && m.property === "og:image") as
      { property: string; content: string } | undefined;
    expect(ogImage).toBeDefined();
    expect(ogImage?.content).toBe("https://jornada-biblica-2027.vercel.app/share-image.jpg");

    const ogUrl = meta.find((m) => "property" in m && m.property === "og:url") as
      { property: string; content: string } | undefined;
    expect(ogUrl).toBeDefined();
    expect(ogUrl?.content).toBe("https://jornada-biblica-2027.vercel.app");

    const ogWidth = meta.find((m) => "property" in m && m.property === "og:image:width") as
      { property: string; content: string } | undefined;
    expect(ogWidth?.content).toBe("1254");

    const ogHeight = meta.find((m) => "property" in m && m.property === "og:image:height") as
      { property: string; content: string } | undefined;
    expect(ogHeight?.content).toBe("1254");

    const twitterImage = meta.find((m) => "name" in m && m.name === "twitter:image") as
      { name: string; content: string } | undefined;
    expect(twitterImage?.content).toBe("https://jornada-biblica-2027.vercel.app/share-image.jpg");
  });
});
