// --- CUSTOMIZE THIS ---
const birthday = new Date('2026-01-31T09:40:00');
// --- REMOVE LOADER WHEN PAGE IS READY ---
window.addEventListener("load", function() {
    const loader = document.getElementById("loader");
    
    // Slight delay to make sure it doesn't flash too fast
    setTimeout(() => {
        loader.classList.add("loader-hidden");
        
        // Remove it from the HTML entirely after fading out
        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);
    }, 1500); // 1.5 seconds minimum load time
});

// Get elements from the HTML
const countdownContainer = document.getElementById('countdown-container');
const surpriseContainer = document.getElementById('surprise-container');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

// Get the interactive elements
const blowOutCandlesBtn = document.getElementById('blowOutCandlesBtn');
const mainFlame = document.getElementById('mainFlame');
const girl = document.getElementById('girl'); // The new girl container

function updateCountdown() {
    const now = new Date();
    const diff = birthday - now;

    if (diff <= 0) {
        clearInterval(countdownInterval);
        countdownContainer.style.display = 'none';
        surpriseContainer.style.display = 'block';
        
        blowOutCandlesBtn.addEventListener('click', startBlowingSequence);
        return;
    }

    // Calculate time parts
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Update the HTML elements
    daysEl.innerText = days;
    hoursEl.innerText = formatTime(hours);
    minutesEl.innerText = formatTime(minutes);
    secondsEl.innerText = formatTime(seconds);
}

function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

// Add this to the top with your other consts
const voiceNote = document.getElementById('voiceNote');

function startBlowingSequence() {
    const blowBtn = document.getElementById('blowOutCandlesBtn');
    const voiceNote = document.getElementById('voiceNote');
    const girl = document.getElementById('girl');
    const mainFlame = document.querySelector('.main-flame'); // Ensure you have this class on your flame

    // 1. DISABLE BUTTON
    blowBtn.disabled = true;

    // 2. TRIGGER DARK MODE (Lights Out!) 🌑
    document.body.classList.add('dark-mode');

    // 3. START AUDIO & GIRL
    voiceNote.play();
    girl.classList.add('animate-in'); // Girl enters

    // 4. WAIT FOR VOICE NOTE TO FINISH
    voiceNote.onended = function() {
        
        // Audio done -> Girl blows
        girl.classList.add('animate-blow');
        
        // 5. FLAME GOES OUT (Timed to the blow)
        setTimeout(() => {
            if(mainFlame) mainFlame.classList.add('blown-out');

            // --- THE GRAND FINALE ---
            
            // A. Confetti Explosion
            if (typeof confetti === 'function') {
                confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
            setTimeout(() => {
        startGame();
    }, 2000);
            }

            // B. Update Button
            blowBtn.innerText = "Wish Granted! ✨";
            blowBtn.style.background = "#4CAF50";

            // C. LIGHTS BACK ON (Wait 1 second so she sees the dark wish moment) ☀️
            setTimeout(() => {
                document.body.classList.remove('dark-mode');
            }, 1500); // 1.5 seconds delay before lights come back on

        }, 1000); // 1s delay for the "blow" animation
    };
}


// Run the countdown
const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// --- FIXED BADMOSH POPUP LOGIC ---

