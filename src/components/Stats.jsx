export default function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="bg-white/60 backdrop-blur-sm p-3 rounded-xl text-center shadow-sm">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</p>
        <p className="text-2xl font-bold text-gray-800">{total}</p>
      </div>
      <div className="bg-white/60 backdrop-blur-sm p-3 rounded-xl text-center shadow-sm">
        <p className="text-xs font-semibold text-green-600 uppercase tracking-wider">Done</p>
        <p className="text-2xl font-bold text-green-700">{completed}</p>
      </div>
      <div className="bg-white/60 backdrop-blur-sm p-3 rounded-xl text-center shadow-sm">
        <p className="text-xs font-semibold text-orange-500 uppercase tracking-wider">Pending</p>
        <p className="text-2xl font-bold text-orange-600">{pending}</p>
      </div>
    </div>
  );
}
