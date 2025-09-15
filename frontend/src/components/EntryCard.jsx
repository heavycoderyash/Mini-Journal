import React, { useState } from 'react';
import EntryEditor from './EntryEditor';

const EntryCard = ({ entry, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (updatedData) => {
    onUpdate(entry._id, updatedData);
    setIsEditing(false);
  };

  return (
    <div style={{ border: '1px solid #ddd', margin: '10px 0', padding: '15px', borderRadius: '5px' }}>
      {isEditing ? (
        <EntryEditor onSave={handleUpdate} existingEntry={entry} />
      ) : (
        <>
          <h4>{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h4>
          <p>{entry.content}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => onDelete(entry._id)}>Delete</button>
        </>
      )}
    </div>
  );
};

export default EntryCard;