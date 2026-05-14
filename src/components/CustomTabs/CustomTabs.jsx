import React from 'react';
import './CustomTabs.css';

const MyCustomTabs = ({ labels, activeTab, onChange, completedTabs = [] }) => {
    return (
        <div className="tabs-container">
            {labels.map((label, index) => {
                const isActive = activeTab === index;
                const isCompleted = completedTabs.includes(index);

                return (
                    <button
                        key={index}
                        onClick={() => onChange(index)}
                        className='tab-button'
                        style={{
                            backgroundColor: isActive ? (isCompleted ? '#2e7d32' : '#e39041') : (isCompleted ? '#bceed5' : '#f8dfc5'),
                            color: isActive ? '#fff' : '#1877F2',
                            borderColor: isActive ? (isCompleted ? '#2e7d32' : '#e39041') : '#e0e0e0',
                        }}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
};

export default MyCustomTabs;
