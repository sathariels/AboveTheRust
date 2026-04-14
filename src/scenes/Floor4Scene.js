// Floor 4 — The Bell Tower ("Sacrifice")
class Floor4Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'Floor4Scene' });
    }

    create() {
        const { width, height } = this.scale;

        this.add.rectangle(width / 2, height / 2, width, height, 0x0d0a0a);

        this.add.text(10, 10, 'Floor 4 — The Bell Tower', {
            font: '14px monospace', fill: '#444444'
        });

        this.add.text(width / 2, height - 40, '[Floor 4 — work in progress] SPACE to continue', {
            font: '16px monospace', fill: '#555555'
        }).setOrigin(0.5);

        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.start('Floor5Scene');
        });
    }
}
