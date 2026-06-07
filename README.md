```sh
bun i

bun wrangler d1 migrations apply expo-server-deps-leak --local

bun expo prebuild

cd android && ./gradlew assembleRelease
```

```sh
> Task :app:createBundleReleaseJsAndAssets
Android Bundling failed 42722ms node_modules\expo-router\entry.js (1725 modules)
Error: Unable to resolve module node:fs from C:\...\src\database\index.local.ts: node:fs could not be found within the project or in these directories:
  node_modules
> 1 | import { globSync } from "node:fs";
    |                           ^
  2 | import { join } from "node:path";
  3 | import { drizzle } from "drizzle-orm/node-sqlite";
  4 | import * as schema from "./schema";

Import stack:

 src\database\index.local.ts
 | import "node:fs"

 src\router\category\index.ts
 | import "~/database"

 src\router\index.ts
 | import "./category"

 src\api\rpc.ts
 | import "~/router"

 src\pages\categories\[slug].tsx
 | import "~/api/rpc"

 src\pages (require.context)


> Task :app:createBundleReleaseJsAndAssets FAILED
```
