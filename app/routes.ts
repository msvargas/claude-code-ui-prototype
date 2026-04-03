import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("layouts/mac-desktop/MacDesktopLayout.tsx", [
    index("routes/home.tsx"),
  ]),
  route("control-panel", "layouts/control-panel/ControlPanelLayout.tsx", [
    index("routes/control-panel/index.tsx"),
    route(":category/:name", "routes/control-panel/component-view.tsx"),
  ]),
] satisfies RouteConfig;
