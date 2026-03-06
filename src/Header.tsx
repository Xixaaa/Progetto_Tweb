import React from 'react';
import Logo from './assets/Logo.png';
import './Header.css';
import SignInButton from "./SignInButton";
import AddMemberButton from "./AddMemberButton";

type HeaderProps = {
    onOpenModal : () => void;
    isSignedIn: boolean;
    //onOpenSignIn:() => void;
    onOpenAddMember: () => void;
};

const Header: React.FC <HeaderProps> = ({onOpenModal, isSignedIn, onOpenAddMember}) => {
    return (
        <header className="header">
            <div className="logo">
               <a href=""><img src={Logo} alt="Logo" className="logo" /></a>
            </div>
            <nav className="header-actions">
                {!isSignedIn ? (
                     <SignInButton onClick={onOpenModal} />
                     ):(
                     <AddMemberButton onClick={onOpenAddMember} />
                     )}
            </nav>
        </header>
    );  
};
 export default Header;
