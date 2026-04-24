import Kitchen from './icons/Kitchen.svg';
import Bathroom from './icons/Bathroom.svg';
import Bedroom from './icons/Bedroom.svg';
import Outdoor from './icons/Outdoor.svg';
import Laundry from './icons/Laundry.svg';
import Room from './icons/Room.svg';
import Extra from './icons/Extra.svg';
import Basement from './icons/Basement.svg';

import './styles.css';


export default function TaskGrid() {
    const tasks = [
        { name: 'Kitchen', type: 'green', icon: <img src={Kitchen} alt="" />  },
        { name: 'Bathroom', type: 'green', icon: <img src={Bathroom} alt="" /> },
        { name: 'Bedrooms', type: 'orange', icon: <img src={Bedroom} alt="" /> },
        { name: 'Outdoor', type: 'orange', icon: <img src={Outdoor} alt="" /> },
        { name: 'Laundry', type: 'green', icon: <img src={Laundry} alt="" /> },
        { name: 'Living Room', type: 'green', icon: <img src={Room} alt="" /> },
        { name: 'Extra', type: 'orange', icon: <img src={Extra} alt="" /> },
        { name: 'Basement', type: 'orange', icon: <img src={Basement} alt="" /> },
    ];

    return (
        <div className="task-grid-container">
            <div className="task-grid">
                {tasks.map((task, index) => (
                    <div key={index} className={`task-card ${task.type}`}>
                        <div className="task-icon">
                            {task.icon}
                        </div>
                        <span className="task-name">{task.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
