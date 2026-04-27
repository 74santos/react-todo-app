import { useState } from "react";
import {useTodos} from "./useTodos";

function TodoItem({ 
  todo, 
  index, 
  toggleDone, 
  deleteTodo,  
  editTodo, 
}) {

const [isEditing, setIsEditing] = useState(false);
const [text, setText] = useState(todo.text);


  return (
    <li>
      { isEditing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              editTodo(index,text);
              setIsEditing(false);
            }
          }}
          autoFocus
        />
      ) : (
        <span
         className={todo.done ? "done" : ""}>
          {todo.text}
        </span>
      )}

      <div>
        <button onClick={() => toggleDone(index)}>✔</button>
        <button onClick={() => setIsEditing(true)}>✏️</button>
        <button onClick={() => deleteTodo(index)}>✖</button>
      </div>
    </li>
  );
}



export default function App() {
  const {
    todos,
    addTodo,
    toggleDone,
    deleteTodo,
    editTodo,
    filter,
    setFilter
  } = useTodos();

  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    addTodo(input);
    setInput("");
  }

  return (
    <div className="app">
      <h1>Chris React Todo</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add task..."
        />
        <button>Add</button>
      </form>

      <div className="filters">
        <button 
            className={filter === 'all' ? "active" : ""}
            onClick={() => setFilter("all")}
            >All</button>
        <button 
            className={filter === 'active' ? "active" : ""}
            onClick={() => setFilter("active")}
            >Active</button>
        <button 
            className={filter === "done" ? "active" : ""}
            onClick={() => setFilter("done")}
            >Done</button>
      </div>

      <ul>
      {todos.map((todo, index) => (
            <TodoItem
              key={index}
              todo={todo}
              index={index}
              toggleDone={toggleDone}
              deleteTodo={deleteTodo}
              editTodo={editTodo}             
            />
          ))}
      </ul>
    </div>
  );
}