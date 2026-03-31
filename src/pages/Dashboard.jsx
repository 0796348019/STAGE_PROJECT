import React, { useState } from 'react';

function Dashboard({ stages, setStages }) {
  const [newStage, setNewStage] = useState('');

  // CREATE: Add a new stage
  const handleAdd = (e) => {
    e.preventDefault();
    if (!newStage) return;
    const item = { id: Date.now(), name: newStage, status: 'Pending' };
    setStages([...stages, item]);
    setNewStage('');
  };

  // DELETE: Remove a stage
  const handleDelete = (id) => {
    setStages(stages.filter(s => s.id !== id));
  };

  // UPDATE: Simple status toggle
  const handleUpdate = (id) => {
    setStages(stages.map(s => 
      s.id === id ? { ...s, status: s.status === 'Pending' ? 'Completed' : 'Pending' } : s
    ));
  };

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Project Stage Manager</h2>
      
      {/* Create Section */}
      <form onSubmit={handleAdd} className="flex gap-2 mb-8">
        <input 
          type="text" value={newStage} 
          onChange={(e) => setNewStage(e.target.value)}
          className="flex-1 border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Enter new stage name..."
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add Stage</button>
      </form>

      {/* Read, Update, Delete Section */}
      <div className="space-y-3">
        {stages.map(stage => (
          <div key={stage.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <p className={`font-semibold ${stage.status === 'Completed' ? 'line-through text-gray-400' : ''}`}>
                {stage.name}
              </p>
              <span className="text-xs text-blue-500 uppercase font-bold">{stage.status}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleUpdate(stage.id)} className="text-sm bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">
                Update
              </button>
              <button onClick={() => handleDelete(stage.id)} className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded hover:bg-red-200">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Dashboard;
