/**
 * Shared category & product grid renderer for door-hardware.html, cabinet-hardware.html, and general-hardware.html.
 * Expects window.CATALOG_SECTION to be 'door', 'cabinet', or 'general'.
 */
document.addEventListener('DOMContentLoaded', () => {
    const SECTIONS = {
        door: {
            title: 'Door Hardware',
            pageFile: 'door-hardware.html',
            collectionLabel: 'Door Hardware Collection',
            subcategories: window.DOOR_SUBCATEGORIES || [],
            products: window.DOOR_PRODUCTS || [],
            noun: 'door hardware'
        },
        cabinet: {
            title: 'Cabinet Hardware',
            pageFile: 'cabinet-hardware.html',
            collectionLabel: 'Cabinet Hardware Collection',
            subcategories: window.CABINET_SUBCATEGORIES || [],
            products: window.CABINET_PRODUCTS || [],
            noun: 'cabinet hardware'
        },
        general: {
            title: 'General Hardware',
            pageFile: 'general-hardware.html',
            collectionLabel: 'General Hardware Collection',
            subcategories: window.GENERAL_SUBCATEGORIES || [],
            products: window.GENERAL_PRODUCTS || [],
            noun: 'general hardware'
        }
    };
    const CONFIG = SECTIONS[window.CATALOG_SECTION] || SECTIONS.door;

    const grid = document.getElementById('productsGrid');
    const emptyStateContainer = document.getElementById('emptyStateContainer');
    const breadcrumb = document.getElementById('breadcrumb');
    const heroTitle = document.getElementById('heroTitle');
    const subtitle = document.getElementById('heroSubtitle');
    const heroBackWrap = document.getElementById('heroBackWrap');

    const params = new URLSearchParams(window.location.search);
    const searchQuery = (params.get('q') || '').trim();
    const categoryId = params.get('category');
    const activeCategory = CONFIG.subcategories.find(c => c.id === categoryId) || null;

    function setBreadcrumb(parts) {
        breadcrumb.textContent = '';
        parts.forEach((part, idx) => {
            if (idx > 0) breadcrumb.appendChild(document.createTextNode(' \u00A0/\u00A0 '));
            if (part.href) {
                const a = document.createElement('a');
                a.href = part.href;
                a.textContent = part.text;
                breadcrumb.appendChild(a);
            } else {
                const span = document.createElement('span');
                span.textContent = part.text;
                breadcrumb.appendChild(span);
            }
        });
    }

    function createCard(titleText, subtitleText, buttonText, href, imageSrc, imageAlt, fallbackTitle) {
        const article = document.createElement('article');
        article.className = 'product-card';

        const imgWrapper = document.createElement('div');
        imgWrapper.className = 'product-image-wrapper';

        const imgLink = document.createElement('a');
        imgLink.href = href;

        if (imageSrc) {
            const img = document.createElement('img');
            img.className = 'product-main-image';
            img.src = imageSrc;
            img.alt = imageAlt;
            img.loading = 'lazy';
            imgLink.appendChild(img);
        } else {
            const placeholder = document.createElement('div');
            placeholder.className = 'category-placeholder';

            const badge = document.createElement('div');
            badge.className = 'category-placeholder-badge';
            badge.textContent = fallbackTitle;

            const label = document.createElement('div');
            label.className = 'category-placeholder-label';
            label.textContent = CONFIG.collectionLabel;

            placeholder.appendChild(badge);
            placeholder.appendChild(label);
            imgLink.appendChild(placeholder);
        }

        imgWrapper.appendChild(imgLink);

        const info = document.createElement('div');
        info.className = 'product-info';

        const title = document.createElement('h3');
        title.className = 'product-name';
        title.textContent = titleText;

        const code = document.createElement('p');
        code.className = 'product-code';
        code.textContent = subtitleText;

        const detailsBtn = document.createElement('a');
        detailsBtn.className = 'view-details-btn';
        detailsBtn.href = href;
        detailsBtn.textContent = buttonText;

        info.appendChild(title);
        info.appendChild(code);
        info.appendChild(detailsBtn);

        article.appendChild(imgWrapper);
        article.appendChild(info);
        return article;
    }

    function renderProductCards(list) {
        list.forEach((product) => {
            const defaultFinish = product.defaultFinish || product.finishes[0];
            const detailUrl = 'product.html?id=' + encodeURIComponent(product.id);
            const card = createCard(
                product.name,
                product.code,
                'View Details →',
                detailUrl,
                window.getProductImage(product, defaultFinish),
                product.name + ' — ' + defaultFinish,
                product.name
            );
            card.dataset.product = product.id;
            grid.appendChild(card);
        });
    }

    function renderEmptyState(headingText, messageText) {
        grid.style.display = 'none';
        const emptyBox = document.createElement('div');
        emptyBox.className = 'empty-state';

        const heading = document.createElement('h2');
        heading.textContent = headingText;

        const msg = document.createElement('p');
        msg.textContent = messageText;

        const backBtn = document.createElement('a');
        backBtn.className = 'view-details-btn';
        backBtn.href = CONFIG.pageFile;
        backBtn.textContent = '← Back to ' + CONFIG.title;

        emptyBox.appendChild(heading);
        emptyBox.appendChild(msg);
        emptyBox.appendChild(backBtn);
        emptyStateContainer.appendChild(emptyBox);
    }

    if (searchQuery) {
        const matches = (window.searchDoorProducts ? window.searchDoorProducts(searchQuery) : [])
            .map(item => item.product);
        document.title = 'Search: ' + searchQuery + ' — ' + CONFIG.title + ' — Universal Exports';
        heroTitle.textContent = 'Search Results';
        heroBackWrap.style.display = 'block';
        setBreadcrumb([
            { text: 'Home', href: 'index.html' },
            { text: CONFIG.title, href: CONFIG.pageFile },
            { text: 'Search' }
        ]);

        if (matches.length > 0) {
            subtitle.textContent = matches.length + ' matching ' + (matches.length === 1 ? 'product' : 'products') + ' found for "' + searchQuery + '".';
            renderProductCards(matches);
        } else {
            subtitle.textContent = 'No products matched "' + searchQuery + '".';
            renderEmptyState('No Matching Products', 'Try searching another product code such as MH-1002, MH-1028, or MH-1034.');
        }
    } else if (activeCategory) {
        const categoryProducts = CONFIG.products.filter(p => p.category === activeCategory.id);
        document.title = activeCategory.name + ' — ' + CONFIG.title + ' — Universal Exports';
        heroTitle.textContent = activeCategory.name;
        heroBackWrap.style.display = 'block';
        setBreadcrumb([
            { text: 'Home', href: 'index.html' },
            { text: CONFIG.title, href: CONFIG.pageFile },
            { text: activeCategory.name }
        ]);

        if (categoryProducts.length > 0) {
            subtitle.textContent = categoryProducts.length + ' products, each available across curated architectural finishes. Select any product to view all finishes.';
            renderProductCards(categoryProducts);
        } else {
            subtitle.textContent = activeCategory.description;
            renderEmptyState(activeCategory.name, 'Products for this collection are coming soon.');
        }
    } else {
        document.title = CONFIG.title + ' — Universal Exports';
        heroTitle.textContent = CONFIG.title;
        const count = CONFIG.subcategories.length;
        subtitle.textContent = 'Explore our ' + count + ' architectural ' + CONFIG.noun + (count === 1 ? ' collection.' : ' collections.');
        setBreadcrumb([
            { text: 'Home', href: 'index.html' },
            { text: CONFIG.title }
        ]);

        CONFIG.subcategories.forEach((cat) => {
            const count = CONFIG.products.filter(p => p.category === cat.id).length;
            const countLabel = count > 0
                ? count + (count === 1 ? ' Product' : ' Products')
                : 'Coming Soon';
            const btnLabel = count > 0 ? 'View Products →' : 'Explore Collection →';
            const catUrl = CONFIG.pageFile + '?category=' + encodeURIComponent(cat.id);

            const card = createCard(cat.name, countLabel, btnLabel, catUrl, cat.image, cat.name, cat.name);
            card.dataset.category = cat.id;
            grid.appendChild(card);
        });
    }

    // Scroll animations
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.transitionDelay = ((index % 3) * 0.12) + 's';
    });
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    cards.forEach(card => observer.observe(card));

    // Scroll-to-top
    const scrollTopBtn = document.getElementById('scrollToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) scrollTopBtn.classList.add('is-visible');
        else scrollTopBtn.classList.remove('is-visible');
    });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Mobile menu
    const hamburger = document.querySelector('.hamburger');
    const closeMenu = document.querySelector('.close-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    if (hamburger && closeMenu && mobileMenu) {
        hamburger.addEventListener('click', () => mobileMenu.classList.add('is-open'));
        closeMenu.addEventListener('click', () => mobileMenu.classList.remove('is-open'));
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.remove('is-open'));
        });
    }
});
