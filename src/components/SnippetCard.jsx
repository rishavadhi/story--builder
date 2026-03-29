import { useState } from "react";
import Button from "./Button";

function SnippetCard({ snippet, index, total, onDelete, onEdit, onMove }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(snippet.text);

  const handleSave = () => {
    if (editText.trim() === "") return;
    onEdit(snippet.id, editText.trim());
    setIsEditing(false);
  };

  return (
    <div className="snippet-card">
      <div className="card-number">#{index + 1}</div>
      {isEditing ? (
        <>
          <textarea
            className="story-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            rows={3}
          />
          <div className="card-actions">
            <Button onClick={handleSave} label="Save" />
            <Button onClick={() => setIsEditing(false)} label="Cancel" secondary />
          </div>
        </>
      ) : (
        <>
          <p className="snippet-text">{snippet.text}</p>
          <div className="card-actions">
            <Button onClick={() => setIsEditing(true)} label="Edit" secondary />
            <Button onClick={() => onDelete(snippet.id)} label="Delete" danger />
            <Button onClick={() => onMove(index, -1)} label="↑" secondary disabled={index === 0} />
            <Button onClick={() => onMove(index, 1)} label="↓" secondary disabled={index === total - 1} />
          </div>
        </>
      )}
    </div>
  );
}

export default SnippetCard;