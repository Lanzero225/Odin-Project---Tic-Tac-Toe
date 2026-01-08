//Tic Tac Toe Game Implementation
const TicTacToe = {
    gameBoard : ['', '', '', '', '', '', '', '', ''],
    currentPlayer : 'X',
    player1_name: 'Player 1',
    player2_name: 'Player 2',

    initializeGame : function() {
        this.cells = document.querySelectorAll('.cell').forEach(cell => {
            cell.addEventListener('click', this.handleClick.bind(this));
            //.bind(this) permanently binds this to TicTacToe
        });

        document.getElementById('change-p1').addEventListener('submit', this.change_names.bind(this));
        document.getElementById('change-p2').addEventListener('submit', this.change_names_2.bind(this));
        document.getElementById('replay').addEventListener('click', this.resetGame.bind(this));
    },
    //       <div class = "cell" id = "cell-0"></div>
    //        <div class = "cell" id = "cell-1"></div>
    //        <div class = "cell" id = "cell-2"></div>
    resetGame : function() {
        this.gameBoard = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.cells = document.querySelectorAll('.cell').forEach(cell => {
            cell.textContent = '';
        });
        this.enableBoard();
    },
    change_names : function(e) {
        e.preventDefault();
        document.getElementById('change-p1').querySelectorAll('input').forEach(input => {
            this.player1_name = input.value;
            document.getElementById('p1').textContent = "Player 1: " + this.player1_name;
            return;
        })
    },
    change_names_2 : function(e) {
        e.preventDefault();
        document.getElementById('change-p2').querySelectorAll('input').forEach(input => {
            this.player2_name = input.value;
            document.getElementById('p2').textContent = "Player 2: " + this.player2_name;
            return;
        })
    },

    handleClick : function(e) {
        const cellId = e.target.id; 
        const index = parseInt(cellId.split('-')[1]);
        const currentCell = document.getElementById(cellId);

        if (this.gameBoard[index] !== '') {
            alert('Cell already occupied! Choose another cell.');
            return;
        }
        else{
            currentCell.textContent = this.currentPlayer;

            this.gameBoard[index] = this.currentPlayer;
            if(this.checkWinner(this.gameBoard)){
                if(this.currentPlayer === 'X'){
                    alert(this.player1_name + ' wins!');
                } else {
                    alert(this.player2_name + ' wins!');
                }
                this.disableBoard();
            }
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';

        }

    },
    checkWinner() {
        const wins = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
        ];

        return wins.some(pattern =>
            pattern.every(i => this.gameBoard[i] === this.currentPlayer)
        );
    },
    disableBoard(){
        this.cells = document.querySelectorAll('.cell').forEach(cell => {
            cell.removeEventListener('click', this.handleClick.bind(this));
            cell.classList.add('disabled');
        });
        
    },
    enableBoard(){
        this.cells = document.querySelectorAll('.cell').forEach(cell => {
            cell.addEventListener('click', this.handleClick.bind(this));
            cell.classList.remove('disabled');
        });
    }

};



document.addEventListener('DOMContentLoaded', () => {
    TicTacToe.initializeGame();
});
