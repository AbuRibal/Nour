(function () {
    const loginView = document.getElementById('login-view');
    const dashView = document.getElementById('dash-view');
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');

    const ordersEl = document.getElementById('tab-orders');
    const productsTab = document.getElementById('tab-products');
    const prodGrid = document.getElementById('prod-grid');
    const filterCat = document.getElementById('filter-cat');
    const searchProd = document.getElementById('search-prod');

    const prodModal = document.getElementById('prod-modal');
    const prodForm = document.getElementById('prod-form');
    const prodErr = document.getElementById('prod-err');

    let currentTab = 'orders';
    let categories = [];
    let products = [];

    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function cleanTel(phone) {
        return String(phone || '').replace(/[^0-9+]/g, '');
    }

    function fmtDate(iso) {
        try {
            return new Date(iso).toLocaleString('ar-DZ', { dateStyle: 'medium', timeStyle: 'short' });
        } catch {
            return iso;
        }
    }

    function badgeCls(status) {
        if (status === 'جديد') return 'b-new';
        if (status === 'مؤكد' || status === 'تم التسليم') return 'b-ok';
        if (status === 'قيد التحضير') return 'b-prep';
        return 'b-cancel';
    }

    async function api(url, opts = {}) {
        const res = await fetch(url, {
            headers: { 'Content-Type': 'application/json' },
            credentials: 'same-origin',
            ...opts,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'حدث خطأ');
        return data;
    }

    function catLabel(id) {
        const c = categories.find((x) => x.id === id);
        return c ? c.label : id;
    }

    function populateCategorySelects() {
        filterCat.innerHTML = '<option value="all">كل الأقسام</option>' +
            categories.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join('');
        document.getElementById('prod-cat').innerHTML =
            categories.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join('');
    }

    function renderOrders(orders) {
        if (!orders.length) {
            ordersEl.innerHTML = '<div class="empty">لا توجد طلبات حالياً.</div>';
            return;
        }
        ordersEl.innerHTML = orders.map((o) => `
            <article class="card">
                <div class="card-head">
                    <strong style="color:#b95e8f">#${esc(o.id)}</strong>
                    <span>${fmtDate(o.createdAt)}</span>
                    <span class="badge ${badgeCls(o.status)}">${esc(o.status)}</span>
                </div>
                <div class="meta">
                    <span><strong>العميل:</strong> ${esc(o.customerName)}</span>
                    <span><strong>الهاتف:</strong> <a href="tel:${cleanTel(o.phone)}" dir="ltr">${esc(o.phone)}</a></span>
                    <span><strong>الاستلام:</strong> ${esc(o.deliveryType)}</span>
                    ${o.address ? `<span><strong>العنوان:</strong> ${esc(o.address)}</span>` : ''}
                </div>
                <ul class="items-box">
                    ${(o.items || []).map((it) => `<li>• ${esc(it.name)} × ${it.qty} — <strong>${(it.price * it.qty).toLocaleString('en-US')} د.ج</strong></li>`).join('')}
                </ul>
                <div><strong>الإجمالي: ${Number(o.total).toLocaleString('en-US')} د.ج</strong></div>
                ${o.notes ? `<p style="margin-top:6px;color:#555;">ملاحظات: ${esc(o.notes)}</p>` : ''}
                <div class="actions">
                    <button class="act act-ok" data-order-id="${esc(o.id)}" data-status="مؤكد">تأكيد الطلب</button>
                    <button class="act act-prep" data-order-id="${esc(o.id)}" data-status="قيد التحضير">قيد التحضير</button>
                    <button class="act act-done" data-order-id="${esc(o.id)}" data-status="تم التسليم">تم التسليم</button>
                    <button class="act act-cancel" data-order-id="${esc(o.id)}" data-status="ملغي">إلغاء</button>
                    <button class="act act-del" data-del-order="${esc(o.id)}">حذف</button>
                </div>
            </article>
        `).join('');
    }

    function renderProducts() {
        const cat = filterCat.value || 'all';
        const q = (searchProd.value || '').trim().toLowerCase();
        const filtered = products.filter((p) => {
            const cOk = cat === 'all' || p.category === cat;
            const qOk = !q || p.name.toLowerCase().includes(q);
            return cOk && qOk;
        });

        if (!filtered.length) {
            prodGrid.innerHTML = '<div class="empty" style="grid-column:1/-1;">لا توجد منتجات مطابقة.</div>';
            return;
        }
        prodGrid.innerHTML = filtered.map((p) => `
            <article class="prod-card">
                <img src="${esc(p.image)}" alt="${esc(p.name)}">
                <div class="prod-body">
                    <span class="prod-cat">${esc(catLabel(p.category))}</span>
                    <strong>${esc(p.name)}</strong>
                    <span class="prod-price">${Number(p.price).toLocaleString('en-US')} د.ج</span>
                    <div class="actions" style="margin-top:auto;padding-top:8px;">
                        <button class="act act-edit" data-edit-prod="${p.id}">تعديل</button>
                        <button class="act act-del" data-del-prod="${p.id}">حذف</button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    async function loadDashboard() {
        try {
            const data = await api('/api/admin/dashboard');
            if (!categories.length && Array.isArray(data.categories)) {
                categories = data.categories;
                populateCategorySelects();
            }
            products = data.products || [];
            document.getElementById('st-new').textContent = data.counts.newOrders;
            document.getElementById('st-conf').textContent = data.counts.confirmedOrders;
            document.getElementById('st-prod').textContent = data.counts.totalProducts;
            document.getElementById('cnt-orders').textContent = data.counts.totalOrders;
            document.getElementById('cnt-products').textContent = data.counts.totalProducts;
            renderOrders(data.orders || []);
            renderProducts();
        } catch {
            showLogin();
        }
    }

    function showDash() {
        loginView.hidden = true;
        dashView.hidden = false;
        loadDashboard();
    }

    function showLogin() {
        dashView.hidden = true;
        loginView.hidden = false;
    }

    function openProdModal(prod = null) {
        prodErr.textContent = '';
        prodForm.reset();
        document.getElementById('modal-title').textContent = prod ? 'تعديل المنتج' : 'إضافة منتج جديد';
        document.getElementById('prod-id').value = prod ? String(prod.id) : '';
        document.getElementById('prod-name').value = prod ? prod.name : '';
        document.getElementById('prod-cat').value = prod ? prod.category : (categories[0]?.id || 'main');
        document.getElementById('prod-price').value = prod ? prod.price : '';
        document.getElementById('prod-image').value = prod ? prod.image : 'img/bristige.jfif';
        prodModal.hidden = false;
    }

    function closeProdModal() {
        prodModal.hidden = true;
    }

    function fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => reject(new Error('تعذر قراءة الصورة'));
            reader.readAsDataURL(file);
        });
    }

    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            currentTab = btn.dataset.tab;
            document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
            ordersEl.hidden = currentTab !== 'orders';
            productsTab.hidden = currentTab !== 'products';
        });
    });

    filterCat.addEventListener('change', renderProducts);
    searchProd.addEventListener('input', renderProducts);
    document.getElementById('add-prod-btn').addEventListener('click', () => openProdModal(null));
    document.getElementById('modal-close').addEventListener('click', closeProdModal);
    prodModal.addEventListener('click', (e) => {
        if (e.target === prodModal) closeProdModal();
    });

    prodForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        prodErr.textContent = '';
        const id = document.getElementById('prod-id').value;
        const payload = {
            name: document.getElementById('prod-name').value.trim(),
            category: document.getElementById('prod-cat').value,
            price: Number(document.getElementById('prod-price').value),
            image: document.getElementById('prod-image').value.trim(),
        };
        const fileInput = document.getElementById('prod-file');
        if (fileInput.files && fileInput.files[0]) {
            payload.imageData = await fileToBase64(fileInput.files[0]);
        }

        try {
            if (id) {
                await api(`/api/admin/products/${encodeURIComponent(id)}`, {
                    method: 'PATCH',
                    body: JSON.stringify(payload),
                });
            } else {
                await api('/api/admin/products', {
                    method: 'POST',
                    body: JSON.stringify(payload),
                });
            }
            closeProdModal();
            loadDashboard();
        } catch (err) {
            prodErr.textContent = err.message;
        }
    });

    document.addEventListener('click', async (e) => {
        const ordBtn = e.target.closest('button[data-order-id]');
        if (ordBtn) {
            await api(`/api/admin/orders/${encodeURIComponent(ordBtn.dataset.orderId)}`, {
                method: 'PATCH',
                body: JSON.stringify({ status: ordBtn.dataset.status }),
            });
            return loadDashboard();
        }

        const delOrd = e.target.closest('button[data-del-order]');
        if (delOrd) {
            await api(`/api/admin/orders/${encodeURIComponent(delOrd.dataset.delOrder)}`, { method: 'DELETE' });
            return loadDashboard();
        }

        const editProd = e.target.closest('button[data-edit-prod]');
        if (editProd) {
            const p = products.find((x) => Number(x.id) === Number(editProd.dataset.editProd));
            if (p) openProdModal(p);
            return;
        }

        const delProd = e.target.closest('button[data-del-prod]');
        if (delProd) {
            await api(`/api/admin/products/${encodeURIComponent(delProd.dataset.delProd)}`, { method: 'DELETE' });
            return loadDashboard();
        }
    });

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        loginError.textContent = '';
        try {
            await api('/api/admin/login', {
                method: 'POST',
                body: JSON.stringify({
                    email: document.getElementById('admin-email').value.trim(),
                    password: document.getElementById('admin-password').value,
                }),
            });
            showDash();
        } catch (err) {
            loginError.textContent = err.message;
        }
    });

    document.getElementById('refresh-btn').addEventListener('click', loadDashboard);
    document.getElementById('logout-btn').addEventListener('click', async () => {
        await api('/api/admin/logout', { method: 'POST' });
        showLogin();
    });

    api('/api/admin/me').then(showDash).catch(showLogin);
})();
