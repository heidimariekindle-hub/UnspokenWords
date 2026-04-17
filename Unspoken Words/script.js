document.addEventListener('DOMContentLoaded', function() {
    // Unspoken words - EDIT THESE EASILY!
    const messages = [
        "Its okay to not be okay, i hope you can tell me that you arent",
        "We'll get through this no matter what",
        "and if you feel like we arent in a good position, just tell me and ill give you space.",
        "Be honest and true to me please :(",
        "If you feel that you arent comfortable talking about something i will understand",
        "I just want us to be happy again ",
        "Because im genuinely happy just being with you, even though there are times we dont know what to say",
        "Im thankful for you, by now many men would walk out on me but im still glad you haven't (╯︿╰)"
    ];

    const counterSpan = document.getElementById('counter');
    const messageDisplay = document.getElementById('message-display');
    const nextBtn = document.getElementById('next-msg');
    const previousBtn = document.getElementById('previous-msg');
    const resetBtn = document.getElementById('reset');

    let currentIndex = 0;

    function updateDisplay() {
        counterSpan.textContent = currentIndex + 1;
        messageDisplay.textContent = messages[currentIndex];
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % messages.length;
        updateDisplay();
    });

    previousBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + messages.length) % messages.length;
        updateDisplay();
    });

    resetBtn.addEventListener('click', () => {
        currentIndex = 0;
        updateDisplay();
    });

    // Initial display
    updateDisplay();

    // Color changer (optional, soothing colors)
    const colorPicker = document.getElementById('colorPicker');
    const changeBgBtn = document.getElementById('changeBackground');
    if (colorPicker && changeBgBtn) {
        changeBgBtn.addEventListener('click', () => {
            document.body.style.backgroundColor = colorPicker.value;
        });
    }
});
