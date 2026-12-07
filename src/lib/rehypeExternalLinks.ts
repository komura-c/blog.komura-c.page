// A minimal slice of hast: the `hast` types are not a direct dependency of this project.
interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

// Opens links to other sites from Markdown posts in a new tab.
export default function rehypeExternalLinks() {
  return (tree: HastNode) => {
    const walk = (node: HastNode) => {
      const href = node.properties?.href;
      if (node.tagName === "a" && typeof href === "string" && /^https?:\/\//.test(href)) {
        node.properties!.target = "_blank";
        node.properties!.rel = ["noopener"];
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
