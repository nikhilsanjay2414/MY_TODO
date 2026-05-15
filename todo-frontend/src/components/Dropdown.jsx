import React from 'react'
import { useState } from 'react'
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../api/axiosForUser';
import { toast } from 'react-toastify';
import { useApp } from '../context/AppContext';
const Dropdown = ({todo}) => {
    const {todos,modal}=useApp()
  const [show,setShow]=useState(false)

  const handleDelete=async (id)=>{
    try{
        const res=await api.delete(`/api/todos/${id}`)
        toast.success(res.data?.message)
        setShow(!show)
        todos.fetchTodos()
    
    

    }catch(err){
        toast.error(err.response?.data?.message || 'something went wrong')
    }
  }
  const handleEdit=(todo)=>{
    todos.setEditTodo(todo)
    modal.setShowModal(true)
    setShow(false)
    modal.setModalType('edit-todo')
  }

  return (
   <>
    <button  onClick={()=>setShow(!show)}>
                  <MoreVertIcon />

                  </button>
                  <ul className="dropdown dropdown2" style={{animation:show?'profileExpand 0.2s forwards':'profileclose 0.3s forwards'}}>
                    <li onClick={()=>handleEdit(todo)} style={{cursor:'pointer'}}><EditIcon /> Edit Todo</li>
                    <li onClick={()=>handleDelete(todo._id)} style={{cursor:'pointer'}}><DeleteIcon/> Delete Todo</li>
                  </ul>
                
   </>
  )
}

export default Dropdown