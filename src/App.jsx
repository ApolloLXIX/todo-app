import { useState, useEffect, use } from "react"
import { Header } from "./components/Header"
import { Tabs } from "./components/Tabs"
import { TodoInput } from "./components/TodoInput"
import { TodoList } from "./components/TodoList"





function App() {
  // const todos = [
  //   { input: 'Hello! Add your first todo', complete: true},
  //   { input: 'Get the groceries!', complete: false},
  //   { input: 'Learn how to web design', complete: false},
  //   { input: "Read Plato's entire corpus", complete: true},
  // ]
 
 const [todos, setTodos] = useState([
  { input: 'Hello! Add your first todo', complete: true } 
 ])

 const [selectedTab, setSelectedTab] = useState('Open')

 const [editOrAdd, setEditOrAdd] = useState(true)

 const [inputValue, setInputValue] = useState('')

 const [currentIndex, setCurrentIndex] = useState(0)
 

 function handleAddTodo(newTodo) {
  const newTodoList = [...todos, {input: newTodo, complete: false }]
  setTodos(newTodoList)
  handleSavedData(newTodoList)
 }

 function handleCompleteTodo(index) {
   let newTodoList = [...todos]
   let completedTodo = todos[index]
   completedTodo['complete'] = true
   newTodoList[index] = completedTodo
   setTodos(newTodoList)
   handleSavedData(newTodoList)
 }

 function handleEditTodo(newTodo, index) {
   let newTodoList = [...todos]
   let editedTodo = todos[index]
   editedTodo['input'] = newTodo
   newTodoList[index] = editedTodo
   setTodos(newTodoList)
   handleSavedData(newTodoList) 
 }

 function handleDeleteTodo(index) {
   let newTodoList = todos.filter((val, valIndex) => {
     return valIndex !== index
   })
   setTodos(newTodoList)
   handleSavedData(newTodoList)

 }

 function handleSavedData (currTodos) {
  localStorage.setItem('todo-app',JSON.stringify({ todos: currTodos }))
 }

 useEffect(()=> {
   if (!localStorage || !localStorage.getItem('todo-app')) { 
    return 
  }
   let db = JSON.parse(localStorage.getItem('todo-app'))
   setTodos(db.todos)
 },[])


  return (
    <>
      <Header todos={todos}/>
      <Tabs selectedTab= {selectedTab} setSelectedTab={setSelectedTab} todos={todos}/>
      <TodoList handleCompleteTodo={handleCompleteTodo} handleDeleteTodo={handleDeleteTodo} handleEditTodo={handleEditTodo} setEditOrAdd={setEditOrAdd} selectedTab= {selectedTab} todos={todos} editOrAdd={editOrAdd} setInputValue={setInputValue} setCurrentIndex={setCurrentIndex} />
      <TodoInput handleEditTodo={handleEditTodo} handleAddTodo={handleAddTodo} setEditOrAdd={setEditOrAdd} editOrAdd={editOrAdd} inputValue={inputValue} setInputValue={setInputValue} currentIndex={currentIndex} />
    </>
  )
}

export default App
