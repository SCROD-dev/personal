document.addEventListener('DOMContentLoaded', () => {
    const interactiveItems = document.querySelectorAll('.interactive-item');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close-button');

    // --- General Modal Logic ---
    interactiveItems.forEach(item => {
        item.addEventListener('click', () => {
            const modalId = item.dataset.modal;
            const targetModal = document.getElementById(modalId);
            if (targetModal) {
                targetModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent body scroll when modal is open
            }
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = ''; // Restore body scroll
            }
        });
    });

    // Close modal when clicking outside of modal-content
    modals.forEach(modal => {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // --- Locket Modal Logic ---
    const locketPhoto = document.getElementById('locket-photo');
    const locketCaption = document.getElementById('locket-caption');
    const locketTimestamp = document.getElementById('locket-timestamp');

    // This data would ideally come from a small backend or a daily manual update.
    // For GitHub Pages, you'll update these manually by editing this JS file.
    const todayLocket = {
        // !!! REPLACE THIS WITH YOUR ACTUAL PHOTO URL FOR TODAY !!!
        photoUrl: 'https://via.placeholder.com/400x300/6a0572/ffffff?text=Your+Todays+Locket+Pic', 
        caption: 'Just thought of you while grabbing coffee today! Hope you\'re having a wonderful day, my love. ❤️',
        date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    };

    if (locketPhoto && locketCaption && locketTimestamp) {
        locketPhoto.src = todayLocket.photoUrl;
        locketCaption.textContent = todayLocket.caption;
        locketTimestamp.textContent = `Posted on: ${todayLocket.date}`;
    }

    // --- Corkboard Photo Grid Logic ---
    const photoGrid = document.querySelector('#corkboard-modal .photo-grid');
    const ourPhotos = [
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+1',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+2',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+3',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+4',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+5',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+6',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+7',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+8',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+9',
        'https://via.placeholder.com/150x150/2b7a78/ffffff?text=Our+Pic+10',
        // Add more photo URLs here!
    ];

    if (photoGrid) {
        ourPhotos.forEach(photoUrl => {
            const img = document.createElement('img');
            img.src = photoUrl;
            img.alt = 'A memory of us';
            photoGrid.appendChild(img);
        });
    }

    // --- Gashapon Machine Logic ---
    const gashaponButton = document.getElementById('gashapon-button');
    const prizeDisplayText = document.getElementById('prize-text');
    const gashaponMachineImg = document.getElementById('gashapon-machine-img');

    // You MUST fill this array with your custom prizes!
    const prizes = [
        "You're the brightest part of my day!",
        "Just thinking about your smile makes me happy. 😊",
        "I love the way you laugh – it's infectious!",
        "You're incredibly strong and resilient.",
        "A virtual hug just for you!",
        "Remember that time we [inside joke memory]? Good times!",
        "You inspire me every single day.",
        "Your kindness is a superpower.",
        "I'm so proud of everything you do.",
        "Good for one 10-minute back rub next time we meet! (Screenshot this!)",
        "You deserve all the good things in the world.",
        "I love listening to you talk about your passions.",
        "You make the world a better place just by being you.",
        "A reminder that you're beautiful, inside and out.",
        "I'm counting down the moments until I see you again.",
        "You're my favorite person to annoy. 😉",
        "I cherish every moment we spend together.",
        "Your intelligence is so attractive.",
        "You're a total rockstar!",
        "Sending you good vibes for whatever you're doing.",
        "Good for one special song dedication! (Tell me which one!)",
        "You have the best taste in [her hobby/interest].",
        "Never forget how loved you are.",
        "You're absolutely brilliant!",
        "I love your quirky sense of humor.",
        "You make even the most mundane things fun.",
        "My heart does a little dance when I see your name pop up.",
        "Thinking of you always brings a smile to my face.",
        "You're simply the best!",
        "A virtual forehead kiss! Mwah! 💋",
        "I admire your determination.",
        "You're my favorite adventure partner.",
        "You light up every room you walk into.",
        "Thank you for being you.",
        "Good for one extra long, tight hug next time! (Don't forget to claim!)",
        "You're more amazing than you think.",
        "I'm so lucky to have you.",
        "Your empathy is one of your greatest qualities.",
        "I love all our inside jokes.",
        "You're capable of incredible things.",
        "Just wanted to say I love you, right now.",
        "Good for one favorite snack bought by me! (Your choice!)",
        "You're my sunshine on a cloudy day.",
        "I love how comfortable I am around you.",
        "You have the most beautiful soul.",
        "Every day with you is a gift.",
        "You're simply radiant!",
        "Good for one full hour of uninterrupted listening (to anything you want!)",
        "I miss your silly faces!",
        "You're my personal superhero.",
        // Add MANY more prizes here! Aim for 100+ for variety.
    ];

    let lastPrizeIndex = -1; // To avoid immediate repeats

    if (gashaponButton && prizeDisplayText) {
        gashaponButton.addEventListener('click', () => {
            gashaponButton.disabled = true; // Prevent spamming
            prizeDisplayText.textContent = '...spinning...';

            // Optional: Add a visual animation to the machine image if you have multiple frames
            // gashaponMachineImg.classList.add('spinning-animation');

            setTimeout(() => {
                let randomIndex;
                do {
                    randomIndex = Math.floor(Math.random() * prizes.length);
                } while (randomIndex === lastPrizeIndex && prizes.length > 1); // Ensure not the same as last, if possible
                lastPrizeIndex = randomIndex;

                prizeDisplayText.textContent = prizes[randomIndex];
                // Optional: Play a "clink" sound effect
                // new Audio('assets/clink.mp3').play();
                gashaponButton.disabled = false;
                // gashaponMachineImg.classList.remove('spinning-animation');
            }, 1500); // Simulate spinning for 1.5 seconds
        });
    }

    // --- Autoplay Music workaround (Optional, and often still blocked by browsers) ---
    // If you want to try and make music play, you could add an explicit 'play music' button.
    // const musicIframe = document.querySelector('#background-music iframe');
    // if (musicIframe) {
    //     // This still might be blocked by browser autoplay policies
    //     // A better approach is often a user-initiated "Play Music" button
    //     musicIframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
    // }
});
