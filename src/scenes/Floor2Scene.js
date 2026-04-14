// Floor 2 — The Gear Chamber ("Patience")
class Floor2Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'Floor2Scene' });
    }

    init(data) {
        this.spawnX = data && data.spawnX ? data.spawnX : 150;
    }

    get FLOOR_Y() { return 548; }

    create() {
        const { width, height } = this.scale;

        this.add.rectangle(width / 2, height / 2, width, height, 0x0d0d14);

        // Stone floor
        const gfx = this.add.graphics();
        gfx.fillStyle(0x18181f);
        gfx.fillRect(0, this.FLOOR_Y + 36, width, height - this.FLOOR_Y - 36);
        gfx.lineStyle(2, 0x2e2e40);
        gfx.lineBetween(0, this.FLOOR_Y + 36, width, this.FLOOR_Y + 36);

        // R-9 placeholder (appears at spawn position)
        this.player = this.physics.add.sprite(this.spawnX, this.FLOOR_Y, 'robot', 0);
        this.player.setCollideWorldBounds(true);
        this.player.body.allowGravity = false;
        this.player.setDepth(10);
        this.player.anims.play('idle');

        this.playerController = new PlayerController(this, this.player);
        this.glowEffect       = new GlowEffect(this, this.player);

        this.add.text(10, 10, 'Floor 2 — The Gear Chamber', {
            font: '14px monospace', fill: '#333344'
        }).setDepth(50);

        this.add.text(width / 2, height - 40,
            '[Floor 2 — puzzle coming soon]',
            { font: '15px monospace', fill: '#444455' }
        ).setOrigin(0.5).setDepth(50);

        this.cameras.main.fadeIn(400, 0, 0, 0);
    }

    update() {
        if (!this.player) return;
        this.player.y = this.FLOOR_Y;
        this.player.body.setVelocityY(0);
        this.playerController.update();
        this.glowEffect.update();
    }
}
