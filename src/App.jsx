import { useState, useEffect } from "react";
import StoryForm from "./components/StoryForm";
import SnippetList from "./components/SnippetList";
import "./App.css";

function App() {
  const [snippets, setSnippets] = useState(() => {
    const saved = localStorage.getItem("story-snippets");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("story-snippets", JSON.stringify(snippets));
  }, [snippets]);

  const addSnippet = (text) => {
    const newSnippet = { id: Date.now(), text };
    setSnippets([...snippets, newSnippet]);
  };

  const deleteSnippet = (id) => {
    setSnippets(snippets.filter((s) => s.id !== id));
  };

  const editSnippet = (id, newText) => {
    setSnippets(snippets.map((s) => (s.id === id ? { ...s, text: newText } : s)));
  };

  const moveSnippet = (index, direction) => {
    const newSnippets = [...snippets];
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= newSnippets.length) return;
    [newSnippets[index], newSnippets[swapIndex]] = [newSnippets[swapIndex], newSnippets[index]];
    setSnippets(newSnippets);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Story Builder</h1>
        <p>Write your story one snippet at a time</p>
      </header>
      <StoryForm onAdd={addSnippet} />
      {snippets.length === 0 ? (
        <p className="empty-msg">No snippets yet. Start writing your story!</p>
      ) : (
        <SnippetList
          snippets={snippets}
          onDelete={deleteSnippet}
          onEdit={editSnippet}
          onMove={moveSnippet}
        />
      )}
    </div>
  );
}

export default App;