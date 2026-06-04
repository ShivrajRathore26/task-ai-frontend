import { FaRobot } from "react-icons/fa";

function AuthIllustration() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-white">
      <FaRobot size={150} />

      <h1 className="mt-6 text-5xl font-bold">
        TaskAI
      </h1>

      <p className="mt-4 text-center text-gray-300">
        Manage tasks smarter with AI
      </p>
    </div>
  );
}

export default AuthIllustration;