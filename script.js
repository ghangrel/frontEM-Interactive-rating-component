const submit = document.querySelector('.submit');
const cardA = document.querySelector('.a-card');
const cardB = document.querySelector('.b-card');
const circles = document.querySelectorAll('.circle');
const outOf = document.getElementById('outOf');

let rating = 0;

circles.forEach(circle => {
    circle.addEventListener('click', () => {
        const currentActive = document.querySelector('.circle.active');
        if (currentActive) {
            currentActive.classList.remove('active');
        }
        circle.classList.add('active');

        rating = circle.textContent.trim();
    })
})

submit.addEventListener('click', () => {

    if (rating === 0) {
        alert('Please select a rating before submitting!');
        return;
    }

    outOf.textContent = `You selected ${rating} out of 5`

    cardA.style.display = 'none';
    cardB.style.display = 'flex';
});
