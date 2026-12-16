window.FilterUI = (function () {
  function iconSvg(name) {
    var paths = {
      search: '<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" fill="none"/><line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      bag: '<path d="M6 7h12l1 13H5L6 7z" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.8" fill="none"/>',
      heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" stroke="currentColor" stroke-width="1.8" fill="none"/>',
      heartSolid: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/>',
      user: '<circle cx="12" cy="8" r="3.6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
      pin: '<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="11" r="2.2" fill="currentColor"/>',
      menu: '<line x1="4" y1="7" x2="20" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="4" y1="17" x2="15" y2="17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      bolt: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" fill="currentColor"/>',
      shield: '<path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" stroke="currentColor" stroke-width="1.8" fill="none"/><polyline points="9 12 11 14 15.5 9.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
      truck: '<rect x="2" y="6" width="13" height="10" rx="1.5" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M15 9h4l3 3v4h-7V9z" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="6.5" cy="17.5" r="1.8" fill="currentColor"/><circle cx="18.5" cy="17.5" r="1.8" fill="currentColor"/>',
      refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/><polyline points="20 6 20 11 15 11" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
      gift: '<rect x="3" y="8" width="18" height="4" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M5 12v8h14v-8M12 8v12" stroke="currentColor" stroke-width="1.8" fill="none"/>',
      eye: '<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>',
      login: '<path d="M10 17l5-5-5-5" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 12H3" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/><path d="M13 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
      drop: '<path d="M12 3s6 6.7 6 11a6 6 0 1 1-12 0c0-4.3 6-11 6-11z" stroke="currentColor" stroke-width="1.8" fill="none"/>',
      sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/>'
    };
    return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' + (paths[name] || '') + '</svg>';
  }

  function mountShell(activePage) {
    var headerHost = document.getElementById('siteHeaderHost');
    var footerHost = document.getElementById('siteFooterHost');

    var curUser = FilterStore.getCurrentUser();
    var shortUserName = curUser ? curUser.fullName.split(' ').slice(-2).join(' ') : '';
    var topAuthHtml = curUser
      ? ('<a href="tai-khoan.html" style="font-weight:600;">Xin chào, ' + shortUserName + '</a>')
      : ('<a href="dang-ky.html" style="font-weight:600;">Đăng ký</a>');

    var headerAuthPillsHtml = curUser
      ? ('<a href="tai-khoan.html" class="header-pill">' +
           '<span class="header-pill__icon">' + iconSvg('user') + '</span>' +
           '<span>' + shortUserName + '</span>' +
         '</a>' +
         '<a href="dang-nhap.html" onclick="event.preventDefault();FilterStore.logoutUser();window.location.href=\'dang-nhap.html\';" class="header-pill">' +
           '<span class="header-pill__icon">' + iconSvg('login') + '</span>' +
           '<span>Đăng xuất</span>' +
         '</a>')
      : ('<a href="dang-ky.html" class="header-pill">' +
           '<span class="header-pill__icon">' + iconSvg('user') + '</span>' +
           '<span>Đăng ký</span>' +
         '</a>' +
         '<a href="dang-nhap.html" class="header-pill">' +
           '<span class="header-pill__icon">' + iconSvg('login') + '</span>' +
           '<span>Đăng nhập</span>' +
         '</a>');

    if (headerHost) {
      headerHost.innerHTML =
        '<div class="top-strip">' +
          '<div class="container top-strip__inner">' +
            '<div class="top-strip__left">' +
              '<span>Cam kết chính hãng đền bù 200%</span>' +
            '</div>' +
            '<div class="top-strip__right">' +
              topAuthHtml +
            '</div>' +
          '</div>' +
        '</div>' +
        '<header class="site-header ' + (activePage === 'home' ? 'site-header--hero-merged' : '') + '">' +
          '<div class="container header-main">' +
            '<div class="header-main__grid">' +
              '<a href="index.html" class="brand-logo" aria-label="Filter Beauty Trang chủ">' +
                '<img src="assets/images/logo-filter-f.svg" alt="Filter" class="brand-logo__img">' +
                '<div class="brand-logo__text">' +
                  '<span class="brand-logo__name">FILTER</span>' +
                  '<span class="brand-logo__tagline">BEAUTY &amp; DERMA<br>CLINIC</span>' +
                '</div>' +
              '</a>' +
              '<div class="header-search-wrap">' +
                '<form class="header-search" id="globalSearchForm" action="danh-muc.html" method="get">' +
                  '<select name="cat" class="header-search__cat" id="globalSearchCat" aria-label="Chọn danh mục">' +
                    '<option value="">Tất cả mỹ phẩm</option>' +
                    '<option value="serum">Serum &amp; Tinh chất</option>' +
                    '<option value="nuoc-hoa-hong">Nước hoa hồng</option>' +
                    '<option value="sua-rua-mat">Sữa rửa mặt</option>' +
                    '<option value="tay-da-chet">Tẩy da chết</option>' +
                    '<option value="mat-na">Mặt nạ dưỡng da</option>' +
                    '<option value="do-dung-lam-dep">Đồ dùng làm đẹp</option>' +
                  '</select>' +
                  '<input type="search" name="q" id="globalSearchInput" class="header-search__input" autocomplete="off" placeholder="Tìm serum Dưỡng Ẩm, Niacinamide...">' +
                  '<button type="submit" class="header-search__btn">' + iconSvg('search') + '<span>Tìm kiếm</span></button>' +
                '</form>' +
                '<div class="search-suggest" id="globalSearchSuggest"></div>' +
                '<nav class="hot-keywords" aria-label="Xu hướng và danh mục nhanh">' +
                  '<a href="khuyen-mai.html" class="hot-kw-lead">Xu hướng</a>' +
                  '<a href="danh-muc.html?cat=serum">Serum Hoạt Chất</a>' +
                  '<a href="danh-muc.html?cat=nuoc-hoa-hong">Nước Hoa Hồng</a>' +
                  '<a href="danh-muc.html?q=Chống+Nắng">Kem Dưỡng Chống Nắng</a>' +
                  '<a href="danh-muc.html?cat=sua-rua-mat">Làm Sạch</a>' +
                  '<a href="danh-muc.html?cat=mat-na">Mặt Nạ &amp; Tẩy Tế Bào Chết</a>' +
                  '<a href="danh-muc.html?cat=do-dung-lam-dep">Thiết Bị</a>' +
                  '<a href="thuong-hieu.html">Thương Hiệu</a>' +
                  '<a href="cam-nang.html">Cẩm Nang</a>' +
                  '<a href="he-thong-cua-hang.html">Cửa Hàng</a>' +
                '</nav>' +
              '</div>' +
              '<div class="header-actions">' +
                headerAuthPillsHtml +
                '<a href="tai-khoan.html#wishTab" class="header-pill header-pill--icon" aria-label="Sản phẩm yêu thích">' +
                  '<span class="header-pill__icon">' + iconSvg('heart') + '</span>' +
                  '<span class="header-badge" data-wish-count>0</span>' +
                '</a>' +
                '<button type="button" class="header-pill header-pill--cart" onclick="FilterStore.openDrawer()" aria-label="Mở giỏ hàng">' +
                  '<span class="header-pill__icon">' + iconSvg('bag') + '</span>' +
                  '<span class="header-action__label"><span class="header-action__sub">Giỏ hàng</span><span class="header-action__main tabular" data-cart-subtotal>0₫</span></span>' +
                  '<span class="header-badge" data-cart-count>0</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</header>';
    }

    if (footerHost) {
      footerHost.innerHTML =
        '<footer class="site-footer">' +
          '<div class="footer-newsletter">' +
            '<div class="container footer-newsletter__inner">' +
              '<div>' +
                '<h3 style="color:#FFFFFF;font-size:1.15rem;margin-bottom:3px;">Đăng ký Bản tin Làm đẹp Filter Purple Club</h3>' +
                '<p style="margin:0;font-size:0.84rem;color:var(--ink-lavender-soft);">Nhận ngay Voucher giảm 50.000₫ cho đơn đầu tiên &amp; lịch Flash Deal mỹ phẩm chính hãng mỗi tuần.</p>' +
              '</div>' +
              '<form onsubmit="event.preventDefault();FilterStore.saveVoucher(\'TIMXINH70\');this.reset();" style="display:flex;gap:8px;flex-wrap:wrap;">' +
                '<input type="email" required placeholder="Nhập email nhận mã ưu đãi..." class="form-control" style="min-width:260px;">' +
                '<button type="submit" class="btn btn--gold">Nhận Mã 70K</button>' +
              '</form>' +
            '</div>' +
          '</div>' +
          '<div class="container footer-grid">' +
            '<div class="footer-col">' +
              '<div class="brand-logo" style="margin-bottom:12px;">' +
                '<div class="brand-logo__monogram"><span>F</span></div>' +
                '<div class="brand-logo__text"><span class="brand-logo__name">FILTER</span><span class="brand-logo__tagline">Beauty &amp; Derma Clinic</span></div>' +
              '</div>' +
              '<p style="font-size:0.84rem;color:var(--ink-lavender-soft);">Hệ thống bán lẻ mỹ phẩm chính hãng, dược mỹ phẩm &amp; thiết bị chăm sóc da chuyên sâu. Cam kết 100% sản phẩm có đầy đủ tem phụ tiếng Việt và hóa đơn VAT.</p>' +
              '<p style="font-size:0.83rem;margin:0;"><strong style="color:#FFFFFF;">Tổng đài tư vấn da liễu:</strong> 1800 6879 (08:00 – 22:00)</p>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Danh mục chủ lực</h4>' +
              '<ul>' +
                '<li><a href="danh-muc.html?cat=serum">Serum &amp; Huyết thanh đặc trị</a></li>' +
                '<li><a href="danh-muc.html?cat=nuoc-hoa-hong">Nước hoa hồng &amp; Toner Pad</a></li>' +
                '<li><a href="danh-muc.html?cat=sua-rua-mat">Sữa rửa mặt &amp; Dầu tẩy trang</a></li>' +
                '<li><a href="danh-muc.html?cat=tay-da-chet">Tẩy da chết mặt &amp; toàn thân</a></li>' +
                '<li><a href="danh-muc.html?cat=mat-na">Mặt nạ ngủ &amp; Mặt nạ sinh học</a></li>' +
                '<li><a href="danh-muc.html?cat=do-dung-lam-dep">Máy nâng cơ &amp; Đồ dùng làm đẹp</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Hỗ trợ khách hàng</h4>' +
              '<ul>' +
                '<li><a href="khuyen-mai.html">Chính sách Giao nhanh NowFree 2H</a></li>' +
                '<li><a href="tai-khoan.html#ordersTab">Hướng dẫn tra cứu hành trình đơn</a></li>' +
                '<li><a href="he-thong-cua-hang.html">Đặt lịch soi da AI 8 chỉ số miễn phí</a></li>' +
                '<li><a href="thuong-hieu.html">Chính sách bảo hành thiết bị 12 tháng</a></li>' +
                '<li><a href="gio-hang.html">Đổi trả miễn phí trong 14 ngày</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Thanh toán &amp; Chứng nhận</h4>' +
              '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">' +
                '<span class="top-strip__pill">VietQR Tím</span>' +
                '<span class="top-strip__pill">COD 2H</span>' +
                '<span class="top-strip__pill">MoMo / VNPay</span>' +
                '<span class="top-strip__pill">Visa / Master</span>' +
              '</div>' +
              '<p style="font-size:0.8rem;color:var(--ink-lavender-soft);">CÔNG TY CỔ PHẦN MỸ PHẨM &amp; DA LIỄU FILTER VIỆT NAM<br>Trụ sở Flagship: 218 Nguyễn Trãi, P. Bến Thành, Quận 1, TP.HCM</p>' +
            '</div>' +
          '</div>' +
          '<div class="container footer-bottom">' +
            '<span>© 2026 FILTER BEAUTY &amp; DERMA CLINIC. Bản quyền thương hiệu mỹ phẩm sắc tím chính hãng.</span>' +
            '<span>Chuẩn mực chất lượng • Minh bạch thành phần • Tận tâm làn da Việt</span>' +
          '</div>' +
        '</footer>';
    }

    ensureOverlays();
    bindInstantSearch();
    FilterStore.refreshBadges();
    initCountdowns();
  }

  function ensureOverlays() {
    if (!document.getElementById('cartDrawerPanel')) {
      var bagLotusSvg =
        '<svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">' +
          '<path d="M6.5 8.5h15l1.3 15.5a1.5 1.5 0 0 1-1.5 1.6H6.7a1.5 1.5 0 0 1-1.5-1.6L6.5 8.5z" stroke="#FFFFFF" stroke-width="1.9" stroke-linejoin="round"/>' +
          '<path d="M10 8.5V6.6a4 4 0 0 1 8 0v1.9" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round"/>' +
          '<path d="M14 13.2c1.2 1.5 1.4 3.3 0 4.9-1.4-1.6-1.2-3.4 0-4.9z" fill="#FFFFFF"/>' +
          '<path d="M14 18.1c1.8-.3 3.2-1.4 3.6-3-1.6-.2-2.9.8-3.6 3zm0 0c-1.8-.3-3.2-1.4-3.6-3 1.6-.2 2.9.8 3.6 3z" fill="#FFFFFF" opacity="0.88"/>' +
        '</svg>';
      var wrap = document.createElement('div');
      wrap.innerHTML =
        '<div class="drawer-backdrop" id="cartDrawerBackdrop" onclick="FilterStore.closeDrawer()"></div>' +
        '<aside class="cart-drawer" id="cartDrawerPanel" aria-label="Giỏ hàng nhanh">' +
          '<div class="cart-drawer__head">' +
            '<div class="cart-drawer__brand">' + bagLotusSvg + '<strong>Giỏ Hàng Filter Beauty</strong></div>' +
            '<button type="button" class="cart-drawer__close" onclick="FilterStore.closeDrawer()">Đóng ✕</button>' +
          '</div>' +
          '<div class="cart-drawer__body" id="cartDrawerBody"></div>' +
          '<div class="cart-drawer__foot" id="cartDrawerFoot"></div>' +
        '</aside>' +
        '<div class="modal-backdrop" id="quickModalBackdrop" onclick="FilterUI.closeQuickView()"></div>' +
        '<div class="modal-dialog" id="quickModalDialog" role="dialog" aria-modal="true"></div>';
      document.body.appendChild(wrap);
    }
  }

  function bindInstantSearch() {
    var input = document.getElementById('globalSearchInput');
    var box = document.getElementById('globalSearchSuggest');
    var catSel = document.getElementById('globalSearchCat');
    if (!input || !box) return;

    function updateSuggest() {
      var q = input.value.trim().toLowerCase();
      var cat = catSel ? catSel.value : '';
      if (q.length < 1) {
        box.classList.remove('is-open');
        return;
      }
      var list = (window.FILTER_DATA && window.FILTER_DATA.products) || [];
      var matches = list.filter(function (p) {
        if (cat && p.category !== cat) return false;
        var hay = (p.name + ' ' + p.brandName + ' ' + p.categoryName + ' ' + p.ingredients).toLowerCase();
        return hay.indexOf(q) >= 0;
      }).slice(0, 5);

      if (!matches.length) {
        box.innerHTML = '<div style="padding:14px;font-size:0.85rem;color:var(--ink-secondary);">Không tìm thấy sản phẩm khớp "' + input.value + '". Nhấn Enter để xem toàn bộ danh mục.</div>';
        box.classList.add('is-open');
        return;
      }

      var html = '<div class="search-suggest__head"><span>Gợi ý mỹ phẩm chính hãng</span><span>' + matches.length + ' kết quả nhanh</span></div>';
      for (var i = 0; i < matches.length; i++) {
        var m = matches[i];
        html +=
          '<a class="search-suggest__item" href="san-pham.html?slug=' + m.slug + '">' +
            '<img class="search-suggest__thumb" src="' + m.image + '" alt="">' +
            '<div class="search-suggest__meta">' +
              '<div style="font-size:0.69rem;font-weight:800;color:var(--purple-700);">' + m.brandName + '</div>' +
              '<div class="search-suggest__title">' + m.name + '</div>' +
            '</div>' +
            '<div class="search-suggest__price tabular">' + FilterStore.formatVnd(m.price) + '</div>' +
          '</a>';
      }
      box.innerHTML = html;
      box.classList.add('is-open');
    }

    input.addEventListener('input', updateSuggest);
    input.addEventListener('focus', updateSuggest);
    document.addEventListener('click', function (e) {
      if (!box.contains(e.target) && e.target !== input) {
        box.classList.remove('is-open');
      }
    });
  }

  function renderProductCard(p, showFlashProgress) {
    var disc = FilterStore.discountPercent(p.price, p.oldPrice);
    var wished = FilterStore.getWish().indexOf(p.id) >= 0;
    var progressHtml = '';
    if (showFlashProgress) {
      var pct = p.soldPercent || 80;
      progressHtml =
        '<div class="flash-progress ' + (pct >= 55 ? 'flash-progress--high' : '') + '">' +
          '<span class="flash-progress__bar" style="width:' + pct + '%"></span>' +
          '<span class="flash-progress__text">Đã bán ' + pct + '% • Sắp cháy hàng</span>' +
        '</div>';
    }

    return (
      '<article class="product-card" data-product-id="' + p.id + '">' +
        '<div class="product-card__media">' +
          (disc > 0 ? '<span class="product-card__discount">−' + disc + '%</span>' : '') +
          '<button type="button" class="product-card__wish ' + (wished ? 'is-active' : '') + '" onclick="FilterUI.handleWishClick(this,\'' + p.id + '\')" aria-label="Yêu thích">' +
            (wished ? iconSvg('heartSolid') : iconSvg('heart')) +
          '</button>' +
          '<a href="san-pham.html?slug=' + p.slug + '">' +
            '<img class="product-card__img" src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
          '</a>' +
          '<div class="product-card__badges-bottom">' +
            (p.nowFree ? '<span class="badge-nowfree">NOWFREE 2H</span>' : '<span></span>') +
            (p.gift ? '<span class="badge-gift">' + p.gift + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="product-card__body">' +
          '<div class="product-card__price-row">' +
            '<span class="product-card__price">' + FilterStore.formatVnd(p.price) + '</span>' +
            (p.oldPrice > p.price ? '<span class="product-card__old-price">' + FilterStore.formatVnd(p.oldPrice) + '</span>' : '') +
          '</div>' +
          '<a href="danh-muc.html?brand=' + p.brandId + '" class="product-card__brand">' + p.brandName + '</a>' +
          '<a href="san-pham.html?slug=' + p.slug + '" class="product-card__title">' + p.name + '</a>' +
          '<div class="product-card__meta">' +
            '<span class="rating-pill">★ ' + p.rating.toFixed(1) + ' <span style="color:var(--ink-muted);font-weight:500;">(' + p.reviewsCount + ')</span></span>' +
            '<span>Đã bán ' + p.soldText + '</span>' +
          '</div>' +
          progressHtml +
          '<div class="product-card__actions">' +
            '<button type="button" class="btn-cart-add" onclick="FilterStore.addToCart(\'' + p.id + '\',0,1)">+ Giỏ hàng</button>' +
            '<button type="button" class="btn-cart-add" onclick="FilterUI.openQuickView(\'' + p.id + '\')" title="Xem nhanh">' + iconSvg('eye') + '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function handleWishClick(btn, productId) {
    var active = FilterStore.toggleWish(productId);
    btn.classList.toggle('is-active', active);
    btn.innerHTML = active ? iconSvg('heartSolid') : iconSvg('heart');
  }

  function renderVoucherTicket(v) {
    var saved = FilterStore.getSavedVouchers().indexOf(v.code) >= 0;
    return (
      '<div class="voucher-ticket">' +
        '<div class="voucher-ticket__stub">' +
          '<span class="voucher-ticket__amount">' + v.amountLabel + '</span>' +
          '<span class="voucher-ticket__type">' + v.typeLabel + '</span>' +
        '</div>' +
        '<div class="voucher-ticket__body">' +
          '<div>' +
            '<div class="voucher-ticket__code">MÃ: ' + v.code + '</div>' +
            '<div class="voucher-ticket__cond">' + v.condition + '</div>' +
          '</div>' +
          '<div class="voucher-ticket__foot">' +
            '<span class="voucher-ticket__exp">' + v.expiry + '</span>' +
            '<button type="button" class="btn btn--sm ' + (saved ? 'btn--outline' : 'btn--berry') + '" onclick="FilterStore.saveVoucher(\'' + v.code + '\');this.textContent=\'Đã lưu\';this.className=\'btn btn--sm btn--outline\';">' +
              (saved ? 'Đã lưu' : 'Lưu mã') +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function openQuickView(productId) {
    var p = FilterStore.findProduct(productId);
    if (!p) return;
    var disc = FilterStore.discountPercent(p.price, p.oldPrice);
    var dlg = document.getElementById('quickModalDialog');
    var bd = document.getElementById('quickModalBackdrop');
    if (!dlg || !bd) return;

    dlg.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--purple-100);">' +
        '<span class="pdp-brand-pill">' + p.brandName + ' • ' + p.sku + '</span>' +
        '<button type="button" class="btn btn--sm btn--outline" onclick="FilterUI.closeQuickView()">Đóng ✕</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:250px 1fr;gap:20px;align-items:start;">' +
        '<img src="' + p.image + '" alt="' + p.name + '" style="width:100%;border-radius:10px;border:1px solid var(--border-subtle);">' +
        '<div>' +
          '<h3 style="font-size:1.18rem;margin-bottom:8px;">' + p.name + '</h3>' +
          '<div style="font-size:0.83rem;color:var(--ink-secondary);margin-bottom:12px;">★ ' + p.rating + ' (' + p.reviewsCount + ' đánh giá) • Đã bán ' + p.soldText + ' • Dung tích: ' + p.volume + '</div>' +
          '<div class="pdp-price-box" style="padding:11px 14px;">' +
            '<span class="pdp-price-now" style="font-size:1.45rem;">' + FilterStore.formatVnd(p.price) + '</span>' +
            '<span class="pdp-price-old">' + FilterStore.formatVnd(p.oldPrice) + '</span>' +
            (disc > 0 ? '<span class="nav-tag-pill" style="margin-left:8px;">Tiết kiệm ' + disc + '%</span>' : '') +
          '</div>' +
          '<p style="font-size:0.87rem;margin-bottom:14px;">' + p.shortDesc + '</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn--berry" onclick="FilterStore.addToCart(\'' + p.id + '\',0,1);FilterUI.closeQuickView();FilterStore.openDrawer();">+ Thêm vào giỏ hàng</button>' +
            '<a href="san-pham.html?slug=' + p.slug + '" class="btn btn--outline">Xem chi tiết thành phần</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    bd.classList.add('is-open');
    dlg.classList.add('is-open');
  }

  function closeQuickView() {
    var dlg = document.getElementById('quickModalDialog');
    var bd = document.getElementById('quickModalBackdrop');
    if (bd) bd.classList.remove('is-open');
    if (dlg) dlg.classList.remove('is-open');
  }

  function initCountdowns() {
    var boxes = document.querySelectorAll('[data-countdown]');
    if (!boxes.length) return;
    var endTs = Date.now() + (2 * 3600 + 38 * 60 + 45) * 1000;
    function tick() {
      var diff = Math.max(0, Math.floor((endTs - Date.now()) / 1000));
      var hh = String(Math.floor(diff / 3600)).padStart(2, '0');
      var mm = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
      var ss = String(diff % 60).padStart(2, '0');
      for (var i = 0; i < boxes.length; i++) {
        boxes[i].innerHTML =
          '<span class="countdown__label">Kết thúc sau</span>' +
          '<span class="countdown__unit">' + hh + '</span><span class="countdown__sep">:</span>' +
          '<span class="countdown__unit">' + mm + '</span><span class="countdown__sep">:</span>' +
          '<span class="countdown__unit">' + ss + '</span>';
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  return {
    iconSvg: iconSvg,
    mountShell: mountShell,
    renderProductCard: renderProductCard,
    handleWishClick: handleWishClick,
    renderVoucherTicket: renderVoucherTicket,
    openQuickView: openQuickView,
    closeQuickView: closeQuickView
  };
})();
