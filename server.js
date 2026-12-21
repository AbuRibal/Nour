const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const SECRET_FILE = path.join(DATA_DIR, '.secret');
const UPLOADS_DIR = path.join(ROOT_DIR, 'img', 'uploads');

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || '11rafik112@gmail.com').trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'rafik111';
const SESSION_COOKIE = 'nour_admin_session';

const CATEGORIES = [
  { id: 'main', label: 'الحلويات الرئيسية' },
  { id: 'lesRusses', label: 'Les russes' },
  { id: 'qatifa', label: 'صابلي القاطيفة' },
  { id: 'coquillage', label: 'Coquillage' },
  { id: 'cigare', label: 'Cigare' },
  { id: 'k3ik3at', label: 'كعيكعات' },
  { id: 'bristige', label: 'صابلي بريستيج' },
  { id: 'tartulat', label: 'طاغتولات' },
  { id: 'nafas', label: 'قاطو النفاس' },
  { id: 'ghribia', label: 'غربية' },
  { id: 'mchawek', label: 'مشوك' },
  { id: 'tsharaq3', label: 'تشاراك العريان' },
  { id: 'tsharaqm', label: 'تشاراك مسكر' },
];

const VALID_CATEGORY_IDS = new Set(CATEGORIES.map((c) => c.id));

