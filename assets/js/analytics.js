/* Google Analytics for marisolbusiness.com (page visits + product clicks) */
(function () {
    var ID = 'G-KPVYLZVJWT';
    if (!/(^|\.)marisolbusiness\.com$/.test(location.hostname)) return;   // don't count previews

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

    // Which product buttons people click
    document.addEventListener('click', function (e) {
        var btn = e.target.closest && e.target.closest('.product-cta');
        if (!btn) return;
        var card = btn.closest('.product-card');
        var title = card && card.querySelector('.product-card-title');
        if (!title) return;
        window.gtag('event', 'product_click', {
            product_name: title.textContent.trim().slice(0, 100),
            button_text: btn.textContent.trim().slice(0, 100),
            transport_type: 'beacon'
        });
    }, true);
})();
