import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Checklist from "../Checklist/Checklist";
import {useState} from "react";

const checklistData = {
    0: ["Stove", "Fridge", "External surfaces of the refrigerator, stove, oven, and microwave are free of grease, stains, and fingerprints", "Floor"],
    1: ["Mirror", "Toilet", "Shower", "Sink"],
    2: ["Make the bed", "Dusting", "Vacuuming"],
    3: ["Water plants", "Sweep porch", "Clean BBQ"],
    4: ["Wash clothes", "Dryer filter", "Ironing"],
    5: ["Fluff pillows", "Clean TV", "Vacuum sofa"],
    6: ["Special request", "Organize mail"],
    7: ["Check furnace", "Sweep stairs", "External surfaces of the refrigerator, stove, oven, and microwave are free of grease, stains, and fingerprints."],
};

const places = ["Kitchen", "Bathroom", "Bedroom", "Outdoor", "Laundry", "Living room", "Extra task", "Basement"];

export default function TabsSelector() {
    const [tabValue, setTabValue] = useState(0);
    const [checked, setChecked] = useState({});

    const isTabCompleted = (index) => {
        const tasksInTab = checklistData[index] || [];
        if (tasksInTab.length === 0) return false;

        return tasksInTab.every(taskName => checked[`${index}-${taskName}`]);
    };

    const handleToggle = (itemId) => {
        checked[itemId] = !checked[itemId];
        setChecked({...checked});
    };

    return (
        <Box sx={{ width: '100%', mt: 2}}>
            <Tabs
                value={tabValue}
                onChange={(e, v) => setTabValue(v)}
                variant="scrollable"
                sx={{
                    '& .MuiTabs-indicator': {
                        display: 'none',
                    },
                    '& .MuiTabScrollButton-root': {
                        width: '20px',
                        transition: 'color 0.3s',
                        color: 'black',
                        '&.Mui-disabled': {
                            opacity: 1,
                            color: '#ccc',
                        },
                    },
                }}
            >
                {places.map((label, index) => {
                    const completed = isTabCompleted(index);

                    return (
                        <Tab
                            key={label}
                            label={label}
                            sx={{
                                marginRight: 1,
                                textTransform: 'none',
                                minHeight: '36px',
                                borderRadius: '18px',
                                fontWeight: 600,
                                fontSize: '13px',
                                color: '#1877F2',
                                border: '1px solid #e0e0e0',
                                bgcolor: completed ? '#bceed5' : '#f8dfc5',

                                '&.Mui-selected': {
                                    color: '#fff',
                                    bgcolor: completed ? '#2e7d32' : '#e39041',
                                    border: completed ? '1px solid #2e7d32' : '1px solid #e39041',
                                },
                            }}
                        />
                    );

                })}
            </Tabs>

            <Checklist
                tasks={checklistData[tabValue] || []}
                tabIndex={tabValue}
                checked={checked}
                onToggle={handleToggle}
            />
        </Box>
    );
}
