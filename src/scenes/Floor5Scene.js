// Floor 5 — The Summit ("The Gift")
class Floor5Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'Floor5Scene' });
    }

    create() {
        const { width, height } = this.scale;

        this.add.rectangle(width / 2, height / 2, width, height, 0x0a0a10);

        this.add.text(10, 10, 'Floor 5 — The Summit', {
            font: '14px monospace', fill: '#444444'
        });

        this.add.text(width / 2, height - 40, '[Floor 5 — work in progress] SPACE to continue', {
            font: '16px monospace', fill: '#555555'
        }).setOrigin(0.5);

        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.start('CutsceneScene', {
                panels: [],
                nextScene: 'EndingScene'
            });
        });
    }
}
