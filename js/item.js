// XSS対策: HTML特殊文字をエスケープするヘルパー
  // 商品の title は意図的に <br> を含むため、title には適用せず、
  // id / price / size / comment / alt属性の値 など "プレーンテキストとして
  // 表示すべき値" にのみ適用する。
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Products Array
  // 商品データは products.js (window.PRODUCTS) から取得
  const products = (typeof window !== 'undefined' && window.PRODUCTS) ? window.PRODUCTS : [];
    
    window.onload = function() {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let likes = JSON.parse(localStorage.getItem('likes')) || [];
    
        // 商品の詳細情報と関連商品を表示する関数
        function displayProductAndRelated(size) {
            const queryString = window.location.search;
            const urlParams = new URLSearchParams(queryString);
            const productId = urlParams.get('id');
            const clickedProduct = products.find(product => product.id === parseInt(productId));
    
            if (clickedProduct) {
                const productInfoElement = document.getElementById('productInfo');
                if (productInfoElement) {
                    // NOTE: title は <br> を含む意図的なHTMLのため、そのまま埋め込む。
                    // title のデータソース(ハードコードされた products 配列)は信頼できる前提。
                    // 外部APIから取得するようになった場合はサニタイズが必要。
                    const priceFormatted = new Intl.NumberFormat('ja-JP').format(clickedProduct.price);
                    productInfoElement.innerHTML = `
                        <div class="product-container">
                            <div class="product-details">
                                <img src="${escapeHtml(clickedProduct.image)}" alt="${escapeHtml(clickedProduct.title.replace(/<br\s*\/?>/gi, ' '))}" loading="lazy" width="400" height="500" onerror="this.onerror=null;this.src='https://picsum.photos/seed/fb-'+(this.dataset.id||Date.now())+'/400/500';" />
                            </div>
                            <div class="product-info">
                                <h2>${clickedProduct.title}</h2>
                                <p>¥${priceFormatted}</p>
                                <div class="size-select">
                                    <label for="size">Select Size</label>
                                    <select id="size">
                                        <option value="S" ${size === 'S' ? 'selected' : ''}>S</option>
                                        <option value="M" ${size === 'M' ? 'selected' : ''}>M</option>
                                        <option value="L" ${size === 'L' ? 'selected' : ''}>L</option>
                                    </select>
                                </div>
                                <div class="add-btn">
                                    <a class="add-to-cart" data-id="${escapeHtml(clickedProduct.id)}" data-size="${escapeHtml(size)}">Add to Cart</a>
                                    <a href="#" id="like-icon-link" aria-label="お気に入りに追加">
                                        <i class='bx ${isLiked(clickedProduct.id) ? 'bxs-heart' : 'bx-heart'}' id="like-icon"></i>
                                    </a>
                                </div>
                                ${clickedProduct.comment ? `<p class="comment">${escapeHtml(clickedProduct.comment)}</p>` : ''}
                            </div>
                        </div>
                    `;
                }
    
                const addToCartButton = document.querySelector('.add-to-cart');
                if (addToCartButton) {
                    addToCartButton.addEventListener('click', addToCart);
                }
    
                const likeIconLink = document.getElementById('like-icon-link');
                if (likeIconLink) {
                    likeIconLink.addEventListener('click', function(event) {
                        event.preventDefault();
                        toggleLike(clickedProduct);
                    });
                }
    
                // 商品と同じジャンルの関連商品を表示
                const relatedProducts = products.filter(product => product.genre === clickedProduct.genre && product.id !== clickedProduct.id);
                renderRelatedProducts(relatedProducts);
            } else {
                renderProducts();
            }
        }
    
        // いいねがすでにされているかを確認する関数
        function isLiked(productId) {
            return likes.some(item => item.id === productId);
        }
    
        // いいねを保存する関数
        function saveToLikes(product) {
            likes.push(product);
            localStorage.setItem('likes', JSON.stringify(likes));
            updateLikeIcon();
        }
    
        // いいねを削除する関数
        function removeFromLikes(productId) {
            likes = likes.filter(item => item.id !== productId);
            localStorage.setItem('likes', JSON.stringify(likes));
            updateLikeIcon();
        }
    
        // いいねアイコンの状態を切り替える関数
        function toggleLike(product) {
            const liked = isLiked(product.id);
            if (liked) {
                removeFromLikes(product.id);
                document.getElementById('like-icon').classList.remove('bxs-heart');
                document.getElementById('like-icon').classList.add('bx-heart');
            } else {
                saveToLikes(product);
                document.getElementById('like-icon').classList.remove('bx-heart');
                document.getElementById('like-icon').classList.add('bxs-heart');
            }
        }
    
        // いいねアイコンのカウントを更新する関数
        function updateLikeIcon() {
            const likeIconLink2 = document.getElementById('like-icon2');
            likeIconLink2.setAttribute('data-quantity', likes.length);
        }
    
        // 商品リストを表示する関数
        function renderProducts() {
            const productList = document.getElementById('productList');
            if (productList) {
                productList.innerHTML = products.map(product => `
                    <div class="products">
                        <a href="item.html?id=${escapeHtml(product.id)}">
                            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title.replace(/<br\s*\/?>/gi, ' '))}" class="product-img" loading="lazy" width="400" height="500" onerror="this.onerror=null;this.src='https://picsum.photos/seed/fb-'+(this.dataset.id||Date.now())+'/400/500';">
                        </a>
                        <div class="product-info">
                            <h2 class="product-title"><a href="item.html?id=${escapeHtml(product.id)}">${product.title}</a></h2>
                            <p class="product-price">¥${new Intl.NumberFormat("ja-JP").format(product.price)}</p>
                        </div>
                    </div>
                `).join("");
            }
        }
    
        // 関連商品を表示する関数
        function renderRelatedProducts(relatedProducts) {
            const relatedProductsElement = document.getElementById('relatedProducts');
            if (relatedProductsElement) {
                relatedProductsElement.innerHTML = relatedProducts.map(product => `
                    <div class="item-products">
                        <a href="item.html?id=${escapeHtml(product.id)}">
                            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title.replace(/<br\s*\/?>/gi, ' '))}" class="product-img" loading="lazy" width="400" height="500" onerror="this.onerror=null;this.src='https://picsum.photos/seed/fb-'+(this.dataset.id||Date.now())+'/400/500';">
                        </a>
                        <div class="product-info">
                            <h2 class="product-title"><a href="item.html?id=${escapeHtml(product.id)}">${product.title}</a></h2>
                            <p class="product-price">¥${new Intl.NumberFormat("ja-JP").format(product.price)}</p>
                        </div>
                    </div>
                `).join("");
            }
        }
    
        // 初期表示
        displayProductAndRelated('');
    
        // カートのページにいる場合、カートのアイテムと合計を表示
        if (window.location.pathname.includes('cart.html')) {
            renderCartItems();
            calculateCartTotal();
            toggleCheckoutButton();
        }
    
        // 商品をカートに追加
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
    
        // カートアイコンの更新
        function updateCartIcon() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            $('#cart-icon').attr('data-quantity', totalItems);
        }
    
        // カートから削除
        function removeFromCart(event) {
            const productID = parseInt(event.target.dataset.id);
            const size = cart.find((item) => item.id === productID).size;
    
            // カートからIDとサイズが一致する商品のみを削除
            cart = cart.filter((item) => item.id !== productID || item.size !== size);
    
            saveToLocalStorage();
            if (window.location.pathname.includes('cart.html')) {
                renderCartItems();
                calculateCartTotal();
            }
            updateCartIcon();
        }
    
        // 数量変更
        function changeQuantity(event){
            const productID = parseInt(event.target.dataset.id);
            const quantity = parseInt(event.target.value);
    
            if (quantity > 0) {
                const cartItem = cart.find((item) => item.id === productID);
                if (cartItem) {
                    cartItem.quantity = quantity;
                    saveToLocalStorage();
                    if (window.location.pathname.includes('cart.html')) {
                        calculateCartTotal();
                    }
                    updateCartIcon();
                }
            }
        }
    
        // ローカルストレージにカートを保存
        function saveToLocalStorage(){
            localStorage.setItem("cart", JSON.stringify(cart));
        }
    
        // カートのアイテムを表示
        function renderCartItems() {
            const cartItemsElement = document.getElementById('cartItems');
            if (!cartItemsElement) {
                console.error('Cart items element not found.');
                return;
            }

            // 空のカート表示
            if (!cart || cart.length === 0) {
                cartItemsElement.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
                return;
            }

            cartItemsElement.innerHTML = cart.map((item) => `
                <div class="cart-item">
                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(String(item.title || '').replace(/<br\s*\/?>/gi, ' '))}" loading="lazy" width="120" height="150" onerror="this.onerror=null;this.src='https://picsum.photos/seed/fb-'+(this.dataset.id||Date.now())+'/400/500';" />
                    <div class="cart-item-info">
                        <h2 class="cart-item-title">${item.title}</h2>
                        <p>Size: ${escapeHtml(item.size)}</p>
                        <input class="cart-item-quantity" type="number" min="1" value="${escapeHtml(item.quantity)}" data-id="${escapeHtml(item.id)}" aria-label="数量" />
                        <button class="remove-from-cart" data-id="${escapeHtml(item.id)}">Remove</button>
                    </div>
                    <h2 class="cart-item-price">¥${new Intl.NumberFormat("ja-JP").format(item.price)}</h2>
                </div>
            `).join("");
    
            // カートから削除するボタンにイベントリスナーを設定
            const removeButtons = document.getElementsByClassName('remove-from-cart');
            for (let i = 0; i < removeButtons.length; i++) {
                const removeButton = removeButtons[i];
                removeButton.addEventListener('click', function(event) {
                    const $this = $(this);
                    $this.closest('.cart-item').addClass('slide-out-btn'); // アイテムにアニメーションのクラスを追加
    
                    setTimeout(function() {
                        removeFromCart(event);
                    }, 500); // アニメーションの時間（500ミリ秒）
                });
            }
    
            // 数量変更の入力欄にイベントリスナーを設定
            const quantityInputs = document.querySelectorAll('.cart-item-quantity');
            quantityInputs.forEach((input) => {
                input.addEventListener("change", changeQuantity);
            });
        }
    
        // カート合計を計算
        function calculateCartTotal() {
            const cartTotalElement = document.getElementById('cartTotal');
            if (!cartTotalElement) {
                console.error('Cart total element not found.');
                return;
            }
    
            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            cartTotalElement.textContent = `合計: ￥${new Intl.NumberFormat('ja-JP').format(total)}`;
        }
    
        updateCartIcon();
        updateLikeIcon(); // いいねアイコンのカウントを初期表示
    
        window.addEventListener('storage', updateCartIcon);
        window.addEventListener('storage', updateLikeIcon);
    
        $(document).on('click', '.checkout-btn', function(event) {
            if (cart.length === 0) {
                event.preventDefault();
                alert('カートが空です。商品を追加してください。');
                return;
            }
            event.preventDefault();  // デフォルトのリンク動作を防止
            var goTo = this.getAttribute("href"); // リンク先のURLを取得
    
            $(this).addClass('fade-out-btn'); // ボタンにアニメーションのクラスを追加
    
            setTimeout(function() {
                window.location = goTo; // 指定時間後にページ遷移
            }, 500); // アニメーションの時間（500ミリ秒）
        });
    
        $(document).ready(function() {
            // 商品リンクにクリックイベントを設定
            $('body').on('click', '.products a, .item-products a', function(event) {
                event.preventDefault();  // デフォルトのリンク動作を防止
                var goTo = this.getAttribute("href"); // リンク先のURLを取得
    
                $('body').addClass('fade-out'); // bodyタグにfade-outクラスを追加
    
                setTimeout(function() {
                    window.location = goTo; // 指定時間後にページ遷移
                }, 500); // アニメーションの時間（500ミリ秒）
            });
    
            // 他のリンクにもアニメーションを適用する例
            $('.nav-link, #cart-icon-link, .logo').on('click', function(event) {
                event.preventDefault();
                var goTo = this.getAttribute("href");
                $('body').addClass('fade-out');
                setTimeout(function() {
                    window.location = goTo;
                }, 500);
            });
        });
    }