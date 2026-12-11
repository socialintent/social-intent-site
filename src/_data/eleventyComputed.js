// Gives every page a `root` prefix ("" at the top level, "../" one folder down)
// so links and assets work wherever the site is hosted, including sub-paths.
// A URL ending in "/" (such as /cy/) is itself a folder, so it counts as one level down.
export default {
  root: (data) => {
    const url = data.page && data.page.url ? data.page.url : "/";
    const parts = url.split("/").filter(Boolean);
    const depth = url.endsWith("/") ? parts.length : parts.length - 1;
    return depth > 0 ? "../".repeat(depth) : "";
  },
};
