import { useState, useEffect} from "react";

export function useTodos () {
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });

  const [filter , setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(text) {
    if (!text.trim()) return;

    setTodos([...todos, { text, done: false}]);
  }

  function toggleDone(index) {
    const updated = [...todos];
    updated[index].done = !updated[index].done;
    setTodos(updated);
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  function editTodo(index, newText)  {

    if(!newText.trim()) return;
    const updated = [...todos];
    updated[index].text = newText;
    setTodos(updated);
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.done;
    if (filter === "done") return todo.done;
    return true;
  });

  return {
    todos: filteredTodos,
    addTodo,
    toggleDone,
    deleteTodo,
    editTodo,
    filter,
    setFilter
  };
}




