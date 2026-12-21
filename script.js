(function () {
    const CATEGORY_IDS = [
        'main', 'lesRusses', 'qatifa', 'coquillage', 'cigare', 'k3ik3at',
        'bristige', 'tartulat', 'nafas', 'ghribia', 'mchawek', 'tsharaq3', 'tsharaqm'
    ];

    let allProducts = [];
    let currentCategory = 'all';
    const cart = [];

    function showToast(message, isError = false) {
        const prev = document.querySelector('.toast-msg');
        if (prev) prev.remove();
        const div = document.createElement('div');
        div.className = `toast-msg ${isError ? 'toast-err' : 'toast-ok'}`;
        div.setAttribute('role', 'status');
        div.textContent = String(message || '');
        document.body.appendChild(div);
        requestAnimationFrame(() => div.classList.add('show'));
        setTimeout(() => {
            div.classList.remove('show');
            setTimeout(() => div.remove(), 250);
        }, 4200);
    }

    function createMenuCard(item) {
        const card = document.createElement('div');
        card.className = 'menu-item';
        card.dataset.category = item.category;

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.className = 'item-image';
        img.loading = 'lazy';

        const content = document.createElement('div');
        content.className = 'item-content';

        const header = document.createElement('div');
        header.className = 'item-header';

        const nameEl = document.createElement('h3');
        nameEl.className = 'item-name';
        nameEl.textContent = item.name;

        const priceEl = document.createElement('span');
        priceEl.className = 'item-price';
        priceEl.textContent = `${Number(item.price).toLocaleString('en-US')} د.ج`;

        header.append(nameEl, priceEl);

        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn-add-item';
        addBtn.innerHTML = '<i class="fas fa-cart-plus"></i> أضف للسلة';
        addBtn.addEventListener('click', () => addToCart(item));

        content.append(header, addBtn);
        card.append(img, content);
        return card;
    }

    function renderMenu(category = currentCategory) {
        currentCategory = category;
        CATEGORY_IDS.forEach((secId) => {
            const section = document.getElementById(secId);
            if (!section) return;
            const grid = section.querySelector('.menu-grid');
            grid.innerHTML = '';

            const items = allProducts.filter((p) => p.category === secId);
            const visible = (category === 'all' || category === secId) && items.length > 0;
            section.style.display = visible ? 'block' : 'none';
            if (!visible) return;

            items.forEach((item) => grid.appendChild(createMenuCard(item)));
        });
    }

    async function loadProducts() {
        try {
            const res = await fetch('/api/products');
            const data = await res.json();
            if (Array.isArray(data.products)) {
                allProducts = data.products;
                renderMenu(currentCategory);
            }
        } catch {
            showToast('تعذر تحميل القائمة من الخادم', true);
        }
    }

    // تصنيفات القائمة + زر إظهار المزيد للهاتف (من Nou)
    function setupCategories() {
        const buttons = document.querySelectorAll('.category-btn');
        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                buttons.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                renderMenu(btn.dataset.category);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        const showMoreBtn = document.getElementById('showMoreBtn');
        const extra = document.querySelector('.extra-categories');
        const showMoreText = showMoreBtn ? showMoreBtn.querySelector('.show-more-text') : null;
        let expanded = false;

        function syncMobileToggle() {
            if (!showMoreBtn || !extra) return;
            if (window.innerWidth <= 768) {
                extra.classList.toggle('show', expanded);
                showMoreBtn.style.display = 'flex';
                if (showMoreText) showMoreText.textContent = expanded ? 'إظهار أقل' : 'إظهار كل الأصناف';
                showMoreBtn.classList.toggle('expanded', expanded);
            } else {
                extra.classList.add('show');
                showMoreBtn.style.display = 'none';
            }
        }

        syncMobileToggle();
        window.addEventListener('resize', syncMobileToggle);
        if (showMoreBtn) {
            showMoreBtn.addEventListener('click', () => {
                if (window.innerWidth > 768) return;
                expanded = !expanded;
                syncMobileToggle();
            });
        }
    }

    // سلة الطلبات + تأكيد الطلب عبر Backend
    const cartToggle = document.getElementById('cart-toggle');
    const cartClose = document.getElementById('cart-close');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsEl = document.getElementById('cart-items');
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalEl = document.getElementById('cart-total');
    const clearCartBtn = document.getElementById('clear-cart');
    const orderForm = document.getElementById('orderConfirmForm');
    const ordTypeEl = document.getElementById('ord-type');
    const ordAddressEl = document.getElementById('ord-address');
    const confirmBtn = document.getElementById('confirmOrderBtn');

    function openCart() {
        cartDrawer.hidden = false;
        cartOverlay.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartDrawer.hidden = true;
        cartOverlay.hidden = true;
        document.body.style.overflow = '';
    }

    function renderCart() {
        const qtySum = cart.reduce((s, i) => s + i.qty, 0);
        const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
        cartCountEl.textContent = String(qtySum);
        cartTotalEl.textContent = `${total.toLocaleString('en-US')} د.ج`;

        cartItemsEl.innerHTML = '';
        if (cart.length === 0) {
            const p = document.createElement('p');
            p.className = 'cart-empty';
            p.textContent = 'السلة فارغة حالياً. أضف حلويات من القائمة!';
            cartItemsEl.appendChild(p);
            return;
        }

        cart.forEach((item, idx) => {
            const row = document.createElement('div');
            row.className = 'cart-item';

            const info = document.createElement('div');
            info.className = 'cart-item-info';
            const title = document.createElement('strong');
            title.textContent = item.name;
            const sub = document.createElement('span');
            sub.textContent = `${(item.price * item.qty).toLocaleString('en-US')} د.ج`;
            info.append(title, sub);

            const qtyBox = document.createElement('div');
            qtyBox.className = 'cart-qty';

            const dec = document.createElement('button');
            dec.type = 'button';
            dec.textContent = '-';
            dec.addEventListener('click', () => {
                cart[idx].qty -= 1;
                if (cart[idx].qty <= 0) cart.splice(idx, 1);
                renderCart();
            });

            const num = document.createElement('span');
            num.textContent = String(item.qty);

            const inc = document.createElement('button');
            inc.type = 'button';
            inc.textContent = '+';
            inc.addEventListener('click', () => {
                cart[idx].qty += 1;
                renderCart();
            });

            qtyBox.append(dec, num, inc);
            row.append(info, qtyBox);
            cartItemsEl.appendChild(row);
        });
    }

    function addToCart(product) {
        const found = cart.find((i) => Number(i.id) === Number(product.id));
        if (found) found.qty += 1;
        else cart.push({ id: product.id, name: product.name, price: Number(product.price), qty: 1 });
        renderCart();
        showToast(`تمت إضافة "${product.name}" إلى السلة`);
    }

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart.length = 0;
            renderCart();
        });
    }

    if (ordTypeEl && ordAddressEl) {
        ordTypeEl.addEventListener('change', () => {
            const pickup = ordTypeEl.value === 'استلام من المحل';
            ordAddressEl.hidden = pickup;
            ordAddressEl.required = !pickup;
        });
    }

    if (orderForm) {
        orderForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (cart.length === 0) {
                showToast('أضف منتجاً واحداً على الأقل أولاً.', true);
                return;
            }
            const customerName = document.getElementById('ord-name').value.trim();
            const phone = document.getElementById('ord-phone').value.trim();
            const deliveryType = ordTypeEl.value;
            const address = ordAddressEl.value.trim();
            const notes = document.getElementById('ord-notes').value.trim();

            if (!customerName || !phone || (deliveryType === 'توصيل' && !address)) {
                showToast('يرجى إدخال الاسم ورقم الهاتف وعنوان التوصيل.', true);
                return;
            }

            confirmBtn.disabled = true;
            confirmBtn.textContent = 'جاري تأكيد الطلب...';
            try {
                const res = await fetch('/api/orders', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        customerName,
                        phone,
                        deliveryType,
                        address,
                        notes,
                        items: cart.map((i) => ({ id: i.id, qty: i.qty })),
                    }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'تعذر إرسال الطلب');

                cart.length = 0;
                renderCart();
                orderForm.reset();
                ordAddressEl.hidden = false;
                closeCart();
                showToast(`تم تسجيل طلبك بنجاح! رقم الطلب: #${data.order.id}`);
            } catch (err) {
                showToast(err.message || 'تعذر الاتصال بالخادم', true);
            } finally {
                confirmBtn.disabled = false;
                confirmBtn.innerHTML = '<i class="fas fa-check-circle"></i> تأكيد الطلب الآن';
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        setupCategories();
        loadProducts();
        const y = document.getElementById('year');
        if (y) y.textContent = String(new Date().getFullYear());
    });
})();
