LAL MIC – Bluetooth v1.0.2 (PWA)

IMPORTANT: ZIP کې فایلونه مستقیم Root کې دي. د GitHub repository ته د فولډر دننه فولډر مه پورته کوئ.

GitHub Pages:
1) ZIP Extract کړئ.
2) د Extract شوي فولډر ټول فایلونه او فولډرونه (index.html, app.js, style.css, sw.js, manifest.webmanifest, icons, assets) مستقیم د Repository اصلي پاڼې ته Upload کړئ.
3) Commit changes وکړئ.
4) Settings > Pages > Deploy from a branch > main > /(root) > Save.
5) د GitHub Pages لینک په Chrome کې خلاص کړئ. لینک باید د index.html پر ځای د پروژې اصلي URL وي.
6) د Chrome ⋮ مینو کې Install app یا Add to Home screen وټاکئ.
7) Bluetooth غوږۍ لومړی د Android Settings کې وصل کړئ او Media audio فعال کړئ.
8) اپ خلاص کړئ، START LISTENING کېکاږئ او د Microphone permission لپاره Allow وټاکئ.

که Install نه ښکاري:
- ډاډ ترلاسه کړئ چې URL په https:// پیل کېږي.
- د GitHub Pages پاڼه باید د 404 پر ځای په سمه توګه خلاصه شي.
- Chrome کې د پاڼې معلومات/Permissions وګورئ او بیا پاڼه Reload کړئ.
- که پخوانی اپ نصب وي، لومړی یې Uninstall کړئ، بیا د نوي URL له لارې نصب کړئ.

مهم محدودیتونه:
- دا Chrome-installable PWA ده، Native Android APK نه ده.
- عکس د اپ آیکن او د مایکروفون د پخواني انځور پر ځای ښودل کېږي؛ اصلي عکس په assets کې ساتل شوی.
- غږ په موبایل کې د Web Audio له لارې پلی کېږي او باید Bluetooth د Android د Media output په توګه وصل وي.
- د مایکروفون ژوندی غږ او Bluetooth ځنډ د موبایل، Android او Chrome له چلند سره تړاو لري.
- د مایکروفون کار د HTTPS او د کاروونکي د Allow اجازې ته اړتیا لري.
