/* ===== سنگبریار — گزارش‌های PDF (A4) و پشتیبان‌گیری ===== */
var Reports = (function () {
  'use strict';

  var PAGE_W = 794, PAGE_H = 1123, ROWS_PER_PAGE = 16;
  var mount = function () { return document.getElementById('pdfMount'); };

  function initStyles() {
    var css = [
      '.pdf-page{width:794px;height:1123px;background:#ffffff;display:flex;flex-direction:column;box-sizing:border-box;',
      'padding:34px 38px;font-family:Vazirmatn,Tahoma,sans-serif;color:#1e2a3b;margin-bottom:10px}',
      '.pdf-head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #FFC500;padding-bottom:12px;margin-bottom:16px}',
      '.pdf-brand{display:flex;align-items:center;gap:10px}',
      '.pdf-logo{width:44px;height:44px;border-radius:12px;background:#141414;color:#FFC500;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800}',
      '.pdf-co{font-size:16px;font-weight:800}',
      '.pdf-sub{font-size:11px;color:#6b7a90}',
      '.pdf-meta{text-align:left;font-size:11.5px;color:#4a5a72;line-height:2}',
      '.pdf-title{font-size:19px;font-weight:800;margin-bottom:4px}',
      '.pdf-filters{font-size:11.5px;color:#6b7a90;margin-bottom:14px}',
      '.pdf-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}',
      '.pdf-chip{background:#fff3c2;color:#7a5f00;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700}',
      '.pdf-tbl{width:100%;border-collapse:collapse;font-size:12.5px}',
      '.pdf-tbl th{background:#fff1bf;border:1px solid #ecd98e;padding:8px 7px;font-size:12px;text-align:right;color:#201a06}',
      '.pdf-tbl td{border:1px solid #e6e2cf;padding:7px 7px;text-align:right;white-space:nowrap}',
      '.pdf-tbl tr:nth-child(even) td{background:#fffdf2}',
      '.pdf-tbl tr.tot td{background:#fff3c2;font-weight:800;border-top:2px solid #FFC500}',
      '.pdf-foot{margin-top:auto;border-top:1px solid #ddd8c2;padding-top:10px;display:flex;justify-content:space-between;color:#6b7a90;font-size:11px}',
      '.pdf-kpis{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px}',
      '.pdf-kpi{width:calc(33.3% - 7px);box-sizing:border-box;border:1px solid #e6e2cf;border-radius:12px;padding:12px 14px}',
      '.pdf-kpi .l{font-size:11.5px;color:#6b7a90}',
      '.pdf-kpi .v{font-size:18px;font-weight:800;margin-top:3px}',
      '.pdf-sec{font-size:14px;font-weight:800;color:#8a6d00;margin:14px 0 8px}',
      '.pdf-note{font-size:11px;color:#8a97ab;margin-top:10px}'
    ].join('');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  }

  /* ---------- ذخیره فایل (ویندوز / اندروید / مرورگر) ---------- */
  function saveFile(blob, filename) {
    if (window.ElectronBridge && window.ElectronBridge.saveFile) {
      // در نسخه ویندوز: ذخیره مستقیم روی دیسک از طریق دیالوگ Save (بدون مکانیزم دانلود مرورگری)
      blobToB64Promise(blob).then(function (b64) {
        window.ElectronBridge.saveFile(filename, b64).then(function (p) {
          if (p) App.toast('فایل ذخیره شد: ' + p, 'ok');
          else App.toast('ذخیره فایل لغو شد.', '');
        }).catch(function (e) { App.toast('ذخیره ناموفق بود: ' + ((e && e.message) || e), 'err'); });
      });
      return;
    }
    if (window.AndroidBridge && window.AndroidBridge.saveFile) {
      var reader = new FileReader();
      reader.onload = function () {
        var b64 = reader.result.split(',')[1];
        try {
          var path = window.AndroidBridge.saveFile(filename, b64);
          App.toast('فایل ذخیره شد: ' + path, 'ok');
        } catch (e) { App.toast('ذخیره ناموفق بود: ' + e.message, 'err'); }
      };
      reader.readAsDataURL(blob);
      return;
    }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { a.remove(); URL.revokeObjectURL(url); }, 2000);
    App.toast('فایل «' + filename + '» آماده شد.', 'ok');
  }

  function shareFile(blob, filename) {
    if (!(window.AndroidBridge && window.AndroidBridge.shareFile)) return;
    var reader = new FileReader();
    reader.onload = function () {
      window.AndroidBridge.shareFile(filename, reader.result.split(',')[1]);
    };
    reader.readAsDataURL(blob);
  }

  function blobToB64Promise(blob) {
    return new Promise(function (res) {
      var r = new FileReader();
      r.onload = function () { res(r.result.split(',')[1]); };
      r.readAsDataURL(blob);
    });
  }

  /* ---------- موتور ساخت PDF ---------- */
  function todayStr() { return Jalali.fmt(Jalali.todayKey()); }

  function pageShell(opts) {
    var el = document.createElement('div');
    el.className = 'pdf-page';
    el.innerHTML =
      '<div class="pdf-head">' +
      '<div class="pdf-brand"><div class="pdf-logo">س</div><div><div class="pdf-co">' + esc(Store.get().settings.company || 'کارخانه سنگبری') + '</div><div class="pdf-sub">سامانه سنگبریار — مدیریت تولید و انبار</div></div></div>' +
      '<div class="pdf-meta">تاریخ گزارش: ' + todayStr() + (opts.rangeText ? '<br>بازه گزارش: ' + opts.rangeText : '') + '</div>' +
      '</div>' +
      '<div><div class="pdf-title">' + opts.title + '</div>' + (opts.filters ? '<div class="pdf-filters">' + opts.filters + '</div>' : '') + '</div>';
    return el;
  }

  function finishPage(el, idx, total) {
    var f = document.createElement('div');
    f.className = 'pdf-foot';
    f.innerHTML = '<span>صفحه ' + Jalali.faNum(idx) + ' از ' + Jalali.faNum(total) + '</span><span>تهیه‌شده توسط سنگبریار</span>';
    el.appendChild(f);
  }

  function tableHTML(cols, rows, totRow) {
    var h = '<table class="pdf-tbl"><thead><tr>' + cols.map(function (c) { return '<th' + (c.w ? ' style="width:' + c.w + '"' : '') + '>' + c.label + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (r, i) {
      h += '<tr>' + cols.map(function (c) { return '<td>' + (c.fmt ? c.fmt(r, i) : esc(r[c.key] == null ? '' : r[c.key])) + '</td>'; }).join('') + '</tr>';
    });
    if (totRow) h += '<tr class="tot">' + cols.map(function (c) { return '<td>' + (totRow[c.key] == null ? '' : totRow[c.key]) + '</td>'; }).join('') + '</tr>';
    h += '</tbody></table>';
    return h;
  }

  function rangeText(range) {
    if (range === 'thisMonth') return 'این ماه';
    if (range === 'prevMonth') return 'ماه قبل';
    if (range === '6m') return '۶ ماه اخیر';
    return 'همه بازه‌ها';
  }

  // ساخت صفحات جدول‌محور
  function buildTablePages(opts) {
    var cols = opts.cols, rows = opts.rows;
    var pages = [];
    var hasTot = !!opts.totRow;
    var chunks = [];
    for (var i = 0; i < rows.length; i += ROWS_PER_PAGE) chunks.push(rows.slice(i, i + ROWS_PER_PAGE));
    if (!chunks.length) chunks = [[]];
    chunks.forEach(function (chunk, ci) {
      var last = ci === chunks.length - 1;
      var el = pageShell(opts);
      if (ci === 0 && opts.chips) {
        var box = document.createElement('div');
        box.className = 'pdf-chips';
        box.innerHTML = opts.chips.map(function (c) { return '<span class="pdf-chip">' + c + '</span>'; }).join('');
        el.appendChild(box);
      }
      if (chunk.length) el.insertAdjacentHTML('beforeend', tableHTML(cols, chunk, last && hasTot ? opts.totRow : null));
      else el.insertAdjacentHTML('beforeend', '<p style="color:#8a97ab;font-size:13px">موردی برای نمایش در این بازه ثبت نشده است.</p>');
      pages.push(el);
    });
    pages.forEach(function (el, i) { finishPage(el, i + 1, pages.length); });
    return pages;
  }

  async function pagesToPDF(pages, filename) {
    var m = mount();
    m.innerHTML = '';
    pages.forEach(function (p) { m.appendChild(p); });
    var doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait' });
    var PW = doc.internal.pageSize.getWidth(), PH = doc.internal.pageSize.getHeight();
    for (var i = 0; i < pages.length; i++) {
      var canvas = await html2canvas(pages[i], { scale: 2, backgroundColor: '#ffffff', logging: false, useCORS: true });
      if (i > 0) doc.addPage();
      doc.addImage(canvas.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, PW, PH);
    }
    m.innerHTML = '';
    var blob = doc.output('blob');
    saveFile(blob, filename);
    return blob;
  }

  /* ================= گزارش‌های بخش‌ها ================= */
  function productionRows(range, device, stone) {
    if (range === null) return [];
    var rk = Store.rangeKeys(range || 'all');
    return Store.get().production.filter(function (r) {
      if (r.date < rk[0] || r.date > rk[1]) return false;
      if (device && device !== 'all' && r.deviceId !== device) return false;
      if (stone && stone !== 'all' && r.stoneTypeId !== stone) return false;
      return true;
    }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }

  function productionReport(opts) {
    var rows = opts.rows || productionRows(opts.range, opts.device, opts.stone);
    var tTons = 0, tSqm = 0;
    rows.forEach(function (r) { tTons += Number(r.tons) || 0; tSqm += Number(r.sqm) || 0; });
    var cols = [
      { label: 'ردیف', key: 'no', w: '34px', fmt: function (r, i) { return Jalali.faNum(i + 1); } },
      { label: 'تاریخ', key: 'd', fmt: function (r) { return Jalali.fmt(r.date); } },
      { label: 'دستگاه', key: 'dv', fmt: function (r) { return esc(Store.deviceName(r.deviceId)); } },
      { label: 'نوع سنگ', key: 'st', fmt: function (r) { return esc(Store.stoneName(r.stoneTypeId)); } },
      { label: 'وزن کوپ (تن)', key: 'tons', fmt: function (r) { return Jalali.faFloat(r.tons, 2); } },
      { label: 'ضریب', key: 'factor', fmt: function (r) { return Jalali.faFloat(r.factor, 2); } },
      { label: 'متراژ (م²)', key: 'sqm', fmt: function (r) { return '<b>' + Jalali.faFloat(r.sqm, 1) + '</b>'; } },
      { label: 'شیفت', key: 'shift', fmt: function (r) { return esc(r.shift || '—'); } },
      { label: 'توضیح', key: 'note', fmt: function (r) { return esc(r.note || ''); } }
    ];
    var pages = buildTablePages({
      title: 'گزارش آنالیز تولید',
      rangeText: rangeText(opts.range),
      filters: 'دستگاه: ' + (opts.device && opts.device !== 'all' ? esc(Store.byId('devices', opts.device) ? Store.byId('devices', opts.device).name : 'همه') : 'همه') +
        ' | نوع سنگ: ' + (opts.stone && opts.stone !== 'all' ? esc(Store.byId('stoneTypes', opts.stone) ? Store.byId('stoneTypes', opts.stone).name : 'همه') : 'همه'),
      chips: ['تعداد رکورد: ' + Jalali.faNum(rows.length), 'جمع وزن کوپ: ' + Jalali.faFloat(tTons, 1) + ' تن', 'جمع متراژ: ' + Jalali.faFloat(tSqm, 1) + ' م²', 'میانگین: ' + (tTons ? Jalali.faFloat(tSqm / tTons, 1) : '—') + ' م²/تن'],
      cols: cols, rows: rows,
      totRow: { no: '', d: 'جمع کل', dv: '', st: '', tons: Jalali.faFloat(tTons, 1), factor: '', sqm: Jalali.faFloat(tSqm, 1), shift: '', note: '' }
    });
    return pagesToPDF(pages, 'گزارش-تولید-' + Jalali.todayKey() + '.pdf');
  }

  function byDeviceReport(opts) {
    var rows = productionRows(opts.range, opts.device, opts.stone);
    var data = Store.get().devices.map(function (d) {
      var rr = rows.filter(function (r) { return r.deviceId === d.id; });
      return {
        name: d.name, status: d.status, n: rr.length,
        tons: rr.reduce(function (a, r) { return a + (Number(r.tons) || 0); }, 0),
        sqm: rr.reduce(function (a, r) { return a + (Number(r.sqm) || 0); }, 0)
      };
    }).filter(function (x) { return x.n > 0; });
    var cols = [
      { label: 'دستگاه', key: 'name', fmt: function (r) { return esc(r.name); } },
      { label: 'وضعیت', key: 'status', fmt: function (r) { return esc(r.status); } },
      { label: 'تعداد رکورد', key: 'n', fmt: function (r) { return Jalali.faNum(r.n); } },
      { label: 'وزن کوپ (تن)', key: 'tons', fmt: function (r) { return Jalali.faFloat(r.tons, 1); } },
      { label: 'متراژ (م²)', key: 'sqm', fmt: function (r) { return '<b>' + Jalali.faFloat(r.sqm, 1) + '</b>'; } },
      { label: 'میانگین م²/تن', key: 'avg', fmt: function (r) { return r.tons ? Jalali.faFloat(r.sqm / r.tons, 1) : '—'; } }
    ];
    var tN = data.reduce(function (a, x) { return a + x.n; }, 0);
    var tTons = data.reduce(function (a, x) { return a + x.tons; }, 0);
    var tSqm = data.reduce(function (a, x) { return a + x.sqm; }, 0);
    var pages = buildTablePages({
      title: 'گزارش تولید به تفکیک دستگاه',
      rangeText: rangeText(opts.range), filters: '',
      chips: ['دستگاه‌های دارای تولید: ' + Jalali.faNum(data.length)],
      cols: cols, rows: data,
      totRow: { name: 'جمع کل', status: '', n: Jalali.faNum(tN), tons: Jalali.faFloat(tTons, 1), sqm: Jalali.faFloat(tSqm, 1), avg: tTons ? Jalali.faFloat(tSqm / tTons, 1) : '' }
    });
    return pagesToPDF(pages, 'گزارش-تولید-دستگاه‌ها-' + Jalali.todayKey() + '.pdf');
  }

  function stockReport() {
    var D = Store.get();
    var rows = D.items.map(function (it) {
      var s = Store.stockOf(it.id), min = Number(it.minQty) || 0;
      var st = (min > 0 && s.balance < min) ? 'کمبود — سفارش داده شود' : (min > 0 && s.balance === min) ? 'مرز هشدار' : (s.balance <= 0 ? 'خالی' : 'مناسب');
      return { name: it.name, wh: Store.whName(it.warehouseId), unit: it.unit, tin: s.in, tout: s.out, bal: s.balance, min: min, st: st };
    });
    var cols = [
      { label: 'کالا', key: 'name', fmt: function (r) { return esc(r.name); } },
      { label: 'انبار', key: 'wh', fmt: function (r) { return esc(r.wh); } },
      { label: 'واحد', key: 'unit', fmt: function (r) { return esc(r.unit); } },
      { label: 'جمع ورود', key: 'tin', fmt: function (r) { return Jalali.faFloat(r.tin, 1); } },
      { label: 'جمع خروج', key: 'tout', fmt: function (r) { return Jalali.faFloat(r.tout, 1); } },
      { label: 'موجودی', key: 'bal', fmt: function (r) { return '<b>' + Jalali.faFloat(r.bal, 1) + '</b>'; } },
      { label: 'حد هشدار', key: 'min', fmt: function (r) { return r.min ? Jalali.faFloat(r.min, 0) : '—'; } },
      { label: 'وضعیت', key: 'st', fmt: function (r) { return esc(r.st); } }
    ];
    var lows = rows.filter(function (r) { return r.min > 0 && r.bal < r.min; }).length;
    var pages = buildTablePages({
      title: 'گزارش موجودی انبار',
      rangeText: '', filters: '',
      chips: ['تعداد کالا: ' + Jalali.faNum(rows.length), 'کالاهای زیر حد هشدار: ' + Jalali.faNum(lows)],
      cols: cols, rows: rows, totRow: null
    });
    return pagesToPDF(pages, 'گزارش-موجودی-انبار-' + Jalali.todayKey() + '.pdf');
  }

  function txnsReport(opts) {
    var rk = Store.rangeKeys(opts.range || 'all');
    var rows = Store.get().txns.filter(function (t) {
      if (t.date < rk[0] || t.date > rk[1]) return false;
      if (opts.type && opts.type !== 'all' && t.type !== opts.type) return false;
      if (opts.item && opts.item !== 'all' && t.itemId !== opts.item) return false;
      return true;
    }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var cols = [
      { label: 'ردیف', key: 'no', w: '34px', fmt: function (r, i) { return Jalali.faNum(i + 1); } },
      { label: 'تاریخ', key: 'd', fmt: function (r) { return Jalali.fmt(r.date); } },
      { label: 'نوع', key: 'tp', fmt: function (r) { return r.type === 'in' ? 'ورود' : 'خروج'; } },
      { label: 'کالا', key: 'it', fmt: function (r) { return esc(Store.itemName(r.itemId)); } },
      { label: 'مقدار', key: 'qty', fmt: function (r) { return Jalali.faFloat(r.qty, 1); } },
      { label: 'واحد', key: 'unit', fmt: function (r) { var it = Store.byId('items', r.itemId); return esc(it ? it.unit : ''); } },
      { label: 'مرجع / تحویل‌گیرنده', key: 'ref', fmt: function (r) { return esc(r.ref || '—'); } },
      { label: 'توضیح', key: 'note', fmt: function (r) { return esc(r.note || ''); } }
    ];
    var nin = rows.filter(function (t) { return t.type === 'in'; }).length;
    var pages = buildTablePages({
      title: 'گزارش تراکنش‌های انبار',
      rangeText: rangeText(opts.range),
      filters: 'نوع: ' + (opts.type === 'in' ? 'ورود' : opts.type === 'out' ? 'خروج' : 'همه'),
      chips: ['تعداد تراکنش: ' + Jalali.faNum(rows.length), 'ورود: ' + Jalali.faNum(nin), 'خروج: ' + Jalali.faNum(rows.length - nin)],
      cols: cols, rows: rows, totRow: null
    });
    return pagesToPDF(pages, 'گزارش-تراکنش‌های-انبار-' + Jalali.todayKey() + '.pdf');
  }

  function remindersReport() {
    var rows = Store.sortReminders(Store.get().reminders).map(function (r) {
      var st = r.done ? { label: 'انجام‌شده' } : (function () {
        var d = Jalali.daysFromToday(r.date);
        if (d < 0) return { label: 'گذشته (' + Math.abs(d) + ' روز)' };
        if (d === 0) return { label: 'امروز' };
        return { label: d + ' روز مانده' };
      })();
      return { title: r.title, date: r.date, imp: r.importance, st: st.label, desc: r.desc, done: r.done };
    });
    var cols = [
      { label: 'ردیف', key: 'no', w: '34px', fmt: function (r, i) { return Jalali.faNum(i + 1); } },
      { label: 'عنوان', key: 'title', fmt: function (r) { return esc(r.title); } },
      { label: 'تاریخ', key: 'date', fmt: function (r) { return Jalali.fmt(r.date); } },
      { label: 'اهمیت', key: 'imp', fmt: function (r) { return esc(r.imp); } },
      { label: 'وضعیت', key: 'st', fmt: function (r) { return esc(r.st) + (r.done ? ' (انجام شد)' : ''); } },
      { label: 'توضیحات', key: 'desc', fmt: function (r) { return esc(r.desc || ''); } }
    ];
    var open = rows.filter(function (r) { return !r.done; }).length;
    var pages = buildTablePages({
      title: 'گزارش یادآوری‌ها (مرتب بر اساس تاریخ شمسی)',
      rangeText: '', filters: '',
      chips: ['در انتظار: ' + Jalali.faNum(open), 'انجام‌شده: ' + Jalali.faNum(rows.length - open)],
      cols: cols, rows: rows, totRow: null
    });
    return pagesToPDF(pages, 'گزارش-یادآوری‌ها-' + Jalali.todayKey() + '.pdf');
  }

  function devicesReport() {
    var D = Store.get();
    var rows = D.devices.map(function (d) {
      var rr = D.production.filter(function (p) { return p.deviceId === d.id; });
      var last = rr.reduce(function (a, r) { return (!a || r.date > a) ? r.date : a; }, null);
      return { name: d.name, model: d.model, status: d.status, tons: rr.reduce(function (a, r) { return a + (Number(r.tons) || 0); }, 0), sqm: rr.reduce(function (a, r) { return a + (Number(r.sqm) || 0); }, 0), last: last ? Jalali.fmt(last) : '—', note: d.note };
    });
    var cols = [
      { label: 'دستگاه', key: 'name', fmt: function (r) { return esc(r.name); } },
      { label: 'مدل / مشخصات', key: 'model', fmt: function (r) { return esc(r.model || '—'); } },
      { label: 'وضعیت', key: 'status', fmt: function (r) { return esc(r.status); } },
      { label: 'تولید کل (تن)', key: 'tons', fmt: function (r) { return Jalali.faFloat(r.tons, 1); } },
      { label: 'تولید کل (م²)', key: 'sqm', fmt: function (r) { return '<b>' + Jalali.faFloat(r.sqm, 1) + '</b>'; } },
      { label: 'آخرین تولید', key: 'last', fmt: function (r) { return r.last; } },
      { label: 'توضیح', key: 'note', fmt: function (r) { return esc(r.note || ''); } }
    ];
    var pages = buildTablePages({
      title: 'گزارش دستگاه‌های کارخانه',
      rangeText: '', filters: '',
      chips: ['تعداد دستگاه: ' + Jalali.faNum(rows.length)],
      cols: cols, rows: rows, totRow: null
    });
    return pagesToPDF(pages, 'گزارش-دستگاه‌ها-' + Jalali.todayKey() + '.pdf');
  }

  function overviewReport(opts) {
    var D = Store.get();
    var rows = productionRows(opts.range, opts.device, opts.stone);
    var tTons = rows.reduce(function (a, r) { return a + (Number(r.tons) || 0); }, 0);
    var tSqm = rows.reduce(function (a, r) { return a + (Number(r.sqm) || 0); }, 0);
    var months = (function () {
      var nowKey = Jalali.todayKey(), out = [];
      for (var i = 5; i >= 0; i--) {
        var k = Jalali.addMonths(nowKey, -i), p = Jalali.fromKey(k);
        out.push({ label: p.jy + '/' + (p.jm < 10 ? '0' : '') + p.jm + ' ' + Jalali.MONTHS[p.jm - 1], key: k.slice(0, 8), tons: 0, sqm: 0 });
      }
      var idx = {}; out.forEach(function (o, i) { idx[o.key] = i; });
      rows.forEach(function (r) { var i = idx[r.date.slice(0, 8)]; if (i !== undefined) { out[i].tons += Number(r.tons) || 0; out[i].sqm += Number(r.sqm) || 0; } });
      return out;
    })();
    var low = D.items.filter(function (it) { var s = Store.stockOf(it.id); return (Number(it.minQty) || 0) > 0 && s.balance <= (Number(it.minQty) || 0); });
    var openRems = Store.sortReminders(D.reminders.filter(function (r) { return !r.done; })).slice(0, 8);
    var urgent = D.reminders.filter(function (r) { return !r.done && Jalali.daysFromToday(r.date) <= 0; }).length;

    var kpis = [
      ['متراژ تولید بازه', Jalali.faFloat(tSqm, 1) + ' م²'],
      ['وزن کوپ بازه', Jalali.faFloat(tTons, 1) + ' تن'],
      ['تعداد رکورد تولید', Jalali.faNum(rows.length)],
      ['دستگاه‌های فعال', Jalali.faNum(D.devices.filter(function (d) { return d.status === 'فعال'; }).length) + ' از ' + Jalali.faNum(D.devices.length)],
      ['یادآوری فوری', Jalali.faNum(urgent)],
      ['کالای زیر حد هشدار', Jalali.faNum(low.length)]
    ];

    var p1 = pageShell({ title: 'گزارش کلی مدیریتی', rangeText: rangeText(opts.range), filters: 'این گزارش نمای کلی تولید، انبار و یادآوری‌های کارخانه را نشان می‌دهد.' });
    p1.insertAdjacentHTML('beforeend', '<div class="pdf-kpis">' + kpis.map(function (k) { return '<div class="pdf-kpi"><div class="l">' + k[0] + '</div><div class="v">' + k[1] + '</div></div>'; }).join('') + '</div>');
    p1.insertAdjacentHTML('beforeend', '<div class="pdf-sec">تولید ماهانه (۶ ماه اخیر)</div>');
    p1.insertAdjacentHTML('beforeend', tableHTML(
      [{ label: 'ماه', key: 'label' }, { label: 'وزن کوپ (تن)', key: 'tons', fmt: function (r) { return Jalali.faFloat(r.tons, 1); } }, { label: 'متراژ (م²)', key: 'sqm', fmt: function (r) { return '<b>' + Jalali.faFloat(r.sqm, 1) + '</b>'; } }],
      months,
      { label: 'جمع', tons: Jalali.faFloat(months.reduce(function (a, m) { return a + m.tons; }, 0), 1), sqm: Jalali.faFloat(months.reduce(function (a, m) { return a + m.sqm; }, 0), 1) }
    ));
    var perStone = D.stoneTypes.map(function (s) {
      return { name: s.name, factor: s.factor, v: rows.filter(function (r) { return r.stoneTypeId === s.id; }).reduce(function (a, r) { return a + (Number(r.sqm) || 0); }, 0) };
    }).filter(function (x) { return x.v > 0; });
    if (perStone.length) {
      p1.insertAdjacentHTML('beforeend', '<div class="pdf-sec">سهم انواع سنگ</div>');
      p1.insertAdjacentHTML('beforeend', tableHTML(
        [{ label: 'نوع سنگ', key: 'name', fmt: function (r) { return esc(r.name); } }, { label: 'ضریب (م²/تن)', key: 'factor', fmt: function (r) { return Jalali.faFloat(r.factor, 1); } }, { label: 'متراژ (م²)', key: 'v', fmt: function (r) { return Jalali.faFloat(r.v, 1); } }, { label: 'سهم', key: 'pct', fmt: function (r) { return Jalali.faNum(Math.round(r.v * 100 / Math.max(1, perStone.reduce(function (a, x) { return a + x.v; }, 0)))) + '٪'; } }],
        perStone, null
      ));
    }
    var pages = [p1];

    var p2 = pageShell({ title: 'گزارش کلی مدیریتی — انبار و یادآوری', rangeText: rangeText(opts.range), filters: '' });
    p2.insertAdjacentHTML('beforeend', '<div class="pdf-sec">هشدار موجودی انبار</div>');
    p2.insertAdjacentHTML('beforeend', low.length ? tableHTML(
      [{ label: 'کالا', key: 'n', fmt: function (r) { return esc(r.n); } }, { label: 'انبار', key: 'w', fmt: function (r) { return esc(r.w); } }, { label: 'موجودی', key: 'b', fmt: function (r) { return Jalali.faFloat(r.b, 1); } }, { label: 'حد هشدار', key: 'm', fmt: function (r) { return Jalali.faFloat(r.m, 0); } }],
      low.map(function (it) { var s = Store.stockOf(it.id); return { n: it.name, w: Store.whName(it.warehouseId), b: s.balance, m: it.minQty }; }), null
    ) : '<p style="color:#8a97ab;font-size:12.5px">همه کالاها بالای حد هشدار هستند.</p>');
    p2.insertAdjacentHTML('beforeend', '<div class="pdf-sec">یادآوری‌های در انتظار</div>');
    p2.insertAdjacentHTML('beforeend', openRems.length ? tableHTML(
      [{ label: 'عنوان', key: 't', fmt: function (r) { return esc(r.t); } }, { label: 'تاریخ', key: 'd', fmt: function (r) { return Jalali.fmt(r.d); } }, { label: 'اهمیت', key: 'i', fmt: function (r) { return esc(r.i); } }, { label: 'توضیح', key: 'x', fmt: function (r) { return esc(r.x || ''); } }],
      openRems.map(function (r) { return { t: r.title, d: r.date, i: r.importance, x: r.desc }; }), null
    ) : '<p style="color:#8a97ab;font-size:12.5px">یادآوری بازی وجود ندارد.</p>');
    p2.insertAdjacentHTML('beforeend', '<div class="pdf-sec">وضعیت دستگاه‌ها</div>');
    p2.insertAdjacentHTML('beforeend', tableHTML(
      [{ label: 'دستگاه', key: 'n', fmt: function (r) { return esc(r.n); } }, { label: 'وضعیت', key: 's', fmt: function (r) { return esc(r.s); } }, { label: 'تولید بازه (م²)', key: 'v', fmt: function (r) { return Jalali.faFloat(r.v, 1); } }],
      D.devices.map(function (d) { return { n: d.name, s: d.status, v: rows.filter(function (r) { return r.deviceId === d.id; }).reduce(function (a, r) { return a + (Number(r.sqm) || 0); }, 0) }; }), null
    ));
    pages.push(p2);
    pages.forEach(function (el, i) { finishPage(el, i + 1, pages.length); });
    return pagesToPDF(pages, 'گزارش-کلی-مدیریتی-' + Jalali.todayKey() + '.pdf');
  }

  /* ================= گزارش انبار کوپ ================= */
  function coupsReport() {
    var rows = Store.get().coups.map(function (c) {
      return {
        code: c.code, date: c.date, st: Store.stoneName(c.stoneTypeId), sort: c.sort || '—',
        dims: Jalali.faNum(c.L) + ' × ' + Jalali.faNum(c.W) + ' × ' + Jalali.faNum(c.H),
        tons: c.tons,
        sqm: Math.round((Number(c.tons) || 0) * (Store.stoneFactor(c.stoneTypeId) || 0) * 10) / 10,
        status: c.status, cut: c.cutDate ? Jalali.fmt(c.cutDate) : '—'
      };
    });
    var inS = rows.filter(function (r) { return r.status === 'در انبار'; });
    var wIn = inS.reduce(function (a, r) { return a + (Number(r.tons) || 0); }, 0);
    var sqIn = inS.reduce(function (a, r) { return a + r.sqm; }, 0);
    var cols = [
      { label: 'کد کوپ', key: 'code', fmt: function (r) { return '<b>' + esc(r.code) + '</b>'; } },
      { label: 'تاریخ ورود', key: 'date', fmt: function (r) { return Jalali.fmt(r.date); } },
      { label: 'نوع سنگ', key: 'st', fmt: function (r) { return esc(r.st); } },
      { label: 'سورت / رنگ', key: 'sort', fmt: function (r) { return esc(r.sort); } },
      { label: 'ابعاد (cm)', key: 'dims', fmt: function (r) { return r.dims; } },
      { label: 'وزن (تن)', key: 'tons', fmt: function (r) { return Jalali.faFloat(r.tons, 1); } },
      { label: 'متراژ تخمینی (م²)', key: 'sqm', fmt: function (r) { return '<b>' + Jalali.faFloat(r.sqm, 1) + '</b>'; } },
      { label: 'وضعیت', key: 'status', fmt: function (r) { return esc(r.status) + (r.cut !== '—' ? ' — ' + r.cut : ''); } }
    ];
    var pages = buildTablePages({
      title: 'گزارش انبار کوپ (ورودی کارخانه)',
      rangeText: '', filters: '',
      chips: [
        'تعداد کل کوپ: ' + Jalali.faNum(rows.length),
        'در انبار: ' + Jalali.faNum(inS.length),
        'وزن در انبار: ' + Jalali.faFloat(wIn, 1) + ' تن',
        'متراژ تخمینی قابل تولید: ' + Jalali.faFloat(sqIn, 1) + ' م²'
      ],
      cols: cols, rows: rows,
      totRow: { code: 'جمع کل', date: '', st: '', sort: '', dims: '', tons: Jalali.faFloat(rows.reduce(function (a, r) { return a + (Number(r.tons) || 0); }, 0), 1), sqm: Jalali.faFloat(rows.reduce(function (a, r) { return a + r.sqm; }, 0), 1), status: '', cut: '' }
    });
    return pagesToPDF(pages, 'گزارش-انبار-کوپ-' + Jalali.todayKey() + '.pdf');
  }

  /* ================= گزارش پالت‌های فرآوری ================= */
  function palletSqmOf(p) {
    return Math.round(p.items.reduce(function (a, it) {
      return a + (Number(it.L) || 0) * (Number(it.W) || 0) * (Number(it.qty) || 0) / 10000;
    }, 0) * 100) / 100;
  }

  function palletsReport(opts) {
    var D = Store.get();
    var rk = Store.rangeKeys(opts && opts.range || 'all');
    var ps = D.pallets.filter(function (p) { return p.date >= rk[0] && p.date <= rk[1]; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var rows = ps.map(function (p) {
      var n = p.items.reduce(function (a, it) { return a + (Number(it.qty) || 0); }, 0);
      return { code: p.code, date: p.date, st: Store.stoneName(p.stoneTypeId), n: n, kinds: p.items.length, sqm: palletSqmOf(p), note: p.note };
    });
    var tSqm = rows.reduce(function (a, r) { return a + r.sqm; }, 0);
    var tN = rows.reduce(function (a, r) { return a + r.n; }, 0);
    var pages = buildTablePages({
      title: 'گزارش فرآوری (پالت‌های آهنی)',
      rangeText: rangeText(opts && opts.range || 'all'), filters: '',
      chips: [
        'تعداد پالت: ' + Jalali.faNum(rows.length),
        'مجموع متراژ: ' + Jalali.faFloat(tSqm, 2) + ' م²',
        'مجموع تعداد سنگ: ' + Jalali.faNum(tN),
        'میانگین: ' + (rows.length ? Jalali.faFloat(tSqm / rows.length, 2) : '—') + ' م²/پالت'
      ],
      cols: [
        { label: 'کد پالت', key: 'code', fmt: function (r) { return '<b>' + esc(r.code) + '</b>'; } },
        { label: 'تاریخ', key: 'date', fmt: function (r) { return Jalali.fmt(r.date); } },
        { label: 'نوع سنگ', key: 'st', fmt: function (r) { return esc(r.st); } },
        { label: 'انواع ابعاد', key: 'kinds', fmt: function (r) { return Jalali.faNum(r.kinds); } },
        { label: 'تعداد سنگ', key: 'n', fmt: function (r) { return Jalali.faNum(r.n); } },
        { label: 'متراژ (م²)', key: 'sqm', fmt: function (r) { return '<b>' + Jalali.faFloat(r.sqm, 2) + '</b>'; } },
        { label: 'توضیح', key: 'note', fmt: function (r) { return esc(r.note || ''); } }
      ],
      rows: rows,
      totRow: { code: 'جمع کل', date: '', st: '', kinds: '', n: Jalali.faNum(tN), sqm: Jalali.faFloat(tSqm, 2), note: '' }
    });
    // ریز سنگ‌های هر پالت
    var items = [];
    ps.forEach(function (p) {
      p.items.forEach(function (it) {
        items.push({ code: p.code, dims: Jalali.faNum(it.L) + ' × ' + Jalali.faNum(it.W), qty: it.qty, sqm: Math.round((Number(it.L) || 0) * (Number(it.W) || 0) * (Number(it.qty) || 0) / 10000 * 100) / 100 });
      });
    });
    if (items.length) {
      pages = pages.concat(buildTablePages({
        title: 'ریز سنگ‌های روی پالت‌ها',
        rangeText: '', filters: '',
        chips: null,
        cols: [
          { label: 'کد پالت', key: 'code', fmt: function (r) { return esc(r.code); } },
          { label: 'ابعاد سنگ (cm)', key: 'dims', fmt: function (r) { return r.dims; } },
          { label: 'تعداد', key: 'qty', fmt: function (r) { return Jalali.faNum(r.qty); } },
          { label: 'متراژ (م²)', key: 'sqm', fmt: function (r) { return '<b>' + Jalali.faFloat(r.sqm, 2) + '</b>'; } }
        ],
        rows: items,
        totRow: { code: 'جمع', dims: '', qty: Jalali.faNum(tN), sqm: Jalali.faFloat(tSqm, 2) }
      }));
    }
    return pagesToPDF(pages, 'گزارش-فرآوری-پالت‌ها-' + Jalali.todayKey() + '.pdf');
  }

  /* ================= پشتیبان‌گیری ================= */
  function backupBlob() {
    return new Blob([Store.exportJSON()], { type: 'application/json;charset=utf-8' });
  }
  function downloadBackup() {
    var blob = backupBlob();
    var name = 'sangbaryar-backup-' + Jalali.todayKey() + '.json';
    saveFile(blob, name);
    Store.get().settings.lastBackup = Jalali.todayKey();
    Store.save();
    if (window.App && App.renderBackup) App.renderBackup();
  }
  function shareBackup() {
    shareFile(backupBlob(), 'sangbaryar-backup-' + Jalali.todayKey() + '.json');
  }

  return {
    initStyles: initStyles,
    productionReport: productionReport,
    byDeviceReport: byDeviceReport,
    stockReport: stockReport,
    txnsReport: txnsReport,
    remindersReport: remindersReport,
    devicesReport: devicesReport,
    coupsReport: coupsReport,
    palletsReport: palletsReport,
    overviewReport: overviewReport,
    downloadBackup: downloadBackup,
    shareBackup: shareBackup
  };
})();
