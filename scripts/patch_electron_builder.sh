#!/usr/bin/env bash
# پچ electron-builder برای بیلد ویندوز روی لینوکس بدون Wine:
#  ۱) ویرایش منابع exe با resedit جاوااسکریپتی به‌جای rcedit تحت wine
#  ۲) غیرفعال‌سازی امضای کد (signtool تحت wine)
set -euo pipefail
F=/home/z/my-project/app/node_modules/app-builder-lib/out/winPackager.js

python3 - "$F" <<'PYEOF'
import sys
p = sys.argv[1]
s = open(p).read()
changed = False

# پچ ۱: rcedit -> resedit
old1 = 'await (0, wine_1.execWine)(path.join(vendorPath, "rcedit-ia32.exe"), path.join(vendorPath, "rcedit-x64.exe"), args);'
new1 = 'await require("/home/z/my-project/scripts/resedit_exe.js").resEdit(args);'
if new1 in s:
    print("patch1 already applied")
elif old1 in s:
    s = s.replace(old1, new1); changed = True
    print("patch1 applied")
else:
    raise SystemExit("pattern1 not found")

# پچ ۲: غیرفعال‌سازی امضا
old2 = '''    async sign(file) {
        const signOptions = {
            path: file,
            options: this.platformSpecificBuildOptions,
        };
        const didSignSuccessfully = await (0, windowsCodeSign_1.signWindows)(signOptions, this);'''
new2 = '''    async sign(file) {
        // امضا غیرفعال است (بدون گواهی دیجیتال) — نیازی به wine ندارد
        return false;
    }
    async __signUnused(file) {
        const signOptions = {
            path: file,
            options: this.platformSpecificBuildOptions,
        };
        const didSignSuccessfully = await (0, windowsCodeSign_1.signWindows)(signOptions, this);'''
if 'امضا غیرفعال است' in s:
    print("patch2 already applied")
elif old2 in s:
    s = s.replace(old2, new2); changed = True
    print("patch2 applied")
else:
    raise SystemExit("pattern2 not found")

if changed:
    open(p, 'w').write(s)
print("patch done")
PYEOF

# پچ ۳: تولید uninstaller بدون wine (با UninstallerReader — مسیر رسمی macOS Catalina)
NS=/home/z/my-project/app/node_modules/app-builder-lib/out/targets/nsis/NsisTarget.js
python3 - "$NS" <<'PYEOF'
import sys
p = sys.argv[1]
s = open(p).read()
old = '''        else {
            await (0, wine_1.execWine)(installerPath, null, [], { env: { __COMPAT_LAYER: "RunAsInvoker" } });
        }'''
new = '''        else if (process.platform === "win32") {
            await (0, wine_1.execWine)(installerPath, null, [], { env: { __COMPAT_LAYER: "RunAsInvoker" } });
        } else {
            // تولید uninstaller بدون wine (استخراج با UninstallerReader)
            await nsisUtil_1.UninstallerReader.exec(installerPath, uninstallerPath);
        }'''
if 'تولید uninstaller بدون wine' in s:
    print("patch3 already applied")
elif old in s:
    open(p, 'w').write(s.replace(old, new))
    print("patch3 applied")
else:
    raise SystemExit("pattern3 not found")
PYEOF