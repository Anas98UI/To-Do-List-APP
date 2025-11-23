import TodoList from "./components/TodoList";
import { useState } from "react";
import { TodosContext } from "./contexts/Context";

const todos=[]

export default function App(){
const[TaskList,setTaskList]=useState(todos)


return(<>

<TodosContext.Provider value={{TaskList, setTaskList}}>
  <TodoList/>
</TodosContext.Provider>


</>)
}  

