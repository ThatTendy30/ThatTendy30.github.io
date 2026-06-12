const apparitionsScreen = document.getElementById('apparitions');

const apparition1 = document.getElementById('apparition1');
const apparition2 = document.getElementById('apparition2');
const apparition3 = document.getElementById('apparition3');

const apparition1Content = document.getElementById('apparition1-content');
const apparition2Content = document.getElementById('apparition2-content');
const apparition3Content = document.getElementById('apparition3-content');

const endingScreen = document.getElementById('ending');

let playedApparitions = [false, false, false];

let restart = false;

let score = 0;

// Start game
function startGame() {
    document.getElementById('start').style.display = 'none';
    apparitionsScreen.style.display = 'block';
    document.getElementById('backBtn').style.display = 'block';
}

document.getElementById('start-btn').addEventListener('click', startGame);


// Create continue button
const continueButton = document.createElement('button');
continueButton.textContent = 'Continue';
continueButton.id = 'continueButton';

// Return to menu OR unlock ending
continueButton.addEventListener('click', () => {
    if(apparition1Content.style.display === 'block') {
        checkAnswers(apparition1Content);
    } else if (apparition2Content.style.display === 'block') {
        checkAnswers(apparition2Content);
    } else if (apparition3Content.style.display === 'block') {
        checkAnswers(apparition3Content);
    }
    apparition1Content.style.display = 'none';
    apparition2Content.style.display = 'none';
    apparition3Content.style.display = 'none';

    apparitionsScreen.style.display = 'block';
    document.getElementById('backBtn').style.display = 'block';

    // unlock ending if all viewed
    if (playedApparitions.every(v => v === true)) {
        apparitionsScreen.style.display = 'none';
        endingScreen.style.display = 'block';
        document.getElementById('final-score').textContent = score;
        
        setTimeout(() => {
        if (score < 7) {
            alert("You Failed....... Try Again!");
        }
        }, 1500);
    }
});


// Function to open an apparition
function openApparition(index, content, button) {
    if (playedApparitions[index]) return;


    apparitionsScreen.style.display = 'none';
    content.style.display = 'block';

    playedApparitions[index] = true;
    button.classList.add('viewed');
    button.disabled = true;
    

    content.appendChild(continueButton);
}


// Event listeners
apparition1.addEventListener('click', () =>
    openApparition(0, apparition1Content, apparition1)
);

apparition2.addEventListener('click', () =>
    openApparition(1, apparition2Content, apparition2)

);

apparition3.addEventListener('click', () =>
    openApparition(2, apparition3Content, apparition3)
);

const restartButton = document.getElementById('restart-btn');
restartButton.addEventListener('click', resetGame);

// back button//
document.getElementById('backBtn').addEventListener('click', () => {
    apparitionsScreen.style.display = 'none';
    document.getElementById('start').style.display = 'block';
    document.getElementById('backBtn').style.display = 'none';
});

function checkAnswer(inputId) {
    const input = document.getElementById(inputId);
    if (input.value === 'correct') {
        score++;
    }
}

function checkAnswers(content) {
    const inputs = content.querySelectorAll('input[type="checkbox"]');
    inputs.forEach(input => {
        if (input.checked) {
            checkAnswer(input.id);
        }
    });
}



function resetGame() {
    score = 0;
    document.querySelectorAll('input[type="checkbox"]').forEach(input => {
        input.checked = false;
    });

    playedApparitions = [false, false, false];

    apparition1.classList.remove('viewed');
    apparition2.classList.remove('viewed');
    apparition3.classList.remove('viewed');

    apparition1.disabled = false;
    apparition2.disabled = false;
    apparition3.disabled = false;

    apparition1Content.style.display = 'none';
    apparition2Content.style.display = 'none';
    apparition3Content.style.display = 'none';

    endingScreen.style.display = 'none';

    apparitionsScreen.style.display = 'none';

    document.getElementById('start').style.display = 'block';
}