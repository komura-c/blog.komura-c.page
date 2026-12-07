// Shared-element morphs for ClientRouter navigations.
//
// Elements that can morph carry data-vt-name; list items that link somewhere (a post card, a tag
// in the tag list) are marked data-vt-group. Names are applied only for the navigation at hand:
// the group on the old page that links to the destination, the group on the new page that links
// back to where we came from, and the matching elements on the other page. Static
// transition:name on every card would instead give each card on the list its own group, and the
// cards that were not clicked would fade in place while the rest of the page slides away.

function toIdent(name: string) {
  return name.replace(/[^a-zA-Z0-9-]/g, (c) => `_${c.codePointAt(0)!.toString(16)}_`);
}

function groupsLinkingTo(doc: Document, target: URL, base: URL) {
  return [...doc.querySelectorAll<HTMLElement>("[data-vt-group]")].filter((group) => {
    const links = group.matches("a[href]") ? [group] : [...group.querySelectorAll("a[href]")];
    return links.some((a) => new URL(a.getAttribute("href")!, base).pathname === target.pathname);
  });
}

function applyNames(elements: Iterable<HTMLElement>) {
  const names = new Set<string>();
  for (const el of elements) {
    const vtName = el.dataset.vtName!;
    el.style.viewTransitionName = toIdent(vtName);
    names.add(vtName);
  }
  return names;
}

function namedIn(group: HTMLElement) {
  const inner = [...group.querySelectorAll<HTMLElement>("[data-vt-name]")];
  return group.dataset.vtName ? [group, ...inner] : inner;
}

function pair(oldDoc: Document, newDoc: Document, from: URL, to: URL) {
  // Names left over from the previous navigation would morph unrelated elements.
  oldDoc.querySelectorAll<HTMLElement>("[data-vt-name]").forEach((el) => (el.style.viewTransitionName = ""));

  const oldNames = applyNames(groupsLinkingTo(oldDoc, to, from).flatMap(namedIn));
  const newNames = applyNames(groupsLinkingTo(newDoc, from, to).flatMap(namedIn));

  // The other side of each pair is the matching element on the opposite page.
  const pick = (doc: Document, names: Set<string>) =>
    [...doc.querySelectorAll<HTMLElement>("[data-vt-name]")].filter(
      (el) => names.has(el.dataset.vtName!) && !el.style.viewTransitionName,
    );
  applyNames(pick(newDoc, oldNames));
  applyNames(pick(oldDoc, newNames));
}

document.addEventListener("astro:before-preparation", (event) => {
  const load = event.loader;
  // The old page is captured when the view transition starts, after the new page has loaded
  // but before astro:before-swap, so both pages are named here.
  event.loader = async () => {
    await load();
    if (event.newDocument) pair(document, event.newDocument, event.from, event.to);
  };
});
