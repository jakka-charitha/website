// Juice data with uniform price ₹50
const juices = [
  { name: "Mango Juice", desc: "Sweet and tropical, made from fresh mangoes.", img: "mango.jpg", price: 50, offer: "10% off", reviews: 4.6 },
  { name: "Orange Juice", desc: "Freshly squeezed oranges full of Vitamin C.", img: "orange.jpg", price: 50, offer: "Buy 1 Get 1 Free", reviews: 4.4 },
  { name: "Dragon Fruit Juice", desc: "Exotic and refreshing dragon fruit blend.", img: "dragon.jpg", price: 50, offer: "5% off", reviews: 4.8 },
  { name: "Watermelon Juice", desc: "Cool, juicy, and perfect for hot days.", img: "watermelon.jpg", price: 50, offer: "No Sugar Added", reviews: 4.3 },
  { name: "Pineapple Juice", desc: "Tangy-sweet tropical freshness.", img: "pineapple.jpg", price: 50, offer: "Summer Special 15% off", reviews: 4.5 },
  { name: "Apple Juice", desc: "Crisp and naturally sweet apple flavor.", img: "apple.jpg", price: 50, offer: "Free Tasting", reviews: 4.2 },
  { name: "Grape Juice", desc: "Rich purple juice packed with antioxidants.", img: "grapes.jpg", price: 50, offer: "Weekend Offer 20% off", reviews: 4.6 },
  { name: "Pomegranate Juice", desc: "Full of flavor and packed with nutrients.", img: "pomegranate.jpg", price: 50, offer: "New Arrival!", reviews: 4.7 },
  { name: "Banana Shake", desc: "Creamy and delicious banana smoothie.", img: "banana.jpg", price: 50, offer: "Student Offer: ₹10 off", reviews: 4.4 }
];

let cart = [];

// Display juices dynamically
const juiceContainer = document.getElementById('juiceContainer');
juiceContainer.innerHTML = juices.map((j, index) => `
  <div class="juice-item">
    <img src="${j.img}" alt="${j.name}" />
    <h3>${j.name}</h3>
    <p>${j.desc}</p>
    <p><strong>Price:</strong> ₹${j.price}</p>
    <p class="offer">${j.offer}</p>
    <p>⭐ ${j.reviews} / 5</p>
    <button onclick="addToCart(${index})">Add to Cart</button>
  </div>
`).join('');

// Add to cart
function addToCart(index) {
  const item = juices[index];
  cart.push(item);
  alert(`${item.name} added to your cart!`);
  updateCartCount();
}

// Update cart item count (optional)
function updateCartCount() {
  const cartBadge = document.getElementById('cartCount');
  if (!cartBadge) return;
  cartBadge.textContent = cart.length;
}

// Contact form alert
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  alert(`Thank you, ${name}! We’ll get back to you soon.`);
  e.target.reset();
});
