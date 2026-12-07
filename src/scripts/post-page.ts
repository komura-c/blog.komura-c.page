// Post page helpers: the back-to-top button and the image viewer. Listeners on window are
// dropped before ClientRouter swaps the page, so they do not pile up across navigations.

function setUpBackToTop(signal: AbortSignal) {
  const button = document.querySelector<HTMLButtonElement>(".back-to-top");
  if (!button) return;

  let queued = false;
  const update = () => {
    queued = false;
    button.classList.toggle("is-visible", scrollY > innerHeight * 1.5);
  };
  addEventListener(
    "scroll",
    () => {
      if (!queued) requestAnimationFrame(update);
      queued = true;
    },
    { passive: true, signal },
  );
  update();

  button.addEventListener("click", () => {
    // Keyboard users continue from the title rather than from the bottom of the page. Focus
    // moves first: moving it during a smooth scroll stops the scroll part way.
    document.querySelector<HTMLElement>(".article-title")?.focus({ preventScroll: true });
    // Smooth or not follows scroll-behavior in global.scss, which honours reduced motion.
    scrollTo({ top: 0 });
  });
}

function setUpImageViewer() {
  const viewer = document.querySelector<HTMLDialogElement>(".image-viewer");
  const viewerImage = viewer?.querySelector("img");
  if (!viewer || !viewerImage) return;

  // Link card thumbnails are part of a link, so only images in the post itself zoom.
  const makeZoomable = (img: HTMLImageElement) => {
    // Nothing to gain when the image is already shown at its full size.
    if (img.naturalWidth <= img.clientWidth) return;
    const open = () => {
      viewerImage.src = img.currentSrc || img.src;
      viewerImage.alt = img.alt;
      viewer.showModal();
    };
    img.classList.add("is-zoomable");
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", `${img.alt || "画像"}を拡大して表示`);
    img.addEventListener("click", open);
    img.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  };

  // Link card thumbnails are part of a link, so only images in the post itself zoom.
  document.querySelectorAll<HTMLImageElement>(".prose img:not([class^='remark-link-card'])").forEach((img) => {
    if (img.complete) makeZoomable(img);
    else img.addEventListener("load", () => makeZoomable(img), { once: true });
  });

  // Any click closes it, the image included: there is nothing inside to interact with.
  viewer.addEventListener("click", () => viewer.close());
}

let controller: AbortController | undefined;

document.addEventListener("astro:page-load", () => {
  controller = new AbortController();
  setUpBackToTop(controller.signal);
  setUpImageViewer();
});
document.addEventListener("astro:before-swap", () => controller?.abort());
