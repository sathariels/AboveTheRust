class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Loading bar
        const barBg = this.add.rectangle(640, 360, 400, 20, 0x333333);
        const bar   = this.add.rectangle(440, 360, 0,   20, 0xe8a020);
        this.add.text(640, 330, 'Loading...', {
            font: '18px monospace', fill: '#e8a020'
        }).setOrigin(0.5);

        this.load.on('progress', (value) => {
            bar.width = 400 * value;
            bar.x     = 440 + (400 * value) / 2;
        });

        // Add real asset loads here as files arrive in assets/:
        // this.load.image('floor1-bg', 'assets/backgrounds/floor1.png');
        // Replace the generated robot with:
        // this.load.spritesheet('robot', 'assets/sprites/robot.png', { frameWidth: 48, frameHeight: 80 });
    }

    create() {
        this._generateRobotTexture();
        this._defineAnimations();
        this.scene.start('MenuScene');
    }

    // Draws R-9 into a 4-frame spritesheet texture (48×80 px per frame).
    // Swap out with a real spritesheet later — just match frame dimensions.
    _generateRobotTexture() {
        const FW     = 48;
        const FH     = 80;
        const FRAMES = 4;

        const gfx = this.make.graphics({ x: 0, y: 0, add: false });

        const drawFrame = (ox, leftDY, rightDY) => {
            // Head
            gfx.fillStyle(0x4a4a5e);
            gfx.fillRect(ox + 17, 2, 14, 14);
            // Eyes
            gfx.fillStyle(0xe8a020);
            gfx.fillRect(ox + 20, 6, 3, 3);
            gfx.fillRect(ox + 27, 6, 3, 3);
            // Neck
            gfx.fillStyle(0x3a3a4e);
            gfx.fillRect(ox + 22, 16, 4, 4);
            // Torso
            gfx.fillStyle(0x3a3a4e);
            gfx.fillRect(ox + 12, 20, 24, 22);
            // Chest glow area (GlowEffect draws on top)
            gfx.fillStyle(0xe8a020);
            gfx.fillRect(ox + 20, 27, 8, 8);
            // Arms
            gfx.fillStyle(0x323244);
            gfx.fillRect(ox + 6,  22, 6, 16);
            gfx.fillRect(ox + 36, 22, 6, 16);
            // Hips
            gfx.fillStyle(0x2a2a3e);
            gfx.fillRect(ox + 14, 42, 20, 6);
            // Left leg + foot
            gfx.fillStyle(0x323244);
            gfx.fillRect(ox + 15, 48 + leftDY, 8, 20);
            gfx.fillStyle(0x1e1e30);
            gfx.fillRect(ox + 13, 68 + leftDY, 11, 5);
            // Right leg + foot
            gfx.fillStyle(0x323244);
            gfx.fillRect(ox + 25, 48 + rightDY, 8, 20);
            gfx.fillStyle(0x1e1e30);
            gfx.fillRect(ox + 24, 68 + rightDY, 11, 5);
        };

        // Frame 0: idle
        drawFrame(0 * FW,  0,  0);
        // Frame 1: walk A — left leg up, right leg down
        drawFrame(1 * FW, -4,  4);
        // Frame 2: walk mid — neutral
        drawFrame(2 * FW,  0,  0);
        // Frame 3: walk B — left leg down, right leg up
        drawFrame(3 * FW,  4, -4);

        gfx.generateTexture('robot', FW * FRAMES, FH);
        gfx.destroy();

        // Register individual frames so anims can reference them by index
        const tex = this.textures.get('robot');
        for (let i = 0; i < FRAMES; i++) {
            tex.add(i, 0, i * FW, 0, FW, FH);
        }
    }

    _defineAnimations() {
        this.anims.create({
            key:       'idle',
            frames:    [{ key: 'robot', frame: 0 }],
            frameRate: 1,
            repeat:    -1
        });

        this.anims.create({
            key:       'walk',
            frames: [
                { key: 'robot', frame: 1 },
                { key: 'robot', frame: 2 },
                { key: 'robot', frame: 3 },
                { key: 'robot', frame: 2 }
            ],
            frameRate: 8,
            repeat:    -1
        });
    }
}
