import SnippetCard from "./SnippetCard";

function SnippetList({ snippets, onDelete, onEdit, onMove }) {
  return (
    <div className="snippet-list">
      <h2>Your Story ({snippets.length} snippet{snippets.length !== 1 ? "s" : ""})</h2>
      {snippets.map((snippet, index) => (
        <SnippetCard
          key={snippet.id}
          snippet={snippet}
          index={index}
          total={snippets.length}
          onDelete={onDelete}
          onEdit={onEdit}
          onMove={onMove}
        />
      ))}
    </div>
  );
}

export default SnippetList;