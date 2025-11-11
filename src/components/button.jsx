export function Button({ children, className }) {
  return (
    <button
      className={`bg-blue-500 text-white px-6 h-12 text-lg font-medium rounded-lg hover:cursor-pointer hover:bg-blue-600 transition-all duration-1000 ${className}`}
    >
      {children}
    </button>
  );
}
