// API базалық URL
const API_URL = '/api';

// Локальді сақтау
const storage = {
    get: (key) => {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch {
            return null;
        }
    },
    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    remove: (key) => {
        localStorage.removeItem(key);
    }
};

// Себет
const cart = {
    items: storage.get('cart') || [],
    
    add(product, quantity = 1) {
        const existing = this.items.find(item => item.id === product._id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            this.items.push({
                id: product._id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity
            });
        }
        this.save();
        this.updateUI();
        showNotification('Тауар себетке қосылды', 'success');
    },
    
    remove(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.updateUI();
    },
    
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                this.remove(productId);
            } else {
                this.save();
                this.updateUI();
            }
        }
    },
    
    clear() {
        this.items = [];
        this.save();
        this.updateUI();
    },
    
    getTotal() {
        return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },
    
    save() {
        storage.set('cart', this.items);
    },
    
    updateUI() {
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cartCount').textContent = count;
    }
};

// Таңдаулылар
const favorites = {
    items: storage.get('favorites') || [],
    
    toggle(productId) {
        const index = this.items.indexOf(productId);
        if (index > -1) {
            this.items.splice(index, 1);
        } else {
            this.items.push(productId);
        }
        this.save();
        this.updateUI();
    },
    
    has(productId) {
        return this.items.includes(productId);
    },
    
    save() {
        storage.set('favorites', this.items);
    },
    
    updateUI() {
        document.getElementById('favCount').textContent = this.items.length;
        
        // Барлық таңдаулы батырмаларды жаңарту
        document.querySelectorAll('.btn-favorite').forEach(btn => {
            const productId = btn.dataset.productId;
            if (this.has(productId)) {
                btn.classList.add('active');
                btn.innerHTML = '<i class="fas fa-heart"></i>';
            } else {
                btn.classList.remove('active');
                btn.innerHTML = '<i class="far fa-heart"></i>';
            }
        });
    }
};

// Авторизация
const auth = {
    token: storage.get('token'),
    user: storage.get('user'),
    
    isAuthenticated() {
        return !!this.token;
    },
    
    login(token, user) {
        this.token = token;
        this.user = user;
        storage.set('token', token);
        storage.set('user', user);
        this.updateUI();
    },
    
    logout() {
        this.token = null;
        this.user = null;
        storage.remove('token');
        storage.remove('user');
        this.updateUI();
        router.navigate('/');
    },
    
    updateUI() {
        const profileLink = document.getElementById('userNameDisplay');
        if (this.isAuthenticated()) {
            profileLink.textContent = this.user.first_name;
        } else {
            profileLink.textContent = 'Кіру';
        }
    },
    
    getHeaders() {
        return {
            'Content-Type': 'application/json',
            ...(this.token && { 'Authorization': `Bearer ${this.token}` })
        };
    }
};

// API сұраулары
const api = {
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                ...options,
                headers: {
                    ...auth.getHeaders(),
                    ...options.headers
                }
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Қате орын алды');
            }
            
            return data;
        } catch (error) {
            console.error('API қатесі:', error);
            throw error;
        }
    },
    
    // Тауарлар
    getProducts(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/products?${query}`);
    },
    
    getProduct(id) {
        return this.request(`/products/${id}`);
    },
    
    getHits() {
        return this.request('/products/filter/hits');
    },
    
    getNew() {
        return this.request('/products/filter/new');
    },
    
    getDiscounts() {
        return this.request('/products/filter/discounts');
    },
    
    // Авторизация
    register(data) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    login(data) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    // Тапсырыстар
    createOrder(data) {
        return this.request('/orders', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    getMyOrders() {
        return this.request('/orders/my');
    }
};

// Хабарландырулар
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Бетті инициализациялау
document.addEventListener('DOMContentLoaded', () => {
    cart.updateUI();
    favorites.updateUI();
    auth.updateUI();
    
    // Іздеу
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) {
            router.navigate(`/catalog?search=${encodeURIComponent(query)}`);
        }
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
    
    // Профиль сілтемесі
    document.getElementById('profileLink').addEventListener('click', (e) => {
        e.preventDefault();
        if (auth.isAuthenticated()) {
            router.navigate('/profile');
        } else {
            router.navigate('/login');
        }
    });
});

// CSS анимациялары
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
