import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import TagFilter from "../components/TagFilter";
import Pagination from "../components/Pagination";
import type { Recipe } from "../types/Recipe";

export default function Recipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get("page") || "1");
  const tag = searchParams.get("tag") || "";

  const limit = 6;
  const tags = ["Vegetarian", "Dessert", "Seafood", "Breakfast", "Snack"];

  useEffect(() => {
    setLoading(true);
    let url = `https://dummyjson.com/recipes?limit=${limit}&skip=${
      (page - 1) * limit
    }`;
    if (tag) {
      url = `https://dummyjson.com/recipes/tag/${tag}?limit=${limit}&skip=${
        (page - 1) * limit
      }`;
    }
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.recipes);
        setTotal(data.total);
      })
      .finally(() => setLoading(false));
  }, [page, tag]);

  const handlePageChange = (p: number) => {
    setSearchParams({ page: p.toString(), tag });
  };

  const handleTagSelect = (t: string) => {
    setSearchParams({ tag: t, page: "1" });
  };

  const handleClearTag = () => {
    setSearchParams({ page: "1" });
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Recipes</h1>

      <TagFilter
        tags={tags}
        activeTag={tag}
        onSelect={handleTagSelect}
        onClear={handleClearTag}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {recipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}

      <Pagination
        total={total}
        limit={limit}
        currentPage={page}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
