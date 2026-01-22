import './App.css'
import { useState } from "react";
import List from './components/List/List'
import Input from './components/Input/Input'
import Button from './components/Button/Button';
import { v4 as uuidv4} from 'uuid';

function App() {
  const [todo, setTodo] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  console.log('TODO', todo);

  const searchTodo = () => {
  if (!newTodo.trim()) {
    return
  };

  const filtered = todo.filter(item =>
    item.text.includes(newTodo)
  );

  setTodo(filtered);
}
  const addNewTodo = () => {
    if (!newTodo.length) {
      return
    };

    setTodo((prevTodo) => [...prevTodo, {id: uuidv4(), text: newTodo, isCompleted: false}]);
    setNewTodo('');
  }

  const removeItem = (removeId) => {
    setTodo((prevTodo) => prevTodo.filter((item) => item.id !== removeId))
  }

    const toggleIsCompletedItem = (targetId) => {
    setTodo((prevTodo) => prevTodo.map(item => {
      if (item.id === targetId) {
        return {...item, isCompleted: !item.isCompleted };
      }

      return item;
    }))
  }

  return (
    <>
      <List list = {todo} removeHandler = {removeItem} toggleIsCompletedItem={toggleIsCompletedItem}/>

      <div>
          <Input 
          value = {newTodo}
          placeholder ='Enter your to-do item' 
          handleSetNewTodo = {setNewTodo}
          />
          <Button 
          title = 'Add item'
          handleClick = {addNewTodo}
          />
          <Button 
          title = 'Search'
          handleClick = {searchTodo}
          />
        </div>
    </>
  );
}

export default App
