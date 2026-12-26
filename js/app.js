/* ===== JS Analyze — منطق اصلی برنامه ===== */
var App = (function () {
  'use strict';

  function $(s) { return document.querySelector(s); }
  function $all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  /* ---------- آیکون‌ها ---------- */
  function svg(inner) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
  }
  var ICONS = {
    home: svg('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'),
    gauge: svg('<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>'),
    cpu: svg('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/>'),
    box: svg('<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>'),
    bell: svg('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>'),
    file: svg('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8"/>'),
    db: svg('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>'),
    settings: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    search: svg('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
    pencil: svg('<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>'),
    trash: svg('<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
    download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="3" x2="12" y2="15"/>'),
    upload: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>'),
    copy: svg('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
    check: svg('<polyline points="20 6 9 17 4 12"/>'),
    calendar: svg('<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>'),
    clock: svg('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
    menu: svg('<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>'),
    x: svg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
    archive: svg('<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>'),
    layers: svg('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
    moon: svg('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
    wrench: svg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>')
  };
  function injectIcons() {
    $all('[data-ico]').forEach(function (el) {
      var n = el.getAttribute('data-ico');
      if (ICONS[n]) el.innerHTML = ICONS[n];
    });
  }

  /* ---------- توست و مودال ---------- */
  function toast(msg, type) {
    var t = document.createElement('div');
    t.className = 'toast' + (type ? ' ' + type : '');
    t.textContent = msg;
    $('#toasts').appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }

  var modalCb = null;
  function confirmBox(title, text, okLabel) {
    $('#modalTitle').textContent = title;
    $('#modalText').textContent = text;
    $('#modalOk').textContent = okLabel || 'بله، انجام بده';
    $('#modalBack').classList.remove('hidden');
    return new Promise(function (res) { modalCb = res; });
  }
  function closeModal(v) {
    $('#modalBack').classList.add('hidden');
    if (modalCb) { modalCb(v); modalCb = null; }
  }

  /* ---------- ابزار ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  window.esc = esc; // در گزارش‌ها هم استفاده می‌شود
  function sum(arr, f) { return arr.reduce(function (a, x) { return a + (Number(f(x)) || 0); }, 0); }

  /* ---------- سلکت‌های تاریخ شمسی ---------- */
  function fillDateSelects(scope) {
    var t = Jalali.today();
    var jySel = scope.querySelector('.sel-jy'), jmSel = scope.querySelector('.sel-jm'), jdSel = scope.querySelector('.sel-jd');
    if (!jySel) return;
    var years = [];
    for (var y = t.jy + 1; y >= t.jy - 15; y--) years.push(y);
    jySel.innerHTML = years.map(function (y) { return '<option value="' + y + '">' + Jalali.faNum(y) + '</option>'; }).join('');
    jmSel.innerHTML = Jalali.MONTHS.map(function (m, i) { return '<option value="' + (i + 1) + '">' + m + '</option>'; }).join('');
    function fillDays() {
      var jy = +jySel.value, jm = +jmSel.value, keep = +jdSel.value || 1;
      var len = Jalali.monthLength(jy, jm), out = [];
      for (var d = 1; d <= len; d++) out.push('<option value="' + d + '">' + Jalali.faNum(d) + '</option>');
      jdSel.innerHTML = out.join('');
      jdSel.value = Math.min(keep, len);
    }
    jySel.addEventListener('change', fillDays);
    jmSel.addEventListener('change', fillDays);
    fillDays();
  }
  function writeDate(scope, keyStr) {
    var p = keyStr ? Jalali.fromKey(keyStr) : Jalali.today();
    scope.querySelector('.sel-jy').value = p.jy;
    scope.querySelector('.sel-jm').value = p.jm;
    scope.querySelector('.sel-jd').value = p.jd;
  }
  function readDate(scope) {
    var jy = +scope.querySelector('.sel-jy').value, jm = +scope.querySelector('.sel-jm').value, jd = +scope.querySelector('.sel-jd').value;
    return jy + '-' + (jm < 10 ? '0' : '') + jm + '-' + (jd < 10 ? '0' : '') + jd;
  }

  /* ---------- وضعیت رابط ---------- */
  var ui = {
    page: 'dashboard',
    search: '',
    prodRange: 'all', prodFStone: 'all',
    txnRange: 'all', txnFType: 'all', txnFItem: 'all',
    remFilter: 'open',
    repRange: 'all', repFStone: 'all',
    coupFilter: 'all', coupFStone: 'all',
    itemFCat: 'all',
    stockFCat: 'all', stockFSt: 'all',
    txnQMin: '', txnQMax: '',
    charts: {}
  };

  /* ================= مسیریابی ================= */
  function showPage(name) {
    ui.page = name;
    $all('.nav-item').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-page') === name); });
    $all('.page').forEach(function (p) { p.classList.toggle('active', p.id === 'page-' + name); });
    closeSidebar();
    $('#globalSearch').value = '';
    ui.search = '';
    var renderers = {
      dashboard: renderDashboard, production: renderProduction, devices: renderDevices,
      warehouse: renderWarehouse, reminders: renderReminders, reports: renderReportsPage,
      backup: renderBackup, settings: renderSettings, coups: renderCoups, pallets: renderPallets
    };
    if (renderers[name]) renderers[name]();
    $('#content').scrollTop = 0;
  }

  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    var s = $('.scrim'); if (s) s.remove();
  }
  function openSidebar() {
    $('#sidebar').classList.add('open');
    var s = document.createElement('div');
    s.className = 'scrim';
    s.addEventListener('click', closeSidebar);
    document.body.appendChild(s);
  }

  /* ================= داشبورد ================= */
  function monthSeries(n) {
    var nowKey = Jalali.todayKey(), out = [];
    for (var i = n - 1; i >= 0; i--) {
      var k = Jalali.addMonths(nowKey, -i), p = Jalali.fromKey(k);
      out.push({ key: k, label: Jalali.MONTHS[p.jm - 1], y: p.jy, m: p.jm });
    }
    return out;
  }
  function monthTotals() {
    var months = monthSeries(7); // ماه جاری + ۶ ماه قبل
    var res = months.map(function (m) { return { label: m.label, key: m.key, sqm: 0 }; });
    var idx = {};
    res.forEach(function (r, i) { idx[r.key.slice(0, 8)] = i; });
    Store.get().production.forEach(function (p) {
      var i = idx[p.date.slice(0, 8)];
      if (i !== undefined) res[i].sqm += Number(p.sqm) || 0;
    });
    return res;
  }
  function rangeRows(rows, range, fStone) {
    var rk = Store.rangeKeys(range);
    return rows.filter(function (r) {
      if (r.date < rk[0] || r.date > rk[1]) return false;
      if (fStone && fStone !== 'all' && r.stoneTypeId !== fStone) return false;
      return true;
    });
  }
  function remStatus(r) {
    if (r.done) return { cls: 'st-done', label: 'انجام‌شده' };
    var d = Jalali.daysFromToday(r.date);
    if (d < 0) return { cls: 'st-danger', label: 'گذشته (' + Jalali.faNum(Math.abs(d)) + ' روز)' };
    if (d === 0) return { cls: 'st-warn', label: 'امروز' };
    if (d <= 7) return { cls: 'st-warn', label: Jalali.faNum(d) + ' روز مانده' };
    if (d <= 30) return { cls: 'st-mid', label: Jalali.faNum(d) + ' روز مانده' };
    return { cls: 'st-info', label: Jalali.faNum(d) + ' روز مانده' };
  }
  function lowStockItems() {
    return Store.get().items.filter(function (it) {
      var s = Store.stockOf(it.id);
      return (Number(it.minQty) || 0) > 0 && s.balance <= (Number(it.minQty) || 0);
    });
  }

  /* ---------- محاسبات پالت فرآوری ---------- */
  function palletSqm(p) {
    return Math.round((p.items || []).reduce(function (a, it) {
      return a + (Number(it.L) || 0) * (Number(it.W) || 0) * (Number(it.qty) || 0) / 10000;
    }, 0) * 100) / 100;
  }

  function renderDashboard() {
    var D = Store.get();
    var C = themeCols();
    var months = monthTotals();
    var cur = months[months.length - 1], prev = months[months.length - 2] || { sqm: 0 };
    var urgent = D.reminders.filter(function (r) { return !r.done && Jalali.daysFromToday(r.date) <= 0; }).length;
    var low = lowStockItems();
    var active = D.devices.filter(function (d) { return d.status === 'فعال'; }).length;

    function delta(a, b) {
      if (!b) return { cls: 'flat', txt: '—' };
      var p = Math.round((a - b) / b * 100);
      if (p === 0) return { cls: 'flat', txt: 'بدون تغییر' };
      return { cls: p > 0 ? 'up' : 'down', txt: (p > 0 ? '▲ +' : '▼ −') + Jalali.faNum(Math.abs(p)) + '٪' };
    }
    var d1 = delta(cur.sqm, prev.sqm);
    var thisMonth = Jalali.todayKey().slice(0, 8);
    var prevMonth = Jalali.addMonths(thisMonth, -1).slice(0, 8);
    var palM = sum(D.pallets.filter(function (p) { return p.date.slice(0, 8) === thisMonth; }), palletSqm);
    var palPrevM = sum(D.pallets.filter(function (p) { return p.date.slice(0, 8) === prevMonth; }), palletSqm);
    var coupT = sum(D.coups.filter(function (c) { return c.date.slice(0, 8) === thisMonth; }), function (c) { return c.tons; });
    var coupPrevT = sum(D.coups.filter(function (c) { return c.date.slice(0, 8) === prevMonth; }), function (c) { return c.tons; });
    var pastel = {
      blue: 'background:var(--primary-soft);color:var(--primary)',
      green: 'background:var(--green-soft);color:var(--green)',
      orange: 'background:var(--orange-soft);color:#f5a623',
      purple: 'background:var(--purple-soft);color:var(--purple)'
    };
    $('#kpiGrid').innerHTML = [
      kpi('gauge', pastel.blue, 'متراژ تولید این ماه', Jalali.faFloat(cur.sqm, 1) + ' <small style="font-size:13px">م²</small>', d1, 'نسبت به ماه قبل'),
      kpi('layers', pastel.orange, 'فرآوری این ماه (پالت)', Jalali.faFloat(palM, 2) + ' <small style="font-size:13px">م²</small>', delta(palM, palPrevM), 'خروجی پالت‌های آهنی'),
      kpi('archive', pastel.green, 'ورودی کوپ این ماه', Jalali.faFloat(coupT, 3) + ' <small style="font-size:13px">تن</small>', delta(coupT, coupPrevT), 'ثبت‌شده در انبار کوپ'),
      kpi('archive', pastel.purple, 'انبار کوپ', Jalali.faNum(D.coups.filter(function (c) { return c.status === 'در انبار'; }).length) + ' <small style="font-size:13px">کوپ</small>', { cls: 'flat', txt: Jalali.faFloat(sum(D.coups.filter(function (c) { return c.status === 'در انبار'; }), function (c) { return c.tons; }), 3) + ' تن' }, 'آماده برش'),
      kpi('bell', pastel.orange, 'یادآوری‌های فوری', Jalali.faNum(urgent), { cls: 'flat', txt: 'گذشته و امروز' }, 'در انتظار پیگیری'),
      kpi('db', pastel.purple, 'هشدار موجودی انبار', Jalali.faNum(low.length), { cls: 'flat', txt: 'کالای زیر حد' }, 'نیازمند سفارش'),
      kpi('cpu', pastel.blue, 'دستگاه‌های فعال', Jalali.faNum(active) + ' <small style="font-size:13px">از ' + Jalali.faNum(D.devices.length) + '</small>', { cls: 'up', txt: 'موجود: ' + Jalali.faNum(D.devices.length) }, 'وضعیت خطوط تولید')
    ].join('');

    $('#todayChip').textContent = Jalali.longToday();

    // نمودار روند — متراژ ماهانه
    var labels = months.slice(1).map(function (m) { return m.label; });
    makeChart('chTrend', {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          { label: 'متراژ (م²)', data: months.slice(1).map(function (m) { return Math.round(m.sqm * 10) / 10; }), backgroundColor: C.cols[0], borderRadius: 8, maxBarThickness: 40 }
        ]
      },
      options: chartOpts({ y: { position: 'right', title: 'متر مربع' } })
    });

    // فرآوری اخیر
    var ps = D.pallets.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 5);
    $('#dashPal').innerHTML = ps.length ? ps.map(function (p) {
      return '<div class="mini-item"><i class="mini-dot" style="background:' + C.cols[0] + '"></i><div><div class="t">' + esc(p.code) + ' — ' + Jalali.faFloat(palletSqm(p), 2) + ' م²</div><div class="d">' + Jalali.fmt(p.date) + ' — ' + esc(Store.stoneName(p.stoneTypeId)) + ' — ' + Jalali.faNum(p.items.reduce(function (a, it) { return a + (Number(it.qty) || 0); }, 0)) + ' سنگ</div></div></div>';
    }).join('') : '<p class="muted-sm">پالتی ثبت نشده است.</p>';

    // دونات‌ها
    var rk6 = Store.rangeKeys('6m');
    var rows6 = D.production.filter(function (p) { return p.date >= rk6[0] && p.date <= rk6[1]; });
    var perStone = D.stoneTypes.map(function (s) {
      return { name: s.name, v: sum(rows6.filter(function (r) { return r.stoneTypeId === s.id; }), function (r) { return r.sqm; }) };
    }).filter(function (x) { return x.v > 0; });
    makeChart('chStone', {
      type: 'doughnut',
      data: { labels: perStone.map(function (x) { return x.name; }), datasets: [{ data: perStone.map(function (x) { return Math.round(x.v); }), backgroundColor: C.cols, borderWidth: 3, borderColor: C.card }] },
      options: doughnutOpts()
    });
    var stMap = { 'فعال': C.green, 'توقف': C.orange, 'تعمیرات': C.red };
    var devStatus = ['فعال', 'توقف', 'تعمیرات'].map(function (s) { return { name: s, v: D.devices.filter(function (d) { return d.status === s; }).length }; }).filter(function (x) { return x.v > 0; });
    makeChart('chDevice', {
      type: 'doughnut',
      data: { labels: devStatus.map(function (x) { return x.name; }), datasets: [{ data: devStatus.map(function (x) { return x.v; }), backgroundColor: devStatus.map(function (x) { return stMap[x.name]; }), borderWidth: 3, borderColor: C.card }] },
      options: doughnutOpts()
    });

    // یادآوری‌های پیش‌رو
    var open = Store.sortReminders(D.reminders.filter(function (r) { return !r.done; })).slice(0, 5);
    $('#dashRems').innerHTML = open.length ? open.map(function (r) {
      var st = remStatus(r);
      var dotc = st.cls === 'st-danger' ? C.red : st.cls === 'st-warn' ? C.orange : st.cls === 'st-mid' ? C.mid : C.cols[0];
      return '<div class="mini-item"><i class="mini-dot" style="background:' + dotc + '"></i><div><div class="t">' + esc(r.title) + (r.importance === 'مهم' ? ' <span class="status-pill st-danger">مهم</span>' : '') + '</div><div class="d">' + Jalali.fmt(r.date) + ' — ' + st.label + '</div></div></div>';
    }).join('') : '<p class="muted-sm">یادآوری بازی ندارید. ✅</p>';

    // هشدار موجودی
    var lows = lowStockItems().slice(0, 6);
    $('#stockBars').innerHTML = lows.length ? lows.map(function (it) {
      var s = Store.stockOf(it.id), min = Number(it.minQty) || 1;
      var pc = Math.max(4, Math.min(100, Math.round(s.balance / min * 100)));
      return '<div class="bar-row"><div class="bar-top"><i class="dot" style="background:' + C.red + '"></i><span class="bar-name">' + esc(it.name) + '</span><span class="bar-val" style="color:' + C.red + '">' + Jalali.faFloat(s.balance, 1) + ' از ' + Jalali.faFloat(min, 0) + ' ' + esc(it.unit) + '</span></div><div class="bar-track"><div class="bar-fill" style="width:' + pc + '%;background:' + C.red + '"></div></div></div>';
    }).join('') : '<p class="muted-sm">همه کالاها بالای حد هشدار هستند. ✅</p>';

    updateBadges();
  }

  /* ---------- تم روز/شب ---------- */
  function isDark() { return document.documentElement.classList.contains('dark'); }
  function themeCols() {
    if (isDark()) return {
      cols: ['#FFC500', '#2fd583', '#ff8a3d', '#a78bfa', '#38bdf8', '#f472b6'],
      text: '#aeb7c4', grid: '#242a33', card: '#14161a',
      tipBg: '#22262d', tipLine: '#3a3f4a',
      green: '#2fd583', orange: '#f5a623', red: '#ff5a5a', mid: '#e9c93d', amber: '#FFC500'
    };
    return {
      cols: ['#e0b000', '#0e9f5f', '#e8833a', '#7a5cd0', '#3b9dd4', '#d5589e'],
      text: '#556274', grid: '#e5e9f0', card: '#ffffff',
      tipBg: '#ffffff', tipLine: '#e3e7ee',
      green: '#0e9f5f', orange: '#c07c00', red: '#d94848', mid: '#9a7500', amber: '#e0b000'
    };
  }
  function applyTheme() {
    var t = Store.get().settings.theme || 'light';
    document.documentElement.classList.toggle('dark', t === 'dark');
    var b = $('#themeBtn');
    if (b) {
      b.innerHTML = t === 'dark' ? ICONS.sun : ICONS.moon;
      b.title = t === 'dark' ? 'تغییر به حالت روز' : 'تغییر به حالت شب';
    }
  }
  function setTheme(t) {
    Store.get().settings.theme = t;
    Store.save();
    applyTheme();
    rerenderCurrent();
    toast(t === 'dark' ? 'حالت شب فعال شد.' : 'حالت روز فعال شد.', 'ok');
  }

  function kpi(ico, icoStyle, label, value, delta, cap) {
    return '<div class="kpi"><div class="kpi-top"><div class="kpi-ico" style="' + icoStyle + '"><span data-ico="' + ico + '"></span></div><span class="kpi-label">' + label + '</span></div><div class="kpi-value">' + value + '</div><div class="kpi-foot"><span class="delta ' + delta.cls + '">' + delta.txt + '</span><span class="kpi-cap">' + cap + '</span></div></div>';
  }

  function chartBase() {
    return {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      interaction: { mode: 'index', intersect: false }
    };
  }
  function chartOpts(scales) {
    var o = chartBase();
    o.scales = {
      x: { position: 'bottom', grid: { display: false }, reverse: true },
      y: scales && scales.y || { position: 'right' }
    };
    if (scales && scales.y) o.scales.y = Object.assign({ position: 'right' }, scales.y);
    if (scales && scales.y1) o.scales.y1 = Object.assign({ position: 'left' }, scales.y1);
    return o;
  }
  function doughnutOpts() {
    var o = chartBase();
    o.cutout = '68%';
    o.plugins.legend = { display: true, position: 'bottom', rtl: true, labels: { font: { family: 'Vazirmatn' }, boxWidth: 12, padding: 14 } };
    return o;
  }
  function makeChart(id, cfg) {
    if (ui.charts[id]) { ui.charts[id].destroy(); delete ui.charts[id]; }
    var cv = document.getElementById(id);
    if (!cv || !window.Chart) return;
    // رنگ‌ها بر اساس تم فعال
    var C = themeCols();
    Chart.defaults.color = C.text;
    Chart.defaults.borderColor = C.grid;
    Chart.defaults.font.family = 'Vazirmatn';
    cfg.options = cfg.options || {};
    cfg.options.plugins = cfg.options.plugins || {};
    cfg.options.plugins.tooltip = { rtl: true, bodyFont: { family: 'Vazirmatn' }, titleFont: { family: 'Vazirmatn' }, backgroundColor: C.tipBg, borderColor: C.tipLine, borderWidth: 1, titleColor: isDark() ? '#f3f5f9' : '#1a222e', bodyColor: isDark() ? '#f3f5f9' : '#1a222e' };
    ui.charts[id] = new Chart(cv.getContext('2d'), cfg);
  }

  /* ================= آنالیز تولید ================= */
  function filteredProduction() {
    var rows = rangeRows(Store.get().production, ui.prodRange, ui.prodFStone);
    var q = ui.search.trim();
    if (q) rows = rows.filter(function (r) {
      return (Store.stoneName(r.stoneTypeId) + ' ' + (r.note || '') + ' ' + (r.shift || '')).indexOf(q) >= 0;
    });
    return rows.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }

  function renderProduction() {
    var D = Store.get();
    fillSelect($('#prodFStone'), D.stoneTypes, 'all', 'همه انواع سنگ', ui.prodFStone);
    var f = $('#prodForm');
    var keepStone = f.stoneTypeId.value;
    fillSelect(f.stoneTypeId, D.stoneTypes);
    if (keepStone && D.stoneTypes.some(function (s) { return s.id === keepStone; })) f.stoneTypeId.value = keepStone;
    var rows = filteredProduction();

    var tb = $('#prodTable tbody');
    tb.innerHTML = rows.length ? rows.map(function (r) {
      return '<tr><td>' + Jalali.fmt(r.date) + '</td><td>' + esc(Store.stoneName(r.stoneTypeId)) + '</td><td class="num" style="color:var(--primary)">' + Jalali.faFloat(r.sqm, 1) + '</td><td>' + esc(r.shift || '—') + '</td><td class="muted-sm">' + esc(r.note || '') + '</td>' +
        '<td><button class="row-btn edit" data-act="editProd" data-id="' + r.id + '" title="ویرایش">' + ICONS.pencil + '</button><button class="row-btn del" data-act="delProd" data-id="' + r.id + '" title="حذف">' + ICONS.trash + '</button></td></tr>';
    }).join('') : '<tr class="empty-row"><td colspan="6">رکوردی مطابق فیلترها یافت نشد.</td></tr>';

    var tSqm = sum(rows, function (r) { return r.sqm; });
    $('#prodSum').innerHTML =
      '<span class="sum-item">تعداد رکورد <b>' + Jalali.faNum(rows.length) + '</b></span>' +
      '<span class="sum-item">جمع متراژ <b style="color:var(--primary)">' + Jalali.faFloat(tSqm, 1) + ' م²</b></span>' +
      '<span class="sum-item">میانگین هر رکورد <b>' + (rows.length ? Jalali.faFloat(tSqm / rows.length, 1) : '—') + ' م²</b></span>';
  }

  function fillSelect(sel, list, allVal, allLabel, cur) {
    if (!sel) return;
    var html = '';
    if (allVal !== undefined) html += '<option value="' + allVal + '">' + allLabel + '</option>';
    html += list.map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + '</option>'; }).join('');
    sel.innerHTML = html;
    if (cur) sel.value = cur;
  }

  function bindProduction() {
    var form = $('#prodForm');
    fillDateSelects(form);
    writeDate(form);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      var obj = {
        date: readDate(form), stoneTypeId: f.stoneTypeId.value,
        sqm: parseFloat(f.sqm.value) || 0, shift: f.shift.value, note: f.note.value.trim()
      };
      var id = f.id.value;
      if (id) { Store.update('production', id, obj); toast('رکورد تولید ویرایش شد.', 'ok'); }
      else { Store.add('production', obj); toast('تولید با موفقیت ثبت شد.', 'ok'); }
      resetProdForm(); renderProduction(); updateBadges();
    });
    $('#prodCancel').addEventListener('click', resetProdForm);

    // فیلترها
    $all('#prodRange .chip').forEach(function (c) {
      c.addEventListener('click', function () {
        $all('#prodRange .chip').forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active'); ui.prodRange = c.getAttribute('data-range'); renderProduction();
      });
    });
    $('#prodFStone').addEventListener('change', function () { ui.prodFStone = this.value; renderProduction(); });

    $('#prodPdfBtn').addEventListener('click', function () {
      Reports.productionReport({ range: ui.prodRange, stone: ui.prodFStone, rows: filteredProduction() });
    });
  }

  function resetProdForm() {
    var f = $('#prodForm');
    f.reset(); f.id.value = ''; writeDate(f);
    $('#prodFormTitle').textContent = 'ثبت تولید جدید';
    $('#prodSubmit').textContent = 'ثبت تولید';
    $('#prodCancel').classList.add('hidden');
  }

  function editProd(id) {
    var r = Store.byId('production', id); if (!r) return;
    var f = $('#prodForm');
    f.id.value = r.id; writeDate(f, r.date);
    f.stoneTypeId.value = r.stoneTypeId;
    f.sqm.value = r.sqm;
    f.shift.value = r.shift || 'روز'; f.note.value = r.note || '';
    $('#prodFormTitle').textContent = 'ویرایش رکورد تولید';
    $('#prodSubmit').textContent = 'ذخیره تغییرات';
    $('#prodCancel').classList.remove('hidden');
    $('#page-production .card').scrollIntoView({ behavior: 'smooth' });
  }

  function delProd(id) {
    confirmBox('حذف رکورد تولید', 'این رکورد تولید برای همیشه حذف می‌شود. مطمئن هستید؟').then(function (ok) {
      if (ok) { Store.remove('production', id); toast('رکورد حذف شد.', 'ok'); renderProduction(); }
    });
  }

  /* ================= دستگاه‌ها ================= */
  function renderDevices() {
    var D = Store.get();
    var C = themeCols();
    var mf = $('#maintForm');
    var keepDev = mf.deviceId.value;
    fillSelect(mf.deviceId, D.devices);
    if (keepDev && D.devices.some(function (d) { return d.id === keepDev; })) mf.deviceId.value = keepDev;

    var q = ui.search.trim();
    var g = $('#devGrid');
    g.innerHTML = D.devices.length ? D.devices.map(function (d) {
      var ms = D.maints.filter(function (x) { return x.deviceId === d.id; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      if (q) {
        var devHit = (d.name + ' ' + (d.model || '') + ' ' + (d.note || '')).indexOf(q) >= 0;
        var maintHit = ms.some(function (x) { return ((x.type || '') + ' ' + (x.desc || '') + ' ' + (x.person || '')).indexOf(q) >= 0; });
        if (!devHit && !maintHit) return '';
      }
      var sc = d.status === 'فعال' ? 'st-ok' : d.status === 'توقف' ? 'st-mid' : 'st-danger';
      var nRep = ms.filter(function (x) { return x.type === 'تعمیرات'; }).length;
      var nMaint = ms.length - nRep;
      var items = ms.length ? ms.map(function (x) {
        var pill = x.type === 'تعمیرات' ? 'st-danger' : 'st-info';
        return '<div class="maint-item"><div class="mi-body"><div class="mi-top"><span class="status-pill ' + pill + '">' + esc(x.type) + '</span><span style="font-size:11.5px;color:var(--ink-3)">' + Jalali.fmt(x.date) + '</span></div>' +
          (x.desc ? '<div class="mi-desc">' + esc(x.desc) + '</div>' : '') +
          (x.person ? '<div class="mi-person">مسئول: ' + esc(x.person) + '</div>' : '') + '</div>' +
          '<button class="row-btn del" data-act="delMaint" data-id="' + x.id + '" title="حذف رخداد">' + ICONS.trash + '</button></div>';
      }).join('') : '<p class="muted-sm">هنوز رخدادی ثبت نشده است.</p>';
      return '<div class="dev-card">' +
        '<div class="dev-head"><span class="dev-name">' + esc(d.name) + '</span><span class="status-pill ' + sc + '">' + esc(d.status) + '</span>' +
        '<span style="margin-inline-start:auto;display:flex"><button class="row-btn edit" data-act="editDev" data-id="' + d.id + '" title="ویرایش دستگاه">' + ICONS.pencil + '</button>' +
        '<button class="row-btn del" data-act="delDev" data-id="' + d.id + '" title="حذف دستگاه">' + ICONS.trash + '</button></span></div>' +
        '<div class="dev-meta">' + esc(d.model || '—') + (d.note ? ' — ' + esc(d.note) : '') + '<br>تعمیرات: ' + Jalali.faNum(nRep) + ' — نگهداری: ' + Jalali.faNum(nMaint) + '</div>' +
        '<div class="dev-maint"><div class="dev-maint-title">تاریخچه تعمیرات و نگهداری</div>' + items + '</div>' +
        '</div>';
    }).join('') : '<div class="card" style="grid-column:1/-1"><p class="muted-sm">دستگاهی ثبت نشده است؛ از فرم بالا اولین دستگاه را ثبت کنید.</p></div>';
  }

  function bindDevices() {
    var form = $('#devForm');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = { name: form.name.value.trim(), model: form.model.value.trim(), status: form.status.value, note: form.note.value.trim() };
      if (form.id.value) { Store.update('devices', form.id.value, obj); toast('دستگاه ویرایش شد.', 'ok'); }
      else { Store.add('devices', obj); toast('دستگاه ثبت شد.', 'ok'); }
      resetDevForm(); renderDevices();
    });
    $('#devCancel').addEventListener('click', resetDevForm);

    // فرم تعمیرات / نگهداری
    var mf = $('#maintForm');
    fillDateSelects(mf);
    writeDate(mf);
    mf.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = { deviceId: mf.deviceId.value, type: mf.type.value, date: readDate(mf), person: mf.person.value.trim(), desc: mf.desc.value.trim() };
      if (mf.id.value) { Store.update('maints', mf.id.value, obj); toast('رخداد ویرایش شد.', 'ok'); }
      else { Store.add('maints', obj); toast('رخداد «' + obj.type + '» برای دستگاه ثبت و در تاریخچه ذخیره شد.', 'ok'); }
      resetMaintForm(); renderDevices();
    });
    $('#maintCancel').addEventListener('click', resetMaintForm);
    $('#devPdfBtn').addEventListener('click', function () { Reports.devicesReport(); });
  }
  function resetMaintForm() {
    var f = $('#maintForm'); f.reset(); f.id.value = ''; writeDate(f);
    $('#maintFormTitle').textContent = 'ثبت وضعیت تعمیرات / نگهداری';
    $('#maintSubmit').textContent = 'ثبت رخداد';
    $('#maintCancel').classList.add('hidden');
  }
  function editMaint(id) {
    var x = Store.byId('maints', id); if (!x) return;
    var f = $('#maintForm');
    f.id.value = x.id;
    f.deviceId.value = x.deviceId; f.type.value = x.type; writeDate(f, x.date);
    f.person.value = x.person || ''; f.desc.value = x.desc || '';
    $('#maintFormTitle').textContent = 'ویرایش رخداد';
    $('#maintSubmit').textContent = 'ذخیره تغییرات';
    $('#maintCancel').classList.remove('hidden');
    $('#page-devices .card').scrollIntoView({ behavior: 'smooth' });
  }
  function delMaint(id) {
    confirmBox('حذف رخداد', 'این رخداد از تاریخچه دستگاه برای همیشه حذف می‌شود. مطمئن هستید؟').then(function (ok) {
      if (ok) { Store.remove('maints', id); toast('رخداد حذف شد.', 'ok'); resetMaintForm(); renderDevices(); }
    });
  }
  function resetDevForm() {
    var f = $('#devForm'); f.reset(); f.id.value = '';
    $('#devFormTitle').textContent = 'افزودن دستگاه';
    $('#devSubmit').textContent = 'ثبت دستگاه';
    $('#devCancel').classList.add('hidden');
  }
  function editDev(id) {
    var d = Store.byId('devices', id); if (!d) return;
    var f = $('#devForm');
    f.id.value = d.id; f.name.value = d.name; f.model.value = d.model || ''; f.status.value = d.status; f.note.value = d.note || '';
    $('#devFormTitle').textContent = 'ویرایش دستگاه';
    $('#devSubmit').textContent = 'ذخیره تغییرات';
    $('#devCancel').classList.remove('hidden');
  }
  function delDev(id) {
    var n = Store.get().maints.filter(function (x) { return x.deviceId === id; }).length;
    confirmBox('حذف دستگاه', n ? 'با حذف دستگاه، ' + Jalali.faNum(n) + ' رخداد تعمیرات/نگهداری آن هم حذف می‌شود. مطمئن هستید؟' : 'دستگاه حذف شود؟').then(function (ok) {
      if (ok) {
        Store.get().maints = Store.get().maints.filter(function (x) { return x.deviceId !== id; });
        Store.save();
        Store.remove('devices', id);
        toast('دستگاه حذف شد.', 'ok'); resetDevForm(); renderDevices();
      }
    });
  }

  /* ================= انبارداری ================= */
  function renderWarehouse() {
    var D = Store.get();
    fillSelect($('#txnFItem'), D.items, 'all', 'همه کالاها', ui.txnFItem);
    fillSelect($('#itemForm [name=warehouseId]'), D.warehouses);
    fillSelect($('#txnForm [name=itemId]'), D.items);

    // عنوان‌های تعریف‌شده (برای فیلتر و پیشنهاد هنگام تایپ)
    var cats = D.items.map(function (it) { return (it.cat || '').trim(); }).filter(function (c) { return c; });
    var uniq = cats.filter(function (c, i) { return cats.indexOf(c) === i; }).sort();
    $('#catList').innerHTML = uniq.map(function (c) { return '<option value="' + esc(c) + '">'; }).join('');
    fillSelect($('#itemFCat'), uniq.map(function (c) { return { id: c, name: c }; }), 'all', 'همه عناوین', ui.itemFCat);

    // موجودی
    var stCat = $('#stockFCat'), stSt = $('#stockFSt');
    fillSelect(stCat, uniq.map(function (c) { return { id: c, name: c }; }), 'all', 'همه عناوین', ui.stockFCat);
    var qMin = parseFloat(ui.stockQMin), qMax = parseFloat(ui.stockQMax), hasMin = !isNaN(qMin), hasMax = !isNaN(qMax);
    var tb = $('#stockTable tbody');
    tb.innerHTML = D.items.length ? D.items.map(function (it) {
      var s = Store.stockOf(it.id), min = Number(it.minQty) || 0;
      var st, cls;
      if (min > 0 && s.balance < min) { st = 'کمبود — سفارش داده شود'; cls = 'st-danger'; }
      else if (min > 0 && s.balance === min) { st = 'مرز هشدار'; cls = 'st-warn'; }
      else if (s.balance <= 0) { st = 'خالی'; cls = 'st-mid'; }
      else { st = 'مناسب'; cls = 'st-ok'; }
      if (ui.stockFCat !== 'all' && (it.cat || '').trim() !== ui.stockFCat) return '';
      if (ui.stockFSt !== 'all' && st !== ui.stockFSt) return '';
      if (hasMin && s.balance < qMin) return '';
      if (hasMax && s.balance > qMax) return '';
      var q = ui.search.trim();
      if (q && (it.name + ' ' + (it.cat || '') + ' ' + Store.whName(it.warehouseId)).indexOf(q) < 0) return '';
      return '<tr><td><b>' + esc(it.name) + '</b></td><td>' + esc(it.cat || '—') + '</td><td>' + esc(Store.whName(it.warehouseId)) + '</td><td>' + esc(it.unit) + '</td><td class="num">' + Jalali.faFloat(s.in, 1) + '</td><td class="num">' + Jalali.faFloat(s.out, 1) + '</td><td class="num" style="color:var(--primary)">' + Jalali.faFloat(s.balance, 1) + '</td><td>' + (min ? Jalali.faFloat(min, 0) : '—') + '</td><td><span class="status-pill ' + cls + '">' + st + '</span></td></tr>';
    }).join('') : '<tr class="empty-row"><td colspan="9">کالایی ثبت نشده است.</td></tr>';

    // کالاها
    tb = $('#itemTable tbody');
    tb.innerHTML = D.items.length ? D.items.filter(function (it) {
      if (ui.itemFCat !== 'all' && (it.cat || '').trim() !== ui.itemFCat) return false;
      var q = ui.search.trim();
      if (q && (it.name + ' ' + (it.cat || '') + ' ' + Store.whName(it.warehouseId) + ' ' + (it.note || '')).indexOf(q) < 0) return false;
      return true;
    }).map(function (it) {
      var s = Store.stockOf(it.id);
      return '<tr><td><b>' + esc(it.name) + '</b></td><td>' + esc(it.cat || '—') + '</td><td>' + esc(Store.whName(it.warehouseId)) + '</td><td>' + esc(it.unit) + '</td><td>' + (it.minQty ? Jalali.faFloat(it.minQty, 0) : '—') + '</td><td class="num">' + Jalali.faFloat(s.balance, 1) + '</td><td class="muted-sm">' + esc(it.note || '') + '</td>' +
        '<td><button class="row-btn edit" data-act="editItem" data-id="' + it.id + '">' + ICONS.pencil + '</button><button class="row-btn del" data-act="delItem" data-id="' + it.id + '">' + ICONS.trash + '</button></td></tr>';
    }).join('') : '<tr class="empty-row"><td colspan="8">کالایی ثبت نشده است.</td></tr>';

    // تراکنش‌ها
    var rk = Store.rangeKeys(ui.txnRange);
    var rows = D.txns.filter(function (t) {
      if (t.date < rk[0] || t.date > rk[1]) return false;
      if (ui.txnFType !== 'all' && t.type !== ui.txnFType) return false;
      if (ui.txnFItem !== 'all' && t.itemId !== ui.txnFItem) return false;
      var tMin = parseFloat(ui.txnQMin), tMax = parseFloat(ui.txnQMax);
      if (!isNaN(tMin) && t.qty < tMin) return false;
      if (!isNaN(tMax) && t.qty > tMax) return false;
      if (ui.search.trim() && (Store.itemName(t.itemId) + ' ' + (t.ref || '') + ' ' + (t.note || '')).indexOf(ui.search.trim()) < 0) return false;
      return true;
    }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    tb = $('#txnTable tbody');
    tb.innerHTML = rows.length ? rows.map(function (t) {
      var it = Store.byId('items', t.itemId);
      return '<tr><td>' + Jalali.fmt(t.date) + '</td><td><span class="status-pill ' + (t.type === 'in' ? 'st-ok' : 'st-danger') + '">' + (t.type === 'in' ? 'ورود' : 'خروج') + '</span></td><td><b>' + esc(Store.itemName(t.itemId)) + '</b></td><td class="num">' + Jalali.faFloat(t.qty, 1) + '</td><td>' + esc(it ? it.unit : '') + '</td><td>' + esc(t.ref || '—') + '</td><td class="muted-sm">' + esc(t.note || '') + '</td>' +
        '<td><button class="row-btn edit" data-act="editTxn" data-id="' + t.id + '">' + ICONS.pencil + '</button><button class="row-btn del" data-act="delTxn" data-id="' + t.id + '">' + ICONS.trash + '</button></td></tr>';
    }).join('') : '<tr class="empty-row"><td colspan="8">تراکنشی یافت نشد.</td></tr>';

    // انبارها
    tb = $('#whTable tbody');
    tb.innerHTML = D.warehouses.length ? D.warehouses.map(function (w) {
      var n = D.items.filter(function (it) { return it.warehouseId === w.id; }).length;
      return '<tr><td><b>' + esc(w.name) + '</b></td><td>' + esc(w.location || '—') + '</td><td>' + Jalali.faNum(n) + '</td>' +
        '<td><button class="row-btn edit" data-act="editWh" data-id="' + w.id + '">' + ICONS.pencil + '</button><button class="row-btn del" data-act="delWh" data-id="' + w.id + '">' + ICONS.trash + '</button></td></tr>';
    }).join('') : '<tr class="empty-row"><td colspan="4">انباری ثبت نشده است.</td></tr>';
  }

  function bindWarehouse() {
    $all('#whTabs .tab').forEach(function (t) {
      t.addEventListener('click', function () {
        $all('#whTabs .tab').forEach(function (x) { x.classList.remove('active'); });
        t.classList.add('active');
        var tab = t.getAttribute('data-tab');
        $all('[data-tabbody]').forEach(function (b) { b.classList.toggle('hidden', b.getAttribute('data-tabbody') !== tab); });
      });
    });

    // کالا
    var itemForm = $('#itemForm');
    itemForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = { name: itemForm.name.value.trim(), cat: itemForm.cat.value.trim(), warehouseId: itemForm.warehouseId.value, unit: itemForm.unit.value, minQty: parseFloat(itemForm.minQty.value) || 0, note: itemForm.note.value.trim() };
      if (itemForm.id.value) { Store.update('items', itemForm.id.value, obj); toast('کالا ویرایش شد.', 'ok'); }
      else { Store.add('items', obj); toast('کالا ثبت شد.', 'ok'); }
      resetItemForm(); renderWarehouse();
    });
    $('#itemCancel').addEventListener('click', resetItemForm);

    // تراکنش
    var txnForm = $('#txnForm');
    fillDateSelects(txnForm);
    writeDate(txnForm);
    txnForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = { date: readDate(txnForm), itemId: txnForm.itemId.value, type: txnForm.type.value, qty: parseFloat(txnForm.qty.value) || 0, ref: txnForm.ref.value.trim(), note: txnForm.note.value.trim() };
      if (txnForm.id.value) { Store.update('txns', txnForm.id.value, obj); toast('تراکنش ویرایش شد.', 'ok'); }
      else { Store.add('txns', obj); toast('تراکنش انبار ثبت شد.', 'ok'); }
      resetTxnForm(); renderWarehouse();
    });
    $('#txnCancel').addEventListener('click', resetTxnForm);
    $all('#txnRange .chip').forEach(function (c) {
      c.addEventListener('click', function () {
        $all('#txnRange .chip').forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active'); ui.txnRange = c.getAttribute('data-range'); renderWarehouse();
      });
    });
    $('#txnFType').addEventListener('change', function () { ui.txnFType = this.value; renderWarehouse(); });
    $('#txnFItem').addEventListener('change', function () { ui.txnFItem = this.value; renderWarehouse(); });
    $('#itemFCat').addEventListener('change', function () { ui.itemFCat = this.value; renderWarehouse(); });
    $('#stockFCat').addEventListener('change', function () { ui.stockFCat = this.value; renderWarehouse(); });
    $('#stockFSt').addEventListener('change', function () { ui.stockFSt = this.value; renderWarehouse(); });
    $('#stockQMin').addEventListener('input', function () { ui.stockQMin = this.value; renderWarehouse(); });
    $('#stockQMax').addEventListener('input', function () { ui.stockQMax = this.value; renderWarehouse(); });
    $('#txnQMin').addEventListener('input', function () { ui.txnQMin = this.value; renderWarehouse(); });
    $('#txnQMax').addEventListener('input', function () { ui.txnQMax = this.value; renderWarehouse(); });

    // انبار
    var whForm = $('#whForm');
    whForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = { name: whForm.name.value.trim(), location: whForm.location.value.trim() };
      if (whForm.id.value) { Store.update('warehouses', whForm.id.value, obj); toast('انبار ویرایش شد.', 'ok'); }
      else { Store.add('warehouses', obj); toast('انبار ثبت شد.', 'ok'); }
      resetWhForm(); renderWarehouse();
    });
    $('#whCancel').addEventListener('click', resetWhForm);

    $('#stockPdfBtn').addEventListener('click', function () { Reports.stockReport(); });
    $('#txnPdfBtn').addEventListener('click', function () { Reports.txnsReport({ rows: null, range: ui.txnRange, type: ui.txnFType, item: ui.txnFItem }); });
  }

  function resetItemForm() { var f = $('#itemForm'); f.reset(); f.id.value = ''; $('#itemFormTitle').textContent = 'افزودن کالا'; $('#itemSubmit').textContent = 'ثبت کالا'; $('#itemCancel').classList.add('hidden'); }
  function resetTxnForm() { var f = $('#txnForm'); f.reset(); f.id.value = ''; writeDate(f); $('#txnSubmit').textContent = 'ثبت تراکنش'; $('#txnCancel').classList.add('hidden'); }
  function resetWhForm() { var f = $('#whForm'); f.reset(); f.id.value = ''; $('#whFormTitle').textContent = 'افزودن انبار'; $('#whSubmit').textContent = 'ثبت انبار'; $('#whCancel').classList.add('hidden'); }

  function editItem(id) {
    var it = Store.byId('items', id); if (!it) return;
    var f = $('#itemForm');
    f.id.value = it.id; f.name.value = it.name; f.cat.value = it.cat || ''; f.warehouseId.value = it.warehouseId; f.unit.value = it.unit; f.minQty.value = it.minQty || ''; f.note.value = it.note || '';
    $('#itemFormTitle').textContent = 'ویرایش کالا'; $('#itemSubmit').textContent = 'ذخیره تغییرات'; $('#itemCancel').classList.remove('hidden');
    $('#whTabs [data-tab="items"]').click();
  }
  function delItem(id) {
    var n = Store.get().txns.filter(function (t) { return t.itemId === id; }).length;
    confirmBox('حذف کالا', n ? 'این کالا ' + Jalali.faNum(n) + ' تراکنش دارد؛ همه همراه کالا حذف می‌شوند. ادامه می‌دهید؟' : 'کالا حذف شود؟').then(function (ok) {
      if (ok) {
        Store.get().txns = Store.get().txns.filter(function (t) { return t.itemId !== id; });
        Store.save(); Store.remove('items', id);
        toast('کالا حذف شد.', 'ok'); resetItemForm(); renderWarehouse();
      }
    });
  }
  function editTxn(id) {
    var t = Store.byId('txns', id); if (!t) return;
    var f = $('#txnForm');
    f.id.value = t.id; writeDate(f, t.date); f.itemId.value = t.itemId; f.type.value = t.type; f.qty.value = t.qty; f.ref.value = t.ref || ''; f.note.value = t.note || '';
    $('#txnSubmit').textContent = 'ذخیره تغییرات'; $('#txnCancel').classList.remove('hidden');
    $('#whTabs [data-tab="txns"]').click();
  }
  function delTxn(id) {
    confirmBox('حذف تراکنش', 'تراکنش انبار حذف شود؟').then(function (ok) {
      if (ok) { Store.remove('txns', id); toast('تراکنش حذف شد.', 'ok'); renderWarehouse(); }
    });
  }
  function editWh(id) {
    var w = Store.byId('warehouses', id); if (!w) return;
    var f = $('#whForm');
    f.id.value = w.id; f.name.value = w.name; f.location.value = w.location || '';
    $('#whFormTitle').textContent = 'ویرایش انبار'; $('#whSubmit').textContent = 'ذخیره تغییرات'; $('#whCancel').classList.remove('hidden');
    $('#whTabs [data-tab="whs"]').click();
  }
  function delWh(id) {
    var n = Store.get().items.filter(function (it) { return it.warehouseId === id; }).length;
    if (n) { toast('ابتدا ' + Jalali.faNum(n) + ' کالای این انبار را جابه‌جا یا حذف کنید.', 'err'); return; }
    confirmBox('حذف انبار', 'انبار حذف شود؟').then(function (ok) {
      if (ok) { Store.remove('warehouses', id); toast('انبار حذف شد.', 'ok'); resetWhForm(); renderWarehouse(); }
    });
  }

  /* ================= انبار کوپ ================= */
  function renderCoups() {
    var D = Store.get();
    fillSelect($('#coupFStone'), D.stoneTypes, 'all', 'همه انواع سنگ', ui.coupFStone);
    var f = $('#coupForm');
    var keepStone = f.stoneTypeId.value;
    fillSelect(f.stoneTypeId, D.stoneTypes);
    if (keepStone && D.stoneTypes.some(function (s) { return s.id === keepStone; })) f.stoneTypeId.value = keepStone;

    var rows = D.coups.filter(function (c) {
      if (ui.coupFilter === 'in' && c.status !== 'در انبار') return false;
      if (ui.coupFilter === 'cut' && c.status !== 'بریده‌شده') return false;
      if (ui.coupFStone !== 'all' && c.stoneTypeId !== ui.coupFStone) return false;
      var q = ui.search.trim();
      if (q && ((c.code || '') + ' ' + Store.stoneName(c.stoneTypeId) + ' ' + (c.note || '')).indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return (a.date + (a.code || '')) < (b.date + (b.code || '')) ? 1 : -1; });

    var inS = D.coups.filter(function (c) { return c.status === 'در انبار'; });
    $('#coupSum').innerHTML =
      '<span class="sum-item">کوپ در انبار <b>' + Jalali.faNum(inS.length) + '</b></span>' +
      '<span class="sum-item">وزن در انبار <b style="color:var(--primary)">' + Jalali.faFloat(sum(inS, function (c) { return c.tons; }), 3) + ' تن</b></span>' +
      '<span class="sum-item">کل کوپ‌ها <b>' + Jalali.faNum(D.coups.length) + '</b></span>' +
      '<span class="sum-item">بریده‌شده <b>' + Jalali.faNum(D.coups.length - inS.length) + '</b></span>';

    var tb = $('#coupTable tbody');
    tb.innerHTML = rows.length ? rows.map(function (c) {
      var isCut = c.status === 'بریده‌شده';
      return '<tr><td><b>' + esc(c.code) + '</b></td><td>' + Jalali.fmt(c.date) + '</td><td>' + esc(Store.stoneName(c.stoneTypeId)) + '</td>' +
        '<td class="num">' + Jalali.faFloat(c.tons, 3) + '</td>' +
        '<td><span class="status-pill ' + (isCut ? 'st-done' : 'st-ok') + '">' + esc(c.status) + (isCut && c.cutDate ? ' — ' + Jalali.fmt(c.cutDate) : '') + '</span></td>' +
        '<td>' + (isCut ? '' : '<button class="row-btn" data-act="cutCoup" data-id="' + c.id + '" title="برش شد (خروج از انبار)" style="color:var(--green)">' + ICONS.check + '</button>') +
        '<button class="row-btn edit" data-act="editCoup" data-id="' + c.id + '" title="ویرایش">' + ICONS.pencil + '</button>' +
        '<button class="row-btn del" data-act="delCoup" data-id="' + c.id + '" title="حذف">' + ICONS.trash + '</button></td></tr>';
    }).join('') : '<tr class="empty-row"><td colspan="6">کوپی ثبت نشده است.</td></tr>';
  }

  function bindCoups() {
    var form = $('#coupForm');
    fillDateSelects(form);
    writeDate(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = {
        code: form.code.value.trim(), date: readDate(form), stoneTypeId: form.stoneTypeId.value,
        tons: parseFloat(form.tons.value) || 0, status: 'در انبار', cutDate: '', note: form.note.value.trim()
      };
      var id = form.id.value;
      if (id) {
        var old = Store.byId('coups', id);
        obj.status = old ? old.status : 'در انبار';
        obj.cutDate = old ? old.cutDate : '';
        Store.update('coups', id, obj); toast('کوپ ویرایش شد.', 'ok');
      } else {
        if (!obj.code) obj.code = 'ک-' + Jalali.faNum(Store.get().coups.length + 101);
        Store.add('coups', obj); toast('کوپ در انبار ثبت شد.', 'ok');
      }
      resetCoupForm(); renderCoups();
    });
    $('#coupCancel').addEventListener('click', resetCoupForm);
    $all('#coupFilter .chip').forEach(function (c) {
      c.addEventListener('click', function () {
        $all('#coupFilter .chip').forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active'); ui.coupFilter = c.getAttribute('data-f'); renderCoups();
      });
    });
    $('#coupFStone').addEventListener('change', function () { ui.coupFStone = this.value; renderCoups(); });
    $('#coupPdfBtn').addEventListener('click', function () { Reports.coupsReport(); });
  }
  function resetCoupForm() {
    var f = $('#coupForm'); f.reset(); f.id.value = ''; writeDate(f);
    $('#coupFormTitle').textContent = 'ثبت کوپ جدید'; $('#coupSubmit').textContent = 'ثبت کوپ'; $('#coupCancel').classList.add('hidden');
  }
  function editCoup(id) {
    var c = Store.byId('coups', id); if (!c) return;
    var f = $('#coupForm');
    f.id.value = c.id; writeDate(f, c.date);
    f.code.value = c.code || ''; f.stoneTypeId.value = c.stoneTypeId;
    f.tons.value = c.tons; f.note.value = c.note || '';
    $('#coupFormTitle').textContent = 'ویرایش کوپ'; $('#coupSubmit').textContent = 'ذخیره تغییرات'; $('#coupCancel').classList.remove('hidden');
    $('#page-coups .card').scrollIntoView({ behavior: 'smooth' });
  }
  function cutCoup(id) {
    var c = Store.byId('coups', id); if (!c) return;
    confirmBox('برش کوپ', 'کوپ «' + c.code + '» به‌عنوان بریده‌شده ثبت شود و از موجودی انبار کوپ خارج شود؟').then(function (ok) {
      if (ok) {
        Store.update('coups', id, { status: 'بریده‌شده', cutDate: Jalali.todayKey() });
        toast('کوپ بریده‌شده ثبت شد.', 'ok');
        renderCoups();
      }
    });
  }
  function delCoup(id) {
    confirmBox('حذف کوپ', 'این کوپ برای همیشه حذف می‌شود. مطمئن هستید؟').then(function (ok) {
      if (ok) { Store.remove('coups', id); toast('کوپ حذف شد.', 'ok'); resetCoupForm(); renderCoups(); }
    });
  }

  /* ================= فرآوری (پالت‌های آهنی) ================= */
  function renderPallets() {
    var D = Store.get();
    var f = $('#palForm');
    var keepStone = f.stoneTypeId.value;
    fillSelect(f.stoneTypeId, D.stoneTypes);
    if (keepStone && D.stoneTypes.some(function (s) { return s.id === keepStone; })) f.stoneTypeId.value = keepStone;

    var ps = D.pallets.filter(function (p) {
      var q = ui.search.trim();
      if (q && ((p.code || '') + ' ' + Store.stoneName(p.stoneTypeId) + ' ' + (p.note || '')).indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });

    var total = sum(D.pallets, palletSqm);
    var nStones = D.pallets.reduce(function (a, p) { return a + p.items.reduce(function (b, it) { return b + (Number(it.qty) || 0); }, 0); }, 0);
    $('#palSum').innerHTML =
      '<span class="sum-item">تعداد پالت <b>' + Jalali.faNum(D.pallets.length) + '</b></span>' +
      '<span class="sum-item">مجموع متراژ فرآوری <b style="color:var(--primary)">' + Jalali.faFloat(total, 2) + ' م²</b></span>' +
      '<span class="sum-item">میانگین هر پالت <b>' + (D.pallets.length ? Jalali.faFloat(total / D.pallets.length, 2) : '—') + ' م²</b></span>' +
      '<span class="sum-item">مجموع تعداد سنگ <b>' + Jalali.faNum(nStones) + '</b></span>';

    var g = $('#palGrid');
    g.innerHTML = ps.length ? ps.map(function (p) {
      var tSqm = palletSqm(p);
      var n = p.items.reduce(function (a, it) { return a + (Number(it.qty) || 0); }, 0);
      var rowsHtml = (p.items || []).map(function (it, i) {
        var sq = Math.round((Number(it.L) || 0) * (Number(it.W) || 0) * (Number(it.qty) || 0) / 10000 * 100) / 100;
        return '<div class="pal-row"><b>' + Jalali.faNum(it.L) + ' × ' + Jalali.faNum(it.W) + '</b><span>سانتیمتر</span><span>× ' + Jalali.faNum(it.qty) + ' عدد</span><span class="sqm">' + Jalali.faFloat(sq, 2) + ' م²</span>' +
          '<button class="row-btn del" data-act="delPalItem" data-id="' + p.id + '" data-idx="' + i + '" title="حذف قلم">' + ICONS.trash + '</button></div>';
      }).join('') || '<p class="muted-sm">هنوز سنگی روی این پالت ثبت نشده است.</p>';
      return '<div class="pal-card">' +
        '<div class="pal-head"><span class="pal-code">' + esc(p.code) + '</span><span class="pal-meta">' + Jalali.fmt(p.date) + ' — ' + esc(Store.stoneName(p.stoneTypeId)) + (p.note ? '<br>' + esc(p.note) : '') + '</span>' +
        '<span style="margin-inline-start:auto;display:flex"><button class="row-btn edit" data-act="editPal" data-id="' + p.id + '" title="ویرایش پالت">' + ICONS.pencil + '</button>' +
        '<button class="row-btn del" data-act="delPal" data-id="' + p.id + '" title="حذف پالت">' + ICONS.trash + '</button></span></div>' +
        '<div class="pal-items">' + rowsHtml + '</div>' +
        '<div class="pal-form">' +
        '<label class="fg"><span>طول</span><input type="number" id="piL-' + p.id + '" min="0" step="0.1" placeholder="60"></label>' +
        '<label class="fg"><span>عرض</span><input type="number" id="piW-' + p.id + '" min="0" step="0.1" placeholder="40"></label>' +
        '<label class="fg"><span>تعداد</span><input type="number" id="piQ-' + p.id + '" min="1" step="1" placeholder="10"></label>' +
        '<button class="btn btn-primary btn-sm" data-act="addPalItem" data-id="' + p.id + '">افزودن سنگ</button>' +
        '</div>' +
        '<div class="pal-total"><span>خروجی پالت (' + Jalali.faNum(n) + ' سنگ)</span><b>' + Jalali.faFloat(tSqm, 2) + ' م²</b></div>' +
        '</div>';
    }).join('') : '<div class="card" style="grid-column:1/-1"><p class="muted-sm">پالتی ثبت نشده است؛ از فرم بالا اولین پالت را ثبت کنید.</p></div>';
  }

  function bindPallets() {
    var form = $('#palForm');
    fillDateSelects(form);
    writeDate(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = {
        code: form.code.value.trim(), date: readDate(form), stoneTypeId: form.stoneTypeId.value, note: form.note.value.trim(), items: []
      };
      if (!obj.code) obj.code = 'P-' + (Store.get().pallets.length + 101);
      if (form.id.value) {
        obj.items = (Store.byId('pallets', form.id.value) || {}).items || [];
        Store.update('pallets', form.id.value, obj);
        toast('پالت «' + obj.code + '» ویرایش شد.', 'ok');
      } else {
        Store.add('pallets', obj);
        toast('پالت «' + obj.code + '» ثبت شد؛ حالا سنگ‌ها را اضافه کنید.', 'ok');
      }
      resetPalForm();
      renderPallets();
    });
    $('#palCancel').addEventListener('click', resetPalForm);
    $('#palPdfBtn').addEventListener('click', function () { Reports.palletsReport({ range: 'all' }); });
  }

  function resetPalForm() {
    var f = $('#palForm');
    f.reset(); f.id.value = ''; writeDate(f);
    $('#palFormTitle').textContent = 'ثبت پالت جدید'; $('#palSubmit').textContent = 'ثبت پالت'; $('#palCancel').classList.add('hidden');
  }

  function editPal(id) {
    var p = Store.byId('pallets', id); if (!p) return;
    var f = $('#palForm');
    f.id.value = p.id; f.code.value = p.code || ''; writeDate(f, p.date); f.stoneTypeId.value = p.stoneTypeId; f.note.value = p.note || '';
    $('#palFormTitle').textContent = 'ویرایش پالت «' + (p.code || '') + '»'; $('#palSubmit').textContent = 'ذخیره تغییرات'; $('#palCancel').classList.remove('hidden');
    f.scrollIntoView({ behavior: 'smooth', block: 'start' });
    f.code.focus();
  }

  function addPalItem(id) {
    var p = Store.byId('pallets', id); if (!p) return;
    var L = parseFloat(($('#piL-' + id) || {}).value), W = parseFloat(($('#piW-' + id) || {}).value), Q = parseInt(($('#piQ-' + id) || {}).value, 10);
    if (!L || !W || !Q) { toast('طول، عرض و تعداد سنگ را وارد کنید.', 'err'); return; }
    p.items = p.items || [];
    p.items.push({ L: L, W: W, qty: Q });
    Store.save();
    var sq = Math.round(L * W * Q / 10000 * 100) / 100;
    toast(Jalali.faFloat(sq, 2) + ' متر مربع به پالت «' + p.code + '» اضافه شد.', 'ok');
    renderPallets();
  }
  function delPalItem(id, idx) {
    var p = Store.byId('pallets', id); if (!p || !p.items || !p.items[idx]) return;
    p.items.splice(idx, 1);
    Store.save();
    renderPallets();
  }
  function delPal(id) {
    var p = Store.byId('pallets', id); if (!p) return;
    confirmBox('حذف پالت', 'پالت «' + p.code + '» با ' + Jalali.faNum((p.items || []).length) + ' قلم سنگ حذف شود؟').then(function (ok) {
      if (ok) { Store.remove('pallets', id); toast('پالت حذف شد.', 'ok'); renderPallets(); }
    });
  }

  /* ================= یادآوری‌ها ================= */
  function renderReminders() {
    var D = Store.get();
    var list = Store.sortReminders(D.reminders).filter(function (r) {
      if (ui.remFilter === 'open' && r.done) return false;
      if (ui.remFilter === 'done' && !r.done) return false;
      if (ui.search.trim() && (r.title + ' ' + (r.desc || '')).indexOf(ui.search.trim()) < 0) return false;
      return true;
    });
    var wrap = $('#remList');
    wrap.innerHTML = list.length ? list.map(function (r) {
      var st = remStatus(r);
      return '<div class="rem-card' + (r.done ? ' done' : '') + '">' +
        '<div class="rem-top"><div style="flex:1"><div class="rem-title">' + esc(r.title) + (r.importance === 'مهم' ? ' <span class="status-pill st-danger">مهم</span>' : '') + '</div></div>' +
        '<span class="status-pill ' + st.cls + '">' + st.label + '</span></div>' +
        '<span class="rem-date"><span data-ico="calendar"></span>' + Jalali.fmt(r.date) + '</span>' +
        (r.desc ? '<div class="rem-desc">' + esc(r.desc) + '</div>' : '') +
        '<div class="rem-actions"><label class="done-lbl"><input type="checkbox" data-act="toggleRem" data-id="' + r.id + '"' + (r.done ? ' checked' : '') + '> انجام شد</label><span class="spacer"></span>' +
        '<button class="row-btn edit" data-act="editRem" data-id="' + r.id + '">' + ICONS.pencil + '</button>' +
        '<button class="row-btn del" data-act="delRem" data-id="' + r.id + '">' + ICONS.trash + '</button></div>' +
        '</div>';
    }).join('') : '<div class="card" style="grid-column:1/-1"><p class="muted-sm">یادآوری‌ای در این دسته نیست.</p></div>';
    wrap.querySelectorAll('[data-ico]').forEach(function (el) { var n = el.getAttribute('data-ico'); if (ICONS[n]) el.innerHTML = ICONS[n]; });
    wrap.querySelectorAll('svg').forEach(function (s) { s.style.width = '14px'; s.style.height = '14px'; });
  }

  function bindReminders() {
    var form = $('#remForm');
    fillDateSelects(form);
    writeDate(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = { title: form.title.value.trim(), date: readDate(form), importance: form.importance.value, desc: form.desc.value.trim(), done: false };
      var id = form.id.value;
      if (id) {
        var old = Store.byId('reminders', id);
        obj.done = old ? !!old.done : false;
        Store.update('reminders', id, obj); toast('یادآوری ویرایش شد.', 'ok');
      } else { Store.add('reminders', obj); toast('یادآوری ثبت شد.', 'ok'); }
      resetRemForm(); renderReminders(); updateBadges();
    });
    $('#remCancel').addEventListener('click', resetRemForm);
    $all('#remFilter .chip').forEach(function (c) {
      c.addEventListener('click', function () {
        $all('#remFilter .chip').forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active'); ui.remFilter = c.getAttribute('data-f'); renderReminders();
      });
    });
    $('#remPdfBtn').addEventListener('click', function () { Reports.remindersReport(); });
  }
  function resetRemForm() {
    var f = $('#remForm'); f.reset(); f.id.value = ''; writeDate(f);
    $('#remFormTitle').textContent = 'ثبت یادآوری جدید'; $('#remSubmit').textContent = 'ثبت یادآوری'; $('#remCancel').classList.add('hidden');
  }
  function editRem(id) {
    var r = Store.byId('reminders', id); if (!r) return;
    var f = $('#remForm');
    f.id.value = r.id; writeDate(f, r.date); f.title.value = r.title; f.importance.value = r.importance || 'عادی'; f.desc.value = r.desc || '';
    $('#remFormTitle').textContent = 'ویرایش یادآوری'; $('#remSubmit').textContent = 'ذخیره تغییرات'; $('#remCancel').classList.remove('hidden');
    $('#page-reminders .card').scrollIntoView({ behavior: 'smooth' });
  }
  function delRem(id) {
    confirmBox('حذف یادآوری', 'این یادآوری حذف شود؟').then(function (ok) {
      if (ok) { Store.remove('reminders', id); toast('یادآوری حذف شد.', 'ok'); renderReminders(); updateBadges(); }
    });
  }
  function toggleRem(id, checked) {
    Store.update('reminders', id, { done: checked });
    renderReminders(); updateBadges();
  }

  function updateBadges() {
    var D = Store.get();
    var open = D.reminders.filter(function (r) { return !r.done; }).length;
    var urgent = D.reminders.filter(function (r) { return !r.done && Jalali.daysFromToday(r.date) <= 0; }).length;
    var b = $('#remBadge');
    b.textContent = Jalali.faNum(open);
    b.classList.toggle('zero', open === 0);
    var bd = $('#bellDot');
    bd.textContent = Jalali.faNum(urgent);
    bd.classList.toggle('zero', urgent === 0);
  }

  /* ================= گزارش‌گیری ================= */
  function renderReportsPage() {
    var D = Store.get();
    fillSelect($('#repFStone'), D.stoneTypes, 'all', 'همه انواع سنگ', ui.repFStone);
    var items = [
      { id: 'production', ico: 'gauge', c: 'var(--primary-soft);color:var(--primary)', t: 'گزارش آنالیز تولید', d: 'جدول رکوردهای تولید (متراژ م²) با فیلتر تاریخ و نوع سنگ به‌همراه جمع کل — ابعاد A4' },
      { id: 'maints', ico: 'wrench', c: 'var(--green-soft);color:var(--green)', t: 'گزارش تعمیرات و نگهداری', d: 'تاریخچه کامل رخدادهای هر دستگاه: نوع، تاریخ، مسئول و توضیحات' },
      { id: 'coups', ico: 'archive', c: 'var(--purple-soft);color:var(--purple)', t: 'گزارش انبار کوپ', d: 'کوپ‌های ورودی با ابعاد، وزن و وضعیت برش' },
      { id: 'pallets', ico: 'layers', c: 'var(--orange-soft);color:#f5a623', t: 'گزارش وضعیت پالت‌ها', d: 'متراژ خروجی هر پالت آهنی به‌همراه ریز ابعاد و تعداد سنگ‌ها بر حسب متر مربع' },
      { id: 'stock', ico: 'box', c: 'var(--purple-soft);color:var(--purple)', t: 'گزارش موجودی انبار', d: 'موجودی همه کالاها با ورود/خروج، حد هشدار و وضعیت' },
      { id: 'txns', ico: 'db', c: 'var(--orange-soft);color:#c07a00', t: 'گزارش تراکنش‌های انبار', d: 'فهرست کامل ورود و خروج کالاها با مرجع و توضیح' },
      { id: 'reminders', ico: 'bell', c: 'var(--red-soft);color:var(--red)', t: 'گزارش یادآوری‌ها', d: 'یادآوری‌ها مرتب بر اساس تاریخ شمسی با وضعیت و اهمیت' },
      { id: 'devices', ico: 'settings', c: 'var(--primary-soft);color:var(--primary)', t: 'گزارش دستگاه‌ها', d: 'مشخصات، وضعیت و تعداد رخدادهای تعمیرات/نگهداری هر دستگاه' },
      { id: 'overview', ico: 'file', c: 'var(--green-soft);color:var(--green)', t: 'گزارش کلی مدیریتی', d: 'خلاصه کامل: KPIها، تولید ماهانه، سهم سنگ‌ها، انبار، دستگاه‌ها و یادآوری‌ها' }
    ];
    var q = ui.search.trim();
    if (q) items = items.filter(function (x) { return (x.t + ' ' + x.d).indexOf(q) >= 0; });
    $('#repGrid').innerHTML = items.map(function (x) {
      return '<div class="rep-card"><div class="rep-ico" style="background:' + x.c + '"><span data-ico="' + x.ico + '"></span></div><h3>' + x.t + '</h3><p>' + x.d + '</p><button class="btn btn-primary" data-act="repGen" data-rep="' + x.id + '"><span data-ico="download"></span> دریافت PDF</button></div>';
    }).join('') || '<p class="muted-sm" style="grid-column:1/-1">گزارشی با این عبارت یافت نشد.</p>';
    $('#repGrid').querySelectorAll('[data-ico]').forEach(function (el) { var n = el.getAttribute('data-ico'); if (ICONS[n]) el.innerHTML = ICONS[n]; });
  }

  function bindReports() {
    $all('#repRange .chip').forEach(function (c) {
      c.addEventListener('click', function () {
        $all('#repRange .chip').forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active'); ui.repRange = c.getAttribute('data-range');
      });
    });
    $('#repFStone').addEventListener('change', function () { ui.repFStone = this.value; });
  }

  function genReport(id) {
    if (id === 'production') {
      Reports.productionReport({ range: ui.repRange, stone: ui.repFStone, rows: null });
    } else if (id === 'maints') Reports.maintsReport({ range: ui.repRange });
    else if (id === 'coups') Reports.coupsReport();
    else if (id === 'pallets') Reports.palletsReport({ range: ui.repRange });
    else if (id === 'stock') Reports.stockReport();
    else if (id === 'txns') Reports.txnsReport({ rows: null, range: ui.repRange, type: 'all', item: 'all' });
    else if (id === 'reminders') Reports.remindersReport();
    else if (id === 'devices') Reports.devicesReport();
    else if (id === 'overview') Reports.overviewReport({ range: ui.repRange, stone: ui.repFStone });
  }

  /* ================= پشتیبان‌گیری ================= */
  function renderBackup() {
    var D = Store.get();
    $('#bkInfo').textContent = 'آخرین پشتیبان‌گیری: ' + (D.settings.lastBackup ? Jalali.fmt(D.settings.lastBackup) + ' — ' : 'هنوز انجام نشده — ') +
      Jalali.faNum(D.production.length) + ' رکورد تولید، ' + Jalali.faNum(D.coups.length) + ' کوپ، ' + Jalali.faNum(D.pallets.length) + ' پالت، ' +
      Jalali.faNum(D.maints.length) + ' رخداد تعمیرات/نگهداری، ' + Jalali.faNum(D.txns.length) + ' تراکنش انبار، ' + Jalali.faNum(D.reminders.length) + ' یادآوری';
  }
  function bindBackup() {
    $('#bkDownload').addEventListener('click', Reports.downloadBackup);
    if (window.AndroidBridge && window.AndroidBridge.shareFile) {
      var bs = $('#bkShare');
      bs.classList.remove('hidden');
      bs.addEventListener('click', Reports.shareBackup);
    }
    $('#bkCopy').addEventListener('click', function () {
      var txt = Store.exportJSON();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { toast('محتوای پشتیبان کپی شد.', 'ok'); }, function () { fallbackCopy(txt); });
      } else fallbackCopy(txt);
    });
    function fallbackCopy(txt) {
      var ta = $('#bkText'); ta.value = txt; ta.select();
      try { document.execCommand('copy'); toast('محتوا کپی شد (در کادر پایین هم موجود است).', 'ok'); } catch (e) { toast('کپی ناموفق بود؛ متن در کادر پایین قرار گرفت.', 'err'); }
    }
    $('#bkFile').addEventListener('change', function () {
      var f = this.files[0]; if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          Store.importJSON(reader.result);
          toast('بازیابی با موفقیت انجام شد.', 'ok');
          renderAll(); showPage('dashboard');
        } catch (e) { toast('فایل معتبر نیست: ' + e.message, 'err'); }
      };
      reader.readAsText(f);
      this.value = '';
    });
    $('#bkPaste').addEventListener('click', function () {
      var t = $('#bkText').value.trim();
      if (!t) { toast('ابتدا محتوای پشتیبان را بچسبانید.', 'err'); return; }
      try {
        Store.importJSON(t);
        toast('بازیابی دستی انجام شد.', 'ok');
        renderAll(); showPage('dashboard');
      } catch (e) { toast('متن وارد شده معتبر نیست.', 'err'); }
    });
    $('#bkDemo').addEventListener('click', function () {
      confirmBox('حذف داده‌های نمونه', 'همه داده‌ها پاک می‌شود تا کارخانه خودتان را از صفر ثبت کنید. ادامه می‌دهید؟').then(function (ok) {
        if (ok) { Store.wipe(false); toast('همه داده‌ها پاک شد.', 'ok'); renderAll(); }
      });
    });
    $('#bkWipe').addEventListener('click', function () {
      confirmBox('پاک‌سازی کامل', 'تمام داده‌ها برای همیشه حذف می‌شوند. توصیه می‌شود اول فایل پشتیبان بگیرید. مطمئن هستید؟', 'بله، همه پاک شود').then(function (ok) {
        if (ok) { Store.wipe(false); toast('پاک‌سازی کامل انجام شد.', 'ok'); renderAll(); }
      });
    });
  }

  /* ================= تنظیمات ================= */
  function renderSettings() {
    var D = Store.get();
    $('#setForm [name=company]').value = D.settings.company || '';
    $('#compChip').textContent = D.settings.company || 'JS Analyze';
    var tb = $('#stoneTable tbody');
    tb.innerHTML = D.stoneTypes.length ? D.stoneTypes.map(function (s) {
      return '<tr><td><b>' + esc(s.name) + '</b></td>' +
        '<td><button class="row-btn edit" data-act="editStone" data-id="' + s.id + '">' + ICONS.pencil + '</button><button class="row-btn del" data-act="delStone" data-id="' + s.id + '">' + ICONS.trash + '</button></td></tr>';
    }).join('') : '<tr class="empty-row"><td colspan="2">نوع سنگی ثبت نشده است.</td></tr>';
    // چیپ‌های حالت نمایش
    var t = D.settings.theme || 'light';
    $all('#themeChips .chip').forEach(function (c) {
      c.classList.toggle('active', c.getAttribute('data-theme') === t);
    });
  }
  function bindSettings() {
    $('#setForm').addEventListener('submit', function (e) {
      e.preventDefault();
      Store.get().settings.company = $('#setForm [name=company]').value.trim();
      Store.save();
      $('#compChip').textContent = Store.get().settings.company || 'JS Analyze';
      toast('مشخصات ذخیره شد.', 'ok');
    });
    $all('#themeChips .chip').forEach(function (c) {
      c.addEventListener('click', function () { setTheme(c.getAttribute('data-theme')); });
    });
    var f = $('#stoneForm');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var obj = { name: f.name.value.trim() };
      if (f.id.value) { Store.update('stoneTypes', f.id.value, obj); toast('نوع سنگ ویرایش شد.', 'ok'); }
      else { Store.add('stoneTypes', obj); toast('نوع سنگ ثبت شد.', 'ok'); }
      resetStoneForm(); renderSettings();
    });
    $('#stoneCancel').addEventListener('click', resetStoneForm);
  }
  function resetStoneForm() { var f = $('#stoneForm'); f.reset(); f.id.value = ''; $('#stoneSubmit').textContent = 'افزودن'; $('#stoneCancel').classList.add('hidden'); }
  function editStone(id) {
    var s = Store.byId('stoneTypes', id); if (!s) return;
    var f = $('#stoneForm');
    f.id.value = s.id; f.name.value = s.name;
    $('#stoneSubmit').textContent = 'ذخیره تغییرات'; $('#stoneCancel').classList.remove('hidden');
  }
  function delStone(id) {
    var n = Store.get().production.filter(function (p) { return p.stoneTypeId === id; }).length;
    confirmBox('حذف نوع سنگ', n ? 'این نوع سنگ در ' + Jalali.faNum(n) + ' رکورد تولید استفاده شده؛ رکوردها می‌مانند. حذف شود؟' : 'نوع سنگ حذف شود؟').then(function (ok) {
      if (ok) { Store.remove('stoneTypes', id); toast('نوع سنگ حذف شد.', 'ok'); resetStoneForm(); renderSettings(); }
    });
  }

  /* ================= رویدادهای عمومی ================= */
  function bindGlobal() {
    $all('.nav-item').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); showPage(a.getAttribute('data-page')); });
    });
    $all('[data-goto]').forEach(function (b) {
      b.addEventListener('click', function () { showPage(b.getAttribute('data-goto')); });
    });
    $('#dashPdfBtn').addEventListener('click', function () { Reports.overviewReport({ range: '6m', stone: 'all' }); });
    $('#themeBtn').addEventListener('click', function () { setTheme(isDark() ? 'light' : 'dark'); });
    $('#bellBtn').addEventListener('click', function () { showPage('reminders'); });
    $('#modalOk').addEventListener('click', function () { closeModal(true); });
    $('#modalCancel').addEventListener('click', function () { closeModal(false); });
    $('#modalBack').addEventListener('click', function (e) { if (e.target === this) closeModal(false); });

    // جستجوی سراسری در جدول صفحه جاری
    var deb;
    $('#globalSearch').addEventListener('input', function () {
      clearTimeout(deb);
      var v = this.value;
      deb = setTimeout(function () { ui.search = v; rerenderCurrent(); }, 180);
    });

    // دکمه منوی موبایل
    var burger = document.createElement('button');
    burger.className = 'burger';
    burger.innerHTML = ICONS.menu;
    burger.addEventListener('click', openSidebar);
    $('.topbar').insertBefore(burger, $('.topbar').firstChild);

    // واکنش به کلیک‌های جدول‌ها و لیست‌ها
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      var act = btn.getAttribute('data-act'), id = btn.getAttribute('data-id');
      var map = {
        editProd: function () { editProd(id); }, delProd: function () { delProd(id); },
        editDev: function () { editDev(id); }, delDev: function () { delDev(id); },
        editItem: function () { editItem(id); }, delItem: function () { delItem(id); },
        editTxn: function () { editTxn(id); }, delTxn: function () { delTxn(id); },
        editWh: function () { editWh(id); }, delWh: function () { delWh(id); },
        editRem: function () { editRem(id); }, delRem: function () { delRem(id); },
        editStone: function () { editStone(id); }, delStone: function () { delStone(id); },
        cutCoup: function () { cutCoup(id); }, editCoup: function () { editCoup(id); }, delCoup: function () { delCoup(id); },
        addPalItem: function () { addPalItem(id); }, delPalItem: function () { delPalItem(id, parseInt(btn.getAttribute('data-idx'), 10)); }, editPal: function () { editPal(id); }, delPal: function () { delPal(id); },
        editMaint: function () { editMaint(id); }, delMaint: function () { delMaint(id); },
        repGen: function () { genReport(btn.getAttribute('data-rep')); }
      };
      if (map[act]) map[act]();
    });
    document.addEventListener('change', function (e) {
      var cb = e.target.closest && e.target.closest('[data-act="toggleRem"]');
      if (cb) toggleRem(cb.getAttribute('data-id'), cb.checked);
    });
  }

  function rerenderCurrent() {
    var renderers = {
      dashboard: renderDashboard, production: renderProduction, devices: renderDevices,
      warehouse: renderWarehouse, reminders: renderReminders, reports: renderReportsPage,
      backup: renderBackup, settings: renderSettings, coups: renderCoups, pallets: renderPallets
    };
    if (renderers[ui.page]) renderers[ui.page]();
  }

  function renderAll() {
    Store.load();
    renderDashboard();
    renderProduction();
    renderDevices();
    renderCoups();
    renderPallets();
    renderWarehouse();
    renderReminders();
    renderReportsPage();
    renderBackup();
    renderSettings();
    updateBadges();
    $('#compChip').textContent = Store.get().settings.company || 'JS Analyze';
    $('#todayChip').textContent = Jalali.longToday();
  }

  function boot() {
    injectIcons();
    Store.load();
    applyTheme();
    bindGlobal();
    bindProduction();
    bindDevices();
    bindCoups();
    bindPallets();
    bindWarehouse();
    bindReminders();
    bindReports();
    bindBackup();
    bindSettings();
    if (window.Reports) Reports.initStyles();
    renderAll();
    showPage('dashboard');
  }

  return { boot: boot, showPage: showPage, toast: toast, confirmBox: confirmBox, renderAll: renderAll, renderBackup: renderBackup, updateBadges: updateBadges, ui: ui };
})();
