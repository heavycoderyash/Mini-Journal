import React, { useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';
import { useAuth } from '../context/AuthContext';
import EntryCard from '../components/EntryCard';
import EntryEditor from '../components/EntryEditor';

const JournalPage = () => {
  const [entries, setEntries] = useState([]);
  const { user, logout } = useAuth();

  const fetchUserEntries = useCallback(async () => {
    try {
      const { data } = await api.fetchEntries();
      setEntries(data);
    } catch (error) { console.error("Couldn't fetch entries", error); }
  }, []);

  useEffect(() => {
    fetchUserEntries();
  }, [fetchUserEntries]);

  const handleSave = async (entryData) => {
    try {
      await api.createEntry(entryData);
      fetchUserEntries();
    } catch (error) { console.error('Failed to create entry', error); }
  };

  const handleUpdate = async (id, updatedData) => {
    try {
      await api.updateEntry(id, updatedData);
      fetchUserEntries();
    } catch (error) { console.error('Failed to update entry', error); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      try {
        await api.deleteEntry(id);
        setEntries(entries.filter((entry) => entry._id !== id));
      } catch (error) { console.error('Failed to delete entry', error); }
    }
  };

  return (
    <div>
      <h2>Welcome, {user.username}!</h2>
      <button onClick={logout}>Logout</button>
      <hr />
      <EntryEditor onSave={handleSave} />
      <hr />
      <h2>Your Entries</h2>
      <div>
        {entries.length > 0 ? entries.map((entry) => (
          <EntryCard key={entry._id} entry={entry} onDelete={handleDelete} onUpdate={handleUpdate} />
        )) : <p>No entries yet. Write your first one!</p>}
      </div>
    </div>
  );
};

export default JournalPage;