let navbar = document.querySelector('.navbar');
document.querySelector('#menu-bar').onclick=() =>{
    navbar.classList.toggle('active');
}





var swiper = new Swiper(".product-row", {
    spaceBetween: 30,
    loop:true,
    centeredSlides:true,
    autoplay:{
        delay:9500,
        disableOnInteraction:false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });
var swiper = new Swiper(".blogs-row", {
    spaceBetween: 30,
    loop:true,
    centeredSlides:true,
    autoplay:{
        delay:9500,
        disableOnInteraction:false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation:{
        nextE1 :".swiper-button-next",
        prevE1 :".swiper-button-prev",
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 1,
      },
      1024: {
        slidesPerView: 1,
      },
    },
  });

  var swiper = new Swiper(".review-row", {
    spaceBetween: 30,
    loop:true,
    centeredSlides:true,
    autoplay:{
        delay:9500,
        disableOnInteraction:false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });


  let search = document.querySelector('.search');
  document.querySelector('#search').onclick=() =>{
      search.classList.toggle('active');
  }
  

const loginForm = document.querySelector('.login-form');
const registerForm = document.querySelector('.register-form');
const loginLink = document.querySelector('#login-link');
const registerLink = document.querySelector('#register-link');
const userIcon = document.querySelector('#login');
const closeButtons = document.querySelectorAll('.close-button');

userIcon.addEventListener('click', () => {
  loginForm.classList.toggle('active');
  registerForm.classList.remove('active');
});
loginLink.addEventListener('click', () => {
  registerForm.classList.remove('active');
  loginForm.classList.add('active');
});
registerLink.addEventListener('click', () => {
  loginForm.classList.remove('active');
  registerForm.classList.add('active');
});

closeButtons.forEach(button => {
  button.addEventListener('click', event => {
    const form = button.parentElement;
    form.classList.remove('active')
    event.preventDefault();
  });
});