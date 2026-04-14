// EndingScene — the final moment. No score, no restart. Just the image and silence.
class EndingScene extends Phaser.Scene {
    constructor() {
        super({ key: 'EndingScene' });
    }

    create() {
        const { width, height } = this.scale;

        // Start black
        this.cameras.main.setBackgroundColor('#000000');

        // TODO: replace with actual ending artwork once assets exist
        // Placeholder ending sequence
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000);

        // "IRONHEART" title card
        const title = this.add.text(width / 2, height / 2 - 40, 'IRONHEART', {
            font: 'bold 64px monospace',
            fill: '#e8a020'
        }).setOrigin(0.5).setAlpha(0);

        const thanks = this.add.text(width / 2, height / 2 + 40, 'Thank you for playing', {
            font: '22px monospace',
            fill: '#888888'
        }).setOrigin(0.5).setAlpha(0);

        // Fade in title and thanks after a pause
        this.time.delayedCall(1000, () => {
            this.tweens.add({
                targets: [title, thanks],
                alpha: 1,
                duration: 2000,
                ease: 'Linear'
            });
        });
    }
}
