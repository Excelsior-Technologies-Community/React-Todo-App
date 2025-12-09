import React, { useState } from "react";

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const saveEdit = () => {
    if (!text.trim()) return;
    onUpdate(todo._id, { text });
    setIsEditing(false);
  };

  return (
    <div
      style={{
        marginBottom: "10px",
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "5px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {isEditing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ width: "70%" }}
          />
          <button onClick={saveEdit}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span
            onClick={() =>
              onUpdate(todo._id, { completed: !todo.completed })
            }
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
              width: "70%",
            }}
          >
            {todo.text}
          </span>

          <div>
            <button onClick={() => setIsEditing(true)} style={{ marginRight: "10px" }}>
              Edit
            </button>
            <button onClick={() => onDelete(todo._id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;
