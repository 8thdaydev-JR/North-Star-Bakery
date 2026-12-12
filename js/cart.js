let cart = [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItemsContainer || !cartTotal) return;

    const cartHTML = cart.map((item, index) => `
        <li>${item.name} - $${item.price.toFixed(2)}
        <button type="button" class="remove-btn" data-index="${index}">Remove</button></li>`).join("");
        cartItemsContainer.innerHTML = cartHTML;
        const total = cart.reduce((total, item) => total + item.price, 0);
        cartTotal.textContent = total.toFixed(2);
}
function addToCart(productId) {
    const product = products.find(item => item.id === productId);
    if (product) {
        cart.push(product);
        saveCart();
        renderCart();
    }
}
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('add-to-cart-btn')) {
        const productId = event.target.dataset.productId;
        addToCart(productId);
    }
    if (event.target.classList.contains('remove-btn')) {
        const index = event.target.dataset.index;
        removeFromCart(Number(index));
    }
})
function removeFromCart(index) {
    console.log("remove button clicked");
    cart.splice(index, 1);
    saveCart();
    renderCart();
} 
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}
function clearCart() {
    cart = [];
    localStorage.removeItem('cart');
    renderCart();
}
const allergySelect = document.getElementById('allergy');
const allergyDetails = document.getElementById('allergy-details');
const allergyNotes = document.getElementById('allergy-notes');

allergySelect.addEventListener('change', function() {
    if (allergySelect.value === "Yes") {
        allergyDetails.classList.remove('hidden');
        allergyNotes.required = true;

    } else {
        allergyDetails.classList.add('hidden');
        allergyNotes.required = false;
        allergyNotes.value = "";
    }
})

loadCart();
renderCart();

const form = document.querySelector('#form');
const email = document.getElementById('email');
const firstName = document.getElementById('first-name');
const lastName = document.getElementById('last-name');
const phone = document.getElementById('phone-number');
const date = document.getElementById('date');
const cartData = document.getElementById('cart-data');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    clearError(email.id);
    clearError(firstName.id);
    clearError(lastName.id);
    clearError(allergySelect.id);
    clearError(allergyNotes.id);
    clearError(date.id);
    clearError(phone.id);
    clearError(cartData.id)

    let isValid = true;


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
    if (email.value.trim() === "") {
        showError(email.id, 'Email is required');
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        showError(email.id, 'Please enter a valid email address');
        isValid = false;
    }
    if (phone.value.trim() === "") {
        showError(phone.id, 'Phone number is required');
        isValid = false;
    } else if (!phonePattern.test(phone.value.trim())) {
        showError(phone.id, 'Please enter a valid phone number');
        isValid = false;
    }
    if (date.value === "") {
        showError(date.id, 'Please choose a pick-up date.')
        isValid = false;
    }
    if (firstName.value.trim() === "") {
        showError(firstName.id, 'First name is required');
        isValid = false;
    }
    if (lastName.value.trim() === "") {
        showError(lastName.id, 'Last name is required');
        isValid = false;
    }
    if (allergySelect.value === "") {
        showError(allergySelect.id, 'Please select an inquiry type');
        isValid = false
    }
    if (allergySelect.value === "Yes") {
        if (allergyNotes.value.trim() === "") {
            showError(allergyNotes.id, 'Please list allergy concerns');
            isValid = false;
        }
    }
    if (cart.length === 0) {
        showError(cartData.id, 'No items in cart');
        isValid = false;
    }
    if (isValid) {
        cartData.value = JSON.stringify(cart);
        form.submit();
    }
})