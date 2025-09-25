import { forwardRef } from 'react';
import './TaskItem.css';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import FlagIcon from '@mui/icons-material/Flag';

const TaskItem = forwardRef(({ 
  id, 
  title, 
  description, 
  date, 
  category, 
  priority, 
  completed, 
  onToggleComplete, 
  onEdit, 
  onDelete 
}, ref) => {
  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high': return '#FF4949';
      case 'medium': return '#FFA449';
      case 'low': return '#49B6FF';
      default: return '#49B6FF';
    }
  };

  return (
    <div className={`task-item ${completed ? 'completed' : ''}`}>
      <div className="task-checkbox" onClick={onToggleComplete}>
        {completed ? <CheckCircleOutlineIcon /> : <RadioButtonUncheckedIcon />}
      </div>
      
      <div className="task-content">
        <div className="task-header">
          <h3 className="task-title">{title}</h3>
          <div className="task-actions">
            <button onClick={onEdit} className="icon-button">
              <EditIcon />
            </button>
            <button onClick={onDelete} className="icon-button">
              <DeleteOutlineIcon />
            </button>
          </div>
        </div>
        
        <p className="task-description">{description}</p>
        
        <div className="task-footer">
          <span className="task-date">{date}</span>
          <span className="task-category">{category}</span>
          <span className="task-priority" style={{ color: getPriorityColor(priority) }}>
            <FlagIcon style={{ fontSize: '16px' }} />
            {priority}
          </span>
        </div>
      </div>
    </div>
  );
});

export default TaskItem;