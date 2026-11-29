// The ImerTek website. Nunjucks templates in src/, built to _site/, deployed by
// .github/workflows/deploy.yml. No client-side JavaScript and no third-party requests:
// the fonts are copied out of node_modules and served from this site.

const fonts = {
  "node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2":
    "assets/fonts/bricolage-grotesque.woff2",
  "node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal.woff2":
    "assets/fonts/atkinson-400.woff2",
  "node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-italic.woff2":
    "assets/fonts/atkinson-400-italic.woff2",
  "node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal.woff2":
    "assets/fonts/atkinson-700.woff2",
  "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2":
    "assets/fonts/plex-mono-400.woff2",
  "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2":
    "assets/fonts/plex-mono-500.woff2"
};

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy(fonts);
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // "2026-11-29" -> "November 29, 2026", without depending on the build machine's locale.
  eleventyConfig.addFilter("longDate", (iso) => {
    const [y, m, d] = String(iso).split("-").map(Number);
    const months = ["January", "February", "March", "April", "May", "June", "July",
      "August", "September", "October", "November", "December"];
    return `${months[m - 1]} ${d}, ${y}`;
  });

  return {
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" }
  };
};