const INITIAL_PRODUCTS = [
  { id: 1, name: 'صابلي برستيج', image: 'img/bristige.jfif', price: 1600, category: 'main' },
  { id: 2, name: 'Cigare', image: 'img/cigare.jfif', price: 1700, category: 'main' },
  { id: 3, name: 'كعيكعات', image: 'img/k3ik3at.jfif', price: 1600, category: 'main' },
  { id: 4, name: 'Coquillage', image: 'img/coquillage.jfif', price: 1700, category: 'main' },
  { id: 5, name: 'غربية', image: 'img/ghribia.jfif', price: 600, category: 'main' },
  { id: 6, name: 'مشوك', image: 'img/mchawek.jfif', price: 1300, category: 'main' },
  { id: 7, name: 'قاطو النقاش', image: 'img/nafas.jfif', price: 1400, category: 'main' },
  { id: 8, name: 'صابلي القاطيفة', image: 'img/qatifa.jfif', price: 1100, category: 'main' },
  { id: 9, name: 'Les russes', image: 'img/russes.jfif', price: 1300, category: 'main' },
  { id: 10, name: 'طاغتولات', image: 'img/tartulat.jfif', price: 1500, category: 'main' },
  { id: 11, name: 'تشاراك العريان', image: 'img/tsharaq3.jfif', price: 1400, category: 'main' },
  { id: 12, name: 'تشاراك المسكر', image: 'img/tsharaqm.jfif', price: 1400, category: 'main' },
  { id: 13, name: 'Les russes', image: 'img/russes.jfif', price: 1300, category: 'lesRusses' },
  { id: 14, name: 'صابلي القاطيفة', image: 'img/qatifa.jfif', price: 1100, category: 'qatifa' },
  { id: 15, name: 'Cigare', image: 'img/cigare/1.jfif', price: 1700, category: 'cigare' },
  { id: 16, name: 'Cigare', image: 'img/cigare/2.jfif', price: 1700, category: 'cigare' },
  { id: 17, name: 'Cigare', image: 'img/cigare/3.jfif', price: 1700, category: 'cigare' },
  { id: 18, name: 'Cigare', image: 'img/cigare/4.jfif', price: 1700, category: 'cigare' },
  { id: 19, name: 'Cigare', image: 'img/cigare/5.jfif', price: 1700, category: 'cigare' },
  { id: 20, name: 'Cigare', image: 'img/cigare.jfif', price: 1700, category: 'cigare' },
  { id: 21, name: 'Coquillage', image: 'img/coquillage.jfif', price: 1700, category: 'coquillage' },
  { id: 22, name: 'Coquillage', image: 'img/coquillage/1.jfif', price: 1700, category: 'coquillage' },
  { id: 23, name: 'Coquillage', image: 'img/coquillage/2.jfif', price: 1700, category: 'coquillage' },
  { id: 24, name: 'Coquillage', image: 'img/coquillage/3.jfif', price: 1700, category: 'coquillage' },
  { id: 25, name: 'Coquillage', image: 'img/coquillage/4.jfif', price: 1700, category: 'coquillage' },
  { id: 26, name: 'Coquillage', image: 'img/coquillage/5.jfif', price: 1700, category: 'coquillage' },
  { id: 27, name: 'كعيكعات', image: 'img/k3ik3at.jfif', price: 1600, category: 'k3ik3at' },
  { id: 28, name: 'كعيكعات', image: 'img/k3ik3at/1.jfif', price: 1600, category: 'k3ik3at' },
  { id: 29, name: 'كعيكعات', image: 'img/k3ik3at/2.jfif', price: 1600, category: 'k3ik3at' },
  { id: 30, name: 'كعيكعات', image: 'img/k3ik3at/3.jfif', price: 1600, category: 'k3ik3at' },
  { id: 31, name: 'كعيكعات', image: 'img/k3ik3at/4.jfif', price: 1600, category: 'k3ik3at' },
  { id: 32, name: 'صابلي بريستيج', image: 'img/bristige.jfif', price: 1600, category: 'bristige' },
  { id: 33, name: 'صابلي بريستيج', image: 'img/bristige/1.jfif', price: 1600, category: 'bristige' },
  { id: 34, name: 'صابلي بريستيج', image: 'img/bristige/2.jfif', price: 1600, category: 'bristige' },
  { id: 35, name: 'صابلي بريستيج', image: 'img/bristige/3.jfif', price: 1600, category: 'bristige' },
  { id: 36, name: 'صابلي بريستيج', image: 'img/bristige/4.jfif', price: 1600, category: 'bristige' },
  { id: 37, name: 'صابلي بريستيج', image: 'img/bristige/5.jfif', price: 1600, category: 'bristige' },
  { id: 38, name: 'صابلي بريستيج', image: 'img/bristige/6.jfif', price: 1600, category: 'bristige' },
  { id: 39, name: 'صابلي بريستيج', image: 'img/bristige/7.jfif', price: 1600, category: 'bristige' },
  { id: 40, name: 'صابلي بريستيج', image: 'img/bristige/8.jfif', price: 1600, category: 'bristige' },
  { id: 41, name: 'صابلي بريستيج', image: 'img/bristige/9.jfif', price: 1600, category: 'bristige' },
  { id: 42, name: 'صابلي بريستيج', image: 'img/bristige/10.jfif', price: 1600, category: 'bristige' },
  { id: 43, name: 'طاغتولات', image: 'img/tartulat.jfif', price: 1500, category: 'tartulat' },
  { id: 44, name: 'قاطو النفاس', image: 'img/nafas.jfif', price: 1400, category: 'nafas' },
  { id: 45, name: 'غربية', image: 'img/ghribia.jfif', price: 600, category: 'ghribia' },
  { id: 46, name: 'مشوك', image: 'img/mchawek.jfif', price: 1200, category: 'mchawek' },
  { id: 47, name: 'تشاراك العريان', image: 'img/tsharaq3.jfif', price: 1400, category: 'tsharaq3' },
  { id: 48, name: 'تشاراك مسكر', image: 'img/tsharaqm.jfif', price: 1400, category: 'tsharaqm' },
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.jfif': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const loginAttempts = new Map();
const publicSubmissions = new Map();

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadOrCreateSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32) {
    return process.env.SESSION_SECRET;
  }
  ensureDataDir();
  try {
    if (fs.existsSync(SECRET_FILE)) {
      const existing = fs.readFileSync(SECRET_FILE, 'utf8').trim();
      if (existing.length >= 32) return existing;
    }
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(SECRET_FILE, generated, { encoding: 'utf8', mode: 0o600 });
    return generated;
  } catch {
    return crypto.randomBytes(32).toString('hex');
  }
}

const SESSION_SECRET = loadOrCreateSessionSecret();

function ensureDb() {
  ensureDataDir();
  if (!fs.existsSync(DB_FILE)) {
    const initial = {
      products: INITIAL_PRODUCTS,
      orders: [],
      nextProductId: 49,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
  }
}

function readDb() {
  ensureDb();
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    const products = Array.isArray(parsed.products) ? parsed.products : INITIAL_PRODUCTS;
    const maxId = products.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0);
    return {
      products,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      nextProductId: Math.max(Number(parsed.nextProductId) || 1, maxId + 1),
    };
  } catch {
    return { products: INITIAL_PRODUCTS, orders: [], nextProductId: 49 };
  }
}

function writeDb(data) {
  ensureDb();
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}

