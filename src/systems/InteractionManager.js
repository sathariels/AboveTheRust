// InteractionManager — reusable interaction system.
// Any scene can register objects with callbacks. When R-9 is in range,
// the object gets an amber highlight glow. SPACE or E triggers the callback.
class InteractionManager {
    static RANGE = 90; // pixels — distance from player centre to object centre

    constructor(scene, playerSprite) {
        this.scene   = scene;
        this.player  = playerSprite;
        this.entries = []; // { obj, callback, highlightGfx }

        this.spaceKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.eKey     = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    }

    // Register a Phaser GameObject as interactable.
    // obj      — any GameObject with .x, .y, and .getBounds()
    // callback — function() called when player presses SPACE/E within range
    register(obj, callback) {
        const highlightGfx = this.scene.add.graphics();
        highlightGfx.setVisible(false);
        highlightGfx.setDepth(20);
        this.entries.push({ obj, callback, highlightGfx });
        return this;
    }

    unregister(obj) {
        const idx = this.entries.findIndex(e => e.obj === obj);
        if (idx !== -1) {
            this.entries[idx].highlightGfx.destroy();
            this.entries.splice(idx, 1);
        }
    }

    // Call every frame from the scene's update()
    update() {
        let nearest     = null;
        let nearestDist = Infinity;

        for (const entry of this.entries) {
            const dist = Phaser.Math.Distance.Between(
                this.player.x, this.player.y,
                entry.obj.x,   entry.obj.y
            );

            const inRange = dist <= InteractionManager.RANGE;
            entry.highlightGfx.setVisible(inRange);

            if (inRange) {
                // Draw amber glow outline around the object
                entry.highlightGfx.clear();
                entry.highlightGfx.lineStyle(2, 0xe8a020, 0.85);
                const b = entry.obj.getBounds();
                entry.highlightGfx.strokeRect(b.x - 5, b.y - 5, b.width + 10, b.height + 10);

                if (dist < nearestDist) {
                    nearest     = entry;
                    nearestDist = dist;
                }
            }
        }

        // Fire callback on key press
        if (nearest && (
            Phaser.Input.Keyboard.JustDown(this.spaceKey) ||
            Phaser.Input.Keyboard.JustDown(this.eKey)
        )) {
            nearest.callback();
        }
    }

    destroy() {
        for (const entry of this.entries) {
            entry.highlightGfx.destroy();
        }
        this.entries = [];
    }
}
