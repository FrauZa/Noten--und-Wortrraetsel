/**
 * Notenmeister Core Logic
 * Author: Antigravity
 */

const NOTES_CONFIG = {
    // Stammtöne
    'C': { keys: ['c/4'], duration: 'q' },
    'D': { keys: ['d/4'], duration: 'q' },
    'E': { keys: ['e/4'], duration: 'q' },
    'F': { keys: ['f/4'], duration: 'q' },
    'G': { keys: ['g/4'], duration: 'q' },
    'A': { keys: ['a/4'], duration: 'q' },
    'H': { keys: ['b/4'], duration: 'q' },
    'C\'': { keys: ['c/5'], duration: 'q' },

    // Mit Kreuz
    'cis': { keys: ['c#/4'], duration: 'q' },
    'dis': { keys: ['d#/4'], duration: 'q' },
    'eis': { keys: ['e#/4'], duration: 'q' },
    'fis': { keys: ['f#/4'], duration: 'q' },
    'gis': { keys: ['g#/4'], duration: 'q' },
    'ais': { keys: ['a#/4'], duration: 'q' },
    'his': { keys: ['b#/4'], duration: 'q' },

    // Mit Be
    'ces': { keys: ['cb/4'], duration: 'q' },
    'des': { keys: ['db/4'], duration: 'q' },
    'es': { keys: ['eb/4'], duration: 'q' },
    'fes': { keys: ['fb/4'], duration: 'q' },
    'ges': { keys: ['gb/4'], duration: 'q' },
    'as': { keys: ['ab/4'], duration: 'q' },
    'b': { keys: ['bb/4'], duration: 'q' }
};

const NOTE_TO_LETTERS = {
    'cis': 'CIS', 'dis': 'DIS', 'eis': 'EIS', 'fis': 'FIS', 'gis': 'GIS', 'ais': 'AIS', 'his': 'HIS',
    'ces': 'CES', 'des': 'DES', 'es': 'ES', 'fes': 'FES', 'ges': 'GES', 'as': 'AS',
    'b': 'B', 'H': 'H', 'C': 'C', 'D': 'D', 'E': 'E', 'F': 'F', 'G': 'G', 'A': 'A', "C'": 'C'
};

