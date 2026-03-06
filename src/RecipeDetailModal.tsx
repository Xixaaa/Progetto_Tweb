import "./RecipeDetailModal.css";
import type { RecipeInterface } from "./BoardSwitcher";


interface RecipeDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    recipe: RecipeInterface | null;
}
const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({ isOpen, onClose, recipe }) => {
    if(!isOpen || !recipe) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>{recipe.title}</h2>

                {recipe.author && (
                    <p className="author">Scritta da: {recipe.author}</p>
                )}

                <h3>Ingredienti</h3>
                <pre>{recipe.ingredients}</pre>

                <h3>Procedimento</h3>
                <pre>{recipe.instructions}</pre>

                <button onClick={onClose}>Chiudi</button>
            </div>
        </div>
    );
};

export default RecipeDetailModal;