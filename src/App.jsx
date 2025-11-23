import TodoList from "./components/TodoList";
import { useState } from "react";
import { TodosContext } from "./contexts/Context";
import SnackbarFunction from "./components/Snackbar";
import { SnackbarContext } from "./contexts/snackbarContext";
const todos=[]

export default function App(){
const[TaskList,setTaskList]=useState(todos)
const [open, setOpen] = useState(false);
const[msg,setMsg]=useState("")
function showHide(msg){
  setOpen(true)
  setMsg(msg)
  setTimeout(()=>{
    setOpen(false)
},1500)
}

return(<>
<TodosContext.Provider value={{TaskList, setTaskList}}>
  <SnackbarContext.Provider value={{showHide}}>
    
    <SnackbarFunction open={open} msg={msg}/>

    <TodoList/>

  </SnackbarContext.Provider>
</TodosContext.Provider>


</>)
}  

