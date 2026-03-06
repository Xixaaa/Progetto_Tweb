import React from 'react';
import './SignInModal.css';

type SignInModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onSignIn: (email: string, password:string) => void;
};

const SignInModal: React.FC<SignInModalProps> = ({ isOpen, onClose, onSignIn }) => {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    if (!isOpen) return null; // non porta da nessuna parte se la pagina non è aperta

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSignIn(email, password);
    };

    return (
        <div className="signin-overlay">
            <div className="signin-modal">
                <h2>Sign In</h2>
                <form onSubmit={handleSubmit} className="signin-form">
                    <input type="email" placeholder="Email" value={email} onChange={(e)=> setEmail(e.target.value)}
                    className="signin-input" required />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                    className="signin-input"
                    required />
                    <button type="submit" className="signin-button">Sign In</button>
                </form>
                <button onClick={onClose} className="signin-close">Chiudi</button>
            </div>
        </div>
    )
};

export default SignInModal;