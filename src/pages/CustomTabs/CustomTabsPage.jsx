import React, { useState } from "react";
import MyCustomTabs from "../../components/CustomTabs/CustomTabs";
import CustomChecklist from '../../components/CustomChecklist/CustomChecklist'

const checklistData = {
    0: ["Stove", "Fridge", "Externalвввввввввввввввввввв вввв surfaces of the refrigerator, stove, oven, and microwave are free of grease, stains, and fingerprints", "Floor"],
    1: ["Mirror", "Toilet", "Shower", "Sink"],
    2: ["Make the bed", "Dusting", "Vacuuming"],
    3: ["Water plants", "Sweep porch", "Clean BBQ"],
    4: ["Wash clothes", "Dryer filter", "Ironing"],
    5: ["Fluff pillows", "Clean TV", "Vacuum sofa"],
    6: ["Special request", "Organize mail"],
    7: ["Check furnace", "Sweep stairs", "External surfaces of the refrigerator, stove, oven, and microwave are free of grease, stains, and fingerprints."],
};

const SelectorPage = () => {
    const [tabIndex, setTabIndex] = useState(0);
    const labels = ["Kitchen", "Bathroom", "Bedroom", "Outdoor", "Laundry", "Living room", "Extra task", "Basement"];
    const [checked, setChecked] = useState({});

    const completedTabs = Object.keys(checklistData).filter((index) => {
        const tasks = checklistData[index];
        return tasks.every(taskName => checked[`${index}-${taskName}`]);
    }).map(Number);

    const handleToggle = (itemId) => {
        setChecked(prev => ({
            ...prev,
            [itemId]: !prev[itemId]
        }));
    };

    // TODO кнопка отметить все сразу
    return (
        <div style={{ padding: "20px" }}>
            <MyCustomTabs
                labels={labels}
                activeTab={tabIndex}
                onChange={setTabIndex}
                completedTabs={completedTabs}
            />

            <CustomChecklist
                tasks={checklistData[tabIndex]||[]}
                tabIndex={tabIndex}
                checked={checked}
                onToggle={handleToggle}
            />
        </div>
    );
};

export default SelectorPage;
