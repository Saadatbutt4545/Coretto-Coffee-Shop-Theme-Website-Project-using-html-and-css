        // Product data
        const products = [
            {
                id: 1,
                name: 'Ethiopian Yirgacheffe',
                price: 14.99,
                image: 'https://images.unsplash.com/photo-1515442261605-65987783cb6a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 2,
                name: 'Colombian Supremo',
                price: 12.99,
                image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 3,
                name: 'Premium French Press',
                price: 29.99,
                image: 'https://images.unsplash.com/photo-1524350876685-274059332603?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 4,
                name: 'Guatemalan Antigua',
                price: 16.99,
                image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 5,
                name: 'Ceramic Coffee Mug',
                price: 19.99,
                image: 'https://images.unsplash.com/photo-1580637250481-b78db3e6f84b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 6,
                name: 'Professional Espresso Machine',
                price: 299.99,
                image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 7,
                name: 'Brazilian Santos',
                price: 13.99,
                image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 8,
                name: 'Burr Coffee Grinder',
                price: 89.99,
                image: 'https://images.unsplash.com/photo-1580637250481-b78db3e6f84b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
            }
        ];

        // Cart functionality
        let cart = [];

        // DOM elements
        const cartSidebar = document.querySelector('.cart-sidebar');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalElement = document.getElementById('cart-total');
        const closeCartButton = document.querySelector('.close-cart');
        const cartIcon = document.querySelector('.cart-icon');
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        const checkoutButton = document.querySelector('.checkout-btn');

        // Open/close cart
        cartIcon.addEventListener('click', () => {
            cartSidebar.classList.toggle('open');
        });

        closeCartButton.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
        });

        // Add to cart
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productCard = button.closest('.product-card');
                const productId = parseInt(productCard.dataset.productId);
                const product = products.find(p => p.id === productId);

                const cartItem = cart.find(item => item.id === productId);
                if (cartItem) {
                    cartItem.quantity++;
                } else {
                    cart.push({ ...product, quantity: 1 });
                }

                updateCart();
                cartSidebar.classList.add('open');
            });
        });

        // Checkout functionality
        checkoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            if (cart.length === 0) {
                showNotification('Your cart is empty');
            } else {
                showNotification('Checkout completed successfully!');
                cart = [];
                updateCart();
                cartSidebar.classList.remove('open');
            }
        });

        // Show notification
        function showNotification(message) {
            // Remove any existing notification
            const existingNotification = document.querySelector('.cart-notification');
            if (existingNotification) {
                document.body.removeChild(existingNotification);
            }

            // Create and show new notification
            const notification = document.createElement('div');
            notification.className = 'cart-notification';
            notification.textContent = message;
            document.body.appendChild(notification);

            // Apply animation
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);

            // Remove after delay
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentNode) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        }

        // Update cart display
        function updateCart() {
            cartItemsContainer.innerHTML = '';
            let total = 0;

            cart.forEach(item => {
                total += item.price * item.quantity;

                const cartItemElement = document.createElement('div');
                cartItemElement.classList.add('cart-item');
                cartItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h3>${item.name}</h3>
                        <p class="price">$${item.price.toFixed(2)}</p>
                        <div class="quantity-controls">
                            <button class="decrease-quantity" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="increase-quantity" data-id="${item.id}">+</button>
                        </div>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemElement);
            });

            cartTotalElement.textContent = `$${total.toFixed(2)}`;

            // Add event listeners for quantity controls
            document.querySelectorAll('.decrease-quantity').forEach(button => {
                button.addEventListener('click', () => {
                    const id = parseInt(button.dataset.id);
                    const cartItem = cart.find(item => item.id === id);
                    if (cartItem.quantity > 1) {
                        cartItem.quantity--;
                    } else {
                        cart = cart.filter(item => item.id !== id);
                    }
                    updateCart();
                });
            });

            document.querySelectorAll('.increase-quantity').forEach(button => {
                button.addEventListener('click', () => {
                    const id = parseInt(button.dataset.id);
                    const cartItem = cart.find(item => item.id === id);
                    cartItem.quantity++;
                    updateCart();
                });
            });
        }
    