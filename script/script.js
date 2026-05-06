// Products data
const products = [
    {
        id: '1',
        name: 'Dulce de Frutos Rojos',
        description: 'Delicioso dulce artesanal con una mezcla perfecta de frutos rojos frescos de la cordillera.',
        price: 8000,
        image: '/lovable-uploads/be1c2b53-9016-422e-9e76-82b71ff511b1.png',
        category: 'Frutos Rojos'
    },
    {
        id: '2',
        name: 'Dulce de Frutilla',
        description: 'Clásico dulce de frutillas seleccionadas, con el sabor auténtico de la cordillera.',
        price: 8000,
        image: '/lovable-uploads/53ad6fab-3e68-4735-ba19-7d354c16c580.png',
        category: 'Frutilla'
    },
    {
        id: '3',
        name: 'Dulce de Sauco',
        description: 'Exótico dulce de sauco con propiedades medicinales y un sabor único e irresistible.',
        price: 8000,
        image: '/lovable-uploads/d38529c9-0a2f-4811-9dde-84de454dbe8b.png',
        category: 'Sauco'
    },
    {
        id: '4',
        name: 'Dulce de Frambuesa',
        description: 'Intenso sabor a frambuesas frescas, perfecta para acompañar tus postres favoritos.',
        price: 8000,
        image: '/lovable-uploads/e6201061-7808-4f29-a79e-15de0529df41.png',
        category: 'Frambuesa'
    },
    {
        id: '5',
        name: 'Dulce de Rosa Mosqueta',
        description: 'Rica en vitamina C, este dulce de rosa mosqueta es saludable y deliciosa.',
        price: 8000,
        image: '/lovable-uploads/e663c162-1d4f-4fa2-a1cd-d12e8a50f579.png',
        category: 'Rosa Mosqueta'
    }
];

// Cart state
let cart = [];
let selectedProduct = null;

// DOM elements
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const productModal = document.getElementById('product-modal');
const productsGrid = document.getElementById('products-grid');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const toast = document.getElementById('toast');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartUI();
});

// Utility functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function formatPrice(price) {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 0
    }).format(price).replace('ARS', '$');
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Product functions
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="openProductModal('${product.id}')">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-badge">Click para ver</div>
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <span class="product-category">${product.category}</span>
                </div>
                <button onclick="event.stopPropagation(); addToCart('${product.id}')" class="product-add-btn">
                    🛒 Agregar al Carrito
                </button>
            </div>
        </div>
    `).join('');
}

function openProductModal(productId) {
    selectedProduct = products.find(p => p.id === productId);
    if (!selectedProduct) return;

    document.getElementById('modal-title').textContent = selectedProduct.name;
    document.getElementById('modal-image').src = selectedProduct.image;
    document.getElementById('modal-image').alt = selectedProduct.name;
    document.getElementById('modal-category').textContent = selectedProduct.category;
    document.getElementById('modal-description').textContent = selectedProduct.description;
    document.getElementById('modal-price-value').textContent = formatPrice(selectedProduct.price);
    
    // Update add to cart button
    const addBtn = document.getElementById('modal-add-cart');
    addBtn.onclick = () => {
        addToCart(selectedProduct.id);
        closeModal();
    };

    productModal.classList.add('show');
}

function closeModal() {
    productModal.classList.remove('show');
    selectedProduct = null;
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`${product.name} agregado al carrito`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartUI();
    }
}

function clearCart() {
    cart = [];
    updateCartUI();
    showToast('Carrito vaciado');
}

function getTotalPrice() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getTotalItems() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function updateCartUI() {
    // Update cart count
    const totalItems = getTotalItems();
    cartCountEl.textContent = totalItems;
    cartCountEl.style.display = totalItems > 0 ? 'flex' : 'none';

    // Update cart modal content
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        cartTotal.innerHTML = '';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)} c/u</div>
                </div>
                <div class="cart-item-controls">
                    <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})" class="quantity-btn">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})" class="quantity-btn">+</button>
                </div>
                <div class="cart-item-total">
                    <div class="cart-item-total-price">${formatPrice(item.price * item.quantity)}</div>
                    <button onclick="removeFromCart('${item.id}')" class="remove-btn">✕</button>
                </div>
            </div>
        `).join('');

        cartTotal.innerHTML = `
            <div class="cart-total">
                <span>Total:</span>
                <span class="cart-total-price">${formatPrice(getTotalPrice())}</span>
            </div>
            <div class="cart-actions">
                <button onclick="clearCart()" class="btn btn-secondary">Vaciar Carrito</button>
                <button class="btn btn-primary">Finalizar Compra</button>
            </div>
        `;
    }
}

