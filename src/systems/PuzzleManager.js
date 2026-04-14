// PuzzleManager — sequence-based puzzle state for a single floor.
// Each floor scene creates its own instance.
class PuzzleManager {
    constructor(scene) {
        this.scene       = scene;
        this.sequence    = [];
        this.progress    = 0;
        this.solved      = false;
        this.onSolve     = null;
        this.onWrongStep = null; // fired when player interacts in wrong order
    }

    // sequence  — ordered array of key strings, e.g. ['lever1', 'lever3', 'lever2']
    // callbacks — { onSolve, onWrongStep }
    setup(sequence, { onSolve, onWrongStep } = {}) {
        this.sequence    = sequence;
        this.progress    = 0;
        this.solved      = false;
        this.onSolve     = onSolve     || null;
        this.onWrongStep = onWrongStep || null;
    }

    // Call when the player interacts with an object.
    // key — string identifier matching one of the sequence entries.
    interact(key) {
        if (this.solved) return;

        if (key === this.sequence[this.progress]) {
            this.progress++;
            if (this.progress >= this.sequence.length) {
                this.solved = true;
                if (this.onSolve) this.onSolve();
            }
        } else {
            this.progress = 0;
            if (this.onWrongStep) this.onWrongStep();
        }
    }

    reset() {
        this.progress = 0;
        this.solved   = false;
    }
}
