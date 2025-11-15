
import './App.css'
import Tasks from './components/Tasks'
import { useState } from "react";
import { TasksContext } from './contexts/TasksContext'
import { ToastProvider } from './contexts/ToastContext';


function App() {
  const [tasks , setTasks] = useState([])
 


  return (
    <ToastProvider>
    <TasksContext.Provider value={{tasks , setTasks}}>
    <div className='min-h-screen flex items-center justify-center'>
       <Tasks/>
    </div>
    </TasksContext.Provider>
    </ToastProvider>
        
    
  )
}

export default App
