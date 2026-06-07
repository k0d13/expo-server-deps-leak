const { readFileSync } = require("node:fs");
const upstreamTransformer = require("@expo/metro-config/babel-transformer");

function getWranglerConfigSync() {
  const raw = readFileSync("wrangler.jsonc", "utf8");
  const stripped = raw
    .replace(/\/\/.*$/gm, "")
    .replace(/,\s+}/g, "}")
    .replace(/,\s+]/g, "]");
  return JSON.parse(stripped);
}
const wrangler = getWranglerConfigSync();

module.exports = {
  ...upstreamTransformer,
  transform: async (props) => {
    // Take the database id from wrangler config and provide it to the build step
    props.src = props.src.replaceAll(
      "env.CLOUDFLARE_D1_DATABASE_ID",
      JSON.stringify(wrangler.d1_databases[0].database_id),
    );
    return upstreamTransformer.transform(props);
  },
};
