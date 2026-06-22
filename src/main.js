// main.js — game loop entry point

import { Player } from "./player.js";
import { StageManager } from "./stageManager.js";

const canvas = document.getElementById("game");
const ctx    = canvas.getContext("2d");

const player       = new Player();
const stageManager = new StageManager(player);

// Start on stage 1
stageManager.load("stage1");

let lastTime = null;

function loop(timestamp) {
  if (!lastTime) lastTime = timestamp;
  const dt = timestamp - lastTime; // milliseconds
  lastTime = timestamp;

  // Update
  player.update(dt, canvas.width, canvas.height);
  stageManager.update(dt);

  // Draw
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stageManager.draw(ctx);
  player.draw(ctx);

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
