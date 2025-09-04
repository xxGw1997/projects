import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="p-2">
      <h3>Projects</h3>
      <Link to="/back-to-past">Back To Past</Link>
    </div>
  );
}
