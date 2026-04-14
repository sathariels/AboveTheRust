// GlowEffect — R-9's chest glow.
// Intensity is stored in the Phaser game registry (persists across scenes).
// 1.0 = full glow, 0.0 = dark. Decreases by 0.2 each floor cleared.
class GlowEffect {
    constructor(scene, sprite) {
        this.scene  = scene;
        this.sprite = sprite;

        // Initialise registry value on first use
        if (!scene.registry.has('glowIntensity')) {
            scene.registry.set('glowIntensity', 1.0);
        }

        const intensity = scene.registry.get('glowIntensity');
        const alpha     = intensity * 0.8;

        this.glow = scene.add.ellipse(sprite.x, sprite.y - 10, 20, 16, 0xe8a020, alpha);
        this.glow.setDepth(sprite.depth + 1);

        this._pulseTween = null;
        if (intensity > 0) this._startPulse(alpha);
    }

    _startPulse(alpha) {
        this._pulseTween = this.scene.tweens.add({
            targets:  this.glow,
            alpha:    { from: alpha, to: alpha * 0.35 },
            duration: 900,
            ease:     'Sine.easeInOut',
            yoyo:     true,
            repeat:   -1
        });
    }

    // Call each frame from update() — keeps the glow on R-9's chest
    update() {
        this.glow.setPosition(this.sprite.x, this.sprite.y - 10);
    }

    // Call once when a floor is cleared — dims intensity by 0.2
    floorCleared() {
        const current = this.scene.registry.get('glowIntensity');
        const next    = Math.max(0, +(current - 0.2).toFixed(2));
        this.scene.registry.set('glowIntensity', next);

        if (this._pulseTween) this._pulseTween.stop();

        const newAlpha = next * 0.8;
        this.scene.tweens.add({
            targets:  this.glow,
            alpha:    newAlpha,
            duration: 600,
            ease:     'Linear',
            onComplete: () => {
                if (newAlpha > 0) this._startPulse(newAlpha);
            }
        });
    }

    // Call in the ending scene — extinguishes the glow for the final moment
    extinguish(onComplete) {
        if (this._pulseTween) this._pulseTween.stop();
        this.scene.registry.set('glowIntensity', 0);
        this.scene.tweens.add({
            targets:    this.glow,
            alpha:      0,
            duration:   1500,
            ease:       'Linear',
            onComplete: onComplete || null
        });
    }
}
