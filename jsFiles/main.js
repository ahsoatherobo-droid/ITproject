
let darkmode = localStorage.getItem('darkmode')
const themeToggle = document.getElementById('theme-toggle');

const enableDarkmode = () => {
    document.body.classList.add('darkmode');
    localStorage.setItem('darkmode', 'active')
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', 'null')
}

if (darkmode === "active") enableDarkmode()

themeToggle.addEventListener('click', () => {
    darkmode = localStorage.getItem('darkmode')
    if(darkmode !== "active"){
        enableDarkmode()
    }
    else{
        disableDarkmode()
    }
});


const searchInput = document.getElementById('searchInput');
if (searchInput) {
    const dishes = document.querySelectorAll('.dish-card');
    searchInput.addEventListener('input', () => {
        const value = searchInput.value.toLowerCase();
        dishes.forEach(dish => {
            const name = dish.getAttribute('data-name').toLowerCase();
            dish.style.display = name.includes(value) ? 'block' : 'none';
        });
    });
}