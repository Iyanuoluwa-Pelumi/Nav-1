let openSideBar = document.querySelector('.menu-open');
let hideSideBar = document.querySelector('.menu-close');
let sideBar = document.querySelector('.sidebar');
let homePage = document.querySelectorAll('#home-page');

openSideBar.addEventListener('click', () => {
    sideBar.style.display = 'flex';
    hideSideBar.style.display = 'block';
    sideBar.style.transition = '2s';
});

hideSideBar.addEventListener('click', () => {
    sideBar.style.display = 'none';
    hideSideBar.style.display = 'block';
});

homePage.forEach(index => {
    index.addEventListener('click', () => {
        sideBar.style.display = 'none';
        hideSideBar.style.display = 'block';
    })
});


//Allows to close sidebar when scrolled.
window.addEventListener('touchstart', () => {
    if (sideBar.style.display === 'flex') {
        sideBar.style.display = 'none';
    }
});

