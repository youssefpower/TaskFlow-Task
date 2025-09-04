let darkToggleBtn = document.querySelector('.darkMood');
let darkIcon = darkToggleBtn.querySelector('i');
let darkText = darkToggleBtn.querySelector('span');




darkToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        darkIcon.classList.remove('fa-moon');
        darkIcon.classList.add('fa-sun');
        darkText.textContent = 'light mood';
    } else {
        darkIcon.classList.remove('fa-sun');
        darkIcon.classList.add('fa-moon');
        darkText.textContent = 'dark mood';
    }
});