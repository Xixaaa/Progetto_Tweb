import React, { useState } from "react";
import "./AddCategoryModal.css";

interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCategory: (tag: string) => void;
}

const AddCategoryModal: React.FC<AddCategoryModalProps> = ({
  isOpen,
  onClose,
  onAddCategory,
}) => {
  const [tag, setTag] = useState("");

  const handleAdd = () => {
    if (tag.trim() !== "") {
      onAddCategory(tag.trim());
      setTag("");
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Nuova Categoria</h2>
        <input
          type="text"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          placeholder="Nome categoria"
        />
        <div className="modal-buttons">
          <button className="add-btn" onClick={handleAdd}>Aggiungi</button>
          <button className="close-btn" onClick={onClose}>Chiudi</button>
        </div>
      </div>
    </div>
  );
};

export default AddCategoryModal;
