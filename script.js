const directions = ['Forward', 'Left', 'Right', 'Backward'];
let winningSequence = [];
let currentStep = 0;

const sensoryPool = {
    Forward: {
        env: ["You press straight ahead down the desolate main road.", "You bolt forward onto the slick tarmac.", "You march directly down a long, uninterrupted avenue."],
        surroundings: ["Flickering streetlights throw violently shaking shadows.", "The heavy fog rolls over abandoned vehicles left with doors wide open.", "Blackened windows of closed storefronts stare back at you."],
        feeling: ["A suffocating pressure weights heavily on your chest.", "The echo of heavy boots matches your pace step-for-step.", "The air grows thin, smelling faintly of sulfur."]
    },
    Left: {
        env: ["You duck hard to the left, slipping into a claustrophobic alleyway.", "You cut left, entering an overgrown communal garden.", "You veer left into a narrow passage between crumbling brick walls."],
        surroundings: ["Rusted fire escapes tower over you like giant iron ribcages.", "A cracked concrete fountain slowly drips black water.", "Trash bags have been torn open, spilling contents across the pavement."],
        feeling: ["The hair on your arms stands up straight.", "You can hear wet, ragged breathing coming from just behind a nearby dumpster.", "A profound, dead silence smothers the area."]
    },
    Right: {
        env: ["You cut sharply to the right, pushing through a rusted metal gate.", "You swing right, entering the courtyard of an old apartment block.", "You turn right onto a dead-end side street."],
        surroundings: ["An abandoned playground sits in the gloom. A single swing gently sways.", "Rotting wooden pallets are stacked high, blocking out any escape paths.", "Broken glass crunches softly under your feet."],
        feeling: ["A freezing draft slices right through your clothes.", "An intense, piercing gaze feels locked onto the exact base of your skull.", "You feel a sudden, overwhelming urge to turn around—but don't."]
    },
    Backward: {
        env: ["Panicking, you spin backward into the dark mouth of an unlit building.", "You retreat backward into a dim, recessed store entryway.", "You step back, seeking refuge under a decaying canvas awning."],
        surroundings: ["Faded, peeling wallpaper lines a narrow, endless corridor.", "Jagged, shattered display windows reflect your own terrified face.", "The darkness inside is absolute, swallowing the beam of any light."],
        feeling: ["Your heart hammers frantically against your ribs.", "A sudden, loud wooden creak echoes right from the threshold you just crossed.", "The smell of old dust and damp earth fills your lungs."]
    }
};

const uniqueEndings = {
    Backward: "Panicking, you take a blind step backward—and the floorboards beneath you suddenly shatter. You fall through the collapsing ceiling, crashing onto a pile of debris in a pitch-black, abandoned room. Dazed and covered in dust, you look up. The terrifying presence outside hasn't followed you down. In the center of this sealed, ruined space, sitting entirely untouched on a rotting wooden table, an old laptop screen suddenly whirs to life, casting an eerie glow on the walls.",
    Forward: "You bolt forward blindly through the mist and slam your weight directly into a heavy, rusted metal fire door. It bursts open, sending you tumbling into a dark, concrete security office. You quickly slam the door behind you, locking out the heavy breathing that was right on your heels. Turning around, you find the room is completely empty, save for a single desk. Resting on it is an open laptop, its screen glowing dimly.",
    Left: "You rip yourself to the left, throwing your body down a hidden cellar stairwell. Pushing through a rotting wooden door, you crash into an old, windowless basement archive. The heavy footsteps trailing you fade away above. The damp air is completely still. Deep in the room, cutting through the shadows and cobwebs, a single laptop screen flickers violently, waiting for you.",
    Right: "You swing sharply to the right and scramble through a cracked window into what looks like an old, forgotten conservatory. Glass shards crunch under your boots as you drop inside, escaping the clawing shadows outside. The oppressive feeling vanishes. In the center of the dark, overgrown room, nestled among dead vines, sits a clean, powered-on laptop, illuminating the darkness."
};

function getRandomSegment(direction) {
    const pool = sensoryPool[direction];
    return {
        env: pool.env[Math.floor(Math.random() * pool.env.length)],
        surroundings: pool.surroundings[Math.floor(Math.random() * pool.surroundings.length)],
        feeling: pool.feeling[Math.floor(Math.random() * pool.feeling.length)]
    };
}

