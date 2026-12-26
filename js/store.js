/* ===== JS Analyze — ذخیره‌سازی داده‌ها (localStorage) ===== */
var Store = (function () {
  var KEY = 'sangbaryar_v1';

  var blank = function () {
    return {
      settings: { company: '', lastBackup: '', theme: 'light' },
      stoneTypes: [], devices: [], production: [],
      warehouses: [], items: [], txns: [], reminders: [],
      coups: [], pallets: [], maints: [],
      seq: 100
    };
  };

  var data = null;

  function uid() { data.seq += 1; return 'r' + data.seq; }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      data = raw ? JSON.parse(raw) : null;
    } catch (e) { data = null; }
    if (!data || !data.settings) { data = seed(); save(); }
    return data;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { console.warn('save failed', e); } }
  function get() { return data || load(); }

  /* ---------- داده نمونه برای نمایش اولیه ---------- */
  function seed() {
    var d = blank();
    d.settings.company = 'کارخانه سنگبری نمونه';
    var st = [
      { name: 'تراورتن' },
      { name: 'مرمریت' },
      { name: 'گرانیت' }
    ];
    d.seq = 100;
    st.forEach(function (s) { d.seq += 1; s.id = 'r' + d.seq; });
    d.stoneTypes = st;

    var devs = [
      { name: 'خط برش ۱', model: 'دیسک ۱۶۰۰', status: 'فعال', note: '' },
      { name: 'خط برش ۲', model: 'دیسک ۲۲۰۰', status: 'فعال', note: '' },
      { name: 'پایل غلتکی', model: 'G800', status: 'تعمیرات', note: 'تعویض بلبرینگ' },
      { name: 'سنگ‌شوی', model: 'SC-2', status: 'فعال', note: '' }
    ];
    devs.forEach(function (v) { d.seq += 1; v.id = 'r' + d.seq; });
    d.devices = devs;

    var t = Jalali.today();
    var nowKey = Jalali.key(t);
    // تولید ۶ ماه اخیر (نمونه) — متراژ مستقیم
    var rnd = function (a, b) { return Math.round((a + Math.random() * (b - a)) * 10) / 10; };
    for (var m = 5; m >= 0; m--) {
      var mk = Jalali.addMonths(nowKey, -m);
      var p = Jalali.fromKey(mk);
      var days = Math.min(Jalali.monthLength(p.jy, p.jm), 24);
      for (var i = 0; i < 7 + Math.floor(Math.random() * 5); i++) {
        var stone = d.stoneTypes[Math.floor(Math.random() * 3)];
        var day = 1 + Math.floor(Math.random() * days);
        d.seq += 1;
        d.production.push({
          id: 'r' + d.seq,
          date: p.jy + '-' + (p.jm < 10 ? '0' : '') + p.jm + '-' + (day < 10 ? '0' : '') + day,
          stoneTypeId: stone.id,
          sqm: rnd(140, 340),
          shift: Math.random() > 0.5 ? 'روز' : 'شب', note: ''
        });
      }
    }

    d.warehouses = [
      { id: 'r' + (++d.seq), name: 'انبار قطعات یدکی', location: 'سوله شماره ۲' },
      { id: 'r' + (++d.seq), name: 'انبار ابزار و مواد مصرفی', location: 'کنار سالن برش' },
      { id: 'r' + (++d.seq), name: 'انبار محصول', location: 'حیاط بارگیری' }
    ];
    var items = [
      { name: 'تیغه برش دیسک ۱۶۰۰', cat: 'مصرفی‌ها', unit: 'عدد', wh: 0, minQty: 5 },
      { name: 'تیغه برش دیسک ۲۲۰۰', cat: 'مصرفی‌ها', unit: 'عدد', wh: 0, minQty: 4 },
      { name: 'بلبرینگ سنگین', cat: 'قطعات یدکی', unit: 'عدد', wh: 0, minQty: 6 },
      { name: 'گرد ساینده', cat: 'مصرفی‌ها', unit: 'کیلوگرم', wh: 1, minQty: 50 },
      { name: 'پمپ آب', cat: 'قطعات یدکی', unit: 'عدد', wh: 1, minQty: 2 },
      { name: 'پالت بار', cat: 'بسته‌بندی و حمل', unit: 'عدد', wh: 2, minQty: 20 }
    ];
    items.forEach(function (it) {
      d.seq += 1; it.id = 'r' + d.seq; it.warehouseId = d.warehouses[it.wh].id; it.note = '';
      d.items.push(it);
      var opening = Math.round((it.minQty || 1) * (2 + Math.random() * 2));
      d.txns.push({ id: 'r' + (++d.seq), date: Jalali.addMonths(nowKey, -3), itemId: it.id, type: 'in', qty: opening, ref: 'موجودی اولیه', note: '' });
      if (Math.random() > 0.4) d.txns.push({ id: 'r' + (++d.seq), date: Jalali.addMonths(nowKey, -1), itemId: it.id, type: 'out', qty: Math.max(1, Math.round(opening * 0.4)), ref: 'سالن برش', note: '' });
    });
    // یک کالا نزدیک حد هشدار
    d.txns.push({ id: 'r' + (++d.seq), date: Jalali.addMonths(nowKey, -1), itemId: d.items[2].id, type: 'out', qty: 8, ref: 'پایل غلتکی', note: '' });

    var rems = [
      { title: 'سرویس دوره‌ای خط برش ۱', days: 2, importance: 'مهم', desc: 'تعویض روغن گیربکس و بازرسی تسمه‌ها' },
      { title: 'شارژ گاز برش (ابزار الماسی)', days: 10, importance: 'عادی', desc: '' },
      { title: 'شمارش انبار پایان ماه', days: 20, importance: 'عادی', desc: 'هماهنگی با سرپرست انبار' },
      { title: 'بازدید تاسیسات برق', days: -3, importance: 'مهم', desc: 'مهلت گذشته — پیگیری فوری' },
      { title: 'تمدید بیمه نامه سالن تولید', days: 45, importance: 'عادی', desc: '' }
    ];
    rems.forEach(function (r) {
      d.seq += 1;
      d.reminders.push({ id: 'r' + d.seq, title: r.title, date: Jalali.addMonths(nowKey, 0).slice(0, 8) === '' ? nowKey : shiftDays(nowKey, r.days), importance: r.importance, desc: r.desc, done: false });
    });
    d.reminders.push({ id: 'r' + (++d.seq), title: 'جلسه ماهانه بررسی آمار تولید', date: shiftDays(nowKey, -12), importance: 'عادی', desc: 'برگزار شد', done: true });

    // انبار کوپ (نمونه)
    var coupDefs = [
      { code: 'ک-۱۰۰', days: -34, sti: 0, tons: 10.912, st: 'بریده‌شده', cut: -8 },
      { code: 'ک-۱۰۱', days: -25, sti: 0, tons: 13.837, st: 'در انبار' },
      { code: 'ک-۱۰۲', days: -14, sti: 0, tons: 11.649, st: 'در انبار' },
      { code: 'ک-۱۰۳', days: -6, sti: 1, tons: 15.203, st: 'در انبار' }
    ];
    coupDefs.forEach(function (c) {
      d.seq += 1;
      d.coups.push({ id: 'r' + d.seq, code: c.code, date: shiftDays(nowKey, c.days), stoneTypeId: d.stoneTypes[c.sti].id, tons: c.tons, status: c.st, cutDate: c.cut ? shiftDays(nowKey, c.cut) : '', note: '' });
    });

    // پالت‌های فرآوری (نمونه): [طول، عرض، تعداد] بر حسب سانتی‌متر
    var palDefs = [
      { code: 'P-101', days: -9, sti: 0, note: 'پالت آهنی — کنار سالن صیقل', items: [[60, 40, 28], [60, 30, 14]] },
      { code: 'P-102', days: 0, sti: 1, note: '', items: [[80, 40, 22], [80, 60, 8], [60, 40, 10]] }
    ];
    palDefs.forEach(function (p) {
      d.seq += 1;
      d.pallets.push({ id: 'r' + d.seq, code: p.code, date: shiftDays(nowKey, p.days), stoneTypeId: d.stoneTypes[p.sti].id, note: p.note, items: p.items.map(function (x) { return { L: x[0], W: x[1], qty: x[2] }; }) });
    });

    // تعمیرات و نگهداری دستگاه‌ها (نمونه)
    var maintDefs = [
      { dev: 0, type: 'تعمیرات', days: -18, person: 'رضا کریمی', desc: 'تعویض بلبرینگ محور اصلی' },
      { dev: 0, type: 'نگهداری', days: -5, person: 'علی محمدی', desc: 'سرویس دوره‌ای و گریس‌کاری' },
      { dev: 1, type: 'نگهداری', days: -9, person: 'حسین رحیمی', desc: 'بازرسی تیغه‌ها و تنظیم کشش نوارها' },
      { dev: 2, type: 'تعمیرات', days: -2, person: 'رضا کریمی', desc: 'رفع مشکل هیپ — در حال انجام' }
    ];
    maintDefs.forEach(function (x) {
      d.seq += 1;
      d.maints.push({ id: 'r' + d.seq, deviceId: d.devices[x.dev].id, type: x.type, date: shiftDays(nowKey, x.days), person: x.person, desc: x.desc });
    });

    d.settings.lastBackup = '';
    return d;
  }

  function shiftDays(keyStr, n) {
    return Jalali.key(Jalali.fromJdn(Jalali.jdnOfKey(keyStr) + n));
  }

  /* ---------- عملیات عمومی ---------- */
  function nextId() { data.seq += 1; return 'r' + data.seq; }

  function add(coll, obj) { obj.id = nextId(); data[coll].push(obj); save(); return obj; }
  function update(coll, id, patch) {
    var o = data[coll].find(function (x) { return x.id === id; });
    if (o) { Object.assign(o, patch); save(); }
    return o;
  }
  function remove(coll, id) {
    data[coll] = data[coll].filter(function (x) { return x.id !== id; });
    save();
  }
  function byId(coll, id) { return data[coll].find(function (x) { return x.id === id; }) || null; }

  /* ---------- محاسبات ---------- */
  function deviceName(id) { var d = byId('devices', id); return d ? d.name : '—'; }
  function stoneName(id) { var s = byId('stoneTypes', id); return s ? s.name : '—'; }
  function itemName(id) { var it = byId('items', id); return it ? it.name : '—'; }
  function whName(id) { var w = byId('warehouses', id); return w ? w.name : '—'; }

  function stockOf(itemId) {
    var tin = 0, tout = 0;
    data.txns.forEach(function (t) {
      if (t.itemId !== itemId) return;
      if (t.type === 'in') tin += Number(t.qty) || 0; else tout += Number(t.qty) || 0;
    });
    return { in: tin, out: tout, balance: tin - tout };
  }

  function sortReminders(list) {
    return list.slice().sort(function (a, b) {
      if (!!a.done !== !!b.done) return a.done ? 1 : -1;
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      return 0;
    });
  }

  // بازه تاریخ برچسب‌گذاری‌شده
  function rangeKeys(range) {
    var nowKey = Jalali.todayKey();
    if (range === 'thisMonth') return [Jalali.addMonths(nowKey, 0).slice(0, 8) + '01', nowKey];
    if (range === 'prevMonth') {
      var prev = Jalali.addMonths(nowKey, -1);
      return [prev.slice(0, 8) + '01', prev.slice(0, 8) + '31'];
    }
    if (range === '6m') return [Jalali.addMonths(nowKey, -5).slice(0, 8) + '01', nowKey];
    return ['0000-01-01', '9999-12-29'];
  }

  function exportJSON() { return JSON.stringify(data, null, 2); }
  function importJSON(text) {
    var obj = JSON.parse(text);
    if (!obj || !obj.settings || !Array.isArray(obj.production) || !Array.isArray(obj.items)) {
      throw new Error('ساختار فایل معتبر نیست');
    }
    data = obj;
    if (!data.seq) data.seq = 5000;
    // سازگاری با نسخه‌های قبلی پشتیبان
    if (!Array.isArray(data.coups)) data.coups = [];
    if (!Array.isArray(data.pallets)) data.pallets = [];
    if (!Array.isArray(data.maints)) data.maints = [];
    if (!data.settings.theme) data.settings.theme = 'light';
    save();
  }
  function wipe(demo) {
    data = blank();
    if (demo) return; // بعد از seed جداگانه
    save();
  }

  return {
    load: load, save: save, get: get, nextId: nextId,
    add: add, update: update, remove: remove, byId: byId,
    deviceName: deviceName, stoneName: stoneName,
    itemName: itemName, whName: whName, stockOf: stockOf,
    sortReminders: sortReminders, rangeKeys: rangeKeys,
    exportJSON: exportJSON, importJSON: importJSON, wipe: wipe
  };
})();
