import React from 'react';
import './styles.css';


const CustomChecklist = ({tasks, tabIndex, checked, onToggle}) => {
  return (
      <div className='checklist-container'>
          {tasks.map((taskName) => {
              const itemId = `${tabIndex}-${taskName}`;
              const isChecked = !!checked[itemId];

              return (
                  <div
                      key={itemId}
                      className={`task-card ${isChecked ? 'is-checked' : ''}`}
                        onClick={() => onToggle(itemId)}>
                    <span className='task-text'>{taskName}</span>
                      <div className='custom-checkbox'>
                          <span className='checkmark'>V</span>
                      </div>
                  </div>
              );
          })}
      </div>
  )
};

export default CustomChecklist;
