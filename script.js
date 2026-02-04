document.addEventListener('DOMContentLoaded', function() {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const attemptsText = document.getElementById('attempts-text');
    const questionContainer = document.getElementById('question-container');
    const successContainer = document.getElementById('success-container');
    const heartsRain = document.getElementById('hearts-rain');
    
    let noAttempts = 0;
    let yesBtnScale = 1;
    
    const funnyMessages = [
        "Haha, nu scapi așa ușor! 😏",
        "Hai, nu fi așa... 🥺",
        "Încearcă din nou! Butonul e timid! 😅",
        "Ești sigur/ă? Gândește-te bine! 💭",
        "Butonul 'Nu' nu vrea să fie apăsat! 🏃‍♂️",
        "Aproape! Dar nu. 😄",
        "Încearcă butonul verde... e mai frumos! 💚... adică roșu! ❤️",
        "Nu renunț așa ușor! 💪",
        "Butonul 'Da' te așteaptă! 👀",
        "OK, am înțeles mesajul... DAR NU! 😂",
        "Ultima șansă să zici Da! 🙏",
        "Serios acum, apasă pe Da! 😍"
    ];
    
    const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '💘', '💞', '💟', '🥰'];
    
    // No button running away
    noBtn.addEventListener('mouseenter', runAway);
    noBtn.addEventListener('touchstart', runAway);
    noBtn.addEventListener('click', function(e) {
        e.preventDefault();
        runAway();
    });
    
    function runAway() {
        noAttempts++;
        
        // Add running-away class for fixed positioning
        noBtn.classList.add('running-away');
        
        // Get viewport dimensions
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;
        
        // Calculate random position within viewport
        const maxX = viewportWidth - btnWidth - 20;
        const maxY = viewportHeight - btnHeight - 20;
        const randomX = Math.max(20, Math.random() * maxX);
        const randomY = Math.max(20, Math.random() * maxY);
        
        // Move button to random position
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        
        // Show funny message
        const messageIndex = Math.min(noAttempts - 1, funnyMessages.length - 1);
        attemptsText.textContent = funnyMessages[messageIndex];
        
        // Make Yes button grow
        yesBtnScale += 0.1;
        yesBtn.style.transform = `scale(${Math.min(yesBtnScale, 2)})`;
        
        // Change No button text
        if (noAttempts >= 3) {
            noBtn.textContent = "Nu mai încerc... 😅";
        }
        if (noAttempts >= 5) {
            noBtn.textContent = "OK, m-am săturat... 😩";
        }
        if (noAttempts >= 8) {
            noBtn.textContent = "Apasă pe Da! 😤";
        }
        if (noAttempts >= 10) {
            noBtn.style.fontSize = '0.8rem';
            noBtn.textContent = "Apasă DA! 🙄";
        }
    }
    
    // Yes button click
    yesBtn.addEventListener('click', function() {
        // Hide question, show success
        questionContainer.classList.add('hidden');
        successContainer.classList.remove('hidden');
        
        // Create heart rain effect
        createHeartsRain();
        
        // Create confetti
        createConfetti();
        
        // Play celebration (optional sound could be added)
        document.body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)';
    });
    
    function createHeartsRain() {
        const rainInterval = setInterval(() => {
            const heart = document.createElement('span');
            heart.className = 'heart-drop';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            heartsRain.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, 200);
        
        // Stop after 10 seconds
        setTimeout(() => {
            clearInterval(rainInterval);
        }, 10000);
    }
    
    function createConfetti() {
        const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];
        
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 30);
        }
    }
});
