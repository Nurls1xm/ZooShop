// Маршруттау жүйесі
const router = {
    routes: {},
    
    register(path, handler) {
        this.routes[path] = handler;
    },
    
    navigate(path) {
        window.history.pushState({}, '', path);
        this.handleRoute();
    },
    
    async handleRoute() {
        const path = window.location.pathname;
        const params = new URLSearchParams(window.location.search);
        
        // Навигация сілтемелерін жаңарту
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === path) {
                link.classList.add('active');
            }
        });
        
        // Маршрутты табу
        let handler = this.routes[path];
        
        if (!handler) {
            // Динамикалық маршруттар
            for (const route in this.routes) {
                if (route.includes(':')) {
                    const pattern = new RegExp('^' + route.replace(/:[^\s/]+/g, '([\\w-]+)') + '$');
                    const match = path.match(pattern);
                    if (match) {
                        handler = this.routes[route];
                        params.set('id', match[1]);
                        break;
                    }
                }
            }
        }
        
        if (handler) {
            await handler(params);
        } else {
            this.routes['/404']?.();
        }
    }
};

// Маршруттарды тіркеу
router.register('/', async () => {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="hero-banner">
            <div class="container">
                <h1>ZooShop.kz - Үй жануарларыңызға арналған</h1>
                <p>Сапалы тауарлар мен қолайлы бағалар</p>
                <a href="/catalog" class="btn">Каталогты қарау</a>
            </div>
        </div>
        
        <div class="container">
            <div class="categories">
                <a href="/catalog?category=ит" class="category-card">
                    <i class="fas fa-dog"></i>
                    <h3>Иттерге арналған</h3>
                </a>
                <a href="/catalog?category=мысық" class="category-card">
                    <i class="fas fa-cat"></i>
                    <h3>Мысықтарға арналған</h3>
                </a>
                <a href="/catalog?category=құс" class="category-card">
                    <i class="fas fa-dove"></i>
                    <h3>Құстарға арналған</h3>
                </a>
                <a href="/catalog?category=балық" class="category-card">
                    <i class="fas fa-fish"></i>
                    <h3>Балықтарға арналған</h3>
                </a>
                <a href="/catalog?category=кеміргіш" class="category-card">
                    <i class="fas fa-otter"></i>
                    <h3>Кеміргіштерге арналған</h3>
                </a>
                <a href="/catalog?category=басқа" class="category-card">
                    <i class="fas fa-paw"></i>
                    <h3>Басқа</h3>
                </a>
            </div>
            
            <div class="section">
                <div class="section-header">
                    <h2>🔥 Хит тауарлар</h2>
                    <a href="/catalog?filter=hits" class="btn">Барлығын көру</a>
                </div>
                <div class="products-grid" id="hitsProducts">
                    <p>Жүктелуде...</p>
                </div>
            </div>
            
            <div class="section">
                <div class="section-header">
                    <h2>✨ Жаңа тауарлар</h2>
                    <a href="/catalog?filter=new" class="btn">Барлығын көру</a>
                </div>
                <div class="products-grid" id="newProducts">
                    <p>Жүктелуде...</p>
                </div>
            </div>
            
            <div class="section">
                <div class="section-header">
                    <h2>💰 Жеңілдіктер</h2>
                    <a href="/catalog?filter=discounts" class="btn">Барлығын көру</a>
                </div>
                <div class="products-grid" id="discountProducts">
                    <p>Жүктелуде...</p>
                </div>
            </div>
        </div>
    `;
    
    // Тауарларды жүктеу
    try {
        const [hits, newProducts, discounts] = await Promise.all([
            api.getHits(),
            api.getNew(),
            api.getDiscounts()
        ]);
        
        renderProducts('hitsProducts', hits);
        renderProducts('newProducts', newProducts);
        renderProducts('discountProducts', discounts);
    } catch (error) {
        showNotification('Тауарларды жүктеу қатесі', 'error');
    }
});

router.register('/catalog', async (params) => {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Каталог</h1>
            
            <div style="display: grid; grid-template-columns: 250px 1fr; gap: 30px; margin-top: 30px;">
                <div class="filters" style="background: #fff; padding: 20px; border-radius: 12px; height: fit-content;">
                    <h3>Фильтрлер</h3>
                    
                    <div style="margin-top: 20px;">
                        <h4>Категория</h4>
                        <select id="categoryFilter" style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #e0e0e0; margin-top: 10px;">
                            <option value="">Барлығы</option>
                            <option value="ит">Иттерге арналған</option>
                            <option value="мысық">Мысықтарға арналған</option>
                            <option value="құс">Құстарға арналған</option>
                            <option value="балық">Балықтарға арналған</option>
                            <option value="кеміргіш">Кеміргіштерге арналған</option>
                            <option value="басқа">Басқа</option>
                        </select>
                    </div>
                    
                    <div style="margin-top: 20px;">
                        <h4>Баға</h4>
                        <input type="number" id="minPrice" placeholder="Мин" style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #e0e0e0; margin-top: 10px;">
                        <input type="number" id="maxPrice" placeholder="Макс" style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #e0e0e0; margin-top: 10px;">
                    </div>
                    
                    <div style="margin-top: 20px;">
                        <h4>Сұрыптау</h4>
                        <select id="sortFilter" style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #e0e0e0; margin-top: 10px;">
                            <option value="">Әдепкі</option>
                            <option value="price_asc">Бағасы: арзаннан қымбатқа</option>
                            <option value="price_desc">Бағасы: қымбаттан арзанға</option>
                            <option value="name">Атауы бойынша</option>
                        </select>
                    </div>
                    
                    <button id="applyFilters" class="btn btn-primary" style="width: 100%; margin-top: 20px;">Қолдану</button>
                </div>
                
                <div>
                    <div class="products-grid" id="catalogProducts">
                        <p>Жүктелуде...</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Фильтрлерді қолдану
    const applyFilters = async () => {
        const category = document.getElementById('categoryFilter').value;
        const minPrice = document.getElementById('minPrice').value;
        const maxPrice = document.getElementById('maxPrice').value;
        const sort = document.getElementById('sortFilter').value;
        const search = params.get('search');
        
        try {
            const products = await api.getProducts({
                category,
                minPrice,
                maxPrice,
                sort,
                search
            });
            renderProducts('catalogProducts', products);
        } catch (error) {
            showNotification('Тауарларды жүктеу қатесі', 'error');
        }
    };
    
    document.getElementById('applyFilters').addEventListener('click', applyFilters);
    
    // Бастапқы жүктеу
    applyFilters();
});

// Тауарларды рендерлеу
function renderProducts(containerId, products) {
    const container = document.getElementById(containerId);
    
    if (!products || products.length === 0) {
        container.innerHTML = '<p>Тауарлар табылмады</p>';
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            ${product.discount > 0 ? `<div class="product-badge">-${product.discount}%</div>` : ''}
            ${product.isNew ? '<div class="product-badge new">Жаңа</div>' : ''}
            ${product.isHit ? '<div class="product-badge hit">Хит</div>' : ''}
            
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">
                    <span class="price-current">${product.price} ₸</span>
                    ${product.oldPrice ? `<span class="price-old">${product.oldPrice} ₸</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn-cart" onclick="cart.add(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                        <i class="fas fa-shopping-cart"></i> Себетке
                    </button>
                    <button class="btn-favorite" data-product-id="${product._id}" onclick="favorites.toggle('${product._id}')">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    favorites.updateUI();
}

// Басқа беттер
router.register('/about', () => {
    document.getElementById('app').innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Біз туралы</h1>
            <div style="background: #fff; padding: 30px; border-radius: 12px; margin-top: 20px;">
                <p>ZooShop.kz - Қазақстандағы үй жануарларына арналған тауарлардың ең ірі онлайн дүкені.</p>
                <p>Біз 2020 жылдан бастап нарықта жұмыс істейміз және мыңдаған қуанышты тұтынушыларымыз бар.</p>
                <h3 style="margin-top: 30px;">Біздің артықшылықтарымыз:</h3>
                <ul style="margin-top: 15px; line-height: 2;">
                    <li>✅ Сапалы тауарлар</li>
                    <li>✅ Қолайлы бағалар</li>
                    <li>✅ Жылдам жеткізу</li>
                    <li>✅ Кәсіби кеңес</li>
                    <li>✅ 14 күн ішінде қайтару</li>
                </ul>
            </div>
        </div>
    `;
});

router.register('/delivery', () => {
    document.getElementById('app').innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Жеткізу</h1>
            <div style="background: #fff; padding: 30px; border-radius: 12px; margin-top: 20px;">
                <h3>Жеткізу шарттары</h3>
                <p style="margin-top: 15px;">Біз Қазақстанның барлық қалаларына жеткізу қызметін ұсынамыз.</p>
                
                <h4 style="margin-top: 30px;">Алматы қаласы</h4>
                <ul style="margin-top: 10px; line-height: 2;">
                    <li>🚚 10 000 ₸-ден жоғары тапсырыстарға - ТЕГІН</li>
                    <li>🚚 10 000 ₸-ден төмен - 1 500 ₸</li>
                    <li>⏰ Жеткізу уақыты: 1-2 күн</li>
                </ul>
                
                <h4 style="margin-top: 30px;">Басқа қалалар</h4>
                <ul style="margin-top: 10px; line-height: 2;">
                    <li>🚚 20 000 ₸-ден жоғары тапсырыстарға - ТЕГІН</li>
                    <li>🚚 20 000 ₸-ден төмен - 2 500 ₸</li>
                    <li>⏰ Жеткізу уақыты: 3-5 күн</li>
                </ul>
            </div>
        </div>
    `;
});

router.register('/payment', () => {
    document.getElementById('app').innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Төлем</h1>
            <div style="background: #fff; padding: 30px; border-radius: 12px; margin-top: 20px;">
                <h3>Төлем әдістері</h3>
                
                <div style="margin-top: 30px;">
                    <h4>💳 Kaspi.kz</h4>
                    <p>Kaspi қосымшасы арқылы төлеу - ең жылдам және ыңғайлы әдіс</p>
                </div>
                
                <div style="margin-top: 30px;">
                    <h4>💵 Қолма-қол ақша</h4>
                    <p>Тауарды алған кезде курьерге төлеу</p>
                </div>
                
                <div style="margin-top: 30px;">
                    <h4>💳 Онлайн төлем</h4>
                    <p>Кез келген банк картасымен төлеу</p>
                </div>
            </div>
        </div>
    `;
});

router.register('/returns', () => {
    document.getElementById('app').innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Қайтару және алмастыру</h1>
            <div style="background: #fff; padding: 30px; border-radius: 12px; margin-top: 20px;">
                <h3>Қайтару шарттары</h3>
                <p style="margin-top: 15px;">Сіз тауарды алғаннан кейін 14 күн ішінде қайтара аласыз.</p>
                
                <h4 style="margin-top: 30px;">Қайтару үшін шарттар:</h4>
                <ul style="margin-top: 10px; line-height: 2;">
                    <li>✅ Тауар пайдаланылмаған болуы керек</li>
                    <li>✅ Бастапқы қаптамасы сақталған болуы керек</li>
                    <li>✅ Чек немесе тапсырыс растамасы болуы керек</li>
                    <li>✅ Тауардың сыртқы түрі сақталған болуы керек</li>
                </ul>
                
                <h4 style="margin-top: 30px;">Ақша қайтару</h4>
                <p style="margin-top: 10px;">Ақша 3-5 жұмыс күні ішінде қайтарылады.</p>
            </div>
        </div>
    `;
});

router.register('/contacts', () => {
    document.getElementById('app').innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Байланыс</h1>
            <div style="background: #fff; padding: 30px; border-radius: 12px; margin-top: 20px;">
                <h3>Бізбен байланысыңыз</h3>
                
                <div style="margin-top: 30px;">
                    <p><i class="fas fa-phone"></i> <strong>Телефон:</strong> +7 (777) 123-45-67</p>
                    <p style="margin-top: 15px;"><i class="fas fa-envelope"></i> <strong>Email:</strong> info@zooshop.kz</p>
                    <p style="margin-top: 15px;"><i class="fab fa-whatsapp"></i> <strong>WhatsApp:</strong> +7 (777) 123-45-67</p>
                    <p style="margin-top: 15px;"><i class="fas fa-map-marker-alt"></i> <strong>Мекенжай:</strong> Алматы қ., Абай даңғылы 150</p>
                </div>
                
                <h4 style="margin-top: 30px;">Жұмыс уақыты</h4>
                <ul style="margin-top: 10px; line-height: 2;">
                    <li>Дүйсенбі - Жұма: 9:00 - 20:00</li>
                    <li>Сенбі: 10:00 - 18:00</li>
                    <li>Жексенбі: 10:00 - 16:00</li>
                </ul>
            </div>
        </div>
    `;
});

router.register('/404', () => {
    document.getElementById('app').innerHTML = `
        <div class="container" style="margin-top: 30px; text-align: center;">
            <h1>404</h1>
            <p>Бет табылмады</p>
            <a href="/" class="btn" style="margin-top: 20px;">Басты бетке оралу</a>
        </div>
    `;
});

// Браузер навигациясын өңдеу
window.addEventListener('popstate', () => router.handleRoute());

// Сілтемелерді өңдеу
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="/"]')) {
        e.preventDefault();
        router.navigate(e.target.getAttribute('href'));
    }
});

// Бастапқы маршрутты өңдеу
router.handleRoute();

// Себет беті
router.register('/cart', () => {
    const app = document.getElementById('app');
    
    if (cart.items.length === 0) {
        app.innerHTML = `
            <div class="container" style="margin-top: 30px; text-align: center;">
                <i class="fas fa-shopping-cart" style="font-size: 80px; color: #ccc; margin-bottom: 20px;"></i>
                <h2>Себет бос</h2>
                <p>Тауарларды себетке қосыңыз</p>
                <a href="/catalog" class="btn btn-primary" style="margin-top: 20px;">Каталогқа өту</a>
            </div>
        `;
        return;
    }
    
    app.innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Себет</h1>
            
            <div style="display: grid; grid-template-columns: 1fr 350px; gap: 30px; margin-top: 30px;">
                <div>
                    <div id="cartItems" style="background: #fff; padding: 20px; border-radius: 12px;">
                        ${cart.items.map(item => `
                            <div class="cart-item" style="display: flex; gap: 20px; padding: 20px; border-bottom: 1px solid #e0e0e0;">
                                <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;">
                                <div style="flex: 1;">
                                    <h3>${item.name}</h3>
                                    <p style="color: #2c5f2d; font-size: 20px; font-weight: bold; margin-top: 10px;">${item.price} ₸</p>
                                </div>
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <button onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})" style="width: 30px; height: 30px; border: none; background: #f5f5f5; border-radius: 5px; cursor: pointer;">-</button>
                                    <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                                    <button onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})" style="width: 30px; height: 30px; border: none; background: #f5f5f5; border-radius: 5px; cursor: pointer;">+</button>
                                </div>
                                <button onclick="cart.remove('${item.id}'); router.handleRoute();" style="border: none; background: none; color: #e74c3c; cursor: pointer; font-size: 20px;">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div>
                    <div style="background: #fff; padding: 20px; border-radius: 12px; position: sticky; top: 100px;">
                        <h3>Тапсырыс</h3>
                        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                                <span>Тауарлар:</span>
                                <span>${cart.items.length} дана</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; font-size: 20px; font-weight: bold; margin-top: 20px;">
                                <span>Жалпы:</span>
                                <span style="color: #2c5f2d;">${cart.getTotal()} ₸</span>
                            </div>
                        </div>
                        <button onclick="router.navigate('/checkout')" class="btn btn-primary" style="width: 100%; margin-top: 20px;">
                            Рәсімдеу
                        </button>
                        <button onclick="cart.clear(); router.handleRoute();" class="btn" style="width: 100%; margin-top: 10px; background: #f5f5f5; color: #333;">
                            Себетті тазалау
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
});

