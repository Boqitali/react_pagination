import type { Recipe } from "../types/Recipe";

type Props = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: Props) {
  return (
    <div className="border rounded-lg p-2">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-lg font-semibold mt-2">{recipe.name}</h2>
      <p className="text-sm text-gray-500">{recipe.cuisine}</p>
      <div className="flex flex-wrap gap-1 mt-1">
        {recipe.tags.map((tg) => (
          <span key={tg} className="text-xs bg-gray-300 rounded px-2 py-0.5">
            {tg}
          </span>
        ))}
      </div>
    </div>
  );
}
