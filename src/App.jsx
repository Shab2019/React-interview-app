// src/App.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addCandidate, removeCandidate, clearCandidates } from './store/candidatesSlice';

function App() {
  const candidates = useSelector((state) => state.candidates.list);
  const dispatch = useDispatch();
  const [name, setName] = useState('');

  const handleAdd = () => {
    if (name.trim() === '') return;
    dispatch(addCandidate({ id: Date.now(), name }));
    setName('');
  };

  const handleRemove = (id) => {
    dispatch(removeCandidate(id));
  };

  const handleClear = () => {
    dispatch(clearCandidates());
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>React Interview App with Redux Persist</h1>

      <div style={{ margin: '20px 0' }}>
        <input
          type="text"
          value={name}
          placeholder="Enter candidate name"
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={handleAdd}>Add Candidate</button>
        <button onClick={handleClear} style={{ marginLeft: '10px' }}>Clear All</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {candidates.map((candidate) => (
          <li key={candidate.id} style={{ margin: '10px 0' }}>
            {candidate.name}{' '}
            <button onClick={() => handleRemove(candidate.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