function getSecurityHeaders() {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://fonts.googleapis.com",
      "font-src 'self' https://cdnjs.cloudflare.com https://fonts.gstatic.com",
      "img-src 'self' data: https:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  };
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...getSecurityHeaders(),
    ...extraHeaders,
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 256 * 1024) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        const err = new Error('حجم الطلب كبير جداً.');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          const err = new Error('صيغة البيانات غير صالحة.');
          err.statusCode = 400;
          return reject(err);
        }
        resolve(parsed);
      } catch {
        const err = new Error('صيغة JSON غير صالحة.');
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sanitizeText(value, maxLen) {
  return String(value || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return phone.length <= 25 && digits.length >= 8 && digits.length <= 15 && /^[0-9+\-\s()]+$/.test(phone);
}

function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0].trim();
  return req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(store, key, maxHits, windowMs) {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxHits) return false;
  entry.count += 1;
  return true;
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > -1) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      try {
        out[k] = decodeURIComponent(v);
      } catch {
        out[k] = v;
      }
    }
  });
  return out;
}

function isHttpsRequest(req) {
  return req.headers['x-forwarded-proto'] === 'https' || Boolean(req.socket.encrypted);
}

function buildSessionCookie(req, value, maxAgeSec) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(value)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Strict',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isHttpsRequest(req)) parts.push('Secure');
  return parts.join('; ');
}

function signSession(email) {
  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const nonce = crypto.randomBytes(8).toString('hex');
  const payload = Buffer.from(JSON.stringify({ email, exp, nonce })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySession(token) {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.email || Date.now() > Number(data.exp)) return null;
    return data;
  } catch {
    return null;
  }
}

