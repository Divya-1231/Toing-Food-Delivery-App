let cart = [];

function showSection(sectionId) {
    const sections = document.querySelectorAll(".page-section");
    sections.forEach(function (section) {
        section.style.display = "none";
    });

    const target = document.getElementById(sectionId);
    if (target) {
        target.style.display = "block";
    }

    const navButtons = document.querySelectorAll("#main-nav button");
    navButtons.forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.section === sectionId);
    });

    if (sectionId === "cart") {
        displayCart();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function addToCart(name, price, btnElement) {
    const existingItem = cart.find(function (item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCartCount();
    showToast(`${name} added to cart!`);

    if (btnElement) {
        const originalText = btnElement.innerText;
        btnElement.innerText = "Added ✓";
        btnElement.disabled = true;
        setTimeout(function () {
            btnElement.innerText = originalText;
            btnElement.disabled = false;
        }, 700);
    }
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const checkoutBtn = document.getElementById("checkout-btn");

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add some delicious food!</p>';
        totalElement.innerText = "Total: ₹0";
        if (checkoutBtn) checkoutBtn.style.display = "none";
        return;
    }

    if (checkoutBtn) checkoutBtn.style.display = "inline-block";

    cart.forEach(function (item, index) {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price} each</p>
                </div>

                <div class="quantity">
                    <button onclick="decreaseQuantity(${index})" aria-label="Decrease quantity">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQuantity(${index})" aria-label="Increase quantity">+</button>
                </div>

                <p class="cart-item-total">₹${itemTotal}</p>

                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalElement.innerText = "Total: ₹" + total;
}

function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
    updateCartCount();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    displayCart();
    updateCartCount();
}

function removeItem(index) {
    const removed = cart[index].name;
    cart.splice(index, 1);
    displayCart();
    updateCartCount();
    showToast(`${removed} removed from cart`);
}

function updateCartCount() {
    const count = cart.reduce(function (sum, item) {
        return sum + item.quantity;
    }, 0);

    document.getElementById("cart-count").innerText = count;
}

function checkout() {
    if (cart.length === 0) return;

    const total = cart.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    const itemCount = cart.reduce(function (sum, item) {
        return sum + item.quantity;
    }, 0);

    cart = [];
    updateCartCount();

    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const checkoutBtn = document.getElementById("checkout-btn");

    cartItems.innerHTML = `
        <div class="order-success">
            <div class="order-success-icon">🎉</div>
            <h3>Order Placed Successfully!</h3>
            <p>Thank you for ordering from <strong>TOING Restaurant</strong>.</p>
            <p class="order-details">Your ${itemCount} item(s) worth <strong>₹${total}</strong> will be freshly prepared shortly.</p>
        </div>
    `;
    totalElement.innerText = "Total: ₹0";
    if (checkoutBtn) checkoutBtn.style.display = "none";

    showToast("Order placed successfully!");
}

function handleContactSubmit(event) {
    event.preventDefault();
    event.target.reset();
    showToast("Message sent! We will get back to you soon.");
}

let toastTimer;
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerText = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2200);
}

showSection("home");
