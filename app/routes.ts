import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("common/pages/home-page.tsx"),
  route("select-essentials", "common/pages/select-essentials-page.tsx"),
  route("set-spare", "common/pages/set-spare-page.tsx"),
  route("set-replacement-cycle", "common/pages/set-replacement-cycle-page.tsx"),
  route("sign-in", "common/pages/sign-in-page.tsx"),
  route("reset-reminder", "common/pages/reset-reminder-page.tsx"),
  route("my-essentials", "common/pages/my-essentials-page.tsx"),
] satisfies RouteConfig;
