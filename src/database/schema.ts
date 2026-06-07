import * as p from "drizzle-orm/sqlite-core";

export const categories = p.snakeCase.table("categories", (p) => ({
  id: p.text().primaryKey(),
  name: p.text().notNull(),
  slug: p.text().notNull().unique(),
}));
