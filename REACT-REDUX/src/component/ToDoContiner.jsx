import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo, editTodo } from '../redux/TodoSlice'

function ToDoContiner() {
    const [text,setText]=useState("")
    const [edit,setEdit]=useState(null)
    const [newText,setNewText]=useState("")
    const [deleted,setDeleted]=useState([])
    console.log(deleted)

    const dispatch=useDispatch();
    const todos=useSelector((state)=>state.todo.lists);

    const handleAdd=()=>{
        if(text.trim()==="") return;
        dispatch(addTodo(text))
        setText("")
    };  

    const handleSave=(id)=>{
        if(newText.trim()==="") return;
        dispatch(editTodo({id,newText}));
        setEdit(null);
        setNewText("")
    };

    const handleDelete=(id)=>{
        const deletedItem=todos.find(item=>item.id===id);
        if(deletedItem){
            setDeleted(prev=>[...prev,deletedItem])
        }
        dispatch(deleteTodo(id))
        
        

    }

  return (
    <div>
        <h2>ToDo List</h2>

        <input 
        type="text"
        value={text}
        onChange={(e)=>setText(e.target.value)} />

        <button onClick={handleAdd} >ADD</button>

        <ol>
            {todos.map((item)=>(
                <li key={item.id}>
                    {edit ===item.id ?(
                        <>
                        <input type="text"
                        value={newText}
                        onChange={(e)=>setNewText(e.target.value)} />
                        <button onClick={()=>handleSave(item.id)}>Save</button>
                        <button onClick={()=>setEdit(null)}>Cancel</button>
                      
                        </>
                    ):(
                        <>
                        <span>{item.text}</span>
                        <button onClick={()=>{
                            setEdit(item.id);
                            setNewText(item.text);
                        }}>Edit</button>
                        </>
                    )}
                      <button onClick={()=>(handleDelete(item.id))}>Delete</button>
                      
                </li>
            ))}

            <h3>Deleted item</h3>
        </ol>
            {deleted.map((item)=>
            <li key={item.id}> {item.text} </li>)}
            
        <ol>
            
        </ol>
      </div>
  )
}

export default ToDoContiner
