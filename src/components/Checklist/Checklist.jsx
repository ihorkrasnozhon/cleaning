import * as React from 'react';
import { List, ListItem, ListItemButton, ListItemText, Checkbox, Box, Fade } from '@mui/material';

export default function Checklist({ tasks, tabIndex, checked, onToggle }) {
    return (
        <Box sx={{ px: '20px', mt: 2 }}>
            <Fade in={true} key={tabIndex} timeout={400}>
                <List sx={{ width: '100%' }}>
                    {tasks.map((taskName) => {
                        const itemId = `${tabIndex}-${taskName}`;
                        const isChecked = checked.includes(itemId);

                        return (
                            <ListItem
                                key={itemId}
                                sx={{
                                    bgcolor: 'white',
                                    borderRadius: '16px',
                                    mb: 1,
                                    border: isChecked ? '1px solid limegreen' : '1px solid #e39041',
                                    transition: 'all 0.2s ease',
                                }}
                                secondaryAction={
                                    <Checkbox
                                        edge="end"
                                        onChange={() => onToggle(itemId)}
                                        checked={isChecked}
                                        sx={{
                                            color: 'gray',
                                            '&.Mui-checked': { color: 'limegreen' },
                                        }}
                                    />
                                }
                                disablePadding
                            >
                                <ListItemButton sx={{ px: 2, borderRadius: '16px' }}>
                                    <ListItemText
                                        primary={taskName}
                                        sx={{
                                                color: isChecked ? '#999' : '#333',
                                                textDecoration: isChecked ? 'line-through' : 'none',

                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>
            </Fade>
        </Box>
    );
}