// Тапсырысты рәсімдеу
router.register('/checkout', () => {
    if (!auth.isAuthenticated()) {
        showNotification('Тапсырыс жасау үшін кіріңіз', 'error');
        router.navigate('/login');
        return;
    }
    
    if (cart.items.length === 0) {
        router.navigate('/cart');
        return;
    }
    
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Тапсырысты рәсімдеу</h1>
            
            <div style="display: grid; grid-template-columns: 1fr 350px; gap: 30px; margin-top: 30px;">
                <div style="background: #fff; padding: 30px; border-radius: 12px;">
                    <h3>Жеткізу мекенжайы</h3>
                    <form id="checkoutForm" style="margin-top: 20px;">
                        <input type="text" name="city" placeholder="Қала" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                        <input type="text" name="street" placeholder="Көше" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                        <input type="text" name="building" placeholder="Үй" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                        <input type="text" name="apartment" placeholder="Пәтер" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                        <input type="tel" name="phone" placeholder="Телефон" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                        
                        <h3 style="margin-top: 30px;">Төлем әдісі</h3>
                        <div style="margin-top: 15px;">
                            <label style="display: flex; align-items: center; padding: 15px; border: 2px solid #e0e0e0; border-radius: 8px; margin-bottom: 10px; cursor: pointer;">
                                <input type="radio" name="paymentMethod" value="kaspi" required style="margin-right: 10px;">
                                <i class="fas fa-mobile-alt" style="margin-right: 10px; color: #2c5f2d;"></i>
                                Kaspi.kz
                            </label>
                            <label style="display: flex; align-items: center; padding: 15px; border: 2px solid #e0e0e0; border-radius: 8px; margin-bottom: 10px; cursor: pointer;">
                                <input type="radio" name="paymentMethod" value="cash" style="margin-right: 10px;">
                                <i class="fas fa-money-bill-wave" style="margin-right: 10px; color: #2c5f2d;"></i>
                                Қолма-қол ақша
                            </label>
                            <label style="display: flex; align-items: center; padding: 15px; border: 2px solid #e0e0e0; border-radius: 8px; cursor: pointer;">
                                <input type="radio" name="paymentMethod" value="card" style="margin-right: 10px;">
                                <i class="fas fa-credit-card" style="margin-right: 10px; color: #2c5f2d;"></i>
                                Банк картасы
                            </label>
                        </div>
                        
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 30px; padding: 15px; font-size: 16px;">
                            Тапсырысты растау
                        </button>
                    </form>
                </div>
                
                <div>
                    <div style="background: #fff; padding: 20px; border-radius: 12px; position: sticky; top: 100px;">
                        <h3>Тапсырыс</h3>
                        <div style="margin-top: 20px;">
                            ${cart.items.map(item => `
                                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                                    <span>${item.name} x${item.quantity}</span>
                                    <span>${item.price * item.quantity} ₸</span>
                                </div>
                            `).join('')}
                        </div>
                        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
                            <div style="display: flex; justify-content: space-between; font-size: 20px; font-weight: bold;">
                                <span>Жалпы:</span>
                                <span style="color: #2c5f2d;">${cart.getTotal()} ₸</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('checkoutForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const orderData = {
            items: cart.items.map(item => ({
                product: item.id,
                quantity: item.quantity,
                price: item.price
            })),
            deliveryAddress: {
                city: formData.get('city'),
                street: formData.get('street'),
                building: formData.get('building'),
                apartment: formData.get('apartment'),
                phone: formData.get('phone')
            },
            paymentMethod: formData.get('paymentMethod')
        };
        
        try {
            const order = await api.createOrder(orderData);
            cart.clear();
            showNotification('Тапсырыс сәтті жасалды!', 'success');
            router.navigate('/orders/' + order.order._id);
        } catch (error) {
            showNotification(error.message || 'Тапсырыс жасау қатесі', 'error');
        }
    });
});

