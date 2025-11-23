import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import DoneIcon from '@mui/icons-material/Done';
import ModeIcon from '@mui/icons-material/Mode';
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import DeleteIcon from '@mui/icons-material/Delete';

export default function Todo({ todo, openDia, openUpdate, onToggle }) {
    
    function handleCheck() {
        onToggle(todo.id);
    }

    //Delete
    function handleDeleteButton() {
        openDia(todo);
    }

    // Update
    function handleModeButtonChild() {
        openUpdate(todo);
    }

    return (
        <>
            <Stack sx={{ display: 'flex', flexDirection: 'row', backgroundColor: "#b2dfdb", alignItems: 'center', width: '780px', padding: '15px', marginTop: '15px', borderRadius: '10px' }}>
            <Grid container spacing={4} sx={{ width: '100%', transition: "all 0.2s", '&:hover': { paddingTop: 0.5, paddingBottom: 0.5 } }}>
                <Grid size={8}>
                    <Typography variant="h5" sx={{ color: "primary", textDecoration: todo.isCompleted ? 'line-through' : '' }}>
                        {todo.title}
                    </Typography>
                    <Typography variant="body1">
                        {todo.details}
                    </Typography>
                </Grid>
                <Grid size={4} display="flex" justifyContent="space-evenly" alignItems="center">
                    <IconButton aria-label="done" onClick={handleCheck} sx={{ backgroundColor: todo.isCompleted ? "green" : "white", color: todo.isCompleted ? 'white' : 'green', border: todo.isCompleted ? '2px solid white' : '2px solid green' }}>
                        <DoneIcon />
                    </IconButton>
                    <IconButton aria-label="mode" onClick={handleModeButtonChild} sx={{ '&:hover': { backgroundColor: 'blue', boxShadow: '0px 2px 5px 0.4px black' } }}>
                        <ModeIcon />
                    </IconButton>
                    <IconButton aria-label="delete" onClick={handleDeleteButton} sx={{ '&:hover': { backgroundColor: 'red', boxShadow: '0px 2px 5px 0.4px black' } }}>
                        <DeleteIcon />
                    </IconButton>
                </Grid>
            </Grid>
        </Stack>
        </>
    );
}