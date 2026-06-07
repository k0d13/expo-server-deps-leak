import { useLoaderData } from "expo-router";
import { createStaticLoader } from "expo-server";
import { rpc } from '~/api/rpc';
import { Text } from "react-native";

export async function generateStaticParams() {
  const categories = await rpc.category.list({});
  return categories.map(({ slug }) => ({ slug }));
}

export const loader = createStaticLoader(async ({ slug }) => {
  if (slug === "[slug]" || typeof slug !== "string") return null;
  const category = await rpc.category.get({ slug });
  if (!category) return null;
  return category;
});

export default function GameScreen() {
  const category = useLoaderData<typeof loader>();
  return <Text>{category ? category.name : "Not found"}</Text>;
}
