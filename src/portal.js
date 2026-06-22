// portal.js — Portal class with AABB hit detection

export class Portal {
  /**
   * @param {object} config
   * @param {string} config.id          - Unique ID for this portal
   * @param {number} config.x           - Left edge
   * @param {number} config.y           - Top edge
   * @param {number} config.width
   * @param {number} config.height
   * @param {string} config.targetStage - Stage key to load (e.g. "stage2")
   * @param {string} config.targetPortalId - Portal ID to spawn at in the target stage
   * @param {string} [config.color]     - Visual color (optional)
   */
  constructor({ id, x, y, width = 40, height = 70, targetStage, targetPortalId, color = "#8a2be2" }) {
    this.id = id;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.targetStage = targetStage;
    this.targetPortalId = targetPortalId;
    this.color = color;
    this.cooldown = 0; // prevent instant re-trigger
  }

  /**
   * AABB hit test — returns true if the player overlaps this portal.
   * @param {{ x: number, y: number, width: number, height: number }} player
   */
  hitsPlayer(player) {
    return (
      player.x < this.x + this.width &&
      player.x + player.width > this.x &&
      player.y < this.y + this.height &&
      player.y + player.height > this.y
    );
  }

  /**
   * Call every frame. Returns transition info if triggered, else null.
   * @param {object} player
   * @param {number} dt - delta time in ms
   */
  update(player, dt) {
    if (this.cooldown > 0) {
      this.cooldown -= dt;
      return null;
    }

    if (this.hitsPlayer(player)) {
      this.cooldown = 1000; // 1 s cooldown after teleport
      return {
        targetStage: this.targetStage,
        targetPortalId: this.targetPortalId,
      };
    }

    return null;
  }

  draw(ctx) {
    // Outer glow
    ctx.save();
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 20;
    ctx.fillStyle = this.color;
    ctx.globalAlpha = 0.7;
    ctx.fillRect(this.x, this.y, this.width, this.height);

    // Inner shimmer
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(this.x + 6, this.y + 6, this.width - 12, this.height - 12);
    ctx.restore();
  }
}
