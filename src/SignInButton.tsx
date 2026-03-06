import React from 'react';
import './SignInButton.css';

type SignInButtonProps = {
    onClick: () => void; //quando l'utente clicca
}

const SignInButton: React.FC<SignInButtonProps> = ({ onClick }) => {
    return (
        <button className="signIn-button" onClick={onClick}>Sign In</button>
    );
};
export default SignInButton;
