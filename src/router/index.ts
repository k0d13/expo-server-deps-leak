import { base } from "./_shared";
import { categoryRouter } from "./category";

export const router = base.router({
  category: categoryRouter,
});
