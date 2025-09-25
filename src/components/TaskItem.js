import React, { useState } from 'react';
import './TaskItem.css';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import FlagIcon from '@mui/icons-material/Flag';

const TaskItem = ({ 
  title, 
  description, 
  date, 
  category, 
  completed, 
  priority,
  onToggleComplete,
  onEdit,
  onDelete 
}) => {

  const getPriorityColor = (priority) => {
    switch(priority.toLowerCase()) {
      case 'high':
        return '#FF4949';
      case 'medium':
        return '#FFA64C';
      case 'low':
        return '#4CAF50';
      default:
        return '#8875FF';
    }
  };
  return (
    <div className={`task-item ${completed ? 'completed' : ''}`}>
      <div className="task-item-left">
        <button 
          className="checkbox-button"
          onClick={onToggleComplete}
        >
          {completed ? 
            <CheckCircleOutlineIcon className="check-icon completed" /> : 
            <RadioButtonUncheckedIcon className="check-icon" />
          }
        </button>
        <div className="task-content">
          <h3>{title}</h3>
          <p className="description">{description}</p>
          <div className="task-meta">
            <span className="date">{date}</span>
            <span className="category" style={{ backgroundColor: '#8875FF' }}>
              {category}
            </span>
            <FlagIcon 
              className="priority-flag" 
              style={{ color: getPriorityColor(priority) }}
            />
          </div>
        </div>
      </div>
      <div className="task-item-right">
        <button className="icon-button" onClick={onEdit}>
          <EditIcon />
        </button>
        <button className="icon-button" onClick={onDelete}>
          <DeleteOutlineIcon />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
