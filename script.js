let score1 = 0;
let score2 = 0;
const dice1 = document.getElementById("dice1");
const dice2 = document.getElementById("dice2");
const result = document.getElementById("result");
const score1El = document.getElementById("score1");
const score2El = document.getElementById("score2");

function rollDice() {
  if (score1 >= 10 || score2 >= 10) {
    result.textContent = "Game Over! Reset to play again.";
    return;
  }
  result.textContent = "Rolling...";

  // Add shake animation
  dice1.classList.add('shake');
  dice2.classList.add('shake');

  // Remove previous win effects
  dice1.classList.remove('win');
  dice2.classList.remove('win');

  let counter = 0;
  const interval = setInterval(() => {
    const temp1 = Math.floor(Math.random() * 6) + 1;
    const temp2 = Math.floor(Math.random() * 6) + 1;

    dice1.src = `https://upload.wikimedia.org/wikipedia/commons/${getDiceURL(temp1)}`;
    dice2.src = `https://upload.wikimedia.org/wikipedia/commons/${getDiceURL(temp2)}`;

    counter++;
    if (counter > 15) {
      clearInterval(interval);
      const roll1 = Math.floor(Math.random() * 6) + 1;
      const roll2 = Math.floor(Math.random() * 6) + 1;

      dice1.src = `https://upload.wikimedia.org/wikipedia/commons/${getDiceURL(roll1)}`;
      dice2.src = `https://upload.wikimedia.org/wikipedia/commons/${getDiceURL(roll2)}`;

      // Remove shake animation after roll
      setTimeout(() => {
        dice1.classList.remove('shake');
        dice2.classList.remove('shake');
      }, 700);

      // Remove previous win effects (in case animation is still running)
      dice1.classList.remove('win');
      dice2.classList.remove('win');

      if (roll1 > roll2) {
        score1++;
        result.textContent = `Player 1 wins this round! (${roll1} vs ${roll2})`;
        dice1.classList.add('win');
      } else if (roll2 > roll1) {
        score2++;
        result.textContent = `Player 2 wins this round! (${roll2} vs ${roll1})`;
        dice2.classList.add('win');
      } else {
        result.textContent = `It's a Draw! (${roll1} vs ${roll2})`;
      }

      score1El.textContent = score1;
      score2El.textContent = score2;

      // Show celebration when a player wins the game
      if (score1 >= 10) {
        result.textContent = "Player 1 is the Champion!";
        showCelebration(1);
      } else if (score2 >= 10) {
        result.textContent = "Player 2 is the Champion!";
        showCelebration(2);
      }
    }
  }, 70);
}

function resetGame() {
  score1 = 0;
  score2 = 0;
  score1El.textContent = score1;
  score2El.textContent = score2;
  dice1.src = "https://upload.wikimedia.org/wikipedia/commons/1/1b/Dice-1-b.svg";
  dice2.src = "https://upload.wikimedia.org/wikipedia/commons/1/1b/Dice-1-b.svg";
  result.textContent = "";
  dice1.classList.remove('win');
  dice2.classList.remove('win');
}

function getDiceURL(num) {
  switch (num) {
    case 1: return "1/1b/Dice-1-b.svg";
    case 2: return "5/5f/Dice-2-b.svg";
    case 3: return "b/b1/Dice-3-b.svg";
    case 4: return "f/fd/Dice-4-b.svg";
    case 5: return "0/08/Dice-5-b.svg";
    case 6: return "2/26/Dice-6-b.svg";
  }
}

function showCelebration(player) {
  const celebration = document.getElementById('celebration');
  const balloons = celebration.querySelector('.balloons');
  const stars = celebration.querySelector('.stars');
  const trophy = celebration.querySelector('.trophy');
  celebration.classList.remove('hidden');
  trophy.textContent = player === 1 ? "🏆 Player 1 Wins!" : "🏆 Player 2 Wins!";

  // Balloons
  balloons.innerHTML = '';
  const balloonColors = ['🎈','🎉','🎊','🎈','🎈','🎉'];
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = Math.random() * 90 + '%';
    b.style.animationDelay = (Math.random() * 1.5) + 's';
    b.textContent = balloonColors[Math.floor(Math.random()*balloonColors.length)];
    balloons.appendChild(b);
  }

  // Stars
  stars.innerHTML = '';
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.left = Math.random() * 95 + '%';
    s.style.animationDelay = (Math.random() * 1.2) + 's';
    s.textContent = '⭐';
    stars.appendChild(s);
  }

  // Hide after 3.5 seconds
  setTimeout(() => {
    celebration.classList.add('hidden');
    balloons.innerHTML = '';
    stars.innerHTML = '';
  }, 3500);
}