import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  const [editInput, setEditInput] = useState("");

  // Add Todo
  const AddHandler = () => {
    if (!input.trim()) return;

    setList((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: input.trim(),
        completed: false,
        isEdit: false
      }
    ]);

    setInput("");
  };

  // Complete / Uncomplete Todo
  const handleCheckboxChange = (id) => {
    setList((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  // Enter Edit Mode
  const handleEdit = (item) => {
    setEditInput(item.text);

    setList((prev) =>
      prev.map((todo) =>
        todo.id === item.id
          ? { ...todo, isEdit: true }
          : todo
      )
    );
  };

  // Update Temporary Input
  const handleInputChange = (e) => {
    setEditInput(e.target.value);
  };

  // Save Edited Todo
  const handleSave = (id) => {
    setList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              text: editInput.trim() || item.text,
              isEdit: false
            }
          : item
      )
    );

    setEditInput("");
  };

  // Delete Todo
  const handleDelete = (id) => {
    setList((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <div style={{ maxWidth: 500, margin: "0 auto", padding: 20 }}>
      <h1>Todo List</h1>

      {/* Add Todo */}
      <div>
        <input
          placeholder="Add a new todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={AddHandler}>Add</button>
      </div>

      {/* Todo Items */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {list.map((item) => (
          <li
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: 12
            }}
          >
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => handleCheckboxChange(item.id)}
            />

            {item.isEdit ? (
              <input
                type="text"
                value={editInput}
                autoFocus
                onChange={handleInputChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleSave(item.id);
                  }
                }}
                onBlur={() => handleSave(item.id)}
              />
            ) : (
              <span
                style={{
                  flex: 1,
                  textDecoration: item.completed
                    ? "line-through"
                    : "none"
                }}
              >
                {item.text}
              </span>
            )}

            {!item.isEdit && (
              <button
                onClick={() => handleEdit(item)}
                disabled={item.completed}
              >
                Edit
              </button>
            )}

            <button onClick={() => handleDelete(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
