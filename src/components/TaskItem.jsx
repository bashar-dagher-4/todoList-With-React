
// lucide-react
import { Check ,X ,Pencil  } from 'lucide-react';
//state&context
import { useContext, useState } from 'react';
import { TasksContext } from '../contexts/TasksContext';
import { useToast } from '../contexts/ToastContext';


const TaskItem = ({task , del , edit}) => {
  const {tasks , setTasks} = useContext(TasksContext)
  const [check , setCheck] = useState(task.completed)
  //toast
  const {showToast} = useToast()
  

  //check task 
  const checkClass = check==false?`border-2 border-green-900 text-green-900`:` text-white bg-green-900`
  const handleCheckClick = ()=>{
    setCheck(prev => !prev)
    const newList = tasks.map((item)=>{
           if(item.id==task.id){
              return{...item , completed:!item.completed}
           }else{return item}
        })
        setTasks(newList)
        localStorage.setItem('tasks' , JSON.stringify(newList))
        showToast('edited successfully')
  }
  //edit task
  const handleEditClickOpen = () => {
    edit(task)
  };
  //delete task
   const handleDeleteClickOpen = () => {
    del(task)
  };
    return ( 
      <>    
      {/* start task */}
        <div  className={`task w-[90%] lg:w-[380px] md:w-[350px] sm:w-[360px] min-h-16 m-auto mt-4 mb-4 p-3 rounded-md flex items-center justify-between gap-4 bg-white transition-all hover:pt-5 hover:pb-5`}>
              <div className="info flex-3">
                <h2 className='capitalize font-bold leading-5'>{task.title}</h2>
                <p className='mt-2 font-medium italic text-[14px]'>{task.details}</p>
                <p className='mt-2 font-bold italic text-[12px]'>{task.date}</p>
              </div>
              <div className="btns flex-3 sm:flex-2 flex items-center justify-between">
                <Check onClick={handleCheckClick} className={`cursor-pointer  rounded-[50%] w-8 h-8 p-1 transition-all ${checkClass}`}/>
                <Pencil onClick={handleEditClickOpen} className='cursor-pointer border-2 border-gray-900 text-gray-900 rounded-[50%] w-8 h-8 p-1'/>
                <X onClick={handleDeleteClickOpen} className='cursor-pointer border-2 border-red-900 text-red-900 rounded-[50%] w-8 h-8 p-1'/>
              </div>
        </div>
      {/* end task */}
      </>
       
     );
}
 
export default TaskItem;