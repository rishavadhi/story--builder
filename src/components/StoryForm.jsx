import { useState } from "react";
import Button from "./Button";

function StoryForm({ onAdd }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") {
      setError("Please write something before adding!");
      return;
    }
    onAdd(input.trim());
    setInput("");
    setError("");
  };

  return (
    <div className="form-box">
      <textarea
        className="story-input"
        placeholder="Write a story snippet..."
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setError("");
        }}
        rows={4}
      />
      {error && <p className="error-msg">{error}</p>}
      <Button onClick={handleAdd} label="Add Snippet" />
    </div>
  );
}

export default StoryForm;