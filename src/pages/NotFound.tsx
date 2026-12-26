import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="wrap fade py-24 sm:py-32">
    <h1 tabIndex={-1} className="text-title">
      This page does not exist
    </h1>
    <p className="mt-4 max-w-read text-muted">The link may be old, or the address may have a typo.</p>
    <Link to="/work" className="link mt-6">
      See my work
    </Link>
  </div>
);

export default NotFound;
