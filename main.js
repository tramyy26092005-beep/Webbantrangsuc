function changicon(element) {

    element.classList.toggle('fa-plus');
    element.classList.toggle('fa-minus');

    let submenu = element.parentElement.nextElementSibling;

    while (submenu && submenu.classList.contains('submenu')) {

        submenu.classList.toggle('active');

        submenu = submenu.nextElementSibling;
    }
}
function changicon2(element) {

    element.classList.toggle('fa-plus');
    element.classList.toggle('fa-minus');

    let submenu = element.parentElement.nextElementSibling;

    while (submenu && submenu.classList.contains('submenu2')) {

        submenu.classList.toggle('active');

        submenu = submenu.nextElementSibling;
    }
}function changicon3(element) {

    element.classList.toggle('fa-plus');
    element.classList.toggle('fa-minus');

    let submenu = element.parentElement.nextElementSibling;

    while (submenu && submenu.classList.contains('submenu3')) {

        submenu.classList.toggle('active');

        submenu = submenu.nextElementSibling;
    }
}function changicon4(element) {

    element.classList.toggle('fa-plus');
    element.classList.toggle('fa-minus');

    let submenu = element.parentElement.nextElementSibling;

    while (submenu && submenu.classList.contains('submenu4')) {

        submenu.classList.toggle('active');

        submenu = submenu.nextElementSibling;
    }
}
function hidenavbar (){
    let x = document.getElementById('navbar-mobile');
    let y = document.getElementById('overlay')
    if (x.className === 'navbar-moblie__list' && y.className === "overlay") {
        x.className += ' hide'
        y.className += " overflow";
    }else {
        x.className = 'navbar-moblie__list';
        y.className ='overlay';
    }
}

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;
function showSlide(index) {
    slides.forEach(slide => {
        slide.classList.remove('actives');
    });
    dots.forEach(dot => {
        dot.classList.remove('active-dot');
    });
    slides[index].classList.add('actives');
    dots[index].classList.add('active-dot');
    current = index;
}
function changeSlide() {
    current++;
    if (current >= slides.length) {
        current = 0;
    }
    showSlide(current);
}
dots.forEach((dot, index) => {

    dot.onclick = function () {
        showSlide(index);
    };
});
showSlide(current);
setInterval(changeSlide, 10000);

function hidesearch (){
    let x = document.getElementById('search-mobile-id');
    if (x.className === 'search-mobile-class') {
        x.className += ' responsive';
    }else 
    {
        x.className = 'search-mobile-class'
    }
}