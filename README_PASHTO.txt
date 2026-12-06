LAL MIC – Bluetooth نسخه 1.0

د GitHub Pages لپاره:
1) ZIP فایل Extract کړئ.
2) د فولډر ټول فایلونه او icons فولډر د GitHub repository اصلي (root) برخې ته Upload کړئ.
3) په GitHub کې Settings > Pages ته لاړ شئ.
4) Deploy from a branch وټاکئ، Branch = main او Folder = /(root) وټاکئ.
5) Save وکړئ او د Pages لینک په Android Chrome کې خلاص کړئ.
6) لومړی Bluetooth غوږۍ د موبایل له Settings سره وصل کړئ. د Media audio اختیار فعال وي.
7) په Chrome کې اپ خلاص کړئ، د مایکروفون اجازه ورکړئ او START LISTENING کېکاږئ.
8) د Chrome مینو (⋮) څخه Add to Home screen / Install app وټاکئ.

مهم:
- دا د GitHub Pages ویب اپ (PWA) دی، اصلي Native Android APK نه دی.
- د Bluetooth غږ د Android د ټاکل شوي Media output له لارې ځي؛ اپلیکیشن په خپله Bluetooth وسیله نه ټاکي.
- ځینې Android موبایلونه/غوږۍ ممکن ځنډ ولري یا د مایکروفون د فعالېدو پر مهال د Bluetooth آډیو کیفیت بدل کړي.
- د مایکروفون اجازه یوازې د HTTPS له لارې کار کوي؛ GitHub Pages HTTPS برابروي.
- د لومړي ځل لپاره انټرنېټ ته اړتیا ده چې اپ خلاص او نصب شي. وروسته د اپ فایلونه Offline هم پرانیستل کېدای شي، خو د مایکروفون ژوندی کار د Android/Chrome د اجازو او Audio output په شتون پورې تړلی دی.
- غږ نه ثبتېږي او نه کوم سرور ته لېږل کېږي؛ په همدې موبایل کې د Web Audio له لارې پلی کېږي.

- اصلي عکس د اپ آیکن او د مایکروفون د انځور پر ځای شامل شوی؛ عکس په اپ کې Offline هم Cache کېږي.
