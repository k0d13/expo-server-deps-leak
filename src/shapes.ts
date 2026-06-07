import { z } from "zod";

export const Slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

export const Category = z.object({
  id: z.string(),
  name: z.string().min(1),
  slug: Slug,
});
export type Category = z.infer<typeof Category>;
