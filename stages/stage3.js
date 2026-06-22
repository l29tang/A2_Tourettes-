// stages/stage3.js

import { Portal } from "../src/portal.js";

export const stage3 = {
  background: "#2b0a0a",
  defaultSpawn: { x: 50, y: 300 },
  portals: [
    // Entry from stage2
    new Portal({
      id: "s3-entry",
      x: 60,
      y: 230,
      width: 40,
      height: 100,
      targetStage: "stage2",
      targetPortalId: "s2-to-s3",
      color: "#ff4500",
    }),
    // Loop back to stage1
    new Portal({
      id: "s3-to-s1",
      x: 710,
      y: 270,
      width: 40,
      height: 80,
      targetStage: "stage1",
      targetPortalId: "s1-to-s2",
      color: "#8a2be2",
    }),
  ],
};
