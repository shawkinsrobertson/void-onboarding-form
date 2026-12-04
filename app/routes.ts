import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("api/names", "routes/api.names.ts"),
] satisfies RouteConfig;
