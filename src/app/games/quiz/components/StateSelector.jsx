import { useState } from "react";

export default function StateSelector({
  states,
  selectedState,
  onSelect,
  layout = "vertical",
}) {
  const [search, setSearch] = useState("");


  const filteredStates = states.filter((s) =>
    s.state.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (state) => {
    onSelect(state);
    setSearch(""); 
  };

  return (
    <div
      className={layout === "grid" ? "flex  " : "flex flex-col gap-2"}
      style={{ maxWidth: "400px" }} 
    >
      {/* Search Input */}
      <div className="flex flex-col items-start justify-start h-96">
        <input
          type="text"
          placeholder="Search state..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full py-3 px-4 text-lg rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <div className="w-96 max-h-84 overflow-y-auto bg-white border border-gray-300 rounded-lg shadow-lg mt-2">
          <ul className="w-full">
            {filteredStates.length > 0 ? (
              filteredStates.map((s) => (
                <li
                  key={s.state}
                  onClick={() => handleSelect(s.state)}
                  className={`px-4 py-2 cursor-pointer ${
                    s.state === selectedState
                      ? "bg-orange-200 font-semibold"
                      : "hover:bg-orange-100"
                  }`}
                >
                  {s.state}
                </li>
              ))
            ) : (
              <li className="px-4 py-2 text-gray-500">No results found</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
