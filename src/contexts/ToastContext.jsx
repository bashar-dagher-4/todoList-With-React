import { createContext, useContext } from "react";
import { useState } from "react";
import SnackBar from "../components/SnackBar";


const ToastContext = createContext()

export const ToastProvider = ({children})=>{
    const [open, setOpen] = useState(false);
    const [toastName , setToastName] = useState('')
    const showToast = (name)=>{
    setToastName(name)
    setOpen(true)
    setTimeout(()=>{
      setOpen(false)
    },2000)
}
    return(
        <ToastContext.Provider value={{showToast}}>
            <SnackBar open={open} toastName={toastName}/>
            {children}
        </ToastContext.Provider>
    )
}

export const useToast = ()=>{
    return useContext(ToastContext)
}