function generateWinningPath() {
    winningSequence = [];
    for (let i = 0; i < 5; i++) {
        winningSequence.push(directions[Math.floor(Math.random() * directions.length)]);
    }
    console.log("Winning path:", winningSequence);
}

function updateEntityTracker() {
    const statusTracker = document.getElementById('distance-status');
    const meterTracker = document.getElementById('meter-counter');
    
    if (currentStep === 0) {
        statusTracker.textContent = "BREATHING DOWN YOUR NECK";
        statusTracker.className = "status-danger";
        meterTracker.textContent = "2 meters away";
    } else if (currentStep === 1) {
        statusTracker.textContent = "CLOSING IN RAPIDLY";
        statusTracker.className = "status-danger";
        meterTracker.textContent = "7 meters away";
    } else if (currentStep === 2) {
        statusTracker.textContent = "WATCHING FROM THE SHADOWS";
        statusTracker.className = "status-warn";
        meterTracker.textContent = "15 meters away";
    } else if (currentStep === 3) {
        statusTracker.textContent = "STALKING FROM A DISTANCE";
        statusTracker.className = "status-warn";
        meterTracker.textContent = "30 meters away";
    } else if (currentStep === 4) {
        statusTracker.textContent = "DISTANT GROWLS (YOU'VE GAINED GROUND)";
        statusTracker.className = "status-safe";
        meterTracker.textContent = "50 meters away";
    }
}

// Visual distortion engine: Triggers camera shakes and UI glitches if the monster is near
function triggerGlitchDistortion() {
    if (currentStep > 1) return; // Only glitch when the player is failing or right at the start (Danger zones)

    const body = document.body;
    const textBox = document.getElementById('story-text');
    
    // 1. Structural Screen Shake
    body.style.transform = `translate(${Math.random() * 8 - 4}px, ${Math.random() * 8 - 4}px)`;
    body.style.filter = `hue-rotate(${Math.random() * 15}deg) saturate(${1 + Math.random()})`;
    
    // 2. Character Scrambling Glitch (Swaps letters temporarily to mimic hallucination/interference)
    const originalText = textBox.innerHTML;
    if (Math.random() > 0.4) {
        textBox.innerHTML = originalText.replace(/[aeiou]/gi, '▰');
    }

    // Snap back to reality after a split second
    setTimeout(() => {
        body.style.transform = 'none';
        body.style.filter = 'none';
        textBox.innerHTML = originalText;
    }, 90);
}

function initGame() {
    currentStep = 0;
    generateWinningPath();
    updateEntityTracker();
    document.getElementById('story-text').innerHTML = "You stand at the edge of an empty, dimly lit street. The fog is thick, clinging to the pavement. You get the distinct, suffocating feeling that eyes are tracking your every move from the darkness. You need to find shelter. Fast.";
    
    // Set up a loop that checks/triggers random visual distortions every few seconds
    setInterval(() => {
        if (Math.random() > 0.6) {
            triggerGlitchDistortion();
        }
    }, 2500);
}

function makeMove(direction) {
    const storyText = document.getElementById('story-text');
    const textData = getRandomSegment(direction);
    
    if (direction === winningSequence[currentStep]) {
        currentStep++; 
        
        if (currentStep === winningSequence.length) {
            storyText.innerHTML = `<strong>${uniqueEndings[direction]}</strong>`;
            document.getElementById('controls').classList.add('hidden');
            document.getElementById('entity-tracker').classList.add('hidden');
            document.getElementById('ending-container').classList.remove('hidden');
            return;
        } else {
            storyText.innerHTML = `
                <strong>${textData.env}</strong><br><br>
                <em>Surroundings:</em> ${textData.surroundings}<br><br>
                <em>Sensory Feeling:</em> ${textData.feeling}<br><br>
                <span style="color: #559955;">→ You managed to slip away... for now. Keep moving.</span>
            `;
        }
    } else {
        currentStep = 0;
        storyText.innerHTML = `
            <strong>${textData.env}</strong><br><br>
            <em>Surroundings:</em> ${textData.surroundings}<br><br>
            <span style="color: #a00000;"><strong>DEAD END!</strong> You disorientedly scramble back to your starting point. The entity shifts positions instantly, anticipating your panic. It is right behind you.</span>
        `;
        // Immediately punish wrong steps with an explicit visual jump-shake
        triggerGlitchDistortion();
        setTimeout(triggerGlitchDistortion, 120);
    }
    
    updateEntityTracker();
}

initGame();