// 1. Wait for page to fully load
document.addEventListener('DOMContentLoaded', function() {
    
    const badmoshTag = document.getElementById('badmoshTag');
    const modal = document.getElementById('badmoshModal');
    const closeBtn = document.querySelector('.close-btn');

    // Debugging check
    if (!badmoshTag) console.log("ERROR: Couldn't find element with id='badmoshTag'");
    if (!modal) console.log("ERROR: Couldn't find element with id='badmoshModal'");

    if (badmoshTag && modal) {
        // Open
        badmoshTag.addEventListener('click', () => {
            console.log("CLICK DETECTED - Opening Modal");
            modal.style.display = "flex";
        });

        // Close with X
        if(closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = "none";
            });
        }

        // Close by clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }
    // --- 10. DIET COKE INTERACTION ---
    const cokeCan = document.getElementById('myCoke');
    const cokeAudio = document.getElementById('coke-sound');

    if (cokeCan) {
        cokeCan.addEventListener('click', function() {
            console.log("🥤 CLICK! Opening Coke...");
            
            // 1. Play the "Tssss-CRACK" sound
            if (cokeAudio) {
                cokeAudio.currentTime = 0; // Rewind to start
                cokeAudio.volume = 1.0; // Max volume
                cokeAudio.play().catch(error => console.log("Audio blocked:", error));
            }

            // 2. Shake the can visually
            cokeCan.style.transform = "scale(0.95) rotate(5deg)";
            setTimeout(() => {
                cokeCan.style.transform = "scale(1) rotate(0deg)";
            }, 100);

            // 3. Spawn 60 Bubbles!
            for(let i = 0; i < 60; i++) {
                createFizz();
            }
        });
    }

    // Function to create a single bubble
    function createFizz() {
        const bubble = document.createElement('div');
        bubble.classList.add('fizz-bubble');
        
        // Random horizontal position (0% to 100% of screen width)
        bubble.style.left = Math.random() * 100 + 'vw';
        
        // Random size (small to medium)
        const size = Math.random() * 15 + 5 + 'px'; 
        bubble.style.width = size;
        bubble.style.height = size;
        
        // Random speed
        bubble.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        // Add to body
        document.body.appendChild(bubble);
        
        // Remove from memory after animation finishes
        setTimeout(() => {
            bubble.remove();
        }, 5000);
    }
});
// --- GIFT BOX LOGIC ---
function openGift() {
    const overlay = document.getElementById('intro-overlay');
    
    // 1. Play Background Music (if you have a song file)
    // const music = document.getElementById('bgMusic');
    // if (music) { music.volume = 0.5; music.play(); }

    // 2. Trigger Confetti (Optional but cool)
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    }

    // 3. Fade out the overlay
    overlay.classList.add('overlay-hidden');
    
    // 4. (Optional) Remove it from HTML entirely after 1 second to save memory
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 1000);
}
// --- FIXED LANTERN LOGIC ---
document.addEventListener('DOMContentLoaded', function() {
    
    const lanternContainer = document.getElementById('lantern-container');

    // DEBUG: Check if container exists
    if (!lanternContainer) {
        console.log("❌ ERROR: Could not find #lantern-container in HTML");
        return;
    } else {
        console.log("✅ SUCCESS: Lantern container found. Starting animation...");
    }

    function createLantern() {
        const lantern = document.createElement('div');
        lantern.classList.add('lantern');
        
        // Random Position
        lantern.style.left = Math.random() * 100 + 'vw';
        
        // Random Speed
        const duration = Math.random() * 5 + 5; // Between 5s and 10s
        lantern.style.animationDuration = duration + 's';

        lanternContainer.appendChild(lantern);

        // Remove after animation finishes
        setTimeout(() => {
            lantern.remove();
        }, duration * 1000);
    }

    // Start creating lanterns every 0.5 seconds
    setInterval(createLantern, 500);
    // --- 8. MAGIC CURSOR TRAIL ---
    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('magic-particle');
        
        // Position it at cursor
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        
        // Randomize size slightly for variety
        const size = Math.random() * 5 + 5; // Between 5px and 10px
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        
        document.body.appendChild(sparkle);

        // Remove from memory after animation ends (0.8s)
        setTimeout(() => {
            sparkle.remove();
        }, 800);
    }

    // A. Desktop (Mouse)
    document.addEventListener('mousemove', function(e) {
        // Create a sparkle every time mouse moves
        // (Performance: simple CSS divs handle this fine)
        createSparkle(e.clientX, e.clientY);
    });

    // B. Mobile (Touch)
    document.addEventListener('touchmove', function(e) {
        // Mobile touches can register multiple fingers, just take the first one
        const touch = e.touches[0];
        createSparkle(touch.clientX, touch.clientY);
    });
    // --- TYPEWRITER EFFECT ---
    class TypeWriter {
        constructor(txtElement, words, wait = 3000) {
            this.txtElement = txtElement;
            this.words = words;
            this.txt = '';
            this.wordIndex = 0;
            this.wait = parseInt(wait, 10);
            this.type();
            this.isDeleting = false;
        }

        type() {
            // Current index of word
            const current = this.wordIndex % this.words.length;
            // Get full text of current word
            const fullTxt = this.words[current];

            // Check if deleting
            if (this.isDeleting) {
                // Remove char
                this.txt = fullTxt.substring(0, this.txt.length - 1);
            } else {
                // Add char
                this.txt = fullTxt.substring(0, this.txt.length + 1);
            }

            // Insert into element
            this.txtElement.innerHTML = `<span class="txt">${this.txt}</span>`;

            // Initial Type Speed
            let typeSpeed = 100;

            if (this.isDeleting) {
                typeSpeed /= 2; // Delete faster than type
            }

            // If word is complete
            if (!this.isDeleting && this.txt === fullTxt) {
                // Make pause at end
                typeSpeed = this.wait;
                // Set delete to true
                this.isDeleting = true;
                
                // SPECIAL: If it's the last word, STOP forever!
                if(current === this.words.length - 1) {
                    this.isDeleting = false;
                    typeSpeed = 9999999; // Wait forever
                    // Remove blinking cursor after 2 seconds
                    setTimeout(() => {
                        const cursor = document.querySelector('.txt');
                        if(cursor) cursor.style.borderRight = 'none';
                    }, 2000);
                    return; // Stop the function
                }
                
            } else if (this.isDeleting && this.txt === '') {
                this.isDeleting = false;
                // Move to next word
                this.wordIndex++;
                // Pause before start typing
                typeSpeed = 500;
            }

            setTimeout(() => this.type(), typeSpeed);
        }
    }

    // Init On DOM Load
    const txtElement = document.querySelector('.txt-type');
    if (txtElement) {
        const words = JSON.parse(txtElement.getAttribute('data-words'));
        const wait = txtElement.getAttribute('data-wait');
        // Init TypeWriter
        new TypeWriter(txtElement, words, wait);
    }
    // --- 10. DIET COKE LOGIC (Bulletproof) ---
    const cokeCan = document.getElementById('myCoke');

    if (cokeCan) {
        cokeCan.addEventListener('click', function() {
            console.log("🥤 Coke Clicked!"); // Check Console if this prints
            
            // Trigger 30 bubbles
            for(let i = 0; i < 30; i++) {
                createFizz();
            }
            
            // Optional: Add a shake effect on click
            cokeCan.style.transform = "scale(1.1) rotate(5deg)";
            setTimeout(() => cokeCan.style.transform = "scale(1) rotate(0deg)", 200);
        });
    }

    // --- FIZZ GENERATOR HELPER ---
    // (This function can stay inside here too)
    function createFizz() {
        const bubble = document.createElement('div');
        bubble.classList.add('fizz-bubble');
        
        // Random Position
        bubble.style.left = Math.random() * 100 + 'vw';
        
        // Random Size
        const size = Math.random() * 20 + 5 + 'px';
        bubble.style.width = size;
        bubble.style.height = size;
        
        // Random Speed
        bubble.style.animationDuration = (Math.random() * 2 + 1) + 's';
        
        document.body.appendChild(bubble);
        
        // Clean up
        setTimeout(() => {
            bubble.remove();
        }, 3000);
    }
    
   
});
function showGiftBox() {
        const overlay = document.getElementById('gift-overlay');
        const box = document.getElementById('gift-box');
        
        // 1. Show Overlay
        overlay.classList.remove('hidden');
        // Small delay to allow CSS transition to render
        setTimeout(() => overlay.classList.add('active'), 10);
        
        // 2. Add Drop Animation
        box.classList.add('drop-in');
        
        // 3. Add Click Event to Open
        box.onclick = function() {
            // Hide Box
            box.style.display = 'none';
            
            // Show Letter
            const letter = document.getElementById('final-letter');
            letter.classList.remove('hidden');
            setTimeout(() => letter.classList.add('open'), 50);
            
            // Optional: Play a "Tada" sound here if you want
        };
    }

    function closeGift() {
        const overlay = document.getElementById('gift-overlay');
        overlay.classList.remove('active');
        setTimeout(() => overlay.classList.add('hidden'), 500);
    }
    function showGiftBox() {
        const overlay = document.getElementById('gift-overlay');
        const box = document.getElementById('gift-box');
        
        // 1. Show Overlay
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.classList.add('active'), 10);
        
        // 2. Drop Animation
        box.classList.remove('drop-in');
        void box.offsetWidth; 
        box.classList.add('drop-in');
        
        // 3. Click to Open
        box.onclick = function() {
            // Explode effect (Scaling out)
            box.style.transform = "scale(2)";
            box.style.opacity = "0";
            box.style.transition = "all 0.3s ease";
            
            setTimeout(() => {
                box.style.display = 'none'; // Hide Gift
                
                // Show Letter
                const letter = document.getElementById('final-letter');
                letter.classList.remove('hidden');
                setTimeout(() => letter.classList.add('open'), 50);
            }, 300);
        };
    }
    // ==========================================
