import { useState, useMemo } from 'react';
import './TaskList.css';
import TaskItem from './TaskItem.js';
import AddEditTaskModal from './AddEditTaskModal.js';

const TaskList = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Buy groceries',
      description: 'Milk, Bread, Eggs, Fruits',
      date: '2025-09-17',
      category: 'Personal',
      completed: false,
      priority: 'High',
    },
    {
      id: 2,
      title: 'Finish project report',
      description: 'Complete the final draft and send to manager',
      date: '2025-09-18',
      category: 'Work',
      completed: true,
      priority: 'Medium',
    },
    {
      id: 3,
      title: 'Workout',
      description: 'Go for a run and do strength training',
      date: '2025-09-19',
      category: 'Health',
      completed: false,
      priority: 'Low',
    },
  ]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const categories = ['All', 'Work', 'Personal', 'Shopping', 'Health', 'Others'];

  const filteredTasks = useMemo(() => {
    if (activeCategory === 'All') return tasks;
    return tasks.filter(task => task.category === activeCategory);
  }, [tasks, activeCategory]);

  const handleAddTask = (newTask) => {
    if (taskToEdit) {
      setTasks(tasks.map(task =>
        task.id === taskToEdit.id ? { ...newTask, id: taskToEdit.id } : task
      ));
    } else {
      setTasks([...tasks, { ...newTask, id: Date.now() }]);
    }
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleToggleComplete = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="task-list">
      <div className="task-list-header">
        <h2>My Tasks</h2>
        <button className="add-task-button" onClick={() => setIsModalOpen(true)}>
          <span>+</span>
          Add Task
        </button>
      </div>
      
      <div className="task-categories">
        {categories.map(category => (
          <div 
            key={category}
            className={`category-chip ${category === activeCategory ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </div>
        ))}
      </div>

      <div className="tasks-container">
        {filteredTasks.map(task => (
          <TaskItem
            key={task.id}
            {...task}
            onToggleComplete={() => handleToggleComplete(task.id)}
            onEdit={() => handleEditTask(task)}
            onDelete={() => handleDeleteTask(task.id)}
          />
        ))}
      </div>

      <AddEditTaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setTaskToEdit(null);
        }}
        onSave={handleAddTask}
        taskToEdit={taskToEdit}
      />
    </div>
  );
};

export default TaskList;