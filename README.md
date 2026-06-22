# Portal Game

A simple 2D game with portal hit detection and stage transitions.

## Structure

```
portal-game/
├── src/
│   ├── main.js        # Game loop & entry point
│   ├── player.js      # Player entity
│   ├── portal.js      # Portal class + hit detection
│   └── stageManager.js # Stage loading & transitions
├── stages/
│   ├── stage1.js
│   ├── stage2.js
│   └── stage3.js
├── index.html
└── README.md
```

## How Portals Work

Each portal has:
- A position `(x, y)` and size `(width, height)`
- A `targetStage` — which stage it leads to
- A `targetPortalId` — where the player spawns in that stage

Hit detection uses simple AABB (axis-aligned bounding box).

## Running

Just open `index.html` in a browser — no build step needed.
