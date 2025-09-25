import React, { useState } from 'react';
import './AddEditTaskModal.css';
import CloseIcon from '@mui/icons-material/Close';
import FlagIcon from '@mui/icons-material/Flag';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

const AddEditTaskModal = ({ isOpen, onClose, onSave, taskToEdit }) => {
  const [taskData, setTaskData] = useState(taskToEdit || {
    title: '',
    description: '',
    date: '',
    category: '',
    priority: 'low'
  });

  const categories = ['Work', 'Personal', 'Shopping', 'Health', 'Others'];
  const priorities = ['low', 'medium', 'high'];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(taskData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{taskToEdit ? 'Edit Task' : 'Add Task'}</h2>
          <button className="close-button" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Task Title"
              value={taskData.title}
              onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <textarea
              placeholder="Description"
              value={taskData.description}
              onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group with-icon">
              <CalendarTodayIcon />
              <input
                type="date"
                value={taskData.date}
                onChange={(e) => setTaskData({ ...taskData, date: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group with-icon">
              <LocalOfferIcon />
              <select
                value={taskData.category}
                onChange={(e) => setTaskData({ ...taskData, category: e.target.value })}
                required
              >
                <option value="">Select Category</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="priority-section">
            <div className="priority-header">
              <FlagIcon />
              <span>Priority</span>
            </div>
            <div className="priority-buttons">
              {priorities.map(priority => (
                <button
                  key={priority}
                  type="button"
                  className={`priority-button ${taskData.priority === priority ? 'active' : ''}`}
                  onClick={() => setTaskData({ ...taskData, priority })}
                >
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-button">
              {taskToEdit ? 'Save' : 'Create'} Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditTaskModal;
