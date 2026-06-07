// Learn more https://docs.expo.io/guides/customizing-metro
require("graceful-fs").gracefulify(require("node:fs"));
const { getDefaultConfig } = require("expo/metro-config");

/** @type {import("expo/metro-config").MetroConfig} */
const config = getDefaultConfig(__dirname);

// Cloudflare Workers shim
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  "cloudflare:workers": require.resolve("./src/shims/cloudflare-workers.ts"),
};

const dbIndex = require.resolve("./src/database/index.ts");
const dbReplacement =
  // When in cloudflare worker build step, use proxy to access db for static rendering
  process.env.CI === "true"
    ? require.resolve("./src/database/index.proxy.ts")
    : require.resolve("./src/database/index.local.ts");
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const resolution = defaultResolveRequest
    ? defaultResolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);
  if (resolution.type === "sourceFile" && resolution.filePath === dbIndex)
    return { ...resolution, filePath: dbReplacement };
  return resolution;
};

// Point Metro to the custom transformer
config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve("./metro.transformer.js"),
};

module.exports = config;
