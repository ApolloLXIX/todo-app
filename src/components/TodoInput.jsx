import { useState } from "react"

export function TodoInput(props){
const { handleAddTodo, handleEditTodo, todos, setEditOrAdd, editOrAdd, inputValue, setInputValue, currentIndex} = props


function string(){
    if (editOrAdd == true){
        return "Add todo"
    }
    return "Edit todo" 
}

    return(
        <div className="input"> 
            <input value={inputValue} onChange={(e) => {setInputValue(e.target.value)}} placeholder={string()}/>
            <button onClick={() => {
                if (!inputValue) { return }
                if (editOrAdd == true){
                    handleAddTodo(inputValue)
                    setInputValue('')
                } else{
                    handleEditTodo(inputValue, currentIndex)
                    setInputValue('')
                    setEditOrAdd(!editOrAdd)
                }
            }}>
                <i className="fa-solid fa-plus"></i>
            </button>
            
        </div>
             
    )
}