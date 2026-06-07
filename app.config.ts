import type { ConfigContext, ExpoConfig } from "expo/config";
import packageJson from "./package.json" with { type: "json" };

export default ({ config }: ConfigContext): ExpoConfig => {
  const nativeVersion = 1;

  return {
    ...config,

    // Identity
    name: "Expo Server Deps Leak",
    slug: "expo-server-deps-leak",
    scheme: "expo-server-deps-leak",

    // Versioning
    version: packageJson.version,
    runtimeVersion: String(nativeVersion),

    // Platforms
    platforms: ["web", "android"],
    web: {
      bundler: "metro",
      output: "static",
    },
    android: {
      package: "com.exposerverdepsleak",
      versionCode: nativeVersion,
      permissions: [],
    },

    // Plugins
    plugins: [
      [
        "expo-router",
        {
          root: "src/pages",
          sitemap: false,
          asyncRoutes: true,
          unstable_useServerDataLoaders: true,
        },
      ],
    ],
  };
};
