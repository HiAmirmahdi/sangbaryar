/* ویرایش منابع exe ویندوز (آیکون و اطلاعات نسخه) بدون Wine — با resedit */
const fs = require('fs');
const RE = require('/home/z/my-project/app/node_modules/resedit');

async function resEdit(args) {
  let file = null, iconPath = null, fileVersion = null, productVersion = null;
  const versionStrings = {};
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--set-version-string') { versionStrings[args[i + 1]] = args[i + 2]; i += 2; }
    else if (a === '--set-file-version') { fileVersion = args[++i]; }
    else if (a === '--set-product-version') { productVersion = args[++i]; }
    else if (a === '--set-icon') { iconPath = args[++i]; }
    else if (!a.startsWith('--') && !file) file = a;
  }
  if (!file) throw new Error('exe path not found in args');

  const buf = fs.readFileSync(file);
  const exe = RE.NtExecutable.from(buf);
  const res = RE.NtExecutableResource.from(exe);
  const viList = RE.Resource.VersionInfo.fromEntries(res.entries);
  if (!viList.length) throw new Error('no version info found');
  const vi = viList[0];
  const langs = vi.getAllLanguagesForStringValues();
  const lcp = { lang: langs[0].lang, codepage: langs[0].codepage };

  const parseV = (v) => String(v).split('.').map((x) => parseInt(x, 10) || 0);
  if (fileVersion) { const p = parseV(fileVersion); vi.setFileVersion(p[0], p[1], p[2], p[3]); }
  if (productVersion) { const p = parseV(productVersion); vi.setProductVersion(p[0], p[1], p[2], p[3]); }
  vi.setStringValues(lcp, versionStrings);
  vi.outputToResourceEntries(res.entries);

  if (iconPath && fs.existsSync(iconPath)) {
    const iconFile = RE.Data.IconFile.from(fs.readFileSync(iconPath));
    const icons = iconFile.icons.map((e) => e.data);
    // گروه آیکون موجود در exe را پیدا کن (الکترون: IDR_MAINFRAME)
    const groups = RE.Resource.IconGroupEntry.fromEntries(res.entries);
    const gid = groups.length ? groups[0].id : '1';
    const glang = groups.length ? groups[0].lang : lcp.lang;
    RE.Resource.IconGroupEntry.replaceIconsForResource(res.entries, gid, glang, icons);
  }

  res.outputResource(exe);
  fs.writeFileSync(file, Buffer.from(exe.generate()));
  console.log('  • exe resources edited with resedit (no wine):', file);
}

module.exports = { resEdit };
