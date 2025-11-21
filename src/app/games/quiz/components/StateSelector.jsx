export default function StateSelector({
  states,
  selectedState,
  onSelect,
  layout = "vertical",
}) {
  return (
    <div
      className={
        layout === "grid" ? "grid grid-cols-3 gap-3" : "grid grid-cols-2 gap-2"
      }
    >
      {/*TODO: USE INPUT OR DROPDOWN IN PLACE OF SHOWING ALL THE STATES */}
      {states.map((s) => (
        <button
          key={s.state}
          onClick={() => onSelect(s.state)}
          className={`py-2 px-4 rounded-lg font-semibold transition ${
            s.state === selectedState
              ? "bg-orange-600 text-white"
              : "bg-orange-200 text-gray-900 hover:bg-orange-200"
          }`}
        >
          {s.state}
        </button>
      ))}
    </div>
  );
}