const WORDS = {
    nature: [
        { word: 'AFFE', notes: ['A', 'F', 'F', 'E'] },
        { word: 'ELEFANT', notes: ['E', 'L', 'E', 'F', 'A', 'N', 'T'] },
        { word: 'CAFE', notes: ['C', 'A', 'F', 'E'] },
        { word: 'DACH', notes: ['D', 'A', 'C', 'H'] },
        { word: 'FACH', notes: ['F', 'A', 'C', 'H'] },
        { word: 'EHE', notes: ['E', 'H', 'E'] },
        { word: 'FLAGGE', notes: ['F', 'L', 'A', 'G', 'G', 'E'] },
        { word: 'GANS', notes: ['G', 'A', 'N', 'S'] },
        { word: 'ANDERS', notes: ['A', 'N', 'D', 'E', 'R', 'S'] },
        { word: 'HAFEN', notes: ['H', 'A', 'F', 'E', 'N'] },
        { word: 'DECKE', notes: ['D', 'E', 'C', 'K', 'E'] },
        { word: 'EGAL', notes: ['E', 'G', 'A', 'L'] },
        { word: 'DANKE', notes: ['D', 'A', 'N', 'K', 'E'] },
        { word: 'FENSTER', notes: ['F', 'E', 'N', 'S', 'T', 'E', 'R'] },
        { word: 'SAGEN', notes: ['S', 'A', 'G', 'E', 'N'] },
        { word: 'DENKEN', notes: ['D', 'E', 'N', 'K', 'E', 'N'] },
        { word: 'DACKEL', notes: ['D', 'A', 'C', 'K', 'E', 'L'] },
        { word: 'DECKEL', notes: ['D', 'E', 'C', 'K', 'E', 'L'] },
        { word: 'AMEISE', notes: ['A', 'M', 'E', 'I', 'S', 'E'] },
        { word: 'FERSE', notes: ['F', 'E', 'R', 'S', 'E'] },
        { word: 'HAND', notes: ['H', 'A', 'N', 'D'] },
        { word: 'GELD', notes: ['G', 'E', 'L', 'D'] },
        { word: 'ENDE', notes: ['E', 'N', 'D', 'E'] },
        { word: 'HELM', notes: ['H', 'E', 'L', 'M'] },
        { word: 'ELFE', notes: ['E', 'L', 'F', 'E'] },
        { word: 'ACHT', notes: ['A', 'C', 'H', 'T'] }
    ],
    pro: [
        { word: 'BACH', notes: ['b', 'A', 'C', 'H'] },
        { word: 'BADEN', notes: ['b', 'A', 'D', 'E', 'N'] },
        { word: 'HABEN', notes: ['H', 'A', 'b', 'E', 'N'] },
        { word: 'GABE', notes: ['G', 'A', 'b', 'E'] },
        { word: 'BADEHOSE', notes: ['b', 'A', 'D', 'E', 'H', 'O', 'S', 'E'] },
        { word: 'FISCH', notes: ['fis', 'C', 'H'] },
        { word: 'SCHAF', notes: ['S', 'C', 'H', 'A', 'F'] },
        { word: 'ASCHE', notes: ['as', 'C', 'H', 'E'] },
        { word: 'ESSEN', notes: ['es', 'S', 'E', 'N'] },
        { word: 'FASS', notes: ['F', 'as', 'S'] },
        { word: 'FLEISCH', notes: ['F', 'L', 'eis', 'C', 'H'] },
        { word: 'GESICHT', notes: ['ges', 'I', 'C', 'H', 'T'] },
        { word: 'NASEN', notes: ['N', 'as', 'E', 'N'] },
        { word: 'FISCHE', notes: ['fis', 'C', 'H', 'E'] },
        { word: 'GESANG', notes: ['ges', 'A', 'N', 'G'] },
        { word: 'FLASCHE', notes: ['F', 'L', 'as', 'C', 'H', 'E'] },
        { word: 'EISEN', notes: ['eis', 'E', 'N'] },
        { word: 'BISSEN', notes: ['b', 'I', 'S', 'S', 'E', 'N'] },
        { word: 'GEIST', notes: ['G', 'eis', 'T'] },
        { word: 'GESCHICK', notes: ['ges', 'C', 'H', 'I', 'C', 'H'] }, // Corrected spelling
        { word: 'FLUSS', notes: ['F', 'L', 'U', 'as', 'S'] },
        { word: 'DISCO', notes: ['dis', 'C', 'O'] }
    ]
};

class Notenmeister {
    constructor() {
        this.mode = 0;
        this.timeLeft = 180;
        this.timer = null;
        this.score = 0;
        this.total = 0;
        this.currentNote = null;
        this.lastNote = null;
        this.currentPuzzle = null;
        this.lastPuzzle = null;
        this.usedPuzzles = new Set();
        this.userWordInput = [];

        this.init();
    }

    init() {
        this.canvas = document.getElementById('canvas');
        this.VF = Vex.Flow;
        this.renderer = new this.VF.Renderer(this.canvas, this.VF.Renderer.Backends.CANVAS);
        this.context = this.renderer.getContext();
    }

    start(mode) {
        this.mode = mode;
        this.score = 0;
        this.total = 0;
        this.timeLeft = 180;
        this.lastNote = null;
        this.usedPuzzles.clear();

        document.getElementById('start-screen').classList.remove('active');
        document.getElementById('game-screen').classList.add('active');
        document.getElementById('result-screen').classList.remove('active');

        this.nextQuestion();
        this.startTimer();
    }

