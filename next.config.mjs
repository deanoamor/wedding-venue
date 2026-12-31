// PAGES=1 npm run build  -> situs statis di folder out/ untuk GitHub Pages.
const base = process.env.PAGES ? "/wedding-venue" : "";

export default {
  env: { NEXT_PUBLIC_BASE: base },
  ...(base && { output: "export", basePath: base }),
};
