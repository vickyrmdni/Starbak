// Data produk Starbucks
const products = [
    {
        id: 1,
        name: "Caramel Macchiato",
        description: "Espresso dengan susu steamed dan vanilla, ditambah caramel drizzle.",
        price: 52000,
        image: "https://cms.starbucks.co.id/storage/image/temporary/summernote_image_1648177837.jpg",
        rating: 4.8
    },
    {
        id: 2,
        name: "Mocha Frappuccino",
        description: "Frappuccino dengan cokelat dan espresso, dilengkapi whipped cream.",
        price: 58000,
        image: "https://livinghealthywithchocolate.com/wp-content/uploads/2015/04/Healthy-Paleo-Starbucks-Mocha-Frappuccino-Recipe-dairyfree-glutenfree-sugarfree1.jpg",
        rating: 4.7
    },
    {
        id: 3,
        name: "Green Tea Latte",
        description: "Matcha Jepang berkualitas tinggi dicampur dengan susu steamed.",
        price: 49000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSemKhwn_DPY8tHU9oTd2pcPFXbOZus_4neDA&s",
        rating: 4.6
    },
    {
        id: 4,
        name: "Cold Brew Coffee",
        description: "Kopi dingin yang diseduh perlahan dengan rasa yang halus dan manis alami.",
        price: 45000,
        image: "https://cms.starbucks.co.id/storage/image/temporary/summernote_image_1648179326.jpg",
        rating: 4.9
    },
    {
        id: 5,
        name: "Caffe Americano",
        description: "Espresso dengan tambahan air panas, menghasilkan kopi dengan rasa yang kuat.",
        price: 38000,
        image: "https://s.yimg.com/ny/api/res/1.2/XcDfUjErWbjCiWP1NzXOzQ--/YXBwaWQ9aGlnaGxhbmRlcjt3PTE1NjA7aD04NzY7Y2Y9d2VicA--/https://media.zenfs.com/en/tasting_table_543/4bceeb048c5b519684307a495baf38f0 ",
        rating: 4.5
    },
    {
        id: 6,
        name: "Java Chip Frappuccino",
        description: "Frappuccino dengan chips cokelat, espresso, dan whipped cream.",
        price: 62000,
        image: "https://www.starbucks.com.hk/media/catalog/product/d/9/d9d7ccfa-e2f9-48a1-b171-b2fc39b6f08c.jpg",
        rating: 4.8
    }
];

// Keranjang belanja
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const overlay = document.getElementById('overlay');
const closeCartBtn = document.getElementById('closeCart');
const cartIcon = document.getElementById('cartIcon');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const totalAmount = document.getElementById('totalAmount');
const checkoutBtn = document.getElementById('checkoutBtn');
const cartCount = document.querySelector('.cart-count');

// Tampilkan produk
function displayProducts() {
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Generate rating stars
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(product.rating)) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === Math.ceil(product.rating) && !Number.isInteger(product.rating)) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">${stars} <span>(${product.rating})</span></div>
                <p class="product-description">${product.description}</p>
                <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                <button class="add-to-cart" data-id="${product.id}">Tambahkan ke Keranjang</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners untuk tombol tambah ke keranjang
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Tambah produk ke keranjang
function addToCart(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);
    
    // Cek apakah produk sudah ada di keranjang
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${product.name} telah ditambahkan ke keranjang`);
}

// Update tampilan keranjang
function updateCart() {
    // Update jumlah item di ikon keranjang
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update daftar item di sidebar
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Keranjang belanja Anda kosong</p></div>';
        cartTotal.style.display = 'none';
        checkoutBtn.style.display = 'none';
    } else {
        cartItems.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">Rp ${item.price.toLocaleString()}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // Tambahkan event listeners untuk tombol kuantitas
        document.querySelectorAll('.decrease').forEach(btn => {
            btn.addEventListener('click', decreaseQuantity);
        });
        
        document.querySelectorAll('.increase').forEach(btn => {
            btn.addEventListener('click', increaseQuantity);
        });
        
        // Update total
        totalAmount.textContent = total.toLocaleString();
        cartTotal.style.display = 'flex';
        checkoutBtn.style.display = 'block';
    }
}

// Kurangi kuantitas item
function decreaseQuantity(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
        } else {
            cart.splice(itemIndex, 1);
        }
        
        updateCart();
    }
}

// Tambah kuantitas item
function increaseQuantity(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += 1;
        updateCart();
    }
}

// Tampilkan notifikasi
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Event Listeners
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

closeCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        alert(`Terima kasih! Pesanan Anda sebesar Rp ${totalAmount.textContent} telah diterima.`);
        cart = [];
        updateCart();
        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
    }
});

// Tombol sign in dan join now

function login() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    // Contoh validasi sederhana (jangan lakukan ini di produksi)
    if (username === "admin" && password === "123") {
        window.location.href = "index.html";
    } else {
        alert("Username atau password salah!");
    }
}

document.querySelector('.btn-join-now').addEventListener('click', () => {
    alert('Fitur Join Now akan segera hadir!');
});


// Event listeners untuk footer links
document.querySelectorAll('.footer-column a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        alert(`Halaman ${e.target.textContent} akan segera hadir!`);
    });
});

// Event listeners untuk social icons
document.querySelectorAll('.social-icons a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Link media sosial akan segera hadir!');
    });
});

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCart();
});