// PASTE THIS AT THE VERY BOTTOM OF SCRIPT.JS
// ==========================================

// --- GAME VARIABLES ---
let score = 0;
let gameActive = false;
let spawnTimer;
const TARGET_SCORE = 100; // Points needed to win

// --- 1. START GAME FUNCTION ---
function startGame() {
    console.log("Game Starting!"); // Debug check
    gameActive = true;
    score = 0;
    
    // Update Score Text
    const scoreText = document.getElementById('score');
    if(scoreText) scoreText.innerText = score;
    
    // Show the Game UI (Scoreboard)
    const ui = document.getElementById('game-ui');
    if(ui) ui.classList.remove('hidden');
    
    // Show "Get 100 Points" Message
    const msg = document.getElementById('game-message');
    if(msg) {
        msg.classList.remove('hidden');
        setTimeout(() => msg.classList.add('hidden'), 3000);
    }

    // Start Spawning Balloons every 0.8 seconds
    spawnTimer = setInterval(spawnGameBalloon, 800); 
}

// --- 2. BALLOON SPAWNER ---
function spawnGameBalloon() {
    if (!gameActive) return;

    const balloon = document.createElement('div');
    balloon.classList.add('game-balloon');

    // Random Position (Left/Right)
    balloon.style.left = Math.random() * 90 + 'vw';

    // Random: Good (Pink) vs Bad (Black)
    // 20% Chance it is a "Badmosh" balloon
    const isBad = Math.random() < 0.2; 

    if (isBad) {
        balloon.style.backgroundColor = '#111';
        balloon.setAttribute('data-type', 'bad');
    } else {
        // Good colors
        const colors = ['#d15a96', '#ff69b4', '#ffd700', '#ff4d4d'];
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        balloon.setAttribute('data-type', 'good');
    }

    // Random Speed
    balloon.style.animationDuration = (Math.random() * 2 + 3) + 's'; 

    // CLICK EVENT
    balloon.addEventListener('click', function() {
        if (!gameActive) return;

        // Visual Pop
        balloon.classList.add('popped-anim');
        setTimeout(() => balloon.remove(), 200);

        // Score Logic
        const scoreEl = document.getElementById('score');
        
        if (balloon.getAttribute('data-type') === 'bad') {
            score -= 20; // Penalty
            // Optional: Red Flash
            document.body.style.backgroundColor = "rgba(255,0,0,0.2)";
            setTimeout(()=> document.body.style.backgroundColor = "transparent", 100);
        } else {
            score += 10; // Point
        }

        // Update UI
        if (score < 0) score = 0;
        if(scoreEl) scoreEl.innerText = score;

        // WIN CONDITION
        if (score >= TARGET_SCORE) {
            winGame();
        }
    });

    document.body.appendChild(balloon);

    // Cleanup if missed
    setTimeout(() => { 
        if(balloon.parentNode) balloon.remove(); 
    }, 5000);
}

