"use client";

import { useEffect, useMemo, useState } from "react";
import type { Recipe } from "./recipes";

type Language = "ja" | "en";
const logo = import.meta.env.BASE_URL + "gohan-logo.jpg";
const normalise = (value: string) => value.toLowerCase().replace(/醤油|おしょうゆ/g, "しょうゆ").replace(/[\s　・、,，()（）]/g, "");

function LanguageSwitch({ language, onChange }: { language: Language; onChange: (language: Language) => void }) {
  return <div className="language-switch" role="group" aria-label="Language / 言語">
    <button type="button" aria-pressed={language === "ja"} onClick={() => onChange("ja")}>日本語</button>
    <button type="button" aria-pressed={language === "en"} onClick={() => onChange("en")}>English</button>
  </div>;
}

function RecipeDetail({ recipe, language, onLanguageChange, onBack }: { recipe: Recipe; language: Language; onLanguageChange: (language: Language) => void; onBack: () => void }) {
  const en = language === "en";
  const translation = recipe.en;
  const photoSrc = recipe.image?.src && `${import.meta.env.BASE_URL}${recipe.image.src.replace(/^\/+/, "")}`;
  return <main className="page-shell">
    <header className="site-header detail-header">
      <button className="back-button top-back-button" onClick={onBack} aria-label={en ? "Back" : "戻る"}><span aria-hidden="true">←</span> {en ? "Back" : "戻る"}</button>
      <LanguageSwitch language={language} onChange={onLanguageChange} />
      <p className="eyebrow">KON-CHAN&apos;S RECIPE BOOK</p><h1>{en ? "Kon-chan's Recipe Book" : "こんちゃんレシピ集"}</h1>
    </header>
    <article className="recipe-detail">
      <p className="recipe-kicker">RECIPE</p><h2>{en ? translation?.title ?? recipe.title : recipe.title}</h2>
      {photoSrc && <img className="recipe-photo" src={photoSrc} alt={en ? recipe.image?.altEn ?? translation?.title ?? recipe.title : recipe.image?.altJa ?? recipe.title} />}
      {(en ? translation?.description ?? recipe.description : recipe.description) && <p className="recipe-note">{en ? translation?.description ?? recipe.description : recipe.description}</p>}
      <section aria-labelledby="ingredients-heading"><h3 id="ingredients-heading">{en ? "Ingredients" : "材料"}</h3><ul className="ingredients-list">{recipe.ingredients.map((ingredient, index) => <li key={index}><span>{en ? translation?.ingredients[index]?.name ?? ingredient.name : ingredient.name}</span><span>{en ? translation?.ingredients[index]?.amount ?? ingredient.amount : ingredient.amount}</span></li>)}</ul></section>
      <section aria-labelledby="steps-heading"><h3 id="steps-heading">{en ? "Instructions" : "作り方"}</h3><ol className="steps-list">{recipe.steps.map((step, index) => <li key={index}>{en ? translation?.steps[index] ?? step : step}</li>)}</ol></section>
      <button className="back-button bottom-back-button" onClick={onBack}><span aria-hidden="true">←</span> {en ? "Back" : "戻る"}</button>
    </article>
  </main>;
}

export default function HomeClient({ initialRecipes }: { initialRecipes: Recipe[] }) {
  const [language, setLanguage] = useState<Language>("ja");
  const [query, setQuery] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [opening, setOpening] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (!opening) return;
    const timer = window.setTimeout(() => setOpening(false), 1500);
    return () => window.clearTimeout(timer);
  }, [opening]);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const en = language === "en";
  const filteredRecipes = useMemo(() => {
    const keyword = normalise(query);
    if (!keyword) return initialRecipes;
    return initialRecipes.filter((recipe) => recipe.ingredients.some((ingredient, index) =>
      normalise(ingredient.name).includes(keyword) || normalise(recipe.en?.ingredients[index]?.name ?? "").includes(keyword)));
  }, [initialRecipes, query]);
  function goHome() {
    setSelectedRecipe(null);
    setQuery("");
    window.scrollTo(0, 0);
    setOpening(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  return <>
    <nav className="logo-bar">
      <button type="button" onClick={goHome} aria-label={en ? "Back to recipe list" : "レシピ一覧へ"}>
        <img src={logo} alt="" width="46" height="46" />
        <span>Japanese GOHAN</span>
      </button>
    </nav>
    {opening ? <div className="logo-opening" role="status" aria-label="Japanese Gohan"><img src={logo} alt="" /></div>
    : selectedRecipe ? <RecipeDetail recipe={selectedRecipe} language={language} onLanguageChange={setLanguage} onBack={() => setSelectedRecipe(null)} />
    : <main className="page-shell">
    <header className="site-header main-header">
      <LanguageSwitch language={language} onChange={setLanguage} />
      <h1 className="plate-title"><span>{en ? "What shall we" : "今日のごはん、"}</span><span>{en ? "cook today?" : "なににしよう。"}</span></h1>
    </header>
    <section className="search-panel" aria-label={en ? "Search recipes by ingredient" : "材料からレシピを探す"}><label htmlFor="ingredient-search">{en ? "Search by ingredient" : "材料から探す"}</label><div className="search-input-wrap"><span aria-hidden="true">⌕</span><input id="ingredient-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={en ? "e.g. soy sauce, eggplant" : "例：しょうゆ、ピーマン"} type="search" />{query && <button onClick={() => setQuery("")} aria-label={en ? "Clear search" : "検索をクリア"}>×</button>}</div><p>{en ? "Search using an ingredient name" : "材料名だけで検索できます"}</p></section>
    <section className="recipe-list" aria-live="polite"><div className="list-heading"><div><h2>{query ? (en ? `Results for “${query}”` : `「${query}」の検索結果`) : (en ? "Recipes" : "レシピ一覧")}</h2><span>{en ? `${filteredRecipes.length} recipes` : `${filteredRecipes.length}品`}</span></div></div>
      {filteredRecipes.length ? <div className="recipe-cards">{filteredRecipes.map((recipe, index) => <button className="recipe-card" key={recipe.id} onClick={() => setSelectedRecipe(recipe)}><span className="recipe-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="card-text"><strong>{en ? recipe.en?.title ?? recipe.title : recipe.title}</strong><small>{recipe.ingredients.slice(0, 3).map((item, index) => en ? recipe.en?.ingredients[index]?.name ?? item.name : item.name).join(" ・ ")}</small></span><span className="card-arrow" aria-hidden="true">›</span></button>)}</div> : <div className="empty-state"><p>{en ? "No recipes found for this ingredient." : "この材料を使うレシピは、まだありません。"}</p><span>{en ? "Try another ingredient." : "別の材料名でも探してみてください。"}</span></div>}
    </section>
  </main>}
  </>;
}
