function createResume() {
    const response = fetch('docs/Resume.txt')
        .then((res) => res.text())
        .then((text) => {
            const container = document.querySelector("#resume");

            const resumeText = document.createElement('p')

            resumeText.className = 'resumeText';

            resumeText.innerHTML = `
        <p>${text}</p>
        `;

            container.appendChild(resumeText);
        });
}

createResume();

const burgerBtn = document.querySelector('.burgerBtn');
const mainMenu = document.querySelector('#mainMenu');

burgerBtn.addEventListener('click', () => {
    // Alterne la classe .open pour l'animation et l'affichage
    const isOpen = burgerBtn.classList.toggle('open');
    mainMenu.classList.toggle('open');

    // Met à jour les attributs d'accessibilité
    burgerBtn.setAttribute('aria-expanded', isOpen);
    mainMenu.setAttribute('aria-hidden', !isOpen);
});
