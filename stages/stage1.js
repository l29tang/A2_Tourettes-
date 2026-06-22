// stages/stage1.js

import { Portal } from "../src/portal.js";

export const stage1 = {
  background: "#1a1a2e",
  defaultSpawn: { x: 50, y: 300 },
  portals: [
    // Right side → goes to stage 2, spawning at portal "s2-entry"
    new Portal({
      id: "s1-to-s2",
      x: 720,
      y: 260,
      width: 40,
      height: 80,
      targetStage: "stage2",
      targetPortalId: "s2-entry",
      color: "#00bfff",
    }),
  ],
};
