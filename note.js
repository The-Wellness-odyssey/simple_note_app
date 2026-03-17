import React from 'react';

// 1. PROPS
// This component accepts 'props' (properties) passed down from App.js.
// We are extracting 'text', 'id', and the 'onDelete' function.
function Note({ text, id, onDelete }) {
  return (
    <div className="note-card">
      <p>{text}</p>
      
      {/* When the button is clicked, it fires the onDelete function passed via props, 
        giving it this specific note's ID so App.js knows which one to remove. 
      */}
      <button 
        onClick={() => onDelete(id)} 
        className="delete-btn"
      >
        Remove
      </button>
    </div>
  );
}

export default Note;