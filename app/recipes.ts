// データ本体は recipes.json にあります。ここでは形だけを定義します。
export type Ingredient = { name: string; amount: string };
export type Recipe = {
  id: string;
  title: string;
  description?: string;
  ingredients: Ingredient[];
  steps: string[];
  en?: { title: string; description?: string; ingredients: Ingredient[]; steps: string[] };
  image?: { src: string; altJa?: string; altEn?: string };
};
