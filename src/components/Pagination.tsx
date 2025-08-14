type Props = {
  total: number;
  limit: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  total,
  limit,
  currentPage,
  onPageChange,
}: Props) {
  const pages = Math.ceil(total / limit);

  return (
    <div className="flex justify-center mt-4 gap-2">
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1 border rounded ${
            currentPage === p ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