function getAdminSession(req) {
  const cookies = parseCookies(req);
  const session = verifySession(cookies[SESSION_COOKIE]);
  if (!session || !safeEqual(session.email.toLowerCase(), ADMIN_EMAIL)) return null;
  return session;
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function saveUploadedImage(dataUrl) {
  const match = String(dataUrl || '').match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return null;
  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const buf = Buffer.from(match[2], 'base64');
  if (buf.length === 0 || buf.length > 2 * 1024 * 1024) return null;
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  const filename = `prod-${Date.now()}-${crypto.randomBytes(3).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(UPLOADS_DIR, filename), buf);
  return `img/uploads/${filename}`;
}

function resolveProductImage(imageInput, imageData) {
  if (imageData) {
    const saved = saveUploadedImage(imageData);
    if (!saved) return null;
    return saved;
  }
  const clean = sanitizeText(imageInput, 300);
  if (!clean) return 'img/bristige.jfif';
  if (/^img\/[A-Za-z0-9_.\-/]+$/.test(clean) && !clean.includes('..')) {
    return clean;
  }
  if (/^https?:\/\/.+/i.test(clean)) {
    return clean;
  }
  return null;
}

function serveStatic(reqPath, res) {
  const safePath = reqPath === '/' ? '/index.html' : reqPath;
  const resolved = path.normalize(path.join(ROOT_DIR, safePath));
  const baseName = path.basename(resolved).toLowerCase();

  if (
    !resolved.startsWith(ROOT_DIR) ||
    resolved.startsWith(DATA_DIR) ||
    baseName.startsWith('.') ||
    baseName === 'server.js' ||
    baseName === 'package.json'
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8', ...getSecurityHeaders() });
    return res.end('Forbidden');
  }

  fs.readFile(resolved, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', ...getSecurityHeaders() });
      return res.end('Not Found');
    }
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      ...getSecurityHeaders(),
    });
    res.end(content);
  });
}

async function handleApi(req, res, urlObj) {
  const pathname = urlObj.pathname;
  const method = req.method;
  const ip = getClientIp(req);

  if (method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, { ok: true });
  }

  // Public: list products & categories
  if (method === 'GET' && pathname === '/api/products') {
    const db = readDb();
    return sendJson(res, 200, { categories: CATEGORIES, products: db.products });
  }

  // Public: create customer order (prices computed server-side from catalog)
  if (method === 'POST' && pathname === '/api/orders') {
    if (!checkRateLimit(publicSubmissions, `ord:${ip}`, 20, 10 * 60 * 1000)) {
      return sendJson(res, 429, { error: 'تم إرسال طلبات كثيرة. يرجى الانتظار قليلاً.' });
    }

    const body = await readJsonBody(req);
    const customerName = sanitizeText(body.customerName, 80);
    const phone = sanitizeText(body.phone, 25);
    const deliveryType = body.deliveryType === 'استلام من المحل' ? 'استلام من المحل' : 'توصيل';
    const address = sanitizeText(body.address, 200);
    const notes = sanitizeText(body.notes, 300);
    const rawItems = Array.isArray(body.items) ? body.items.slice(0, 40) : [];

    const db = readDb();
    const productById = new Map(db.products.map((p) => [Number(p.id), p]));

    const items = [];
    for (const it of rawItems) {
      const id = Number(it && it.id);
      const qty = Math.min(100, Math.max(0, Math.floor(Number(it && it.qty) || 0)));
      const prod = productById.get(id);
      if (prod && qty > 0) {
        items.push({
          id: prod.id,
          name: prod.name,
          price: Number(prod.price),
          qty,
        });
      }
    }

    if (customerName.length < 2 || !isValidPhone(phone) || items.length === 0) {
      return sendJson(res, 400, { error: 'يرجى إدخال الاسم ورقم هاتف صحيح وإضافة منتج واحد على الأقل.' });
    }
    if (deliveryType === 'توصيل' && address.length < 3) {
      return sendJson(res, 400, { error: 'يرجى إدخال عنوان التوصيل.' });
    }

    const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);
    const order = {
      id: `ORD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      customerName,
      phone,
      deliveryType,
      address: deliveryType === 'توصيل' ? address : 'استلام من المحل',
      notes,
      items,
      total,
      status: 'جديد',
      createdAt: new Date().toISOString(),
    };

    db.orders.unshift(order);
    writeDb(db);
    return sendJson(res, 201, { ok: true, order });
  }

  // Admin Login
  if (method === 'POST' && pathname === '/api/admin/login') {
    if (!isSameOrigin(req)) return sendJson(res, 403, { error: 'طلب غير مصرح به.' });

    const now = Date.now();
    const lock = loginAttempts.get(ip);
    if (lock && lock.lockedUntil && now < lock.lockedUntil) {
      const mins = Math.ceil((lock.lockedUntil - now) / 60000);
      return sendJson(res, 429, { error: `تم حظر المحاولات مؤقتاً لكثرة الأخطاء. حاول بعد ${mins} دقيقة.` });
    }

    const body = await readJsonBody(req);
    const email = sanitizeText(body.email, 120).toLowerCase();
    const password = String(body.password || '').slice(0, 128);

    if (!safeEqual(email, ADMIN_EMAIL) || !safeEqual(password, ADMIN_PASSWORD)) {
      const prev = lock && now - lock.firstAt < 15 * 60 * 1000 ? lock : { count: 0, firstAt: now, lockedUntil: 0 };
      prev.count += 1;
      if (prev.count >= 5) prev.lockedUntil = now + 15 * 60 * 1000;
      loginAttempts.set(ip, prev);
      return sendJson(res, 401, { error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' });
    }

    loginAttempts.delete(ip);
    const token = signSession(ADMIN_EMAIL);
    return sendJson(res, 200, { ok: true, email: ADMIN_EMAIL }, { 'Set-Cookie': buildSessionCookie(req, token, 7 * 24 * 3600) });
  }

  // Admin Logout
  if (method === 'POST' && pathname === '/api/admin/logout') {
    if (!isSameOrigin(req)) return sendJson(res, 403, { error: 'طلب غير مصرح به.' });
    return sendJson(res, 200, { ok: true }, { 'Set-Cookie': buildSessionCookie(req, '', 0) });
  }

  // Admin Session Check
  if (method === 'GET' && pathname === '/api/admin/me') {
    const session = getAdminSession(req);
    if (!session) return sendJson(res, 401, { authenticated: false });
    return sendJson(res, 200, { authenticated: true, email: session.email });
  }

  // Protected Admin Routes
  if (pathname.startsWith('/api/admin/')) {
    if (method !== 'GET' && !isSameOrigin(req)) {
      return sendJson(res, 403, { error: 'طلب غير مصرح به.' });
    }
    const session = getAdminSession(req);
    if (!session) return sendJson(res, 401, { error: 'يرجى تسجيل الدخول بحساب الأدمن.' });

    // Dashboard summary
    if (method === 'GET' && pathname === '/api/admin/dashboard') {
      const db = readDb();
      return sendJson(res, 200, {
        categories: CATEGORIES,
        counts: {
          newOrders: db.orders.filter((o) => o.status === 'جديد').length,
          confirmedOrders: db.orders.filter((o) => o.status === 'مؤكد' || o.status === 'قيد التحضير').length,
          totalOrders: db.orders.length,
          totalProducts: db.products.length,
        },
        orders: db.orders,
        products: db.products,
      });
    }

    // Order status update / delete
    const orderMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
    if (orderMatch) {
      const id = decodeURIComponent(orderMatch[1]);
      const db = readDb();
      const idx = db.orders.findIndex((o) => o.id === id);
      if (idx === -1) return sendJson(res, 404, { error: 'الطلب غير موجود.' });

      if (method === 'PATCH') {
        const body = await readJsonBody(req);
        const allowed = ['جديد', 'مؤكد', 'قيد التحضير', 'تم التسليم', 'ملغي'];
        if (!allowed.includes(body.status)) return sendJson(res, 400, { error: 'حالة غير صالحة.' });
        db.orders[idx].status = body.status;
        writeDb(db);
        return sendJson(res, 200, { ok: true, order: db.orders[idx] });
      }
      if (method === 'DELETE') {
        db.orders.splice(idx, 1);
        writeDb(db);
        return sendJson(res, 200, { ok: true });
      }
    }

    // Add new product (allow up to 3MB JSON for base64 image upload)
    if (method === 'POST' && pathname === '/api/admin/products') {
      const body = await readJsonBody(req, 3 * 1024 * 1024);
      const name = sanitizeText(body.name, 80);
      const category = sanitizeText(body.category, 30);
      const price = Number(body.price);
      const image = resolveProductImage(body.image, body.imageData);

      if (name.length < 2 || !VALID_CATEGORY_IDS.has(category) || !Number.isFinite(price) || price <= 0) {
        return sendJson(res, 400, { error: 'يرجى إدخال اسم المنتج والقسم والسعر بشكل صحيح.' });
      }
      if (!image) {
        return sendJson(res, 400, { error: 'صورة المنتج غير صالحة (استخدم JPG/PNG/WEBP أقل من 2MB أو مسار img/...).' });
      }

      const db = readDb();
      const product = {
        id: db.nextProductId,
        name,
        category,
        price: Math.round(price * 100) / 100,
        image,
      };
      db.nextProductId += 1;
      db.products.unshift(product);
      writeDb(db);
      return sendJson(res, 201, { ok: true, product });
    }

    // Edit or delete product
    const prodMatch = pathname.match(/^\/api\/admin\/products\/(\d+)$/);
    if (prodMatch) {
      const id = Number(prodMatch[1]);
      const db = readDb();
      const idx = db.products.findIndex((p) => Number(p.id) === id);
      if (idx === -1) return sendJson(res, 404, { error: 'المنتج غير موجود.' });

      if (method === 'PATCH') {
        const body = await readJsonBody(req, 3 * 1024 * 1024);
        const existing = db.products[idx];

        const name = body.name !== undefined ? sanitizeText(body.name, 80) : existing.name;
        const category = body.category !== undefined ? sanitizeText(body.category, 30) : existing.category;
        const price = body.price !== undefined ? Number(body.price) : existing.price;
        let image = existing.image;
        if (body.imageData || (body.image !== undefined && String(body.image).trim() !== '')) {
          image = resolveProductImage(body.image, body.imageData);
        }

        if (name.length < 2 || !VALID_CATEGORY_IDS.has(category) || !Number.isFinite(price) || price <= 0 || !image) {
          return sendJson(res, 400, { error: 'بيانات التعديل غير صالحة.' });
        }

        db.products[idx] = { ...existing, name, category, price: Math.round(price * 100) / 100, image };
        writeDb(db);
        return sendJson(res, 200, { ok: true, product: db.products[idx] });
      }

      if (method === 'DELETE') {
        db.products.splice(idx, 1);
        writeDb(db);
        return sendJson(res, 200, { ok: true });
      }
    }
  }

  return sendJson(res, 404, { error: 'API route not found' });
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (urlObj.pathname.startsWith('/api/')) {
      return await handleApi(req, res, urlObj);
    }
    return serveStatic(urlObj.pathname, res);
  } catch (err) {
    const status = err && err.statusCode ? err.statusCode : 500;
    return sendJson(res, status, { error: err.message || 'Server error' });
  }
});

ensureDb();
server.listen(PORT, () => {
  console.log(`Nour Nour server running at http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin.html`);
});
