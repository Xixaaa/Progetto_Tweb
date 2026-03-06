import React, { useState } from 'react';
import Header  from './Header';
import SignInModal from './SignInModal';
import AddMemberModal from './AddMemberModal';
import BoardSwitcher from './BoardSwitcher';
//import { Recipe } from "./models/data_model";
import './App.css'

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [familyMembers, setfamilyMembers] = useState<{ name: string, surname: string, role: string } []>([]);
  const [isFamilyModalOpen, setIsFamilyModalOpen] = useState(false);

  const handleSignIn = (email: string, password: string) => {
    console.log("Sign In con:", email, password);
    setIsSignedIn(true);// aggiorna lo stato di accesso
    setIsModalOpen(false);// chiude il modal dopo l'accesso
  };
  
  const handleAddMember = (name: string, surname: string, role:string) => {
    const newMember = {name, surname, role };
    setfamilyMembers([...familyMembers, newMember]);
  };

  return (
    <div className="app-container">
      <Header isSignedIn={isSignedIn} onOpenModal={() => setIsModalOpen(true)} onOpenAddMember={() => setIsFamilyModalOpen(true)} />

         {/* <BoardSwitcher /> */}
         <div className="page-content">
          {isSignedIn ? ( <BoardSwitcher />
          ) : (
            <div className="background-section"><h1 className="welcome-title">Condividi le ricette con la tua famiglia</h1></div>
            )}
          </div>
          
        <SignInModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSignIn={handleSignIn} />
      
        <AddMemberModal isOpenP={isFamilyModalOpen} onClose={() => setIsFamilyModalOpen(false)} onAddMember={handleAddMember} />
    </div>
  );
};

export default App;