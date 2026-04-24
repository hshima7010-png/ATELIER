// XSS対策: HTML特殊文字をエスケープするヘルパー
// 商品の title は意図的に <br> を含むため、title には適用せず、
// id / price / size など "プレーンテキストとして表示すべき値" にのみ適用する。
function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 商品データは products.js (window.PRODUCTS) から取得
const products = (typeof window !== 'undefined' && window.PRODUCTS) ? window.PRODUCTS : [];
    

// ローカルストレージからカート情報を取得、なければ新しい配列を作成(JSON破損時は空配列)
function safeParseArray(key) {
    try {
        const raw = localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.warn('[main.js] failed to parse localStorage key:', key, e);
        return [];
    }
}
let cart = safeParseArray('cart');
let likes = safeParseArray('likes');

// 商品リストを取得
const productList = document.getElementById('productlist');
// カート内のアイテムを表示する要素を取得
const cartItemsElement = document.getElementById('cartItems');
// カートの合計金額を表示する要素を取得
const cartTotalElement = document.getElementById('cartTotal');

// 商品ページをレンダリングする関数
function renderProducts() {
    let filteredProducts = [];

    if (window.location.pathname.includes('nova.html')) {
        filteredProducts = products.filter(product => product.brand === 'NOVA');
    } else if (window.location.pathname.includes('obsidian.html')) {
        filteredProducts = products.filter(product => product.brand === 'OBSIDIAN');
    } else if (window.location.pathname.includes('verdant.html')) {
        filteredProducts = products.filter(product => product.brand === 'VERDANT');
    } else {
        filteredProducts = products; // トップページでは全商品を表示
    }

    // 以下は、フィルタリングされた商品リストを使用してUIを更新
    // NOTE: title は <br> を含む意図的なHTMLのため、そのまま埋め込む。
    // title のデータソース(ハードコードされた products 配列)は信頼できる前提。
    productList.innerHTML = filteredProducts
        .map((product, idx) => {
            // NOVA用に "N/001" 形式の番号を生成
            const indexLabel = String(idx + 1).padStart(3, '0');
            const price = new Intl.NumberFormat('ja-JP').format(product.price);
            return `
            <div class="products" data-index="N/${indexLabel}">
                <a href="item.html?id=${escapeHtml(product.id)}">
                    <img src="${escapeHtml(product.image)}" alt="${escapeHtml(String(product.title || '').replace(/<br\s*\/?>/gi, ' '))}" class="product-img" loading="lazy" width="400" height="500" onerror="this.onerror=null;this.src='https://picsum.photos/seed/fb-'+(this.dataset.id||Date.now())+'/400/500';">
                </a>
                <div class="product-info">
                    <h2 class="product-title">
                        <a href="item.html?id=${escapeHtml(product.id)}">${product.title}</a>
                    </h2>
                    <p class="product-price">¥${price}</p>
                </div>
            </div>
        `;
        })
        .join("");

    // reveal.js に商品レンダリング完了を通知
    document.dispatchEvent(new CustomEvent('products:rendered'));

    // カートに追加するボタンのリストを取得
    const addToCartButtons = document.getElementsByClassName('add-to-cart');
    // 取得したボタンリストに対してループ処理
    for (let i = 0; i < addToCartButtons.length; i++) {
        const addToCartButton = addToCartButtons[i];
        // 各ボタンにクリックイベントリスナーを追加、クリックされたときにaddToCart関数が実行される
        addToCartButton.addEventListener('click', addToCart);
    }

    // いいねアイコンのリストを取得
    const likeButtons = document.getElementsByClassName('like-icon');
    // 取得したボタンリストに対してループ処理
    for (let i = 0; i < likeButtons.length; i++) {
        const likeButton = likeButtons[i];
        // 各ボタンにクリックイベントリスナーを追加、クリックされたときにtoggleLike関数が実行される
        likeButton.addEventListener('click', toggleLike);
    }
}

function updateCartIcon() {
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartIcon = document.getElementById("cart-icon");
    if (cartIcon) cartIcon.setAttribute("data-quantity", totalQuantity);
}

function updateLikeIcon() {
    const totalLikes = likes.length;
    const likeIcon = document.getElementById("like-icon");
    const likeIcon2 = document.getElementById("like-icon2");
    if (likeIcon) likeIcon.setAttribute("data-quantity", totalLikes);
    if (likeIcon2) likeIcon2.setAttribute("data-quantity", totalLikes);
}

function updateCartIconcartChange() {
    updateCartIcon();
}

window.addEventListener('storage', updateCartIconcartChange);

// カートに追加する関数
function addToCart(event) {
    const button = event.target;
    const productId = parseInt(button.dataset.id);
    const product = products.find(p => p.id === productId);
    if (!product) return;

    button.classList.add('clicked'); // アニメーションのためのクラス追加
    setTimeout(() => button.classList.remove('clicked'), 600); // アニメーション後にクラスを削除

    // 商品イメージのアニメーション
    const productImg = document.querySelector(`img[data-id="${productId}"]`);
    if (productImg) {
        const imgClone = productImg.cloneNode();
        const imgRect = productImg.getBoundingClientRect();
        imgClone.style.position = 'absolute';
        imgClone.style.left = `${imgRect.left}px`;
        imgClone.style.top = `${imgRect.top}px`;
        imgClone.style.width = `${imgRect.width}px`;
        imgClone.classList.add('flying-item');
        document.body.appendChild(imgClone);
        setTimeout(() => document.body.removeChild(imgClone), 700); // アニメーション後にイメージを削除
    }

    // カートへの追加処理
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        const newItem = { ...product, quantity: 1 };
        cart.push(newItem);
    }
    updateCartIcon();
    saveToLocalStorage();
}

