import React from 'react';
import './AddMemberButton.css';
import familyIcon from './assets/family.png'

type AddMemberButtonProps = {
    onClick: () => void; //quando l'utente clicca
}

const AddMemberButton: React.FC<AddMemberButtonProps> = ({ onClick }) => {
    return (
        <button className="AddMember-button" onClick={() => {console.log("CLICK RICEVUTO"); onClick();}}>➕<img src={familyIcon} alt="add a new member" className="ficon"/></button>
    );
};
export default AddMemberButton;