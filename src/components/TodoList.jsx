import { useState, useContext, useEffect, useMemo } from "react";
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Card from "@mui/material/Card";
import { TodosContext } from "../contexts/Context";
import { v4 as uuidv4 } from 'uuid';
import Todo from "./Todo";
import theme from "../contexts/theme";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { SnackbarContext } from "../contexts/snackbarContext";
export default function TodoList() {
    const { TaskList, setTaskList } = useContext(TodosContext);
    const [Task, setTask] = useState('');
    const [toggleValue, setToggleValue] = useState('All');
    const [openDialog, setOpenDialog] = useState(false);
    const [todoToDelete, setTodoToDelete] = useState(null);
    const [todoToUpdate, setTodoToUpdate] = useState(null);
    const [openDialogUpdate, setOpenDialogUpdate] = useState(false);
    const Toast=useContext(SnackbarContext)

    const handleChangeToggle = (e) => {
        setToggleValue(e.target.value);
    };

    const completedTodo = useMemo(() => {
        return TaskList.filter(t => t.isCompleted);
    }, [TaskList]);

    const noCompletedTodo = useMemo(() => {
        return TaskList.filter(t => !t.isCompleted);
    }, [TaskList]);

    useEffect(() => {
        console.log('useEffect Am Anfang und einmal');
        const storageTask = JSON.parse(localStorage.getItem("keyTask"));
        if (storageTask) {
            setTaskList(storageTask);
        }
    }, []);

    const AddButton = (e) => {
        e.preventDefault();
        const updatedTask = [...TaskList, { id: uuidv4(), title: Task, details: '', isCompleted: false }];
        setTaskList(updatedTask);
      
        localStorage.setItem("keyTask", JSON.stringify(updatedTask));
        setTask('');
        Toast.showHide('Task wurde erfolgreich hinzufügt')
    };

    function toggleTodo(id) {
        const newTodos = TaskList.map(t => 
            t.id === id ? {...t, isCompleted: !t.isCompleted} : t
        );
        setTaskList(newTodos);
        Toast.showHide('erfolgreich erledigt')

        localStorage.setItem("keyTask", JSON.stringify(newTodos));
    }

    // Delete
    function handleDeleteButtonFromList(todo) {
        setTodoToDelete(todo);
        setOpenDialog(true);
    }

    function handleDeleteButtonClose() {
        setOpenDialog(false);
        setTodoToDelete(null);
    }

    function handleDeleteButtonConfirm() {
        if (todoToDelete) {
            const newTodos = TaskList.filter(t => t.id !== todoToDelete.id);
            setTaskList(newTodos);
            localStorage.setItem("keyTask", JSON.stringify(newTodos));
            setOpenDialog(false);
            setTodoToDelete(null);
            Toast.showHide('Task wurde erfolgreich gelöscht')

            
        }
    }

    let todoToBeRendered = [];
    if (toggleValue == 'Erledigt') {
        todoToBeRendered = completedTodo;
    } else if (toggleValue == 'Nicht erledigt') {
        todoToBeRendered = noCompletedTodo;
    } else {
        todoToBeRendered = TaskList;
    }

    // Update
    function handleModeButton(todo) {
        setTodoToUpdate(todo);
        setOpenDialogUpdate(true);
    }

    function handleUpdateButtonClose() {
        setOpenDialogUpdate(false);
        setTodoToUpdate(null);
    }

    function handleSave() {
        const newTodos = TaskList.map((t) =>
            todoToUpdate.id === t.id ? {
                ...t,
                title: todoToUpdate.title,
                details: todoToUpdate.details
            } : t
        );
        setTaskList(newTodos);
        localStorage.setItem("keyTask", JSON.stringify(newTodos));
        setOpenDialogUpdate(false);
        Toast.showHide('Task wurde erfolgreich aktualisiert')

        
    }

    const AlleTask = todoToBeRendered.map((t) => {
        return <Todo 
            key={t.id} 
            todo={t} 
            openDia={handleDeleteButtonFromList} 
            openUpdate={handleModeButton} 
            onToggle={toggleTodo}
        />;
    });


    return (<>
       
        <Dialog
            open={openDialog}
            slots={{ transition: Slide }}
            keepMounted
            onClose={handleDeleteButtonClose}
            aria-describedby="alert-dialog-slide-description"
        >
            <DialogTitle>{"Bist du sicher?"}</DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-slide-description">
                    Wenn du das Task löschen möchtest, klick bitte auf Ja !
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleDeleteButtonClose}>Nein</Button>
                <Button onClick={handleDeleteButtonConfirm}>Ja</Button>
            </DialogActions>
        </Dialog>

        <Dialog open={openDialogUpdate} onClose={handleUpdateButtonClose}>
                <DialogTitle>Neuen Titel eingeben</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        fullWidth
                        margin="dense"
                        label="Neuer Titel"
                        value={todoToUpdate?.title || ''} 
                        onChange={(e) => setTodoToUpdate({...todoToUpdate, title: e.target.value})}
                    />
                    <TextField
                        fullWidth
                        margin="dense"
                        label="Details"
                        value={todoToUpdate?.details || ''}
                        onChange={(e) => setTodoToUpdate({...todoToUpdate, details: e.target.value})}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleUpdateButtonClose}>Abbrechen</Button>
                    <Button onClick={handleSave}>Speichern</Button>
                </DialogActions>
        </Dialog>   
        <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '900px' }}>
            <Card sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '900px', boxShadow: `2px 2px 40px ${theme.palette.primary.main}` }}>
                <CardContent>
                    <Typography variant='h3' sx={{ width: '800px', color: 'primary.main' }}>
                       My To-Do List
                    </Typography>
                    <Divider />
                    <ToggleButtonGroup value={toggleValue} onChange={handleChangeToggle} sx={{ marginTop: '8px', marginBottom: '8px', boxShadow: `2px 2px 5px ${theme.palette.primary.main}` }}>
                        <ToggleButton value='All' sx={{ color: 'primary.main' }}>Alle Tasks</ToggleButton>
                        <ToggleButton value='Erledigt' sx={{ color: 'primary.main' }}>Erledigt</ToggleButton>
                        <ToggleButton value='Nicht erledigt' sx={{ color: 'primary.main' }}>Noch zu erledigen</ToggleButton>
                    </ToggleButtonGroup>
                    <Stack>
                        <TextField
                            sx={{ marginTop: '10px' }}
                            variant='outlined'
                            label='Task notieren'
                            value={Task}
                            onChange={e => { setTask(e.target.value); }}
                        />
                        <Button sx={{ marginTop: '10px', backgroundColor: '#009688' }} variant='contained' onClick={AddButton} disabled={Task.length == 0}>hinzufügen</Button>
                    </Stack>
                    <Stack sx={{ overflowY: 'auto', maxHeight: '470px' }}>
                        {AlleTask}
                    </Stack>
                </CardContent>
            </Card>
        </Container>
    </>

      
    );
}