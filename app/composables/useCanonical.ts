/** Tells search engines the one address of a page */
export const useCanonical = (path: string) => {
  const href = `${SITE_URL}${path}`;
  useHead({
    link: [{ rel: "canonical", href }],
    meta: [{ property: "og:url", content: href }],
  });
};
