document.addEventListener('DOMContentLoaded', () => {
    const initialFlowerHeadOnly = document.getElementById('initialFlowerHeadOnly');
    const messageContainer = document.getElementById('messageContainer');
    const flowersAnimationContainer = document.getElementById('flowersAnimation');
    const numberOfFallingFlowers = 50;

    initialFlowerHeadOnly.addEventListener('click', () => {
        initialFlowerHeadOnly.style.display = 'none';
        messageContainer.classList.remove('hidden');

        for (let i = 0; i < numberOfFallingFlowers; i++) {
            createFallingFlower();
        }
    });

    function createFallingFlower() {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        const startPosition = Math.random() * 100;
        flower.style.left = `${startPosition}%`;
        const animationDuration = Math.random() * 5 + 5;
        flower.style.animationDuration = `${animationDuration}s`;
        const flowerSize = Math.random() * 15 + 10;
        flower.style.width = `${flowerSize}px`;
        flower.style.height = `${flowerSize}px`;
        const animationDelay = Math.random() * 10;
        flower.style.animationDelay = `${animationDelay}s`;
        flowersAnimationContainer.appendChild(flower);

        flower.addEventListener('animationend', () => {
            flower.remove();
            createFallingFlower();
        });
    }
});