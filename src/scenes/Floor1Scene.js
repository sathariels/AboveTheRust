// Floor 1 — The Entry Hall ("Awakening")
// Tutorial floor: 3-lever gear puzzle teaches move → approach → interact → solve.
class Floor1Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'Floor1Scene' });
    }

    init(data) {
        // spawnX/spawnY passed when entering from another floor
        this.spawnX = data && data.spawnX ? data.spawnX : 150;
    }

    // Layout constants
    get FLOOR_Y()         { return 548; } // R-9 centre Y when standing
    get GROUND_LINE()     { return this.FLOOR_Y + 36; } // visual floor surface
    get STAIR_TRIGGER_X() { return 1170; } // x at which stair climb begins

    create() {
        this._buildBackground();
        this._spawnPlayer();
        this._buildPuzzle();
        this._buildStairs();
        this._buildGlyph();

        // Dev label
        this.add.text(10, 10, 'Floor 1 — The Entry Hall', {
            font: '14px monospace', fill: '#333344'
        }).setDepth(50);

        this.cameras.main.fadeIn(400, 0, 0, 0);

        this.stairTriggered = false;
    }

    // -------------------------------------------------------------------------
    // Background
    // -------------------------------------------------------------------------
    _buildBackground() {
        const W = 1280, H = 720;

        // Sky / upper wall
        this.add.rectangle(W / 2, H / 2, W, H, 0x0d0d16);

        const gfx = this.add.graphics();

        // Stone floor slab
        gfx.fillStyle(0x18181f);
        gfx.fillRect(0, this.GROUND_LINE, W, H - this.GROUND_LINE);

        // Floor edge highlight
        gfx.lineStyle(2, 0x2e2e40);
        gfx.lineBetween(0, this.GROUND_LINE, W, this.GROUND_LINE);

        // Horizontal stone block lines on walls
        gfx.lineStyle(1, 0x191924, 0.6);
        for (let y = 40; y < this.GROUND_LINE; y += 60) {
            gfx.lineBetween(0, y, W, y);
        }
        // Vertical stone block joints (staggered)
        for (let row = 0; row < 10; row++) {
            const offset = row % 2 === 0 ? 0 : 80;
            for (let x = offset; x < W; x += 160) {
                gfx.lineBetween(x, row * 60, x, row * 60 + 60);
            }
        }

        // Torch on left wall
        this.add.rectangle(90, 220, 10, 18, 0xe8a020).setDepth(2);
        const torchGlow = this.add.ellipse(90, 200, 90, 120, 0xe8a020, 0.07).setDepth(1);
        this.tweens.add({
            targets: torchGlow, alpha: { from: 0.07, to: 0.14 },
            duration: 1100, ease: 'Sine.easeInOut', yoyo: true, repeat: -1
        });
    }

    // -------------------------------------------------------------------------
    // Player
    // -------------------------------------------------------------------------
    _spawnPlayer() {
        this.player = this.physics.add.sprite(this.spawnX, this.FLOOR_Y, 'robot', 0);
        this.player.setCollideWorldBounds(true);
        this.player.body.allowGravity = false;
        this.player.body.setSize(32, 70); // tighter hitbox
        this.player.setDepth(10);
        this.player.anims.play('idle');

        this.playerController   = new PlayerController(this, this.player);
        this.interactionManager = new InteractionManager(this, this.player);
        this.glowEffect         = new GlowEffect(this, this.player);
        this.puzzleManager      = new PuzzleManager(this);
    }

    // -------------------------------------------------------------------------
    // Gear puzzle — 3 levers, correct sequence: lever1 → lever3 → lever2
    // -------------------------------------------------------------------------
    _buildPuzzle() {
        const leverY = this.FLOOR_Y - 90; // lever Y on wall, within reach

        this.levers = [
            this._makeLever(300,  leverY, 'lever1', '1'),
            this._makeLever(640,  leverY, 'lever2', '2'),
            this._makeLever(980,  leverY, 'lever3', '3')
        ];

        // Gate blocks the right staircase until solved
        this.gate = this.add.rectangle(1165, this.FLOOR_Y - 40, 18, 140, 0x44445a);
        this.gate.setDepth(8);

        this.puzzleManager.setup(['lever1', 'lever3', 'lever2'], {
            onSolve:     () => this._onPuzzleSolved(),
            onWrongStep: () => this._onWrongStep()
        });

        // Register each lever with InteractionManager
        for (const lever of this.levers) {
            this.interactionManager.register(lever.plate, () => {
                this._pullLever(lever);
            });
        }
    }

    _makeLever(x, y, key, label) {
        // Wall mount plate
        const plate = this.add.rectangle(x, y, 22, 12, 0x555566);
        plate.setDepth(5);

        // Lever handle — pivot at bottom centre
        const handle = this.add.rectangle(x, y - 14, 7, 28, 0x9999bb);
        handle.setOrigin(0.5, 1); // bottom-centre pivot
        handle.setDepth(6);

        // Number label above
        this.add.text(x, y - 56, label, {
            font: '13px monospace', fill: '#555566'
        }).setOrigin(0.5).setDepth(5);

        return { plate, handle, key, pulled: false };
    }

    _pullLever(lever) {
        if (lever.pulled || this.puzzleManager.solved) return;
        lever.pulled = true;

        // Tilt handle to pulled position
        this.tweens.add({
            targets: lever.handle, angle: 50,
            duration: 180, ease: 'Power2'
        });

        this.puzzleManager.interact(lever.key);
    }

    _onWrongStep() {
        // Reset all lever visuals
        for (const lever of this.levers) {
            lever.pulled = false;
            this.tweens.add({
                targets: lever.handle, angle: 0,
                duration: 200, ease: 'Power2'
            });
        }

        // Screen shake + red flash (clunk feedback — audio placeholder)
        this.cameras.main.shake(280, 0.009);
        this.cameras.main.flash(120, 80, 0, 0);
    }

    _onPuzzleSolved() {
        // Gate rises out of the way
        this.tweens.add({
            targets: this.gate, y: this.gate.y - 200,
            duration: 700, ease: 'Power2',
            onComplete: () => { this.stairUnlocked = true; }
        });

        // Amber flash — success
        this.cameras.main.flash(200, 100, 55, 0);
    }

    // -------------------------------------------------------------------------
    // Stair zones
    // -------------------------------------------------------------------------
    _buildStairs() {
        this.stairUnlocked = false;
        const gfx = this.add.graphics().setDepth(3);

        // Right stairs (go up — leads to Floor 2)
        gfx.fillStyle(0x1e1e2a);
        for (let i = 0; i < 5; i++) {
            gfx.fillRect(1160 + i * 22, this.GROUND_LINE - i * 18, 22, 18);
        }
        // Step edge lines
        gfx.lineStyle(1, 0x2e2e40);
        for (let i = 0; i < 5; i++) {
            gfx.lineBetween(1160 + i * 22, this.GROUND_LINE - i * 18,
                            1182 + i * 22, this.GROUND_LINE - i * 18);
        }

        // Lock icon on gate area (disappears when solved)
        this.lockIcon = this.add.text(1164, this.FLOOR_Y - 110, '🔒', {
            font: '18px sans-serif'
        }).setOrigin(0.5).setDepth(9);

        // Left wall (no lower floor — just a blocked arch)
        gfx.fillStyle(0x181820);
        gfx.fillRect(0, this.GROUND_LINE - 90, 60, 90);
    }

    // -------------------------------------------------------------------------
    // Glyph — parent & child carving on the left wall
    // -------------------------------------------------------------------------
    _buildGlyph() {
        const gx = 200, gy = this.FLOOR_Y - 160;

        // Stone tablet background
        const tablet = this.add.rectangle(gx, gy, 64, 88, 0x16161e);
        tablet.setStrokeStyle(1, 0x2a2a38);
        tablet.setDepth(4);

        // Carved figures
        const gfx = this.add.graphics().setDepth(5);
        gfx.lineStyle(1, 0x77778a, 0.75);

        // Parent figure
        gfx.strokeCircle(gx - 10, gy - 26, 6);
        gfx.lineBetween(gx - 10, gy - 20, gx - 10, gy - 4);
        gfx.lineBetween(gx - 10, gy - 14, gx - 17, gy - 6);
        gfx.lineBetween(gx - 10, gy - 14, gx - 3,  gy - 6);
        gfx.lineBetween(gx - 10, gy - 4,  gx - 14, gy + 10);
        gfx.lineBetween(gx - 10, gy - 4,  gx - 6,  gy + 10);

        // Child figure (smaller, holding parent's hand)
        gfx.strokeCircle(gx + 8, gy - 20, 4);
        gfx.lineBetween(gx + 8, gy - 16, gx + 8, gy - 4);
        gfx.lineBetween(gx + 8, gy - 11, gx + 3,  gy - 5); // hand toward parent
        gfx.lineBetween(gx + 8, gy - 11, gx + 13, gy - 5);
        gfx.lineBetween(gx + 8, gy - 4,  gx + 5,  gy + 8);
        gfx.lineBetween(gx + 8, gy - 4,  gx + 11, gy + 8);

        this.interactionManager.register(tablet, () => this._showGlyphText());

        this._glyphActive = false;
    }

    _showGlyphText() {
        if (this._glyphActive) return;
        this._glyphActive = true;

        const msg = this.add.text(640, 660,
            '"Two figures, hand in hand. The smaller one glows."',
            { font: 'italic 17px monospace', fill: '#aaaaaa', stroke: '#000', strokeThickness: 3 }
        ).setOrigin(0.5).setDepth(50).setAlpha(0);

        this.tweens.add({
            targets: msg, alpha: 1, duration: 400,
            onComplete: () => {
                this.time.delayedCall(3200, () => {
                    this.tweens.add({
                        targets: msg, alpha: 0, duration: 400,
                        onComplete: () => { msg.destroy(); this._glyphActive = false; }
                    });
                });
            }
        });
    }

    // -------------------------------------------------------------------------
    // Update loop
    // -------------------------------------------------------------------------
    update() {
        if (!this.player) return;

        // Clamp to floor — no vertical movement on this floor
        this.player.y = this.FLOOR_Y;
        this.player.body.setVelocityY(0);

        this.playerController.update();
        this.interactionManager.update();
        this.glowEffect.update();

        // Hide lock icon once puzzle solved
        if (this.puzzleManager.solved && this.lockIcon.visible) {
            this.lockIcon.setVisible(false);
        }

        // Stair trigger — right side, only after puzzle solved
        if (!this.stairTriggered && this.stairUnlocked &&
            this.player.x >= this.STAIR_TRIGGER_X) {
            this._climbStairs();
        }
    }

    // -------------------------------------------------------------------------
    // Stair transition
    // -------------------------------------------------------------------------
    _climbStairs() {
        this.stairTriggered = true;
        this.playerController.lock();

        // Walk R-9 a little further right then fade to next floor
        this.tweens.add({
            targets: this.player, x: this.player.x + 90,
            duration: 600, ease: 'Linear',
            onComplete: () => {
                this.cameras.main.fadeOut(350, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    this.glowEffect.floorCleared();
                    this.scene.start('Floor2Scene', { spawnX: 150 });
                });
            }
        });
    }
}
