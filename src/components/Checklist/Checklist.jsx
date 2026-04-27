import * as React from 'react';
import {List, ListItem, ListItemButton, ListItemText, Checkbox, Box, Fade, Slide} from '@mui/material';
import Typography from "@mui/material/Typography";

export default function Checklist({ tasks, tabIndex, checked, onToggle }) {
    const containerRef = React.useRef(null);
    return (
        <Box ref={containerRef} sx={{ px: '20px', mt: 2 }}>

            <Slide direction="left" in={true} key={tabIndex} timeout={333} container={containerRef.current}>
                <div>
                    <Typography sx={{mt: -2}} variant="h6" component="div">
                    Text only
                </Typography>
                <List sx={{ width: '100%' }}>
                    {tasks.map((taskName) => {
                        const itemId = `${tabIndex}-${taskName}`;
                        const isChecked = !!checked[itemId];

                        return (
                            <>

                            <ListItem
                                key={itemId}
                                sx={{
                                    bgcolor: isChecked ? '#57A773' : '#fff',
                                    borderRadius: '16px',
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
                                <ListItemButton sx={{ px: 2, borderRadius: '16px' }}>
                                    <ListItemText
                                        primary={taskName}
                                        sx={{

                                                color: isChecked ? '#fff' : '#333',
                                                // textDecoration: isChecked ? 'line-through' : 'none',

                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                            </>
                        );
                    })}
                </List>
                    <Typography sx={{mt: -2}} variant="h6" component="div">
                        Text only
                    </Typography>
                    <List sx={{ width: '100%' }}>
                        {tasks.map((taskName) => {
                            const itemId = `${tabIndex}-${taskName}`;
                            const isChecked = !!checked[itemId];

                            return (
                                <>

                                    <ListItem
                                        key={itemId}
                                        sx={{
                                            bgcolor: isChecked ? '#57A773' : '#fff',
                                            borderRadius: '16px',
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
                                        <ListItemButton sx={{ px: 2, borderRadius: '16px' }}>
                                            <ListItemText
                                                primary={taskName}
                                                sx={{

                                                    color: isChecked ? '#fff' : '#333',
                                                    // textDecoration: isChecked ? 'line-through' : 'none',

                                                }}
                                            />
                                        </ListItemButton>
                                    </ListItem>
                                </>
                            );
                        })}
                    </List>
                    <Typography sx={{mt: -2}} variant="h6" component="div">
                        Text only
                    </Typography>
                    <List>
                        {tasks.map((taskName) => {
                            const itemId = `${tabIndex}-${taskName}`;
                            const isChecked = !!checked[itemId];

                            return (

                                    <ListItem
                                        key={itemId}
                                        sx={{
                                            bgcolor: isChecked ? '#57A773' : '#fff',
                                            borderRadius: '16px',
                                            mb: 1,
                                            border:  '1px solid #0002',
                                            transition: 'all 0.3s ease',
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
                                        <ListItemButton sx={{ px: 2, borderRadius: '16px' }}>
                                            <ListItemText
                                                primary={taskName}
                                                sx={{

                                                    color: isChecked ? '#fff' : '#333',
                                                    // textDecoration: isChecked ? 'line-through' : 'none',

                                                }}
                                            />
                                        </ListItemButton>
                                    </ListItem>
                            );
                        })}
                    </List>
                    </div>

            </Slide>
        </Box>
    );
}
