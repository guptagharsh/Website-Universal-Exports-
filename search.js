/**
 * Top-right navbar product search (supports product codes, names, finishes, and categories).
 * Requires products-data.js to be loaded beforehand.
 */
(function () {
    const STYLE_ID = 'ue-nav-search-styles';

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
            .nav-right-actions {
                display: flex;
                align-items: center;
                gap: 12px;
                position: relative;
            }
            .nav-search-box {
                position: relative;
                width: 240px;
            }
            .nav-search-input-wrap {
                position: relative;
                display: flex;
                align-items: center;
            }
            .nav-search-icon {
                position: absolute;
                left: 12px;
                width: 15px;
                height: 15px;
                color: var(--text-secondary, #666);
                pointer-events: none;
            }
            .nav-search-input {
                width: 100%;
                height: 40px;
                padding: 0 32px 0 36px;
                border: 1px solid var(--border-color, rgba(0,0,0,0.1));
                border-radius: 999px;
                background: var(--bg-base, #f9f9f9);
                color: var(--text-primary, #18181b);
                font-family: var(--font-sans, 'Inter', sans-serif);
                font-size: 13px;
                outline: none;
                transition: border-color 150ms ease, background 150ms ease, box-shadow 150ms ease;
            }
            .nav-search-input::placeholder {
                color: var(--text-secondary, #666);
            }
            .nav-search-input:focus {
                background: var(--bg-surface, #fff);
                border-color: var(--primary, #d4af37);
                box-shadow: 0 0 0 3px hsla(45, 65%, 52%, 0.16);
            }
            .nav-search-clear {
                position: absolute;
                right: 8px;
                width: 22px;
                height: 22px;
                border: none;
                border-radius: 50%;
                background: transparent;
                color: var(--text-secondary, #666);
                font-size: 15px;
                line-height: 1;
                cursor: pointer;
                display: none;
                align-items: center;
                justify-content: center;
            }
            .nav-search-clear.visible {
                display: flex;
            }
            .nav-search-clear:hover {
                color: var(--text-primary, #18181b);
                background: rgba(0, 0, 0, 0.06);
            }
            .nav-search-dropdown {
                position: absolute;
                top: calc(100% + 8px);
                right: 0;
                width: 340px;
                max-height: 400px;
                overflow-y: auto;
                background: var(--bg-surface, #fff);
                border: 1px solid var(--border-color, rgba(0,0,0,0.1));
                border-radius: 14px;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
                z-index: 1500;
                display: none;
                padding: 6px;
            }
            .nav-search-dropdown.open {
                display: block;
            }
            .nav-search-item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 9px 10px;
                border-radius: 10px;
                text-decoration: none;
                color: inherit;
                transition: background 120ms ease;
            }
            .nav-search-item:hover,
            .nav-search-item.active {
                background: var(--bg-base, #f5f5f5);
            }
            .nav-search-thumb {
                width: 44px;
                height: 44px;
                border-radius: 8px;
                object-fit: cover;
                background: #fff;
                border: 1px solid var(--border-color, rgba(0,0,0,0.08));
                flex-shrink: 0;
            }
            .nav-search-meta {
                min-width: 0;
                flex: 1;
            }
            .nav-search-title {
                font-family: var(--font-serif, 'Plus Jakarta Sans', 'Inter', sans-serif);
                font-variant-numeric: lining-nums tabular-nums;
                font-size: 13.5px;
                font-weight: 600;
                color: var(--text-primary, #18181b);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .nav-search-sub {
                font-variant-numeric: lining-nums tabular-nums;
                font-size: 11.5px;
                color: var(--text-secondary, #666);
                margin-top: 2px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .nav-search-empty {
                padding: 16px 14px;
                font-size: 13px;
                color: var(--text-secondary, #666);
                text-align: center;
            }
            .nav-search-footer {
                display: block;
                text-align: center;
                padding: 9px 10px;
                margin-top: 4px;
                border-top: 1px solid var(--border-color, rgba(0,0,0,0.08));
                font-size: 12px;
                font-weight: 600;
                color: var(--text-primary, #18181b);
                border-radius: 0 0 8px 8px;
            }
            .nav-search-footer:hover {
                background: var(--bg-base, #f5f5f5);
            }
            .nav-search-mobile-btn {
                display: none;
                background: transparent;
                border: none;
                color: var(--text-primary, #18181b);
                cursor: pointer;
                padding: 8px;
                align-items: center;
                justify-content: center;
            }
            .nav-links a {
                white-space: nowrap;
            }
            @media (max-width: 1280px) and (min-width: 993px) {
                .nav-links { gap: 18px !important; }
                .nav-search-box { width: 195px; }
            }
            @media (max-width: 992px) {
                .nav-search-mobile-btn { display: inline-flex; }
                .nav-search-box {
                    display: none;
                    position: fixed;
                    top: 76px;
                    left: 5%;
                    right: 5%;
                    width: auto;
                    z-index: 1400;
                }
                .nav-search-box.mobile-open {
                    display: block;
                }
                .nav-search-input {
                    height: 44px;
                    background: var(--bg-surface, #fff);
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
                }
                .nav-search-dropdown {
                    width: 100%;
                    left: 0;
                    right: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function normalize(str) {
        return String(str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    }

    function searchCatalog(rawQuery) {
        const products = [
            ...(window.DOOR_PRODUCTS || []),
            ...(window.CABINET_PRODUCTS || []),
            ...(window.GENERAL_PRODUCTS || [])
        ];
        const subcategories = [
            ...(window.DOOR_SUBCATEGORIES || []),
            ...(window.CABINET_SUBCATEGORIES || []),
            ...(window.GENERAL_SUBCATEGORIES || [])
        ];
        const finishNames = window.FINISH_NAMES || {};

        const q = rawQuery.trim().toLowerCase();
        const qNorm = normalize(rawQuery);
        if (!q) return [];

        const catMap = {};
        subcategories.forEach(c => { catMap[c.id] = c.name; });

        const scored = [];
        for (const p of products) {
            const codeLower = p.code.toLowerCase();
            const idLower = p.id.toLowerCase();
            const nameLower = p.name.toLowerCase();
            const codeNorm = normalize(p.code);
            const idNorm = normalize(p.id);
            const catName = catMap[p.category] || 'Door Hardware';
            const catLower = catName.toLowerCase();

            const finishText = p.finishes
                .map(f => f + ' ' + (finishNames[f] || ''))
                .join(' ')
                .toLowerCase();

            let score = 0;
            if (codeLower === q || idLower === q || (qNorm && (codeNorm === qNorm || idNorm === qNorm))) {
                score = 100;
            } else if (codeLower.startsWith(q) || idLower.startsWith(q) || (qNorm && (codeNorm.startsWith(qNorm) || idNorm.startsWith(qNorm)))) {
                score = 80;
            } else if (codeLower.includes(q) || idLower.includes(q) || (qNorm && (codeNorm.includes(qNorm) || idNorm.includes(qNorm)))) {
                score = 60;
            } else if (nameLower.includes(q)) {
                score = 45;
            } else if (catLower.includes(q)) {
                score = 30;
            } else if (finishText.includes(q)) {
                score = 20;
            }

            if (score > 0) {
                scored.push({ product: p, catName, score });
            }
        }

        scored.sort((a, b) => b.score - a.score);
        return scored;
    }

    window.searchDoorProducts = searchCatalog;

    document.addEventListener('DOMContentLoaded', () => {
        if (!window.DOOR_PRODUCTS) return;
        injectStyles();

        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        const hamburger = navbar.querySelector('.hamburger');
        const rightContainer = hamburger ? hamburger.parentElement : navbar.lastElementChild;
        if (!rightContainer) return;

        rightContainer.classList.add('nav-right-actions');

        const searchBox = document.createElement('div');
        searchBox.className = 'nav-search-box';
        searchBox.setAttribute('role', 'search');

        const inputWrap = document.createElement('div');
        inputWrap.className = 'nav-search-input-wrap';

        const iconSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        iconSvg.setAttribute('viewBox', '0 0 24 24');
        iconSvg.setAttribute('fill', 'none');
        iconSvg.setAttribute('stroke', 'currentColor');
        iconSvg.setAttribute('stroke-width', '2');
        iconSvg.setAttribute('stroke-linecap', 'round');
        iconSvg.setAttribute('stroke-linejoin', 'round');
        iconSvg.classList.add('nav-search-icon');
        iconSvg.innerHTML = '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>';

        const input = document.createElement('input');
        input.type = 'search';
        input.className = 'nav-search-input';
        input.placeholder = 'Search Product';
        input.setAttribute('aria-label', 'Search products by code or name');
        input.autocomplete = 'off';

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'nav-search-clear';
        clearBtn.setAttribute('aria-label', 'Clear search');
        clearBtn.textContent = '×';

        const dropdown = document.createElement('div');
        dropdown.className = 'nav-search-dropdown';

        inputWrap.appendChild(iconSvg);
        inputWrap.appendChild(input);
        inputWrap.appendChild(clearBtn);
        searchBox.appendChild(inputWrap);
        searchBox.appendChild(dropdown);

        const mobileToggle = document.createElement('button');
        mobileToggle.type = 'button';
        mobileToggle.className = 'nav-search-mobile-btn';
        mobileToggle.setAttribute('aria-label', 'Search products');
        mobileToggle.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';

        if (hamburger) {
            rightContainer.insertBefore(searchBox, hamburger);
            rightContainer.insertBefore(mobileToggle, hamburger);
        } else {
            rightContainer.appendChild(searchBox);
            rightContainer.appendChild(mobileToggle);
        }

        let activeIndex = -1;
        let currentMatches = [];

        function closeDropdown() {
            dropdown.classList.remove('open');
            activeIndex = -1;
        }

        function renderResults(query) {
            dropdown.textContent = '';
            activeIndex = -1;
            const trimmed = query.trim();
            clearBtn.classList.toggle('visible', trimmed.length > 0);

            if (!trimmed) {
                currentMatches = [];
                closeDropdown();
                return;
            }

            currentMatches = searchCatalog(trimmed);
            if (!currentMatches.length) {
                const empty = document.createElement('div');
                empty.className = 'nav-search-empty';
                empty.textContent = 'No products found for "' + trimmed + '"';
                dropdown.appendChild(empty);
                dropdown.classList.add('open');
                return;
            }

            const visible = currentMatches.slice(0, 7);
            visible.forEach(({ product, catName }) => {
                const finish = product.defaultFinish || product.finishes[0];
                const link = document.createElement('a');
                link.className = 'nav-search-item';
                link.href = 'product.html?id=' + encodeURIComponent(product.id);

                const img = document.createElement('img');
                img.className = 'nav-search-thumb';
                img.src = window.getProductImage(product, finish);
                img.alt = product.name;

                const meta = document.createElement('div');
                meta.className = 'nav-search-meta';

                const title = document.createElement('div');
                title.className = 'nav-search-title';
                title.textContent = product.name;

                const sub = document.createElement('div');
                sub.className = 'nav-search-sub';
                sub.textContent = product.code + ' · ' + catName + ' · ' + product.finishes.length + ' Finishes';

                meta.appendChild(title);
                meta.appendChild(sub);
                link.appendChild(img);
                link.appendChild(meta);
                dropdown.appendChild(link);
            });

            if (currentMatches.length > 1) {
                const viewAll = document.createElement('a');
                viewAll.className = 'nav-search-footer';
                viewAll.href = 'door-hardware.html?q=' + encodeURIComponent(trimmed);
                viewAll.textContent = 'View all ' + currentMatches.length + ' matching products →';
                dropdown.appendChild(viewAll);
            }

            dropdown.classList.add('open');
        }

        function updateActiveHighlight() {
            const items = dropdown.querySelectorAll('.nav-search-item');
            items.forEach((el, idx) => el.classList.toggle('active', idx === activeIndex));
        }

        input.addEventListener('input', () => renderResults(input.value));
        input.addEventListener('focus', () => {
            if (input.value.trim()) renderResults(input.value);
        });

        clearBtn.addEventListener('click', () => {
            input.value = '';
            renderResults('');
            input.focus();
        });

        input.addEventListener('keydown', (e) => {
            const items = dropdown.querySelectorAll('.nav-search-item');
            if (e.key === 'ArrowDown' && items.length) {
                e.preventDefault();
                activeIndex = (activeIndex + 1) % items.length;
                updateActiveHighlight();
            } else if (e.key === 'ArrowUp' && items.length) {
                e.preventDefault();
                activeIndex = (activeIndex - 1 + items.length) % items.length;
                updateActiveHighlight();
            } else if (e.key === 'Escape') {
                closeDropdown();
                searchBox.classList.remove('mobile-open');
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (activeIndex >= 0 && items[activeIndex]) {
                    window.location.href = items[activeIndex].href;
                    return;
                }
                const trimmed = input.value.trim();
                if (!trimmed) return;
                const matches = searchCatalog(trimmed);
                if (!matches.length) return;
                if (matches.length === 1 || matches[0].score === 100) {
                    window.location.href = 'product.html?id=' + encodeURIComponent(matches[0].product.id);
                } else {
                    window.location.href = 'door-hardware.html?q=' + encodeURIComponent(trimmed);
                }
            }
        });

        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = searchBox.classList.toggle('mobile-open');
            if (isOpen) input.focus();
            else closeDropdown();
        });

        document.addEventListener('click', (e) => {
            if (!searchBox.contains(e.target) && !mobileToggle.contains(e.target)) {
                closeDropdown();
                searchBox.classList.remove('mobile-open');
            }
        });
    });
})();
