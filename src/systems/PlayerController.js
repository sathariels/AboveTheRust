// PlayerController — R-9 left/right movement only. No vertical physics.
// Interaction is handled separately by InteractionManager.
class PlayerController {
    static SPEED = 200; // px/sec — tweak here

    constructor(scene, sprite) {
        this.scene  = scene;
        this.sprite = sprite;
        this.locked = false; // set true during transitions / cutscenes

        this.cursors = scene.input.keyboard.createCursorKeys();
        this.wasd    = scene.input.keyboard.addKeys({
            left:  Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });
    }

    // Call every frame from the scene's update()
    update() {
        if (this.locked) {
            this.sprite.body.setVelocityX(0);
            return;
        }

        const left  = this.cursors.left.isDown  || this.wasd.left.isDown;
        const right = this.cursors.right.isDown || this.wasd.right.isDown;

        if (left) {
            this.sprite.body.setVelocityX(-PlayerController.SPEED);
            this.sprite.setFlipX(true);
            this.sprite.anims.play('walk', true);
        } else if (right) {
            this.sprite.body.setVelocityX(PlayerController.SPEED);
            this.sprite.setFlipX(false);
            this.sprite.anims.play('walk', true);
        } else {
            this.sprite.body.setVelocityX(0);
            this.sprite.anims.play('idle', true);
        }
    }

    lock()   { this.locked = true;  this.sprite.body.setVelocityX(0); }
    unlock() { this.locked = false; }
}
