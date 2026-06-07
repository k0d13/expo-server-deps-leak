import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/sqlite-proxy";
import * as schema from "./schema";

declare global {
  namespace Cloudflare {
    interface Env {
      CLOUDFLARE_ACCOUNT_ID: string;
      CLOUDFLARE_API_TOKEN: string;
      CLOUDFLARE_D1_DATABASE_ID: string;
    }
  }
}

export const db = drizzle(
  async (sql, params, method) => {
    const url = `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/d1/database/${env.CLOUDFLARE_D1_DATABASE_ID}/raw`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.CLOUDFLARE_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sql, params }),
    });

    if (!res.ok) {
      throw new Error(`D1 error: ${res.status} ${await res.text()}`);
    }
    const json = (await res.json()) as {
      result: Array<{ results: { columns: string[]; rows: unknown[][] }; success: boolean }>;
      success: boolean;
      errors: Array<{ message: string }>;
    };
    if (!json.success) {
      throw new Error(`D1 query failed: ${json.errors.map((e) => e.message).join(", ")}`);
    }
    const { rows } = json.result[0]!.results;
    return { rows: method === "get" ? (rows[0] ?? []) : rows };
  },
  { schema },
);
