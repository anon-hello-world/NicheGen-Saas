import { Link } from "react-router-dom";
import { Logo } from "@nichegen/ui";
export default function NotFound() {
  return (
    <div className="empty-state">
      <Logo />
      <h1>That page has wandered off.</h1>
      <p>
        The route or record may have moved. Your workspace is a good place to
        start.
      </p>
      <Link className="btn btn-primary" to="/app">
        Back to the workspace
      </Link>
      <Link className="text-link" to="/admin">
        Admin overview
      </Link>
    </div>
  );
}
