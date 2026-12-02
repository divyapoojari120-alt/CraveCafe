
let cart = [];

// ADD PRODUCT TO CART
function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(name + " added to your cart!");
}


// UPDATE CART
function updateCart() {

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    document.getElementById("cart-count").innerText = count;

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-row">
                <p>${item.name}</p>
                <p>₹${item.price} x ${item.quantity}</p>

                <button onclick="changeQuantity(${index}, -1)">−</button>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    document.getElementById("cart-total").innerText = total;
}


// CHANGE QUANTITY
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}


// REMOVE PRODUCT
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}


// OPEN CART
function openCart() {

    document.getElementById("cart-modal").style.display = "flex";

    updateCart();
}


// CLOSE CART
function closeCart() {

    document.getElementById("cart-modal").style.display = "none";
}


// CHECKOUT
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    closeCart();

    document.getElementById("checkout-section").style.display = "block";

    document.getElementById("checkout-section")
        .scrollIntoView({ behavior: "smooth" });
}


// PLACE ORDER
function placeOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let customer = document.getElementById("customer-name").value;

    alert("Thank you " + customer + "! Your order has been placed.");

    cart = [];

    updateCart();

    document.getElementById("checkout-section").style.display = "none";

    document.getElementById("order-success").style.display = "block";

    document.getElementById("order-success")
        .scrollIntoView({ behavior: "smooth" });
}


// CONTACT FORM
function sendMessage(event) {

    event.preventDefault();

    alert("Thank you! Your message has been received.");

    event.target.reset();
}


// INITIALIZE CART
updateCart();


// FILTER MENU BY CATEGORY

function filterMenu(category) {

    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(function(card) {

        const itemCategory = card.dataset.category;

        if (category === "all" || itemCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
}
