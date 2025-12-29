document.addEventListener('DOMContentLoaded', function() {
    const surpriseButton = document.getElementById('a3');
    const introScreen = document.getElementById('a1');
    const mainContent = document.getElementById('b1');
    const body = document.body;

    surpriseButton.addEventListener('click', function() {
        introScreen.classList.add('fade-out');
        setTimeout(() => {
            introScreen.style.display = 'none';
            body.style.justifyContent = 'left';
            mainContent.style.display = 'block';
        }, 1200);
    });
});