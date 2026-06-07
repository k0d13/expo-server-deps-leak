import { ORPCError } from "@orpc/server";
import { eq } from "drizzle-orm";
import { db } from "~/database";
import { categories } from "~/database/schema";
import { Category } from "~/shapes";
import { base } from "../_shared";

export const categoryRouter = base.router({
  list: base
    .output(
      Category.pick({ id: true, name: true, slug: true }).array(),
    )
    .handler(async () => {
      return db
        .select({
          id: categories.id,
          name: categories.name,
          slug: categories.slug,
        })
        .from(categories)
        .orderBy(categories.name);
    }),

  get: base
    .input(Category.pick({ slug: true }))
    .output(
      Category.pick({
        id: true,
        name: true,
        slug: true,
      }),
    )
    .handler(async ({ input: { slug } }) => {
      const [category] = await db
        .select({
          id: categories.id,
          name: categories.name,
          slug: categories.slug,
        })
        .from(categories)
        .where(eq(categories.slug, slug));
      if (!category) throw new ORPCError("NOT_FOUND");
      return category;
    }),
});
