import { Link } from "react-router-dom";

export default function GameCard({
  title,
  description,
  to,
}) {
  return (
    <Link
      to={to}
      className="bg-slate-900 p-6 rounded-xl block hover:bg-slate-800"
    >
      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="text-slate-400 mt-2">
        {description}
      </p>
    </Link>
  );
}