// いいねをトグルする関数
function toggleLike(event) {
    const button = event.target;
    const productId = parseInt(button.dataset.id);
    const product = products.find(p => p.id === productId);
    if (!product) return;

    button.classList.toggle('liked'); // アニメーションのためのクラス追加

    // いいねリストへの追加処理
    const existingItem = likes.find(item => item.id === productId);
    if (existingItem) {
        likes = likes.filter(item => item.id !== productId); // いいねリストから削除
    } else {
        likes.push(product); // いいねリストに追加
    }
    updateLikeIcon();
    saveLikesToLocalStorage();
}

// ローカルストレージにカートを保存
function saveToLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ローカルストレージにいいねを保存
function saveLikesToLocalStorage() {
    localStorage.setItem("likes", JSON.stringify(likes));
}

// カートのアイテムを表示
function renderCartItems() {
    cartItemsElement.innerHTML = cart
        .map(item => `
            <div class="cart-item">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(String(item.title || '').replace(/<br\s*\/?>/gi, ' '))}" loading="lazy" width="100" height="125" onerror="this.onerror=null;this.src='https://picsum.photos/seed/fb-'+(this.dataset.id||Date.now())+'/400/500';" />
                <div class="cart-item-info">
                    <h2 class="cart-item-title">${item.title}</h2>
                    <p>Size: ${escapeHtml(item.size)}</p> <!-- サイズを表示 -->
                    <input class="cart-item-quantity" type="number" min="1" value="${escapeHtml(item.quantity)}" data-id="${escapeHtml(item.id)}" />
                </div>
                <h2 class="cart-item-price">￥${escapeHtml(item.price)}</h2>
                <button class="remove-from-cart" data-id="${escapeHtml(item.id)}">削除</button>
            </div>
        `)
        .join("");

    // カートから削除するボタンにイベントリスナーを設定
    const removeButtons = document.getElementsByClassName('remove-from-cart');
    for (let i = 0; i < removeButtons.length; i++) {
        const removeButton = removeButtons[i];
        removeButton.addEventListener('click', removeFromCart);
    }

    // 数量変更の入力欄にイベントリスナーを設定
    const quantityInputs = document.querySelectorAll('.cart-item-quantity');
    quantityInputs.forEach(input => {
        input.addEventListener('change', changeQuantity);
    });
}

// カートから削除
function removeFromCart(event) {
    const productId = parseInt(event.target.dataset.id);
    cart = cart.filter(item => item.id !== productId);
    saveToLocalStorage();
    renderCartItems();
    updateCartIcon();
}

// 数量変更
function changeQuantity(event) {
    const productId = parseInt(event.target.dataset.id);
    const quantity = parseInt(event.target.value);
    if (quantity > 0) {
        const cartItem = cart.find(item => item.id === productId);
        if (cartItem) {
            cartItem.quantity = quantity;
            saveToLocalStorage();
            renderCartItems();
            updateCartIcon();
        }
    }
}

// カート合計を計算
function calculateCartTotal() {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotalElement.textContent = `合計: ￥${total.toFixed(0)}`;
}

// ドキュメントが読み込まれたらページ遷移フェードアウトを設定(jQuery不要)
function initPageTransitions() {
    // 商品リンクのクリックでフェードアウト
    document.body.addEventListener('click', function (event) {
        const link = event.target.closest('.products a, .item-products a, .nav-link, #cart-icon-link, #like-icon-link, .logo, .brand-card, .checkout-btn, .add-btn a:not(.add-to-cart), .thankyou__home');
        if (!link) return;

        const href = link.getAttribute('href');
        // フラグメント(#)や javascript: は除外
        if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
        // 外部リンクも除外
        if (/^https?:/i.test(href) && !href.includes(window.location.host)) return;

        event.preventDefault();
        document.body.classList.add('fade-out');
        setTimeout(function () {
            window.location.href = href;
        }, 400);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPageTransitions);
} else {
    initPageTransitions();
}

// 初期化処理(DOM構築後に実行、要素がない場合は安全にスキップ)
function initMain() {
    try {
        if (productList) {
            renderProducts();
        }
        if (document.getElementById('cart-icon')) {
            updateCartIcon();
        }
        if (document.getElementById('like-icon')) {
            updateLikeIcon();
        }
        if (cartItemsElement && typeof renderCartItems === 'function') {
            renderCartItems();
            if (typeof calculateCartTotal === 'function') {
                calculateCartTotal();
            }
        }
    } catch (err) {
        console.error('[main.js] initialization error:', err);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMain);
} else {
    initMain();
}

if (window.location.pathname.includes('cart.html')) {
    renderCartItems();
    calculateCartTotal();
}