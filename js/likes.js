// likes.js - Liked Items page
// 設計方針:
//  - localStorage の "likes" には商品オブジェクト全体が入っている前提だが、
//    過去のデータでは ID だけのケースもありうるため、両方に対応する。
//  - データソース(window.PRODUCTS)で常に最新の商品情報をルックアップして補完する。

(function () {
    'use strict';

    // XSS対策ヘルパー
    function escapeHtml(value) {
        if (value === null || value === undefined) return '';
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // localStorage を安全に読み込む
    function safeParseArray(key) {
        try {
            const raw = localStorage.getItem(key);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.warn('[likes.js] failed to parse:', key, e);
            return [];
        }
    }

    // products データソース(window.PRODUCTS が無ければ空配列)
    const products = (typeof window !== 'undefined' && window.PRODUCTS) ? window.PRODUCTS : [];

    // likes 配列の各エントリを「商品オブジェクト」に正規化する
    // - 既にオブジェクトで title/image/price があればそのまま
    // - id だけ、または不完全なオブジェクトの場合は products からルックアップして補完
    function normalizeLikes(likes) {
        return likes
            .map((entry) => {
                // entry が ID(数値・文字列)のみの場合
                if (typeof entry === 'number' || typeof entry === 'string') {
                    return products.find((p) => p.id == entry) || null;
                }
                if (entry && typeof entry === 'object') {
                    // image / title / price のいずれかが欠けていれば products から補完
                    if (entry.image && entry.title && typeof entry.price === 'number') {
                        return entry;
                    }
                    return products.find((p) => p.id == entry.id) || null;
                }
                return null;
            })
            .filter(Boolean); // null を除外
    }

    function formatYen(n) {
        const num = Number(n) || 0;
        return '¥' + new Intl.NumberFormat('ja-JP').format(Math.round(num));
    }

    function loadLikedProducts() {
        const likedProductsElement = document.getElementById('liked-products');
        if (!likedProductsElement) {
            console.warn('[likes.js] #liked-products not found');
            return;
        }

        const rawLikes = safeParseArray('likes');
        const normalizedLikes = normalizeLikes(rawLikes);

        // デバッグ用ログ(開発時の確認用、本番では削除可)
        console.log('[likes.js] raw likes count:', rawLikes.length);
        console.log('[likes.js] normalized likes count:', normalizedLikes.length);

        if (normalizedLikes.length === 0) {
            likedProductsElement.innerHTML =
                '<div class="liked-empty">No liked items yet.<br>Hit the heart icon on any product to save it here.</div>';
            return;
        }

        likedProductsElement.innerHTML = normalizedLikes
            .map((product) => {
                const altText = String(product.title || '').replace(/<br\s*\/?>/gi, ' ');
                return `
                    <div class="product reveal" data-id="${escapeHtml(product.id)}">
                        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(altText)}" loading="lazy" width="200" height="250" onerror="this.onerror=null;this.src='https://picsum.photos/seed/fallback-'+(this.dataset.id||Math.random())+'/400/500';">
                        <div class="product-info">
                            <h2>${product.title}</h2>
                            <p class="product-price">${formatYen(product.price)}</p>
                        </div>
                    </div>
                `;
            })
            .join('');

        // クリックで商品詳細へ
        likedProductsElement.querySelectorAll('.product').forEach((el) => {
            el.addEventListener('click', function () {
                const productId = this.getAttribute('data-id');
                document.body.classList.add('fade-out');
                setTimeout(() => {
                    window.location.href = `item.html?id=${productId}`;
                }, 400);
            });
        });

        // reveal.js に通知
        document.dispatchEvent(new CustomEvent('products:rendered'));
    }

    function updateLikeIcon() {
        const likes = safeParseArray('likes');
        const likeIcon = document.getElementById('like-icon');
        const likeIcon2 = document.getElementById('like-icon2');
        if (likeIcon) likeIcon.setAttribute('data-quantity', likes.length);
        if (likeIcon2) likeIcon2.setAttribute('data-quantity', likes.length);
    }

    function updateCartIcon() {
        const cart = safeParseArray('cart');
        const cartIcon = document.getElementById('cart-icon');
        if (!cartIcon) return;
        const total = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
        cartIcon.setAttribute('data-quantity', total);
    }

    function init() {
        try {
            loadLikedProducts();
            updateLikeIcon();
            updateCartIcon();
        } catch (err) {
            console.error('[likes.js] init error:', err);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();