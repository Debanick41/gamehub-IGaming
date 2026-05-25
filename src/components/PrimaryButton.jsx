export default function PrimaryButton({
  children,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 px-6 py-3 rounded hover:bg-blue-700"
    >
      {children}
    </button>
  );
}