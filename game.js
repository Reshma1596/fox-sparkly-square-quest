document.addEventListener('DOMContentLoaded', function() {
    const starNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let score = 0;
    
    function lightUpSquares() {
        const squaresDiv = document.getElementById('squares');
        const scoreSpan = document.getElementById('fox-score');
        
        squaresDiv.innerHTML = '';
        
        starNumbers.forEach(function(number) {
            const squareValue = number * number;
            
            const square = document.createElement('div');
            square.className = 'square';
        
            square.innerHTML = `${number}² = ? ✨`;
            square.dataset.answer = squareValue; 
            
            square.addEventListener('click', function() {
                if (!square.classList.contains('collected')) {
                    
                    square.innerHTML = `${number}² = ${square.dataset.answer} ⭐`;
                    score++;
                    scoreSpan.textContent = score;
                    square.classList.add('collected');
                    
                    if (score === 10) {
                        setTimeout(() => {
                            alert('🎉 FOX WINS! All squares found! 🦊✨');
                        }, 100);
                    }
                }
            });
            
            squaresDiv.appendChild(square);
        });
    }
    
    function playAgain() {
        score = 0;
        document.getElementById('fox-score').textContent = '0';
        lightUpSquares();
    }
    
    document.getElementById('play-again').addEventListener('click', playAgain);
    lightUpSquares();
});
