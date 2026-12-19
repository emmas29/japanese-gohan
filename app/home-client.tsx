"use client";

import { useMemo, useState } from "react";
import type { Recipe } from "./recipes";

const normalise = (value: string) => value.toLowerCase().replace(/醤油|おしょうゆ/g, "しょうゆ").replace(/[\s　・、,，()（）]/g, "");

function RecipeDetail({ recipe, onBack }: { recipe: Recipe; onBack: () => void }) {
  return <main className="page-shell"><header className="site-header detail-header"><button className="back-button top-back-button" onClick={onBack} aria-label="戻る"><span aria-hidden="true">←</span> 戻る</button><p className="eyebrow">KON-CHAN&apos;S RECIPE BOOK</p><h1>こんちゃんレシピ集</h1></header><article className="recipe-detail"><p className="recipe-kicker">RECIPE</p><h2>{recipe.title}</h2><section aria-labelledby="ingredients-heading"><h3 id="ingredients-heading">材料</h3><ul className="ingredients-list">{recipe.ingredients.map((ingredient, index) => <li key={`${ingredient.name}-${ingredient.amount}-${index}`}><span>{ingredient.name}</span><span>{ingredient.amount}</span></li>)}</ul></section><section aria-labelledby="steps-heading"><h3 id="steps-heading">作り方</h3><ol className="steps-list">{recipe.steps.map((step, index) => <li key={`${step}-${index}`}>{step}</li>)}</ol></section><button className="back-button bottom-back-button" onClick={onBack}><span aria-hidden="true">←</span> 戻る</button></article></main>;
}

export default function HomeClient({ initialRecipes }: { initialRecipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const filteredRecipes = useMemo(() => {
    const keyword = normalise(query);
    if (!keyword) return initialRecipes;
    return initialRecipes.filter((recipe) => recipe.ingredients.some((ingredient) => normalise(ingredient.name).includes(keyword)));
  }, [initialRecipes, query]);
  if (selectedRecipe) return <RecipeDetail recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />;
  return <main className="page-shell"><header className="site-header"><p className="eyebrow">KON-CHAN&apos;S RECIPE BOOK</p><h1>こんちゃんレシピ集</h1><p className="intro">今日のごはん、なににしよう。</p></header><section className="search-panel" aria-label="材料からレシピを探す"><label htmlFor="ingredient-search">材料から探す</label><div className="search-input-wrap"><span aria-hidden="true">⌕</span><input id="ingredient-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="例：しょうゆ、ピーマン" type="search" />{query && <button onClick={() => setQuery("")} aria-label="検索をクリア">×</button>}</div><p>材料名だけで検索できます</p></section><section className="recipe-list" aria-live="polite"><div className="list-heading"><div><h2>{query ? `「${query}」の検索結果` : "レシピ一覧"}</h2><span>{filteredRecipes.length}品</span></div></div>{filteredRecipes.length ? <div className="recipe-cards">{filteredRecipes.map((recipe) => <button className="recipe-card" key={recipe.id} onClick={() => setSelectedRecipe(recipe)}><span className="card-text"><strong>{recipe.title}</strong><small>{recipe.ingredients.slice(0, 3).map((item) => item.name).join(" ・ ")}</small></span><span className="card-arrow" aria-hidden="true">›</span></button>)}</div> : <div className="empty-state"><p>この材料を使うレシピは、まだありません。</p><span>別の材料名でも探してみてください。</span></div>}</section></main>;
}
