import React, {useState} from 'react';
import './AddMemberModal.css';
import ReactDOM from "react-dom";

type AddMemberModalProps = {
    isOpenP: boolean;
    onClose: () => void;
    onAddMember: (name:string, surname:string, role:string) => void;
};

const AddMemberModal: React.FC<AddMemberModalProps> = ({ isOpenP, onClose, onAddMember }) => {
    console.log("Modal aperto?", isOpenP);
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [role, setRole] = useState ("Ruolo");
    const [customRole, setCustomRole] = useState("");

    if (!isOpenP) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        //campo personalizzato
        const finalRole = role === "Altro" ? customRole : role;
        onAddMember(name, surname, finalRole);

        //campo standard
        setName("");
        setSurname("");
        setRole("Ruolo");
        onClose();
    };
    
    return ReactDOM.createPortal(
        <div className="add-overlay">
            <div className="add-modal">
                <h2>Aggiungi un familiare</h2>
                <form onSubmit={handleSubmit} className="add-form">
                    <div className="form-group">
                    <label>Nome:</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                            required className="add-input"/>
                    </div>
                    <div className="form-group">
                    <label>Cognome:</label>
                        <input type="text" value={surname} onChange={(e) => setSurname(e.target.value)}
                        className="add-input"/>
                    </div>
                    <div className="form-group">
                    <label>Ruolo:</label>
                        <select value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="Padre">Padre</option>
                            <option value="Madre">Madre</option>
                            <option value="Figlio">Figlio</option>
                            <option value="Figlia">Figlia</option>
                            <option value="Altro">Altro</option>
                        </select>
                    </div>
                    {role === "Altro" && (
                        <div className="form-group">
                        <input
                        type="text" value={customRole}
                        onChange={(e) => setCustomRole(e.target.value)}
                        placeholder="Inserisci ruolo personalizzato" className="add-input" required/>
                        </div>
                    )}
                    <div className="modal-actions">
                    <button type="submit" className="add-button">Aggiungi</button>
                    <button onClick={onClose} className="add-close">Chiudi</button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
};

export default AddMemberModal;