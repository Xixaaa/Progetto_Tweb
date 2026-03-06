import React, { useState } from "react";
import "./Category.css";
import Recipe from "./Recipe";
import AddRecipeModal from "./AddRecipeModal";
import RecipeDetailModal from "./RecipeDetailModal";
import type { CategoryInterface, RecipeInterface } from "./BoardSwitcher";

interface CategoryProps {
  tag: CategoryInterface; // nome della categoria
  onAddRecipe: (categoryName: string, recipe: RecipeInterface) => void;
  onDeleteRecipe: (categoryInterface: string, recipeIndex: number) => void;
}

const Category: React.FC<CategoryProps> = ({ tag, onAddRecipe,onDeleteRecipe }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeInterface | null>(null);

  const openRecipeDetail = (recipe: RecipeInterface) => {
    setSelectedRecipe(recipe);
    setIsDetailModalOpen(true);
  };
  

  return (
    <div className="category">
      <h3 className="category_tag">{tag.name}</h3>

      <div className="recipe-list">
        {tag.recipes.length === 0 && (
          <p className="empty-category">Nessuna Ricetta</p>
        )}
          {tag.recipes.map((recipe, index) => (
            <div key={index} onClick={() => openRecipeDetail(recipe)}>
              <Recipe title={recipe.title} onDelete ={() =>
                onDeleteRecipe(tag.name, index)}/>
              </div>
          ))}
      </div>

      <button className="add-recipe-btn" onClick={() => setIsAddModalOpen(true)}>
        + Aggiungi ricetta
      </button>

      <AddRecipeModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAddRecipe={(recipe) => onAddRecipe(tag.name, recipe)} author = "Xi Xi"/>

        <RecipeDetailModal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} recipe={selectedRecipe}/>
    </div>
  );
};

export default Category;