// Кіру беті
router.register('/login', () => {
    if (auth.isAuthenticated()) {
        router.navigate('/profile');
        return;
    }
    
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <div style="max-width: 400px; margin: 0 auto; background: #fff; padding: 40px; border-radius: 12px;">
                <h1 style="text-align: center; margin-bottom: 30px;">Кіру</h1>
                
                <form id="loginForm">
                    <input type="email" name="email" placeholder="Email" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                    <input type="password" name="password" placeholder="Құпия сөз" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 20px;">
                    
                    <button type="submit" class="btn btn-primary" style="width: 100%; padding: 12px;">
                        Кіру
                    </button>
                </form>
                
                <p style="text-align: center; margin-top: 20px;">
                    Аккаунт жоқ па? <a href="/register" style="color: #2c5f2d; text-decoration: none;">Тіркелу</a>
                </p>
            </div>
        </div>
    `;
    
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const loginData = {
            email: formData.get('email'),
            password: formData.get('password')
        };
        
        try {
            const response = await api.login(loginData);
            auth.login(response.token, response.user);
            showNotification('Сәтті кірдіңіз!', 'success');
            router.navigate('/');
        } catch (error) {
            showNotification(error.message || 'Кіру қатесі', 'error');
        }
    });
});

// Тіркелу беті
router.register('/register', () => {
    if (auth.isAuthenticated()) {
        router.navigate('/profile');
        return;
    }
    
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <div style="max-width: 400px; margin: 0 auto; background: #fff; padding: 40px; border-radius: 12px;">
                <h1 style="text-align: center; margin-bottom: 30px;">Тіркелу</h1>
                
                <form id="registerForm">
                    <input type="text" name="first_name" placeholder="Аты" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                    <input type="text" name="last_name" placeholder="Тегі" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                    <input type="email" name="email" placeholder="Email" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                    <input type="tel" name="phone" placeholder="Телефон (+7...)" required style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
                    <input type="password" name="password" placeholder="Құпия сөз (кемінде 6 таңба)" required minlength="6" style="width: 100%; padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 20px;">
                    
                    <button type="submit" class="btn btn-primary" style="width: 100%; padding: 12px;">
                        Тіркелу
                    </button>
                </form>
                
                <p style="text-align: center; margin-top: 20px;">
                    Аккаунт бар ма? <a href="/login" style="color: #2c5f2d; text-decoration: none;">Кіру</a>
                </p>
            </div>
        </div>
    `;
    
    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const registerData = {
            first_name: formData.get('first_name'),
            last_name: formData.get('last_name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            password: formData.get('password')
        };
        
        try {
            const response = await api.register(registerData);
            auth.login(response.token, response.user);
            showNotification('Тіркелу сәтті өтті!', 'success');
            router.navigate('/');
        } catch (error) {
            showNotification(error.message || 'Тіркелу қатесі', 'error');
        }
    });
});

