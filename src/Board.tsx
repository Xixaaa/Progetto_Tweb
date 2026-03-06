import React, { useState } from "react";
import Category from "./Category";
import AddCategoryModal from "./AddCategoryModal";
import "./Board.css";

interface CategoryType{
    id:number;
    tag: string;
}

const Board: React.FC = () => {
    const [categories, setCategories] = useState<CategoryType[]>([]);
    const [isModalOpen,setIsModalOpen] = useState(false);

    const handleAddCategory = (tag: string) => {
            const category: CategoryType = { id: Date.now(), tag};
            setCategories([...categories, category]);
            setIsModalOpen(false);
    };

    return(
        <div className="board">
        <div className="board_columns">
            {categories.map((c) => (<Category key={c.id} tag={c.tag} />
        ))}

            <div className="add_category_box" onClick={() => setIsModalOpen(true)}>
                <span className="plus">+</span>
                <p>Aggiungi una categoria</p>
            </div>
        </div>

        <AddCategoryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}
        onAddCategory={handleAddCategory} />
    </div>
    );
};

export default Board;