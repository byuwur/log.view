import type { byLOGviewer as initialize } from "./index.mjs";

declare global {
  var byLOGviewer: typeof initialize;
}
