// stageManager.js — loads stages, manages transitions

import { stage1 } from "../stages/stage1.js";
import { stage2 } from "../stages/stage2.js";
import { stage3 } from "../stages/stage3.js";

const STAGES = { stage1, stage2, stage3 };

export class StageManager {
  constructor(player) {
    this.player = player;
    this.current = null;
    this.currentKey = null;

    // Global cooldown prevents immediate re-triggering
    this.transitionCooldown = 0;
  }

  /** Load a stage by key, optionally spawning at a specific portal */
  load(stageKey, spawnPortalId = null) {
    const stageDef = STAGES[stageKey];

    if (!stageDef) {
      console.error(`Stage "${stageKey}" not found.`);
      return;
    }

    this.currentKey = stageKey;

    this.current = {
      background: stageDef.background,
      portals: stageDef.portals.map(p =>
        p.clone
          ? p.clone()
          : Object.assign(
              Object.create(Object.getPrototypeOf(p)),
              p
            )
      ),
    };

    const spawn = spawnPortalId
      ? this.current.portals.find(p => p.id === spawnPortalId)
      : null;

    if (spawn) {
      // Spawn BESIDE the portal instead of inside it
      this.player.x = spawn.x + spawn.width + 15;
      this.player.y = spawn.y + spawn.height - this.player.height;
    } else {
      this.player.x = stageDef.defaultSpawn?.x ?? 50;
      this.player.y = stageDef.defaultSpawn?.y ?? 300;
    }

    // Give player half a second before portals can trigger again
    this.transitionCooldown = 500;

    console.log(
      `Loaded ${stageKey}, player at (${this.player.x}, ${this.player.y})`
    );
  }

  /** Call every frame — checks all portals for player collision */
  update(dt) {
    if (!this.current) return;

    if (this.transitionCooldown > 0) {
      this.transitionCooldown -= dt;
      return;
    }

    for (const portal of this.current.portals) {
      const result = portal.update(this.player, dt);

      if (result) {
        console.log(`Portal triggered → ${result.targetStage}`);
        this.load(result.targetStage, result.targetPortalId);
        return;
      }
    }
  }

  draw(ctx) {
    if (!this.current) return;

    ctx.fillStyle = this.current.background;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    ctx.fillStyle = "#ffffff44";
    ctx.font = "bold 18px monospace";
    ctx.fillText(this.currentKey, 12, 24);

    for (const portal of this.current.portals) {
      portal.draw(ctx);
    }
  }
}