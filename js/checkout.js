// checkout.js - リファクタリング済み
// 修正内容:
//  1. HTML側のID (confirmOrderButton / orderConfirmation) に合わせてJSを修正
//  2. DOMContentLoaded リスナーの重複を解消
//  3. メール確認フィールドの一致チェックを追加
//  4. innerHTML を textContent / createElement に置き換え XSS 対策
//  5. proceedToStep3() で注文確認の概要を描画

(function () {
    'use strict';

    // ---- 共通ユーティリティ ----
    // 安全にテキストを持つ要素を作る
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = String(text);
        return node;
    }

    // カートを localStorage から取得(壊れていれば空配列)
    function getCart() {
        try {
            const raw = localStorage.getItem('cart');
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.warn('cart の読み込みに失敗しました:', e);
            return [];
        }
    }

    function calcTotal(cart) {
        return cart.reduce(function (sum, item) {
            const price = Number(item.price) || 0;
            const qty = Number(item.quantity) || 0;
            return sum + price * qty;
        }, 0);
    }

    // 数値を日本円フォーマットに
    function formatYen(n) {
        return '￥' + Math.round(n).toLocaleString('ja-JP');
    }

    // ---- 描画処理(XSSセーフ) ----
    function renderCheckoutItems(container, cart) {
        container.textContent = ''; // 一度クリア
        cart.forEach(function (item) {
            const wrap = el('div', 'checkout-item');

            const img = document.createElement('img');
            img.src = item.image || '';
            img.alt = item.title || '';
            wrap.appendChild(img);

            const info = el('div', 'checkout-item-info');
            info.appendChild(el('h2', 'checkout-item-title', item.title || ''));
            info.appendChild(el('p', null, 'Size: ' + (item.size || '-')));
            info.appendChild(el('p', null, 'Quantity: ' + (item.quantity || 0)));
            info.appendChild(el('p', null, 'Price: ' + formatYen(item.price || 0)));

            wrap.appendChild(info);
            container.appendChild(wrap);
        });
    }

    function renderCheckoutTotal(container, cart) {
        container.textContent = 'Total: ' + formatYen(calcTotal(cart));
    }

    function renderOrderConfirmation(container, cart) {
        container.textContent = '';
        const heading = el('h2', null, '注文内容の確認');
        container.appendChild(heading);

        cart.forEach(function (item) {
            const wrap = el('div', 'order-summary-item');
            wrap.appendChild(el('h3', null, item.title || ''));
            wrap.appendChild(el('p', null, 'サイズ: ' + (item.size || '-')));
            wrap.appendChild(el('p', null, '数量: ' + (item.quantity || 0)));
            wrap.appendChild(
                el('p', null, '価格: ' + formatYen((item.price || 0) * (item.quantity || 0)))
            );
            container.appendChild(wrap);
        });

        const totalLine = el('p', 'order-summary-total', '合計: ' + formatYen(calcTotal(cart)));
        container.appendChild(totalLine);
    }

    // ---- バリデーション ----
    const REQUIRED_IDS = [
        'lastName', 'firstName', 'lastNameKana', 'firstNameKana',
        'postalCode', 'prefecture', 'city', 'address',
        'phoneNumber', 'email', 'confirmEmail'
    ];

    function validateStep1() {
        for (let i = 0; i < REQUIRED_IDS.length; i++) {
            const field = document.getElementById(REQUIRED_IDS[i]);
            if (!field || !field.value.trim()) {
                alert('全ての必須項目を入力してください');
                if (field) field.focus();
                return false;
            }
        }

        // メール一致チェック
        const email = document.getElementById('email').value.trim();
        const confirmEmail = document.getElementById('confirmEmail').value.trim();
        if (email !== confirmEmail) {
            alert('メールアドレスが一致しません');
            document.getElementById('confirmEmail').focus();
            return false;
        }

        // 郵便番号(7桁)
        const postal = document.getElementById('postalCode').value.trim();
        if (!/^\d{7}$/.test(postal)) {
            alert('郵便番号は7桁の数字で入力してください');
            document.getElementById('postalCode').focus();
            return false;
        }

        // 電話番号(10〜11桁)
        const phone = document.getElementById('phoneNumber').value.trim();
        if (!/^\d{10,11}$/.test(phone)) {
            alert('電話番号は10桁または11桁の数字で入力してください');
            document.getElementById('phoneNumber').focus();
            return false;
        }

        return true;
    }

    // ---- ステップ遷移(グローバル公開: HTMLのonclickから呼ばれる) ----
    window.proceedToStep2 = function () {
        if (!validateStep1()) return;
        document.getElementById('step1').style.display = 'none';
        document.getElementById('step2').style.display = 'block';
    };

    window.proceedToStep3 = function () {
        document.getElementById('step2').style.display = 'none';
        document.getElementById('step3').style.display = 'block';

        // 確認画面に描画(以前は空のまま表示されていた)
        const confirmation = document.getElementById('orderConfirmation');
        if (confirmation) {
            renderOrderConfirmation(confirmation, getCart());
        }
    };

    window.placeOrder = function () {
        // 注文確定処理(デモ: 実運用ではサーバーAPIを呼ぶ)
        localStorage.removeItem('cart');
        window.location.href = 'thankyou.html';
    };

    // ---- 初期化(リスナーは1つだけ) ----
    document.addEventListener('DOMContentLoaded', function () {
        const cart = getCart();

        const itemsEl = document.getElementById('checkoutItems');
        const totalEl = document.getElementById('checkoutTotal');

        if (itemsEl) renderCheckoutItems(itemsEl, cart);
        if (totalEl) renderCheckoutTotal(totalEl, cart);
    });
})();