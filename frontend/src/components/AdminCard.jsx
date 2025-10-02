export default function Card({ title, value, onClick, active }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-xl p-6 shadow-md transition-all
        ${
          active
            ? "bg-pink-600 text-white scale-105"
            : "bg-white hover:bg-gray-100"
        }
      `}
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
