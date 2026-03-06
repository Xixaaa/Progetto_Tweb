import React from "react";
import "./Recipe.css";

export interface RecipeProps {
    title:string;
    onDelete:() => void;
}

const Recipe: React.FC<RecipeProps> =({title, onDelete}) => {
    return(
        <div className="recipe">
            {title}
            <button className="delete-button" onClick={onDelete}>Elimina</button>
        </div>
    );
};

export default Recipe;