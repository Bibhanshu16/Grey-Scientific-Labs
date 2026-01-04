import { List, Grid } from "lucide-react";

export default function ViewToggle({ view, setView }) {
  return (
    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setView("list")}
        className={`p-2 transition ${
          view === "list"
            ? "bg-blue-600 text-white"
            : "text-gray-500 hover:bg-gray-100"
        }`}
        title="List view"
      >
        <List size={18} />
      </button>

      <button
        onClick={() => setView("card")}
        className={`p-2 transition ${
          view === "card"
            ? "bg-blue-600 text-white"
            : "text-gray-500 hover:bg-gray-100"
        }`}
        title="Grid view"
      >
        <Grid size={18} />
      </button>
    </div>
  );
}
