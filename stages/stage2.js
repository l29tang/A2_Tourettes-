// stages/stage2.js

import { Portal } from "../src/portal.js";

export const stage2 = {
  background: "#0d2b0d",
  defaultSpawn: { x: 50, y: 300 },
  portals: [
    // Entry point — player lands here from stage1
    new Portal({
      id: "s2-entry",
      x: 60,
      y: 260,
      width: 40,
      height: 80,
      targetStage: "stage1",        // going back through sends you to stage1
      targetPortalId: "s1-to-s2",
      color: "#00bfff",
    }),
    // Exit → stage3
    new Portal({
      id: "s2-to-s3",
      x: 700,
      y: 240,
      width: 40,
      height: 100,
      targetStage: "stage3",
      targetPortalId: "s3-entry",
      color: "#ff4500",
    }),
  ],
};