    startTimer() {
        if (this.timer) clearInterval(this.timer);
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerUI();
            if (this.timeLeft <= 0) this.endRound();
        }, 1000);
    }

    updateTimerUI() {
        const min = Math.floor(this.timeLeft / 60);
        const sec = this.timeLeft % 60;
        const fill = document.getElementById('timer-fill');
        document.getElementById('timer-text').textContent =
            `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;

        const percent = (this.timeLeft / 180) * 100;
        fill.style.width = `${percent}%`;

        if (percent < 20) fill.className = 'timer-fill danger';
        else if (percent < 50) fill.className = 'timer-fill warning';
        else fill.className = 'timer-fill';
    }

    nextQuestion() {
        const buttonArea = document.getElementById('button-area');
        const puzzleDisplay = document.getElementById('puzzle-display');
        buttonArea.innerHTML = '';

        let possibleNotes = [];
        if (this.mode === 1) possibleNotes = ['C', 'D', 'E', 'F', 'G', 'A', 'H', 'C\''];
        else if (this.mode === 3) possibleNotes = ['cis', 'dis', 'eis', 'fis', 'gis', 'ais', 'his'];
        else if (this.mode === 4) possibleNotes = ['ces', 'des', 'es', 'fes', 'ges', 'as', 'b'];
        else if (this.mode === 2 || this.mode === 5) {
            this.setupWordPuzzle();
            return;
        }

        puzzleDisplay.classList.add('hidden');

        // Prevent same note twice in a row
        let selectedNote;
        do {
            selectedNote = possibleNotes[Math.floor(Math.random() * possibleNotes.length)];
        } while (selectedNote === this.lastNote && possibleNotes.length > 1);

        this.currentNote = selectedNote;
        this.lastNote = selectedNote;
        this.renderNotes([this.currentNote]);

        possibleNotes.forEach(note => {
            const btn = document.createElement('button');
            btn.className = 'btn note-btn';
            btn.textContent = note;
            btn.onclick = () => this.checkAnswer(note, btn);
            buttonArea.appendChild(btn);
        });
    }

    setupWordPuzzle() {
        const puzzlePool = this.mode === 2 ? WORDS.nature : WORDS.pro;

        // Filter out puzzles already used in this round
        let availablePuzzles = puzzlePool.filter(p => !this.usedPuzzles.has(p.word));

        // If all words used, reset for the pool
        if (availablePuzzles.length === 0) {
            this.usedPuzzles.clear();
            availablePuzzles = [...puzzlePool];
        }

        let selectedPuzzle = availablePuzzles[Math.floor(Math.random() * availablePuzzles.length)];

        this.currentPuzzle = selectedPuzzle;
        this.usedPuzzles.add(selectedPuzzle.word);
        this.lastPuzzle = selectedPuzzle;
        this.userWordInput = [];

        // Auto-fill non-note characters
        this.currentPuzzle.notes.forEach(note => {
            if (!NOTES_CONFIG[note]) {
                this.userWordInput.push(note);
            } else {
                this.userWordInput.push(null);
            }
        });

        const puzzleDisplay = document.getElementById('puzzle-display');
        puzzleDisplay.classList.remove('hidden');
        this.updatePuzzleDisplay();

        this.renderNotes(this.currentPuzzle.notes);

        const buttonArea = document.getElementById('button-area');
        let buttonNotes = [];

        if (this.mode === 2) {
            buttonNotes = ['C', 'D', 'E', 'F', 'G', 'A', 'H', 'C\''];
        } else {
            // Mode 5 sequence according to user request (fixing 'eid' typo and using requested labels)
            buttonNotes = ['ces', 'c', 'cis', 'des', 'd', 'dis', 'es', 'e', 'eis', 'fes', 'f', 'fis', 'ges', 'g', 'gis', 'as', 'a', 'ais', 'b', 'h', 'his'];
        }

        buttonNotes.forEach(note => {
            const btn = document.createElement('button');
            btn.className = 'btn note-btn';
            btn.textContent = note;
            btn.onclick = () => this.handleWordInput(note, btn);
            buttonArea.appendChild(btn);
        });
    }

    updatePuzzleDisplay() {
        const display = document.getElementById('puzzle-display');
        let content = '';
        this.currentPuzzle.notes.forEach((note, i) => {
            const letters = NOTE_TO_LETTERS[note] || note.toUpperCase();
            if (this.userWordInput[i]) {
                content += letters.split('').join(' ') + ' ';
            } else {
                content += '_ '.repeat(letters.length);
            }
        });
        display.textContent = content.trim();
    }

    handleWordInput(note, btn) {
        // Find the next empty index in the solution
        const nextIdx = this.userWordInput.findIndex(val => val === null);
        if (nextIdx === -1) return;

        const expectedNote = this.currentPuzzle.notes[nextIdx];

        // Match logic: 'C' from button should match 'C' in puzzle.
        // Buttons are sometimes uppercase/lowercase depending on list.
        if (note.toLowerCase() === expectedNote.toLowerCase()) {
            this.userWordInput[nextIdx] = expectedNote;
            btn.classList.add('correct');
            setTimeout(() => btn.classList.remove('correct'), 300);
            this.updatePuzzleDisplay();

            if (!this.userWordInput.includes(null)) {
                this.score++;
                this.total++;
                this.updateScoreUI();
                setTimeout(() => this.nextQuestion(), 2000); // 2s delay
            }
        } else {
            btn.classList.add('wrong');
            setTimeout(() => btn.classList.remove('wrong'), 500);
        }
    }

    checkAnswer(answer, btn) {
        this.total++;
        if (answer === this.currentNote) {
            this.score++;
            btn.classList.add('correct');
            setTimeout(() => this.nextQuestion(), 2000); // 2s delay
        } else {
            btn.classList.add('wrong');
            setTimeout(() => btn.classList.remove('wrong'), 500);
            setTimeout(() => this.nextQuestion(), 2000); // 2s delay
        }
        this.updateScoreUI();
    }

    updateScoreUI() {
        document.getElementById('score').textContent = `Richtig: ${this.score}/${this.total}`;
    }

    renderNotes(noteNames) {
        // --- Scaling Logic ---
        const scaleFactor = (this.mode === 1 || this.mode === 3 || this.mode === 4) ? 1.5 : 1.0;

        // Correctly clear using the raw 2D context
        const ctx2d = this.canvas.getContext('2d');
        // Reset transform to identity matrix before clearing
        ctx2d.setTransform(1, 0, 0, 1, 0, 0);
        ctx2d.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const width = Math.max(400, noteNames.length * 120);

        // Resize canvas to scaled dimensions
        this.renderer.resize(width * scaleFactor, 200 * scaleFactor);

        // Re-get context after resize to be safe
        const context = this.renderer.getContext();

        // Apply scaling to the context
        context.scale(scaleFactor, scaleFactor);

        const stave = new this.VF.Stave(50, 40, width - 100);
        stave.addClef('treble').setContext(context).draw();

        const notes = noteNames.map(name => {
            if (NOTES_CONFIG[name]) {
                const config = NOTES_CONFIG[name];
                const note = new this.VF.StaveNote({ keys: config.keys, duration: 'q' });

                const pitchPart = config.keys[0].split('/')[0];
                if (pitchPart.length > 1) {
                    if (pitchPart.includes('#')) note.addModifier(new this.VF.Accidental('#'), 0);
                    else if (pitchPart.endsWith('b') && pitchPart.length > 1) note.addModifier(new this.VF.Accidental('b'), 0);
                }
                return note;
            } else {
                // Return a TextNote for non-musical characters
                return new this.VF.TextNote({
                    text: name.toUpperCase(),
                    font: { family: 'Inter', size: 40, weight: '800' },
                    duration: 'q'
                })
                    .setLine(2)
                    .setContext(context)
                    .setJustification(this.VF.TextNote.Justification.CENTER);
            }
        });

        const voice = new this.VF.Voice({ num_beats: noteNames.length, beat_value: 4 });
        voice.addTickables(notes);

        new this.VF.Formatter().joinVoices([voice]).format([voice], width - 150);
        voice.draw(context, stave);
    }

    endRound() {
        clearInterval(this.timer);
        document.getElementById('game-screen').classList.remove('active');
        document.getElementById('result-screen').classList.add('active');

        const percent = this.total > 0 ? Math.round((this.score / this.total) * 100) : 0;
        document.getElementById('result-score').textContent = `${this.score}/${this.total}`;

        let feedback = '';
        let title = '';
        if (percent >= 90) { title = '🏆 Notenmeister!'; feedback = 'Hervorragend! Du kennst dich bestens aus.'; }
        else if (percent >= 70) { title = '👏 Super Leistung!'; feedback = 'Das war richtig gut. Weiter so!'; }
        else if (percent >= 50) { title = '👍 Gut gemacht!'; feedback = 'Du machst Fortschritte. Bleib dran!'; }
        else { title = '💪 Übung macht den Meister!'; feedback = 'Versuch es gleich nochmal!'; }

        document.getElementById('result-title').textContent = title;
        document.getElementById('result-feedback').textContent = feedback;
    }

    reset() {
        document.getElementById('result-screen').classList.remove('active');
        document.getElementById('start-screen').classList.add('active');
    }
}

const game = new Notenmeister();
