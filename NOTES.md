# IRONHEART — Dev Notes

## Session 1 — 2026-04-13

### What was built
- Full project scaffold created from scratch
- Directory structure: `src/scenes/`, `src/systems/`, `assets/` subfolders
- `index.html` — loads Phaser 3.87 via CDN, includes all scene and system scripts
- `src/main.js` — Phaser game config (1280x720, FIT scale, arcade physics)
- All 9 scene stubs: BootScene, MenuScene, CutsceneScene, Floor1–5Scene, EndingScene
- All 3 systems: PuzzleManager, PlayerController, GlowEffect
- Game flow is wired end-to-end (Menu → Cutscene01 → Floor1 → ... → Floor5 → Cutscene03 → Ending)

---

## Session 2 — 2026-04-14

### What was built

**1. PlayerController (rewritten)**
- Left/right only movement, no vertical physics
- Speed is a static constant: `PlayerController.SPEED = 200`
- `lock()` / `unlock()` methods for transitions and cutscenes
- Interaction removed — now handled by InteractionManager
- File: `src/systems/PlayerController.js`

**2. InteractionManager (new)**
- Reusable: `manager.register(gameObject, callback)` — any object in any scene
- Amber highlight glow (`strokeRect`) appears around in-range objects
- SPACE or E triggers nearest in-range object's callback
- Range constant: `InteractionManager.RANGE = 90`
- File: `src/systems/InteractionManager.js`

**3. GlowEffect (updated)**
- Intensity stored in Phaser game registry — persists across scene transitions
- Starts at 1.0, decreases by 0.2 per `floorCleared()` call
- Sine-wave pulse tween follows R-9 each frame
- `extinguish(onComplete)` for the ending scene
- File: `src/systems/GlowEffect.js`

**4. PuzzleManager (updated)**
- Renamed `onReset` → `onWrongStep` for clarity
- File: `src/systems/PuzzleManager.js`

**5. BootScene (updated)**
- Generates R-9 as a 4-frame procedural spritesheet (48×80 px per frame)
- Defines `idle` and `walk` animations
- Swap in real spritesheet later by uncommenting load line in `preload()`

**6. Floor 1 — The Entry Hall (fully implemented)**
- R-9 spawns at bottom-left, walks on a fixed floor Y
- 3 lever puzzle: correct sequence is lever1 → lever3 → lever2
- Wrong step: screen shake + red flash + all levers reset visually
- Correct sequence: gate rises, stair zone unlocks
- Glyph on left wall: examine to read "Two figures, hand in hand..."
- Stair climb: R-9 walks right, fades to black, Floor2Scene starts with R-9 at bottom-left
- Lock icon disappears when puzzle is solved
- File: `src/scenes/Floor1Scene.js`

**7. Floor2Scene (updated)**
- Accepts `{ spawnX }` from transition data
- R-9 appears and is moveable (stub, puzzle not yet built)

### What works
- Full system: open index.html → title screen → Floor 1 with R-9 moving, levers, glyph, stair transition
- Glow intensity tracked in registry across floor transitions
- Interaction highlights work for both levers and glyph

### What's next
- Build Floor 2 puzzle (two interlinked mechanisms)
- Source or generate: R-9 spritesheet, floor backgrounds, audio
- Add ambient sounds (footstep metal, gear click, puzzle solve chime)
- Cutscene panels for Cutscene 01 (plays before Floor 1)

### Known issues / blockers
- No real audio yet — wrong-step feedback is visual only (shake + flash)
- R-9 is a procedurally drawn placeholder — real spritesheet needed before submission
- Floor 3, 4, 5 are still stub scenes
