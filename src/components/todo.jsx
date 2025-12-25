import { useState } from "react";

export function Inputform() {
    const [todos, setTodos] = useState([]);
    const [userInput, setUserInput] = useState('');
    const [editIndex, setEditIndex] = useState(null);

    function getUserInput(e) {
        setUserInput(e.target.value);
    }

    function addTodo() {
        if (!userInput) {
            return alert("Todo is required");
        }

        let copyList = [...todos];

        if (editIndex !== null) {
            copyList[editIndex] = userInput;
            setEditIndex(null);
        } else {
            copyList.push(userInput);
        }

        setTodos(copyList);
        setUserInput('');
    }

    function deleteTodo(indexValue) {
        const copyTodoList = [...todos];
        copyTodoList.splice(indexValue, 1);
        setTodos(copyTodoList);
    }

    function editTodo(index) {
        setUserInput(todos[index]);
        setEditIndex(index);
    }

   return (
  <div className="todo-app">

    {/* Input Section */}
    <div className="input-box">
      <input
        type="text"
        placeholder="Add new task"
        value={userInput}
        onChange={getUserInput}
      />
      <button onClick={addTodo}>
        {editIndex !== null ? "✓" : "+"}
      </button>
    </div>

    {/* Todo List */}
    <ul>
      {todos.map((element, index) => (
        <li key={index}>
          <span className="todo-text">{element}</span>

          <div className="todo-actions">
            <button onClick={() => editTodo(index)}><i class="fa-solid fa-pen-fancy"></i></button>
            <button onClick={() => deleteTodo(index)}><i class="fa-solid fa-trash"></i></button>
          </div>
        </li>
      ))}
    </ul>

  </div>
);

}

export default Inputform;
