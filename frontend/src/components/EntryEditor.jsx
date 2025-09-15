import React, { useState, useEffect } from 'react';

const EntryEditor = ({ onSave, existingEntry }) => {
  const [content, setContent] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    if (existingEntry) {
      setContent(existingEntry.content);
      setDate(new Date(existingEntry.date).toISOString().split('T')[0]);
    }
  }, [existingEntry]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ date, content });
    if (!existingEntry) { // Clear form only for new entries
      setContent('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{existingEntry ? 'Edit Entry' : 'New Entry'}</h3>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Today I..."
        rows="5"
        required
      ></textarea>
      <button type="submit">Save Entry</button>
    </form>
  );
};

export default EntryEditor;