function toggleCart() {
    cartModal.classList.toggle('show');
}

// Event listeners
document.addEventListener('click', function(e) {
    // Close modals when clicking outside
    if (e.target === productModal) {
        closeModal();
    }
    if (e.target === cartModal) {
        toggleCart();
    }
});

// Prevent modal content clicks from closing the modal
document.querySelectorAll('.modal-content').forEach(content => {
    content.addEventListener('click', function(e) {
        e.stopPropagation();
    });
});

// Smooth scrolling más lento para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (!target) return;

        const targetPosition = target.offsetTop; 
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 3000; // más grande = más lento (2000ms = 2s)
        let start = null;

        function animationScroll(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animationScroll);
        }

        function easeInOutQuad(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return (c / 2) * t * t + b;
            t--;
            return (-c / 2) * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animationScroll);
    });
});


// Header scroll effect
let lastScrollTop = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        header.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        header.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Add header transition
header.style.transition = 'transform 0.3s ease-in-out';

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add loading state for buttons
function addLoadingState(button) {
    const originalText = button.textContent;
    button.textContent = 'Cargando...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 1000);
}

// Add form validation if needed
function validateForm(formData) {
    const errors = [];
    
    if (!formData.name || formData.name.trim() === '') {
        errors.push('El nombre es requerido');
    }
    
    if (!formData.email || !isValidEmail(formData.email)) {
        errors.push('Email válido es requerido');
    }
    
    return errors;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add search functionality if needed
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
    
    // Re-render products with filtered results
    renderFilteredProducts(filteredProducts);
}

function renderFilteredProducts(filteredProducts) {
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="openProductModal('${product.id}')">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-badge">Click para ver</div>
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <span class="product-category">${product.category}</span>
                </div>
                <button onclick="event.stopPropagation(); addToCart('${product.id}')" class="product-add-btn">
                    🛒 Agregar al Carrito
                </button>
            </div>
        </div>
    `).join('');
}

// Initialize tooltips and other interactive elements
function initializeInteractiveElements() {
    // Add hover effects to cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Call initialization after DOM is loaded
document.addEventListener('DOMContentLoaded', initializeInteractiveElements);

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Close modals with Escape key
    if (e.key === 'Escape') {
        if (productModal.classList.contains('show')) {
            closeModal();
        }
        if (cartModal.classList.contains('show')) {
            toggleCart();
        }
    }
});

// Add accessibility improvements
function improveAccessibility() {
    // Add ARIA labels to buttons
    document.querySelectorAll('button').forEach(button => {
        if (!button.getAttribute('aria-label') && button.textContent) {
            button.setAttribute('aria-label', button.textContent.trim());
        }
    });
    
    // Add focus management for modals
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    function trapFocus(modal) {
        const focusableElementsInModal = modal.querySelectorAll(focusableElements);
        const firstFocusableElement = focusableElementsInModal[0];
        const lastFocusableElement = focusableElementsInModal[focusableElementsInModal.length - 1];
        
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
    
    trapFocus(productModal);
    trapFocus(cartModal);
}

// Call accessibility improvements
document.addEventListener('DOMContentLoaded', improveAccessibility);

// Add error handling
window.addEventListener('error', function(e) {
    console.error('Error occurred:', e.error);
    showToast('Ha ocurrido un error. Por favor, intenta nuevamente.');
});

// Add service worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Botón Finalizar Compra
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "finalizarCompra") {
    if (cart.length === 0) {
      showToast("Tu carrito está vacío. Agrega productos antes de finalizar la compra.");
    } else {
      showToast("¡Gracias por tu compra! 🛒🎉");
      cart = []; // vacía el carrito
      updateCartUI(); // refresca el modal
      toggleCart();   // cierra el modal
    }
  }

  // Botón Vaciar Carrito
  if (e.target && e.target.id === "vaciarCarrito") {
    clearCart(); // ya tenés esta función lista
  }
});

// Scroll más lento y suave
window.addEventListener("wheel", function(e) {
  e.preventDefault();
  window.scrollBy({
    top: e.deltaY * 0.3,  // más chico = más lento (0.3 = 30%)
    left: 0,
    behavior: "smooth"
  });
}, { passive: false });
