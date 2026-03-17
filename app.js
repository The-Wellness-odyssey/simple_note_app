import React, { useState } from 'react';
import Note from './Note';
import './App.css';

function App() {
  // 1. STATE MANAGEMENT
  // useState gives us a variable (notes) and a function to update it (setNotes).
  // We initialize it as an empty array [].
  const [notes, setNotes] = useState([]);
  
  // This state holds the current text typed into the input field.
  const [inputValue, setInputValue] = useState('');

  // 2. EVENT HANDLERS
  // This function runs when the "Add Note" button is clicked.
  const handleAddNote = () => {
    // Prevent adding empty notes
    if (inputValue.trim() === '') return;

    // Create a new note object with a unique ID (using the current timestamp)
    const newNote = {
      id: Date.now(),
      text: inputValue
    };

    // Update the state: Keep all existing notes (...notes), and add the newNote at the end.
    setNotes([...notes, newNote]);
    
    // Clear the input field after adding
    setInputValue('');
  };

  // This function removes a note based on its unique ID.
  const handleDeleteNote = (idToRemove) => {
    // .filter() creates a brand new array containing only the notes that DO NOT match the ID.
    const updatedNotes = notes.filter(note => note.id !== idToRemove);
    setNotes(updatedNotes);
  };

  // 3. JSX RENDERING
  return (
    <div className="app-container">
      <h1>My React Notes</h1>
      
      {/* Display the total number of notes dynamically */}
      <p className="note-count">Total Notes: {notes.length}</p>

      <div className="input-section">
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Write a new note..." 
        />
        <button onClick={handleAddNote} className="add-btn">Add Note</button>
      </div>

      <div className="notes-list">
        {/* 4. RENDERING LISTS WITH MAP()
          We use .map() to loop through the 'notes' array. 
          For every item in the array, it returns a <Note /> component.
        */}
        {notes.map((note) => (
          <Note 
            key={note.id} 
            text={note.text} 
            id={note.id} 
            onDelete={handleDeleteNote} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;