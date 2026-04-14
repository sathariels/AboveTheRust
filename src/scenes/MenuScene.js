class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const { width, height } = this.scale;

        // Background
        this.add.rectangle(width / 2, height / 2, width, height, 0x0a0a0a);

        // Amber accent line
        this.add.rectangle(width / 2, height / 2 + 60, 200, 2, 0xe8a020);

        // Title
        this.add.text(width / 2, height / 2 - 80, 'IRONHEART', {
            font: 'bold 72px monospace',
            fill: '#e8a020',
            stroke: '#000',
            strokeThickness: 4
        }).setOrigin(0.5);

        // Subtitle
        this.add.text(width / 2, height / 2 + 20, 'A robot. A tower. A final gift.', {
            font: '20px monospace',
            fill: '#aaaaaa'
        }).setOrigin(0.5);

        // Start prompt
        const startText = this.add.text(width / 2, height / 2 + 140, 'PRESS SPACE TO BEGIN', {
            font: '22px monospace',
            fill: '#e8a020'
        }).setOrigin(0.5);

        // Blink the start prompt
        this.tweens.add({
            targets: startText,
            alpha: 0,
            duration: 700,
            ease: 'Linear',
            yoyo: true,
            repeat: -1
        });

        // Start on SPACE or click
        this.input.keyboard.once('keydown-SPACE', () => this.startGame());
        this.input.once('pointerdown', () => this.startGame());
    }

    startGame() {
        // Cutscene 01 plays before Floor 1
        this.scene.start('CutsceneScene', {
            panels: [], // add panel image keys here once assets exist
            nextScene: 'Floor1Scene'
        });
    }
}
