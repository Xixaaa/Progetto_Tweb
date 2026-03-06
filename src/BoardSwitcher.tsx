import React, { useState, useEffect } from "react";
import MyBoard from "./MyBoard";
import FamilyBoard from "./FamilyBoard";
import "./BoardSwitcher.css";

export interface CategoryInterface {
  name: string;
  recipes: RecipeInterface[];
}

export interface RecipeInterface {
  title: string;
  ingredients: string;
  instructions: string;
  author?: string;
}

const BoardSwitcher: React.FC = () => {
  const [activeBoard, setActiveBoard] = useState("myboard");
  const [categories, setCategories] = useState<CategoryInterface[]>([]);

  const storageKey = `categories_${activeBoard}`;

  // Carica categorie quando cambia board
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setCategories(JSON.parse(saved));
    } else {
      setCategories([]); // board nuovo → vuoto
    }
  }, [activeBoard]);

  // Salva categorie quando cambiano
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(categories));
  }, [categories, storageKey]);

  return (
    <>
      <div className="board-switcher">
        <button className={activeBoard === "myboard" ? "active" : ""}
          onClick={() => setActiveBoard("myboard")}>My Board
        </button>

        <button className={activeBoard === "familyboard" ? "active" : ""}
        onClick={() => setActiveBoard("familyboard")}>Family Board</button>
      </div>

      {activeBoard === "myboard" && (
        <MyBoard categories={categories} setCategories={setCategories} />
      )}

      {activeBoard === "familyboard" && (
        <FamilyBoard categories={categories} setCategories={setCategories} />
      )}
    </>
  );
};

export default BoardSwitcher;