// Профиль беті
router.register('/profile', () => {
    if (!auth.isAuthenticated()) {
        router.navigate('/login');
        return;
    }
    
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Профиль</h1>
            
            <div style="display: grid; grid-template-columns: 250px 1fr; gap: 30px; margin-top: 30px;">
                <div style="background: #fff; padding: 20px; border-radius: 12px; height: fit-content;">
                    <div style="text-align: center; margin-bottom: 20px;">
                        <i class="fas fa-user-circle" style="font-size: 80px; color: #2c5f2d;"></i>
                        <h3 style="margin-top: 10px;">${auth.user.first_name} ${auth.user.last_name}</h3>
                        <p style="color: #666; font-size: 14px;">${auth.user.email}</p>
                    </div>
                    
                    <button onclick="auth.logout()" class="btn" style="width: 100%; background: #e74c3c; color: #fff;">
                        <i class="fas fa-sign-out-alt"></i> Шығу
                    </button>
                </div>
                
                <div style="background: #fff; padding: 30px; border-radius: 12px;">
                    <h2>Менің деректерім</h2>
                    <div style="margin-top: 20px;">
                        <p><strong>Аты:</strong> ${auth.user.first_name}</p>
                        <p style="margin-top: 10px;"><strong>Тегі:</strong> ${auth.user.last_name}</p>
                        <p style="margin-top: 10px;"><strong>Email:</strong> ${auth.user.email}</p>
                        <p style="margin-top: 10px;"><strong>Рөлі:</strong> ${auth.user.role}</p>
                    </div>
                    
                    <h2 style="margin-top: 40px;">Менің тапсырыстарым</h2>
                    <div id="userOrders" style="margin-top: 20px;">
                        <p>Жүктелуде...</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Тапсырыстарды жүктеу
    api.getMyOrders().then(orders => {
        const ordersContainer = document.getElementById('userOrders');
        if (orders.length === 0) {
            ordersContainer.innerHTML = '<p>Тапсырыстар жоқ</p>';
        } else {
            ordersContainer.innerHTML = orders.map(order => `
                <div style="border: 1px solid #e0e0e0; padding: 20px; border-radius: 8px; margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <p><strong>Тапсырыс №${order._id.slice(-6)}</strong></p>
                            <p style="color: #666; font-size: 14px; margin-top: 5px;">${new Date(order.createdAt).toLocaleDateString('kk-KZ')}</p>
                        </div>
                        <div style="text-align: right;">
                            <p style="font-size: 20px; font-weight: bold; color: #2c5f2d;">${order.totalAmount} ₸</p>
                            <p style="color: #666; font-size: 14px; margin-top: 5px;">Статус: ${order.status}</p>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }).catch(error => {
        document.getElementById('userOrders').innerHTML = '<p>Тапсырыстарды жүктеу қатесі</p>';
    });
});

// Таңдаулылар беті
router.register('/favorites', () => {
    const app = document.getElementById('app');
    
    if (favorites.items.length === 0) {
        app.innerHTML = `
            <div class="container" style="margin-top: 30px; text-align: center;">
                <i class="fas fa-heart" style="font-size: 80px; color: #ccc; margin-bottom: 20px;"></i>
                <h2>Таңдаулылар бос</h2>
                <p>Ұнаған тауарларды таңдаулыларға қосыңыз</p>
                <a href="/catalog" class="btn btn-primary" style="margin-top: 20px;">Каталогқа өту</a>
            </div>
        `;
        return;
    }
    
    app.innerHTML = `
        <div class="container" style="margin-top: 30px;">
            <h1>Таңдаулылар</h1>
            <div class="products-grid" id="favoritesProducts" style="margin-top: 30px;">
                <p>Жүктелуде...</p>
            </div>
        </div>
    `;
    
    // Таңдаулы тауарларды жүктеу
    Promise.all(favorites.items.map(id => api.getProduct(id)))
        .then(products => {
            renderProducts('favoritesProducts', products);
        })
        .catch(error => {
            document.getElementById('favoritesProducts').innerHTML = '<p>Тауарларды жүктеу қатесі</p>';
        });
});
