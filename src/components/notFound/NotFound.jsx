import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen grid items-center">
      <div className="mx-auto">
        <h1 className="text-3xl">Not Found</h1>
        <Link to="/" className="hover:text-gray-300">
          <p className="text-center text-xl underline my-4">Go to Home →</p>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
