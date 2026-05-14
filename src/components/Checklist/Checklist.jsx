import * as React from 'react';
import {List, ListItem, ListItemButton, ListItemText, Checkbox, Box, Slide} from '@mui/material';
import ListLabel from "./ListLabel/ListLabel";

export default function Checklist({ tasks, tabIndex, checked, onToggle, label }) {
    const containerRef = React.useRef(null);
    return (
        <Box ref={containerRef} sx={{ px: '20px', mt: 2 }}>

            <Slide direction="left" in={true} key={tabIndex} timeout={333} container={containerRef.current}>
                <div>
                    <ListLabel title={label}/>
                <List sx={{ width: '100%' }}>
                    {tasks.map((taskName) => {
                        const itemId = `${tabIndex}-${taskName}`;
                        const isChecked = !!checked[itemId];

                        return (
                            <>

                            <ListItem
                                key={itemId}
                                sx={{
                                    bgcolor: isChecked ? 'success.light' : 'primary.white',
                                    borderRadius: (theme) => theme.shape.borderRadius,
                                    mb: 1,
                                    border:  '1px solid #0002',
                                    transition: 'all 0.2s ease',
                                }}
                                secondaryAction={
                                    <Checkbox
                                        edge="end"
                                        onChange={() => onToggle(itemId)}
                                        checked={isChecked}
                                        sx={{
                                            color: 'gray',
                                            '&.Mui-checked': { color: '#cce4fa' },
                                        }}
                                    />
                                }
                                disablePadding
                            >
                                <ListItemButton sx={{ px: 2, borderRadius: (theme) => theme.shape.borderRadius }}>
                                    <ListItemText
                                        primary={taskName}
                                        sx={{

                                                color: isChecked ? 'primary.white' : 'primary.black',
                                                // textDecoration: isChecked ? 'line-through' : 'none',

                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                            </>
                        );
                    })}
                </List>
                    </div>

            </Slide>
        </Box>
    );
}
