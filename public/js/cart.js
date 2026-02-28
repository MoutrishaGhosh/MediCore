const cartItems = [];
const deliveryCharge = 50.00;

// Toggle Cart Section Visibility
document.getElementById("cartButton").addEventListener("click", () => {
    const cartSection = document.getElementById("cartSection");
    cartSection.style.display = cartSection.style.display === "none" ? "block" : "block";
    document.getElementById("cartButton").style.display = "none";
});

// Add Item to Cart
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", function() {
        const id = this.getAttribute("data-id");
        const name = this.getAttribute("data-name");
        const price = parseFloat(this.getAttribute("data-price"));
        
        let existingItem = cartItems.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartItems.push({ id, name, price, quantity: 1 });
        }
        updateCart();
    });
});

// Update Cart Details
function updateCart() {
    let cartHTML = "";
    let subtotal = 0;

    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity * 10;
        subtotal += itemTotal;
        cartHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price.toFixed(2)}</td>
                <td>
                    <div id="qauntity-wrapper">
                        <button class="quantity-btn" onclick="changeQuantity('${item.id}', -1)">-</button>
                        <input value="${item.quantity}" min="1" class="quantity-input" data-id="${item.id}">
                        <button class="quantity-btn" onclick="changeQuantity('${item.id}', 1)">+</button>
                    </div>
                </td>
                <td>₹${itemTotal.toFixed(2)}</td>
                <td><button class="remove-item" data-id="${item.id}">Remove</button></td>
            </tr>`;
    });

    document.getElementById("cartItems").innerHTML = cartHTML;
    document.getElementById("cartSubtotal").textContent = `₹${subtotal.toFixed(2)}`;

    let finalDeliveryCharge = (subtotal === 0) ? 0 : deliveryCharge;

    // updateTotal(subtotal);
    const total = subtotal + finalDeliveryCharge;
    document.getElementById("totalAmount").textContent = `₹${total.toFixed(2)}`; // Update total based on subtotal

    // Event Listeners for Quantity and Remove Buttons
    document.querySelectorAll(".quantity-input").forEach(input => {
        input.addEventListener("change", function() {
            const id = this.getAttribute("data-id");
            const newQuantity = parseInt(this.value);
            let item = cartItems.find(item => item.id === id);
            if (item) item.quantity = newQuantity;
            updateCart(); // Recalculate cart after quantity change
        });
    });

    document.querySelectorAll(".remove-item").forEach(button => {
        button.addEventListener("click", function() {
            const id = this.getAttribute("data-id");
            const index = cartItems.findIndex(item => item.id === id);
            if (index > -1) cartItems.splice(index, 1);
            updateCart(); // Recalculate cart after removing item
        });
    });
}

function changeQuantity(id, change) {
    let item = cartItems.find(item => item.id === id);
    if (item) {
        item.quantity = Math.max(1, item.quantity + change); // Ensure quantity does not go below 1
        updateCart();
    }
}

// // Update Total with Delivery and Donation
// function updateTotal(subtotal) {
//     // const donation = parseFloat(document.getElementById("donationAmount").value) || 0;
//     const total = subtotal + deliveryCharge;
//     document.getElementById("totalAmount").textContent = `₹${total.toFixed(2)}`;
// }

// Donation input listener to recalculate total
document.getElementById("donationAmount").addEventListener("input", () => {
    const subtotal = parseFloat(document.getElementById("cartSubtotal").textContent.replace("₹", ""));
    updateTotal(subtotal);
});

// Cart overlay control functions
function openCartOverlay() {
    document.getElementById("cartSection").style.display = "block";
    document.getElementById("main-content").style.display = "none";
}

function closeCartOverlay() {
    document.getElementById("cartSection").style.display = "none";
    document.getElementById("main-content").style.display = "block";
    document.getElementById("cartButton").style.display = "block";
}

const bcrypt = require('bcryptjs');

function redirectToCheckout() {
    // Get the total amount from the element
    const totalAmount = document.getElementById("totalAmount").textContent;
    // Redirect to the checkout page with total amount as a query parameter
    if (parseFloat(totalAmount) === 0) {
        alert("Your cart is empty.");
    } else {
        // Redirect to the checkout page with total amount as a query parameter
        window.location.href = `/checkout?total=${encodeURIComponent(totalAmount)}`;
    }
}

