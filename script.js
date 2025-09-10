const toFormTwo = document.getElementById('toFormTwo');
const backToFormOne = document.getElementById('backToFormOne');
const formOne = document.getElementById('formOne');
const formTwo = document.getElementById('formTwo');

toFormTwo.addEventListener('click', () => {
    formOne.classList.add('animate__animated', 'animate__slideOutLeft');
    setTimeout(() => {
        formOne.classList.toggle('hidden')
        formTwo.classList.toggle('hidden');
        formTwo.classList.add('animate__animated', 'animate__slideInRight');
        formOne.classList.remove('animate__animated', 'animate__slideOutLeft');
    }, 400);
});

backToFormOne.addEventListener('click', () => {
    formTwo.classList.add('animate__animated', 'animate__slideOutRight');
    setTimeout(() => {
        formOne.classList.toggle('hidden');
        formTwo.classList.toggle('hidden');
        formOne.classList.add('animate__animated', 'animate__slideInLeft');
        formTwo.classList.remove('animate__animated', 'animate__slideOutRight');
    }, 400);
});
