// A minimal slice of mdast: the `mdast` types are not a direct dependency of this project.
interface MdastNode {
  type: string;
  value?: string;
  children?: MdastNode[];
}

// remark-link-card-plus emits each card as a raw HTML string, which rehype plugins such as
// rehypeExternalLinks never see as elements, so the card markup is amended here instead.
// Must run after remark-link-card-plus.
export default function remarkLinkCardExtras() {
  return (tree: MdastNode) => {
    for (const node of tree.children ?? []) {
      if (node.type !== "html" || !node.value?.includes("remark-link-card-plus__card")) continue;
      node.value = node.value
        // Cards sit far down long posts; their images need not hold up the first view.
        .replaceAll("<img ", '<img loading="lazy" decoding="async" ')
        .replace(/<\/a>\s*<\/div>\s*$/, '<span class="visually-hidden">（新しいタブで開く）</span></a></div>');
    }
  };
}
