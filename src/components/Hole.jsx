export default function Hole({ active, whacked, onClick }) {
  return (
    <div
      className="relative flex flex-col items-center cursor-pointer select-none h-20 justify-end"
      onClick={onClick}
    >
      {/* Mole */}
      <div
        className={`absolute bottom-5 text-3xl z-10 transition-all duration-200
          ${active && !whacked ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}
          ${whacked ? "-translate-y-2 scale-125 opacity-0" : ""}
        `}
      >
        💄
      </div>
      {/* Hole rim */}
      <div className="w-full h-5 rounded-full bg-gray-200 border-2 border-gray-300 z-20" />
    </div>
  );
}