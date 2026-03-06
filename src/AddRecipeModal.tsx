import { useState } from "react";
import type { RecipeInterface } from "./BoardSwitcher";
import "./AddRecipeModal.css";

interface AddRecipeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddRecipe: (recipe: RecipeInterface) => void;
    author?: string;
}

const AddRecipeModal: React.FC<AddRecipeModalProps> = ({isOpen, onClose, onAddRecipe, author}) => {
    const [title, setTitle] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [instructions, setInstructions] = useState("");

    if(!isOpen) return null;

    const handleSubmit = () => {
        if(!title.trim()) return;

        const newRecipe: RecipeInterface = {
            title,
            ingredients,
            instructions,
            author: author || "Anonimo"
        };

        onAddRecipe(newRecipe);

        //reset dei campi
        setTitle("");
        setIngredients("");
        setInstructions("");
        onClose();
    };

    return(
        <div className="modal-overlay">
            <div className="modal">
                <h2>Aggiungi ricetta</h2>

                <input 
                    type="text"
                    placeholder="Nome della ricetta"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} />

                <textarea 
                    placeholder="Ingredienti (uno per riga)"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)} />
                
                <textarea
                    placeholder="Procedimento"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)} />

                <div className="modal-actions">
                    <button className="cancel-btn" onClick={onClose}> Annulla</button>
                    <button className="confirm-btn" onClick={handleSubmit}>Aggiungi</button>
                </div>
            </div>
        </div>
    );
};
 export default AddRecipeModal;