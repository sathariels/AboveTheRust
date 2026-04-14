// Floor 3 — The Mirror Vault ("Reflection")
class Floor3Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'Floor3Scene' });
    }

    create() {
        const { width, height } = this.scale;

        this.add.rectangle(width / 2, height / 2, width, height, 0x0a0d14);

        this.add.text(10, 10, 'Floor 3 — The Mirror Vault', {
            font: '14px monospace', fill: '#444444'
        });

        this.add.text(width / 2, height - 40, '[Floor 3 — work in progress] SPACE to continue', {
            font: '16px monospace', fill: '#555555'
        }).setOrigin(0.5);

        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.start('Floor4Scene');
        });
    }
}
