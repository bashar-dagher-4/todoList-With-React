//mui imports
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

import { useContext , useEffect, useState , useMemo} from "react";
import TaskItem from "./TaskItem";
import {v4 as uuidv4} from "uuid";
import { TasksContext } from "../contexts/TasksContext";
import { useToast } from '../contexts/ToastContext';


const Tasks = () => {
    
    const {tasks , setTasks} = useContext(TasksContext)
    useEffect(()=>{
        const stored = JSON.parse(localStorage.getItem('tasks')) || []
        setTasks(stored)
    }, [])
    //toast
    const {showToast} = useToast()
    //title of new task when add
    const [inputVal , setInputVal] = useState('')
    //state of btn filter
    const [filterValue , setFilterValue] = useState("All")
    //the task that opened the dialog
    const [dialogTask , setDialogTask] = useState(null)
    //state of edit dialog
    const [openEdit, setOpenEdit] = useState(false);
    //state of deletedialog
    const [openDelete, setOpenDelete] = useState(false);
    //delete dialog
    const showDeleteDialog = (task)=>{
        setDialogTask(task)
        setOpenDelete(true)
    }
     const handleDeleteClose = () => {
        setOpenDelete(false);
    };
    const handleDeleteClick = ()=>{
        const newList = tasks.filter(item=>item.id!==dialogTask.id)
        setTasks(newList)
        localStorage.setItem('tasks' , JSON.stringify(newList))
        setOpenDelete(false)
        showToast('deleted successfully')
    }
    //-------------------
    //Edit dialog
    const showEditDialog = (task)=>{
        setDialogTask(task)
        setOpenEdit(true)
    }
    const handleCloseEdit = () => {
        setOpenEdit(false);
    };
    const handleEditTask = (event) => {
        event.preventDefault();
        if(dialogTask?.title!==''){
        const newList = tasks.map((item)=>{
          if(item.id===dialogTask.id){
              return {...item , title:dialogTask.title , details:dialogTask.details}
          }else{return item}
        })
        setTasks(newList)
        localStorage.setItem('tasks' , JSON.stringify(newList))
        showToast('edited successfully')
        }  
    handleCloseEdit();
    };
    //-----------------------
    
    
    //filtering
    const handleFilterValue = (e)=>{
        setFilterValue(String(e.target.innerHTML))
    }   
    const completedTasks = useMemo(()=>{
        return(
            tasks.filter((item)=>{
                return item.completed
            })
        )    
    }, [tasks])
    const activeTasks = useMemo(()=>{
        return(
            tasks.filter((item)=>{
                return !item.completed
            })
        )  
    }, [tasks]) 
    let todos =tasks
    if(filterValue == 'Active'){
            todos=activeTasks
    }else if(filterValue == 'Completed'){
            todos=completedTasks
    }else{todos=tasks}
    //read task
    const tasksJSX = todos.map((task)=>{
        return <TaskItem key={task.id} task={task} del={showDeleteDialog} edit={showEditDialog}/>
    })
    //add new task<
    const handleAdd = (e)=>{
        e.preventDefault() 
        if(inputVal!==''){
            const date = new Date();
          const newTask = {
                id:uuidv4(),
                title:inputVal,
                details:'',
                date:`${date.getDate()}\\${date.getMonth()}\\${date.getFullYear()}`,
                completed:false,
                }
        const newList = [...tasks , newTask]
        setTasks(newList)
        setInputVal('')
        localStorage.setItem('tasks' , JSON.stringify(newList))
        showToast('added successfully')
        }
           
          
          
    }
    //handle input field
    const handleName = (e)=>{
          setInputVal(e.target.value)
    } 
    return ( 
        <div className='w-[90%] lg:w-[600px] md:w-[600px] sm:w-[500px] min-h-[600px] m-auto p-4 rounded-2xl flex flex-col items-center  bg-gray-700 transition-all'>
            {/* start edit dialog */}
      <Dialog open={openEdit} onClose={handleCloseEdit}>
        <DialogTitle style={{fontWeight:'bold', fontSize:'22px'}}>Edit your task</DialogTitle>
        <DialogContent>
          <form onSubmit={handleEditTask} id="subscription-form">
            <TextField
            style={{
              
            }}
              autoFocus
              required
              margin="dense"
              id="name"
              name="title"
              label='title'
              fullWidth
              variant="standard"
              value={dialogTask?.title}
              onChange={(e)=>{
                  setDialogTask({...dialogTask,title:e.target.value})
              }}
            />
            <TextField
              margin="dense"
              id="name"
              name="details"
              label='details'
              fullWidth
              variant="standard"
              value={dialogTask?.details}
              onChange={(e)=>{
                setDialogTask({...dialogTask , details:e.target.value})
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEdit}>Cancel</Button>
          <Button onClick={handleEditTask} type="submit" form="subscription-form">
            done
          </Button>
        </DialogActions>
      </Dialog>
      {/* end edit dialog */}
      {/* start delete dialog */}
       <Dialog
        open={openDelete}
        onClose={handleDeleteClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are you sure to delete this task ?"}
        </DialogTitle>
        <DialogActions>
          <Button onClick={handleDeleteClose} style={{color:"red"}}>Disagree</Button>
          <Button onClick={handleDeleteClick} style={{color:"red"}} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>
      {/* end delete dialog */}
            <h1 className="capitalize font-bold text-white text-6xl m-4">my tasks</h1>
            <hr className="border-none bg-white w-[90%] h-0.5"/>
          {/* form */}
          <div>
                <form action=""  className='w-[90%] lg:w-[500px] md:w-[500px] sm:w-[400px] m-auto mt-3 flex items-center justify-center '>
                    <input type="text" value={inputVal} onChange={handleName} placeholder='Enter Task Name' className='h-10 flex-3 rounded-l-2xl focus:border-none focus:outline-none'/>
                    <button onClick={handleAdd} className='h-10 flex-1 rounded-r-2xl font-bold text-white bg-gray-500 cursor-pointer'>ADD</button>
                </form>
          </div>
          {/* //filter  */}
          <div className='bg-gray-500 mt-3 h-10 rounded-md flex items-center justify-between'>
                  <button onClick={handleFilterValue} className={`h-10 pl-3 pr-3 cursor-pointer border-r border-white rounded-l-md ${filterValue=='All' ? 'bg-green-800 text-white font-bold' : ''}`}>All</button>
                  <button onClick={handleFilterValue} className={`h-10 pl-3 pr-3 cursor-pointer border-r border-white ${filterValue=='Active' ? 'bg-green-800 text-white font-bold' : ''}`}>Active</button>
                  <button onClick={handleFilterValue} className={`h-10 pl-3 pr-3 cursor-pointer rounded-r-md ${filterValue=='Completed' ? 'bg-green-800 text-white font-bold' : ''}`}>Completed</button>
          </div>
          {/* tasks */}
          <div className="tasks w-[90%] lg:w-[500px] md:w-[500px] sm:w-[400px] rounded-2xl m-4 bg-gray-400 transition-all">
            {tasksJSX}
        </div>
    </div>
     );
}
 
export default Tasks;