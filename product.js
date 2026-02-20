const categoryBtns = document.querySelectorAll('.category-btn');
const productSlides = document.querySelectorAll('.swiper-slide');

categoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryBtns.forEach(btn => btn.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.category;
    productSlides.forEach(slide => {
      if (category === 'all' || slide.dataset.category === category) {
        slide.style.display = 'block';
      } else {
        slide.style.display = 'none';
      }
    });
  });
});




var mediaRecorder;
var voiceNote;

function startRecording() {
  navigator.mediaDevices.getUserMedia({audio: true})
    .then(function(stream) {
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.start();
      document.getElementById("voice-note").srcObject = stream;
      document.getElementById("voice-note").play();
      document.getElementById("voice-note").controls = false;
      document.getElementById("start-recording").disabled = true;
      document.getElementById("stop-recording").disabled = false;
    });
}






const orderButtons = document.querySelectorAll('.order-button');
const cartIcon = document.getElementById('cart');
const cartCount = document.querySelector('.cart-count');
const cartDropdown = document.querySelector('.cart-dropdown');
const cartItems = document.querySelector('.cart-items');
const cartTotalPrice = document.querySelector('.cart-total-price');
const cartCheckoutButton = document.querySelector('.cart-checkout');

let cart = [];

orderButtons.forEach(button => {
  button.addEventListener('click', event => {
    const product = button.closest('.box');
    const name = product.dataset.name;
    const price = parseInt(product.dataset.price);
    cart.push({name, price});
    cartCount.textContent = cart.length;
    cartIcon.classList.add('cart-has-items');
    updateCartDropdown();
    event.preventDefault();
  });
});
cartIcon.addEventListener('click', event => {
  cartDropdown.classList.toggle('show');
});
function updateCartDropdown() {
  cartItems.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.classList.add('cart-item');
    li.innerHTML = `
      <span class="cart-item-name">${item.name}</span>
      <span class="cart-item-price">$${item.price.toFixed(2)}</span>
    `;
    cartItems.appendChild(li);
  });
  let totalPrice = cart.reduce((total, item) => total + item.price, 0);
  cartTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
}
cartCheckoutButton.addEventListener('click', event => {
  cart = [];
  cartCount.textContent = '0';
  cartIcon.classList.remove('cart-has-items');
  updateCartDropdown();
  cartDropdown.classList.remove('show');
  alert('Thank you for your purchase!');
});