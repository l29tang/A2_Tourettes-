// player.js — simple player with keyboard movement

export class Player {
  constructor(x = 50, y = 300) {
    this.x = x;
    this.y = y;
    this.width = 32;
    this.height = 48;
    this.speed = 200; // px/s
    this.color = "#f0c040";

    this._keys = {};
    window.addEventListener("keydown", e => (this._keys[e.key] = true));
    window.addEventListener("keyup",   e => (this._keys[e.key] = false));
  }

  update(dt, canvasWidth, canvasHeight) {
    const move = (this.speed * dt) / 1000;

    if (this._keys["ArrowLeft"]  || this._keys["a"]) this.x -= move;
    if (this._keys["ArrowRight"] || this._keys["d"]) this.x += move;
    if (this._keys["ArrowUp"]    || this._keys["w"]) this.y -= move;
    if (this._keys["ArrowDown"]  || this._keys["s"]) this.y += move;

    // Clamp to canvas
    this.x = Math.max(0, Math.min(canvasWidth  - this.width,  this.x));
    this.y = Math.max(0, Math.min(canvasHeight - this.height, this.y));
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);

    // Simple face
    ctx.fillStyle = "#333";
    ctx.fillRect(this.x + 8,  this.y + 12, 6, 6);
    ctx.fillRect(this.x + 18, this.y + 12, 6, 6);
  }
}
