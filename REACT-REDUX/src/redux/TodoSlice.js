import { createSlice } from "@reduxjs/toolkit";

const TodoSlice=createSlice({
    name:"todo",
    initialState:{
        lists:[]
    },
    reducers:{
        addTodo:(state,action)=>{
            state.lists.push({
                id:Date.now(),
                text:action.payload
            })
        },
        editTodo:(state,action) =>{
            const {newText,id}=action.payload
            const todo= state.lists.find((t)=>t.id===id)
            if(todo){
                todo.text=newText
            }

        },
        deleteTodo:(state,action)=>{
                const id=action.payload
                state.lists=state.lists.filter((t)=> t.id !== id)
                
        }

    }
})

export const {addTodo,editTodo,deleteTodo}=TodoSlice.actions
export default TodoSlice.reducer