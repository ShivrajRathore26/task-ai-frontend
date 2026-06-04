import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="
      bg-slate-900
      text-white
      px-8
      py-4
      flex
      justify-between
      items-center
    "
    >
      <h1 className="text-2xl font-bold">
        TaskAI
      </h1>

      <div className="flex gap-6">

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/tasks">
          Tasks
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;