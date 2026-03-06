import React, { useState } from "react";
import Category from "./Category";
import AddCategoryModal from "./AddCategoryModal";
import "./BoardContent.css";
import type { CategoryInterface, RecipeInterface } from "./BoardSwitcher";

interface FamilyBoardProps {
  categories: CategoryInterface[];
  setCategories: React.Dispatch<React.SetStateAction<CategoryInterface[]>>;
}

const FamilyBoard: React.FC<FamilyBoardProps> = ({ categories, setCategories }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddCategory = (name: string) => {
    setCategories(prev => [...prev, { name, recipes: [] }]);
  };

  const handleAddRecipe = (categoryName: string, recipe: RecipeInterface) => {
    setCategories(prev => prev.map(cat => cat.name === categoryName ? {...cat, recipes: [...cat.recipes, recipe]} : cat)
    );
  };

  const handleDeleteRecipe = (categoryName: string, recipeIndex: number) => {
    setCategories(prev => prev.map(cat => cat.name === categoryName ? {...cat, recipes: cat.recipes.filter((_,i) => i !== recipeIndex)} : cat)
    );
  };

  return (
    <div className="board-container">
      <div className="category-list">
        {categories.map((cat, i) => (
          <Category key={i} tag={cat} onAddRecipe = {handleAddRecipe} onDeleteRecipe = {handleDeleteRecipe} />
        ))}

        <div className="add-category-box" onClick={() => setIsModalOpen(true)}>
          <span className="plus">+</span>
          <span>Aggiungi categoria</span>
        </div>
      </div>

      <AddCategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddCategory={handleAddCategory}
      />
    </div>
  );
};

export default FamilyBoard;
