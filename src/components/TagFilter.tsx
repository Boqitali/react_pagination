type Props = {
  tags: string[];
  activeTag: string;
  onSelect: (tag: string) => void;
  onClear: () => void;
};

export default function TagFilter({
  tags,
  activeTag,
  onSelect,
  onClear,
}: Props) {
  return (
    <div className="flex gap-2 mb-4 flex-wrap">
      {tags.map((t) => (
        <button
          key={t}
          onClick={() => onSelect(t)}
          className={`px-3 py-1 rounded-full border ${
            activeTag === t ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {t}
        </button>
      ))}
      {activeTag && (
        <button
          onClick={onClear}
          className="px-3 py-1 rounded-full bg-red-500 text-white"
        >
          Clear
        </button>
      )}
    </div>
  );
}
