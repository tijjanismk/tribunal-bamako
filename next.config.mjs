const staticExport = process.env.STATIC_EXPORT === "1";
const config = {
  ...(staticExport ? { output: "export", trailingSlash: true } : {}),
  images: { unoptimized: staticExport },
  devIndicators: false,
};
export default config;
