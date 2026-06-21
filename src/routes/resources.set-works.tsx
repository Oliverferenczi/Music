import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/resources/set-works")({
  component: () => <Outlet />,
});
