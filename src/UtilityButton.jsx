import React, { useState } from 'react';
import './UtilityButton.css';

const UtilityButton = ({ text }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <button 
      className={`utility-btn ${isActive ? 'active' : ''}`}
      onClick={() => setIsActive(!isActive)}
    >
      {text}
    </button>
  );
};

export default UtilityButton;