// --- 3. WIN GAME FUNCTION ---
function winGame() {
    gameActive = false;
    clearInterval(spawnTimer);
    
    // Hide UI
    document.getElementById('game-ui').classList.add('hidden');
    
    // Remove all balloons
    document.querySelectorAll('.game-balloon').forEach(b => b.remove());

    // TRIGGER THE GIFT (The Grand Finale)
    showGiftBox(); 
}
// --- SECRET TITLE INTERACTION ---
const titleElement = document.getElementById('interactive-title');

// 1. LIST OF NICKNAMES (Customize these!)
const nicknames = [
    "Happy Birthday Suhani! 🌻",
    "Happy Birthday Badmosh! 😈",
    "Happy Birthday Drama Queen! 👑",
    "Happy Birthday Coke Addict! 🥤",
    "Happy Birthday Hakka Noodles! 🍜",
    "Happy Birthday Boss Lady! 😎"
];

let nameIndex = 0;

if (titleElement) {
    titleElement.addEventListener('click', (e) => {
        // A. CHANGE THE NAME
        nameIndex = (nameIndex + 1) % nicknames.length; // Cycle through list
        titleElement.innerText = nicknames[nameIndex];
        
        // B. SHAKE THE SCREEN
        document.body.classList.add('shake-screen');
        setTimeout(() => document.body.classList.remove('shake-screen'), 500);

        // C. EXPLODE EMOJIS (At click position)
        // We pass the mouse coordinates (e.clientX, e.clientY) so explosion happens WHERE she clicks
        explodeEmojis(e.clientX, e.clientY);
    });
}

