document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('board');
    const rollBtn = document.getElementById('roll-btn');
    const status = document.getElementById('dice-value');

    let playerPos = 1;

    // Define Snakes and Ladders (Start: End)
    const transfers = {
        3: 22, 5: 8, 11: 26, 20: 29, // Ladders
        27: 1, 21: 9, 17: 4, 19: 7   // Snakes (simplified for demo)
    };

    // 1. Create the Board
    function createBoard() {
        for (let i = 100; i >= 1; i--) {
            let cell = document.createElement('div');
            cell.classList.add('cell');
            cell.id = `cell-${i}`;
            cell.innerText = i;
            board.appendChild(cell);
        }
        updatePlayer();
    }

    // 2. Roll Dice
    rollBtn.onclick = () => {
        const roll = Math.floor(Math.random() * 6) + 1;
        status.innerText = `Last Roll: ${roll}`;
        
        if (playerPos + roll <= 100) {
            playerPos += roll;
            // Check for Snake or Ladder
            if (transfers[playerPos]) {
                playerPos = transfers[playerPos];
            }
        }
        
        if (playerPos === 100) {
            alert("Winner!");
            playerPos = 1;
        }
        updatePlayer();
    };

    // 3. Move Visual Token
    function updatePlayer() {
        // Remove existing player
        const oldPlayer = document.querySelector('.player');
        if (oldPlayer) oldPlayer.remove();

        // Add player to new cell
        const currentCell = document.getElementById(`cell-${playerPos}`);
        const token = document.createElement('div');
        token.classList.add('player', 'p1');
        currentCell.appendChild(token);
    }

    createBoard();
});