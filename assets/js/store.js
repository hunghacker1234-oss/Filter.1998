window.FilterStore = (function () {
  var KEYS = {
    CART: 'filter_beauty_cart_v1',
    WISH: 'filter_beauty_wish_v1',
    VOUCHERS: 'filter_beauty_vouchers_v1',
    ORDERS: 'filter_beauty_orders_v1',
    REVIEWS: 'filter_beauty_reviews_v1',
    PROFILE: 'filter_beauty_profile_v1',
    RECENT: 'filter_beauty_recent_v1',
    BOOKINGS: 'filter_beauty_bookings_v1',
    USERS: 'filter_beauty_users_v1',
    SESSION: 'filter_beauty_session_v1'
  };

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function formatVnd(amount) {
    var num = Math.max(0, Math.round(Number(amount) || 0));
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '₫';
  }

  function discountPercent(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return 0;
    return Math.round(((oldPrice - price) / oldPrice) * 100);
  }

  function findProduct(idOrSlug) {
    var list = (window.FILTER_DATA && window.FILTER_DATA.products) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === idOrSlug || list[i].slug === idOrSlug) return list[i];
    }
    return null;
  }

  function getCart() {
    return loadJson(KEYS.CART, [
      { productId: 'sp01', variantIndex: 0, qty: 1 },
      { productId: 'sp06', variantIndex: 0, qty: 1 }
    ]);
  }

  function setCart(items) {
    saveJson(KEYS.CART, items);
    refreshBadges();
  }

  function addToCart(productId, variantIndex, qty) {
    var p = findProduct(productId);
    if (!p) return;
    var vIdx = typeof variantIndex === 'number' ? variantIndex : 0;
    var addQty = Math.max(1, parseInt(qty, 10) || 1);
    var cart = getCart();
    var found = false;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].productId === p.id && cart[i].variantIndex === vIdx) {
        cart[i].qty += addQty;
        found = true;
        break;
      }
    }
    if (!found) {
      cart.push({ productId: p.id, variantIndex: vIdx, qty: addQty });
    }
    setCart(cart);
    notify('Đã thêm "' + p.name.slice(0, 44) + '..." vào giỏ hàng');
    renderDrawer();
  }

  function updateCartQty(index, deltaOrExact, isExact) {
    var cart = getCart();
    if (!cart[index]) return;
    var nextQty = isExact ? parseInt(deltaOrExact, 10) : cart[index].qty + deltaOrExact;
    if (nextQty <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].qty = Math.min(99, nextQty);
    }
    setCart(cart);
    renderDrawer();
  }

  function removeCartIndex(index) {
    var cart = getCart();
    cart.splice(index, 1);
    setCart(cart);
    renderDrawer();
  }

  function getCartDetailed() {
    var cart = getCart();
    var rows = [];
    var subtotal = 0;
    var savedTotal = 0;
    var totalQty = 0;
    for (var i = 0; i < cart.length; i++) {
      var p = findProduct(cart[i].productId);
      if (!p) continue;
      var v = (p.variants && p.variants[cart[i].variantIndex]) || {
        label: p.volume,
        price: p.price,
        oldPrice: p.oldPrice
      };
      var lineTotal = v.price * cart[i].qty;
      var lineOld = (v.oldPrice || v.price) * cart[i].qty;
      subtotal += lineTotal;
      savedTotal += Math.max(0, lineOld - lineTotal);
      totalQty += cart[i].qty;
      rows.push({
        index: i,
        product: p,
        variant: v,
        variantIndex: cart[i].variantIndex,
        qty: cart[i].qty,
        lineTotal: lineTotal
      });
    }
    return { rows: rows, subtotal: subtotal, savedTotal: savedTotal, totalQty: totalQty };
  }

  function getWish() {
    return loadJson(KEYS.WISH, ['sp02', 'sp18', 'sp22']);
  }

  function toggleWish(productId) {
    var list = getWish();
    var idx = list.indexOf(productId);
    var added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.unshift(productId);
      added = true;
    }
    saveJson(KEYS.WISH, list);
    refreshBadges();
    notify(added ? 'Đã lưu sản phẩm vào danh sách Yêu thích' : 'Đã bỏ sản phẩm khỏi Yêu thích');
    return added;
  }

  function getSavedVouchers() {
    return loadJson(KEYS.VOUCHERS, ['NOWFREE2H']);
  }

  function saveVoucher(code) {
    var list = getSavedVouchers();
    if (list.indexOf(code) < 0) {
      list.push(code);
      saveJson(KEYS.VOUCHERS, list);
      notify('Đã lưu mã ưu đãi ' + code + ' vào Ví Voucher!');
    } else {
      notify('Mã ' + code + ' đã có sẵn trong Ví Voucher của bạn');
    }
    return list;
  }

  function getOrders() {
    return loadJson(KEYS.ORDERS, [
      {
        code: 'FLT-261204-89',
        createdAt: '04/12/2026 15:20',
        receiver: 'Nguyễn Minh Anh',
        phone: '0908 456 789',
        address: '124 Nguyễn Đình Chiểu, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh',
        paymentMethod: 'Giao nhanh 2H • Thanh toán khi nhận hàng (COD)',
        status: 'Đã giao thành công trong 95 phút',
        total: 508000,
        discount: 30000,
        items: [
          { name: 'Tinh Chất Hoa Diên Vĩ Filter Lab Iris Dew HA5 Serum (30ml)', qty: 1, price: 289000 },
          { name: 'Nước Hoa Hồng Filter Lab Velvet Rose Toner (200ml)', qty: 1, price: 219000 }
        ]
      }
    ]);
  }

  function createOrder(payload) {
    var orders = getOrders();
    var stamp = String(Date.now()).slice(-5);
    var order = {
      code: 'FLT-261207-' + stamp,
      createdAt: '07/12/2026 ' + new Date().toTimeString().slice(0, 5),
      receiver: payload.receiver,
      phone: payload.phone,
      address: payload.address,
      paymentMethod: payload.paymentMethod,
      status: 'Đang chuẩn bị hàng tại kho Filter NowFree 2H',
      total: payload.total,
      discount: payload.discount,
      items: payload.items
    };
    orders.unshift(order);
    saveJson(KEYS.ORDERS, orders);
    saveJson(KEYS.CART, []);
    refreshBadges();
    return order;
  }

  function getReviews(productId) {
    var custom = loadJson(KEYS.REVIEWS, []);
    var base = (window.FILTER_DATA && window.FILTER_DATA.defaultReviews) || [];
    var merged = custom.concat(base);
    if (!productId) return merged;
    return merged.filter(function (r) {
      return r.productId === productId;
    });
  }

  function addReview(reviewObj) {
    var custom = loadJson(KEYS.REVIEWS, []);
    custom.unshift(reviewObj);
    saveJson(KEYS.REVIEWS, custom);
    notify('Cảm ơn bạn đã gửi đánh giá sản phẩm cho cộng đồng Filter!');
  }

  function pushRecent(productId) {
    var list = loadJson(KEYS.RECENT, ['sp01', 'sp10', 'sp14', 'sp22']);
    var filtered = list.filter(function (id) { return id !== productId; });
    filtered.unshift(productId);
    saveJson(KEYS.RECENT, filtered.slice(0, 6));
  }

  function getRecentProducts() {
    var ids = loadJson(KEYS.RECENT, ['sp01', 'sp10', 'sp14', 'sp22']);
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      var p = findProduct(ids[i]);
      if (p) out.push(p);
    }
    return out;
  }

  function getDefaultVipUser() {
    return {
      id: 'usr_vip_01',
      fullName: 'Nguyễn Minh Anh',
      phone: '0908456789',
      email: 'minhanh.glow@filterbeauty.vn',
      password: 'Filter@123',
      tier: 'Hạng Amethyst VIP',
      points: 1480,
      skinProfile: 'Da hỗn hợp thiên khô • Ưu tiên cấp ẩm & sáng da',
      city: 'TP. Hồ Chí Minh',
      address: '124 Nguyễn Đình Chiểu, Phường Võ Thị Sáu, Quận 3'
    };
  }

  function getUsers() {
    var list = loadJson(KEYS.USERS, null);
    if (!list || !list.length) {
      list = [getDefaultVipUser()];
      saveJson(KEYS.USERS, list);
    }
    return list;
  }

  function getCurrentUser() {
    var sess = loadJson(KEYS.SESSION, null);
    if (!sess || !sess.userId) return null;
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === sess.userId) return users[i];
    }
    return null;
  }

  function isLoggedIn() {
    return !!getCurrentUser();
  }

  function registerUser(payload) {
    var users = getUsers();
    var cleanEmail = (payload.email || '').trim().toLowerCase();
    var cleanPhone = (payload.phone || '').replace(/\s+/g, '');
    for (var i = 0; i < users.length; i++) {
      if (users[i].email.toLowerCase() === cleanEmail) {
        return { ok: false, message: 'Email này đã được đăng ký tại Filter. Bạn vui lòng đăng nhập nhé!' };
      }
      if (users[i].phone.replace(/\s+/g, '') === cleanPhone) {
        return { ok: false, message: 'Số điện thoại này đã được đăng ký thành viên Filter.' };
      }
    }
    var newUser = {
      id: 'usr_' + Date.now(),
      fullName: (payload.fullName || '').trim(),
      phone: cleanPhone,
      email: cleanEmail,
      password: payload.password,
      tier: 'Hạng Lavender Member',
      points: 200,
      skinProfile: payload.skinProfile || 'Mọi loại da • Yêu thích dưỡng ẩm căng bóng',
      city: payload.city || 'TP. Hồ Chí Minh',
      address: payload.address || 'Chưa cập nhật địa chỉ mặc định'
    };
    users.unshift(newUser);
    saveJson(KEYS.USERS, users);
    saveJson(KEYS.SESSION, { userId: newUser.id, loginAt: new Date().toISOString() });
    saveJson(KEYS.PROFILE, newUser);
    saveVoucher('TIMXINH70');
    return { ok: true, user: newUser };
  }

  function loginUser(identifier, password) {
    var users = getUsers();
    var raw = (identifier || '').trim().toLowerCase();
    var phoneNorm = raw.replace(/\s+/g, '');
    for (var i = 0; i < users.length; i++) {
      var u = users[i];
      var matchId = u.email.toLowerCase() === raw || u.phone.replace(/\s+/g, '') === phoneNorm;
      if (matchId && u.password === password) {
        saveJson(KEYS.SESSION, { userId: u.id, loginAt: new Date().toISOString() });
        saveJson(KEYS.PROFILE, u);
        return { ok: true, user: u };
      }
    }
    return { ok: false, message: 'Email/Số điện thoại hoặc mật khẩu chưa chính xác. Bạn có thể bấm "Đăng nhập nhanh VIP mẫu" để trải nghiệm ngay!' };
  }

  function loginWithOtp(phoneInput) {
    var users = getUsers();
    var cleanPhone = (phoneInput || '').replace(/\s+/g, '');
    var target = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].phone.replace(/\s+/g, '') === cleanPhone) {
        target = users[i];
        break;
      }
    }
    if (!target) {
      target = {
        id: 'usr_otp_' + Date.now(),
        fullName: 'Khách hàng ' + cleanPhone.slice(-4),
        phone: cleanPhone,
        email: 'member' + cleanPhone.slice(-4) + '@filterbeauty.vn',
        password: 'Filter@123',
        tier: 'Hạng Lavender Member',
        points: 200,
        skinProfile: 'Mọi loại da',
        city: 'TP. Hồ Chí Minh',
        address: ''
      };
      users.unshift(target);
      saveJson(KEYS.USERS, users);
    }
    saveJson(KEYS.SESSION, { userId: target.id, loginAt: new Date().toISOString() });
    saveJson(KEYS.PROFILE, target);
    return { ok: true, user: target };
  }

  function loginDemoVip() {
    var users = getUsers();
    var vip = users[0];
    saveJson(KEYS.SESSION, { userId: vip.id, loginAt: new Date().toISOString() });
    saveJson(KEYS.PROFILE, vip);
    return vip;
  }

  function logoutUser() {
    saveJson(KEYS.SESSION, null);
    notify('Đã đăng xuất khỏi tài khoản Filter Purple Club');
  }

  function resetPasswordByIdentifier(identifier, newPassword) {
    var users = getUsers();
    var raw = (identifier || '').trim().toLowerCase();
    var phoneNorm = raw.replace(/\s+/g, '');
    for (var i = 0; i < users.length; i++) {
      if (users[i].email.toLowerCase() === raw || users[i].phone.replace(/\s+/g, '') === phoneNorm) {
        users[i].password = newPassword;
        saveJson(KEYS.USERS, users);
        return { ok: true };
      }
    }
    return { ok: false, message: 'Không tìm thấy tài khoản khớp Email hoặc Số điện thoại này.' };
  }

  function getProfile() {
    var cur = getCurrentUser();
    if (cur) return cur;
    return loadJson(KEYS.PROFILE, getDefaultVipUser());
  }

  function saveProfile(nextProfile) {
    saveJson(KEYS.PROFILE, nextProfile);
    var cur = getCurrentUser();
    if (cur) {
      var users = getUsers();
      for (var i = 0; i < users.length; i++) {
        if (users[i].id === cur.id) {
          users[i].fullName = nextProfile.fullName;
          users[i].phone = nextProfile.phone;
          users[i].email = nextProfile.email;
          users[i].skinProfile = nextProfile.skinProfile;
          users[i].address = nextProfile.address;
          break;
        }
      }
      saveJson(KEYS.USERS, users);
    }
    notify('Đã cập nhật thông tin tài khoản Filter Purple Club');
  }

  function saveBooking(booking) {
    var list = loadJson(KEYS.BOOKINGS, []);
    list.unshift(booking);
    saveJson(KEYS.BOOKINGS, list);
    notify('Đặt lịch soi da AI 1:1 miễn phí thành công! Mã lịch: ' + booking.code);
  }

  function getBookings() {
    return loadJson(KEYS.BOOKINGS, []);
  }

  function notify(text) {
    var stack = document.getElementById('filterToastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'filterToastStack';
      stack.className = 'toast-stack';
      document.body.appendChild(stack);
    }
    var item = document.createElement('div');
    item.className = 'toast-msg';
    item.textContent = text;
    stack.appendChild(item);
    setTimeout(function () {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 3100);
  }

  function refreshBadges() {
    var detail = getCartDetailed();
    var wish = getWish();
    var cartEls = document.querySelectorAll('[data-cart-count]');
    for (var i = 0; i < cartEls.length; i++) cartEls[i].textContent = detail.totalQty;
    var subEls = document.querySelectorAll('[data-cart-subtotal]');
    for (var j = 0; j < subEls.length; j++) subEls[j].textContent = formatVnd(detail.subtotal);
    var wishEls = document.querySelectorAll('[data-wish-count]');
    for (var k = 0; k < wishEls.length; k++) wishEls[k].textContent = wish.length;
  }

  function openDrawer() {
    renderDrawer();
    var bd = document.getElementById('cartDrawerBackdrop');
    var dr = document.getElementById('cartDrawerPanel');
    if (bd) bd.classList.add('is-open');
    if (dr) dr.classList.add('is-open');
  }

  function closeDrawer() {
    var bd = document.getElementById('cartDrawerBackdrop');
    var dr = document.getElementById('cartDrawerPanel');
    if (bd) bd.classList.remove('is-open');
    if (dr) dr.classList.remove('is-open');
  }

  function renderDrawer() {
    var body = document.getElementById('cartDrawerBody');
    var foot = document.getElementById('cartDrawerFoot');
    if (!body || !foot) return;
    var detail = getCartDetailed();
    if (!detail.rows.length) {
      body.innerHTML =
        '<div style="text-align:center;padding:42px 14px;">' +
        '<p style="font-size:1.05rem;font-weight:800;color:var(--ink-heading);">Giỏ hàng của bạn đang trống</p>' +
        '<p style="font-size:0.85rem;color:var(--ink-secondary);margin-bottom:18px;">Khám phá ưu đãi Flash Deal 2H và nhận quà tặng chính hãng từ Filter.</p>' +
        '<a href="danh-muc.html" class="btn btn--primary">Mua sắm ngay</a></div>';
      foot.innerHTML = '';
      return;
    }

    var freeDiff = Math.max(0, 90000 - detail.subtotal);
    var shipBanner = freeDiff > 0
      ? 'Mua thêm <strong style="color:#5B22A6;">' + formatVnd(freeDiff) + '</strong> để được <strong style="color:#5B22A6;">Miễn phí Giao Nhanh 2H!</strong>'
      : 'Đơn hàng đã đủ điều kiện <strong style="color:#5B22A6;">Miễn phí Giao Nhanh 2H!</strong>';

    var html =
      '<div class="drawer-ship-pill">' + shipBanner + '</div>';

    for (var i = 0; i < detail.rows.length; i++) {
      var r = detail.rows[i];
      html +=
        '<div class="drawer-item">' +
          '<a href="san-pham.html?slug=' + r.product.slug + '" class="drawer-item__thumb"><img src="' + r.product.image + '" alt=""></a>' +
          '<div class="drawer-item__info">' +
            '<div class="drawer-item__brand">' + r.product.brandName + '</div>' +
            '<a href="san-pham.html?slug=' + r.product.slug + '" class="drawer-item__title">' + r.product.name + '</a>' +
            '<div class="drawer-item__variant">Phân loại: ' + r.variant.label + '</div>' +
            '<div class="drawer-item__bottom">' +
              '<span class="drawer-item__price tabular">' + formatVnd(r.lineTotal) + '</span>' +
              '<div class="qty-stepper qty-stepper--soft">' +
                '<button type="button" onclick="FilterStore.updateCartQty(' + r.index + ',-1,false)">−</button>' +
                '<input type="text" readonly value="' + r.qty + '">' +
                '<button type="button" onclick="FilterStore.updateCartQty(' + r.index + ',1,false)">+</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }
    body.innerHTML = html;

    foot.innerHTML =
      '<div class="drawer-foot__row">' +
        '<span>Tiết kiệm trực tiếp:</span>' +
        '<strong class="drawer-foot__saved tabular">-' + formatVnd(detail.savedTotal) + '</strong>' +
      '</div>' +
      '<div class="drawer-foot__total">' +
        '<span>Tạm tính (' + detail.totalQty + ' món):</span>' +
        '<strong class="drawer-foot__amount tabular">' + formatVnd(detail.subtotal) + '</strong>' +
      '</div>' +
      '<div class="drawer-foot__actions">' +
        '<a href="gio-hang.html" class="drawer-btn drawer-btn--ghost">Xem giỏ hàng</a>' +
        '<a href="gio-hang.html#checkoutFormBox" class="drawer-btn drawer-btn--pay">Thanh toán 2H</a>' +
      '</div>';
  }

  return {
    formatVnd: formatVnd,
    discountPercent: discountPercent,
    findProduct: findProduct,
    getCart: getCart,
    setCart: setCart,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeCartIndex: removeCartIndex,
    getCartDetailed: getCartDetailed,
    getWish: getWish,
    toggleWish: toggleWish,
    getSavedVouchers: getSavedVouchers,
    saveVoucher: saveVoucher,
    getOrders: getOrders,
    createOrder: createOrder,
    getReviews: getReviews,
    addReview: addReview,
    pushRecent: pushRecent,
    getRecentProducts: getRecentProducts,
    getProfile: getProfile,
    saveProfile: saveProfile,
    getCurrentUser: getCurrentUser,
    isLoggedIn: isLoggedIn,
    registerUser: registerUser,
    loginUser: loginUser,
    loginWithOtp: loginWithOtp,
    loginDemoVip: loginDemoVip,
    logoutUser: logoutUser,
    resetPasswordByIdentifier: resetPasswordByIdentifier,
    saveBooking: saveBooking,
    getBookings: getBookings,
    notify: notify,
    refreshBadges: refreshBadges,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    renderDrawer: renderDrawer
  };
})();
