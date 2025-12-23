const container = document.getElementById('myCarousel');

Carousel(container, {
	slidesPerPage: 3,
}).init();

Fancybox.bind('[data-fancybox]', {
	// Your custom options
});

const btn = document.querySelector('.service-content-btn');
const contentBox = document.querySelector('#new');

btn.addEventListener('click', () => {
	if (btn.textContent === 'Показать все') {
		btn.textContent = 'Скрыть';
		contentBox.style.display = 'flex'
	} else {
		btn.textContent = 'Показать все';
		contentBox.style.display = 'none'
	}
});

const burgerBtn = document.getElementById('burger-btn');
const navMenu = document.getElementById('nav-menu');

burgerBtn.addEventListener('click', () => {
	navMenu.classList.toggle('active');
});
const menuBtn = document.querySelector('.menu-btn');
const navigation = document.querySelector('.navigation');

menuBtn.addEventListener('click', () => {
	navigation.classList.toggle('active');
});

let burger = document.querySelector('.burger');
let nav = document.querySelector('.child-s');

burger.addEventListener('click', (event) => {
	event.stopPropagation(); // Чтобы не сработало "outside click"
	nav.classList.toggle('active');
	burger.classList.toggle('active');
});