import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas text-cream">
      <div className="text-center">
        <p className="label-caps mb-4">Error</p>
        <h1 className="heading-display mb-4 text-7xl">404</h1>
        <p className="mb-8 text-cream-muted">This page does not exist.</p>
        <Link to="/" className="btn-primary">
          Return home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
