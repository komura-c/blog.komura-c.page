// A minimal slice of hast: the `hast` types are not a direct dependency of this project.
interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
}

// Opens links to other sites from Markdown posts in a new tab, and says so to screen readers as the
// rest of the site's new-tab links do.
export default function rehypeExternalLinks() {
  return (tree: HastNode) => {
    const walk = (node: HastNode) => {
      const href = node.properties?.href;
      if (node.tagName === "a" && typeof href === "string" && /^https?:\/\//.test(href)) {
        node.properties!.target = "_blank";
        node.properties!.rel = ["noopener"];
        node.children = [
          ...(node.children ?? []),
          {
            type: "element",
            tagName: "span",
            // Kept out of the search index, which would otherwise show it in result excerpts.
            properties: { className: ["visually-hidden"], dataPagefindIgnore: "" },
            children: [{ type: "text", value: "（新しいタブで開く）" }],
          },
        ];
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
