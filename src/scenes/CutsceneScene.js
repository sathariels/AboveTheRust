// Reusable cutscene player.
// Usage: this.scene.start('CutsceneScene', { panels: ['key1', 'key2'], nextScene: 'Floor1Scene' });
// Each panel key should be a preloaded full-screen image.
class CutsceneScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CutsceneScene' });
    }

    init(data) {
        this.panels = data.panels || [];
        this.nextScene = data.nextScene || 'Floor1Scene';
        this.currentPanel = 0;
    }

    create() {
        const { width, height } = this.scale;

        this.bg = this.add.rectangle(width / 2, height / 2, width, height, 0x000000);

        if (this.panels.length === 0) {
            // No panels configured yet — skip straight to next scene
            this.scene.start(this.nextScene);
            return;
        }

        this.panelImage = this.add.image(width / 2, height / 2, this.panels[0])
            .setDisplaySize(width, height);

        // Advance hint
        this.hint = this.add.text(width - 20, height - 20, 'SPACE / CLICK to advance', {
            font: '16px monospace',
            fill: '#666666'
        }).setOrigin(1, 1);

        this.tweens.add({
            targets: this.hint,
            alpha: 0,
            duration: 800,
            yoyo: true,
            repeat: -1
        });

        this.input.keyboard.on('keydown-SPACE', () => this.advance());
        this.input.on('pointerdown', () => this.advance());
    }

    advance() {
        this.currentPanel++;
        if (this.currentPanel >= this.panels.length) {
            this.scene.start(this.nextScene);
        } else {
            this.cameras.main.fadeOut(150, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.panelImage.setTexture(this.panels[this.currentPanel]);
                this.cameras.main.fadeIn(150, 0, 0, 0);
            });
        }
    }
}
