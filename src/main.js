const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#0a0a0a',
    scene: [
        BootScene,
        MenuScene,
        CutsceneScene,
        Floor1Scene,
        Floor2Scene,
        Floor3Scene,
        Floor4Scene,
        Floor5Scene,
        EndingScene
    ],
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

const game = new Phaser.Game(config);
