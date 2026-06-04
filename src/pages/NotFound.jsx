import { useNavigate } from "react-router-dom";
import { MdArrowBack, MdHome } from "react-icons/md";
import Button from "../components/common/Button";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="text-center text-white max-w-md">
        {/* 404 Illustration */}
        <div className="mb-8">
          <h1 className="text-9xl font-black text-white drop-shadow-lg">404</h1>
        </div>

        {/* Text */}
        <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
        <p className="text-xl text-blue-100 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been
          moved or deleted.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 flex-col sm:flex-row justify-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 text-white border-white hover:bg-white hover:text-blue-600"
          >
            <MdArrowBack size={20} />
            Go Back
          </Button>
          <Button
            size="lg"
            onClick={() => navigate("/dashboard")}
            className="flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50"
          >
            <MdHome size={20} />
            Back to Dashboard
          </Button>
        </div>

        {/* Helpful Tips */}
        <div className="mt-12 pt-8 border-t border-white border-opacity-20">
          <p className="text-blue-100 text-sm mb-4">Here are some helpful links:</p>
          <div className="space-y-2 text-sm">
            <p>
              <button
                onClick={() => navigate("/dashboard")}
                className="text-white hover:underline font-medium"
              >
                Dashboard
              </button>
            </p>
            <p>
              <button
                onClick={() => navigate("/tasks")}
                className="text-white hover:underline font-medium"
              >
                Tasks
              </button>
            </p>
            <p>
              <button
                onClick={() => navigate("/team")}
                className="text-white hover:underline font-medium"
              >
                Team
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