// --- EXPLOSION PHYSICS ---
function explodeEmojis(x, y) {
    const particles = 15; // Number of emojis per click
    const favs = ['🥤', '🍜', '🌻', '😎', '🎈', '✨', '🔥'];

    for (let i = 0; i < particles; i++) {
        const emoji = document.createElement('div');
        emoji.classList.add('emoji-particle');
        emoji.innerText = favs[Math.floor(Math.random() * favs.length)];
        
        // Set start position
        emoji.style.left = x + 'px';
        emoji.style.top = y + 'px';
        
        document.body.appendChild(emoji);

        // Calculate Random Direction (Velocity)
        // This makes them fly out in a circle like fireworks
        const angle = Math.random() * Math.PI * 2; // Random angle (0 to 360 degrees)
        const velocity = Math.random() * 150 + 50; // Random speed (50px to 200px distance)
        
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        // Animate using Web Animations API (Smoother than CSS classes for physics)
        const animation = emoji.animate([
            { transform: `translate(0, 0) scale(1)`, opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)',
        });

        // Cleanup after animation
        animation.onfinish = () => emoji.remove();
    }
}
// --- MAGIC CURSOR LOGIC ---
if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener('mousemove', function(e) {
        // Create a particle every time mouse moves
        if (Math.random() < 0.2) { // 20% chance per frame (prevents lag)
            createTrail(e.clientX, e.clientY);
        }
    });
}

function createTrail(x, y) {
    if (y > window.innerHeight - 50) return;
    const particle = document.createElement('div');
    particle.classList.add('trail-particle');
    
    // GIRLY ICONS: Sparkles, Flowers, Hearts
    const shapes = ['✨', '💖', '🌸', '🦋', '🌟'];
    particle.innerText = shapes[Math.floor(Math.random() * shapes.length)];
    
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    const container = document.getElementById('animation-container');
    if (container) {
        container.appendChild(particle);
    }
    
    setTimeout(() => {
        particle.remove();
    }, 1000);
}


// Run it!
addCornerDecorations();
// --- TAB TITLE CHANGE ---
let docTitle = document.title;
window.addEventListener("blur", () => {
    document.title = "Come back! 🥺";
});
window.addEventListener("focus", () => {
    document.title = docTitle;
});
/* --- FIX THE GIFT BOX CLICK --- */
function startExperience() {
    // 1. Find the Overlay and Fade it out
    const overlay = document.getElementById('intro-overlay');
    
    // Add a transition for smooth fading
    overlay.style.transition = "opacity 1s ease";
    overlay.style.opacity = "0";
    
    // 2. Actually remove it after 1 second (so we can click things under it)
    setTimeout(() => {
        overlay.style.display = "none";
    }, 1000);

    // 3. Play Background Music (If you added it)
    const music = document.getElementById('bgMusic');
    if (music) {
        music.play().catch(error => {
            console.log("Autoplay blocked - user must interact first");
        });
    }

    // 4. Pop some confetti for effect!
    if (typeof confetti === "function") {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#ff9ec3', '#ffd700', '#ffffff'] // Pink, Gold, White
        });
    }
}

/* --- SAFETY CHECK (Alternative Method) --- */
// If the onclick="" in HTML fails, this JS listener forces it to work.
document.addEventListener("DOMContentLoaded", function() {
    const giftBox = document.querySelector('.gift-container');
    if (giftBox) {
        giftBox.addEventListener('click', startExperience);
    }
});
/* --- POLAROID AUDIO LOGIC --- */

// 1. Play Music on Hover
function playAudio(audioId) {
    const audio = document.getElementById(audioId);
    if(audio) {
        audio.volume = 0.5; // Set volume to 50% (not too loud)
        audio.currentTime = 0; // Restart song from beginning
        audio.play().catch(e => console.log("User interaction needed first"));
    }
}

// 2. Stop Music on Leave
function stopAudio(audioId) {
    const audio = document.getElementById(audioId);
    if(audio) {
        audio.pause();
        audio.currentTime = 0; // Rewind it for next time
    }
}


