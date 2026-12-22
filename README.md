# Hadi Ajans

Next.js App Router ile Hadi Ajans satış sitesi. Vercel önizleme dalında müşteri ekranı örnek verilerle görünür ve aranma formu, doğrulamadan sonra test sonucu döner. Örnek talepler kaydedilmez.

## Yerelde çalıştırma

```sh
npm ci
npm run dev
```

## Aranma talepleri

Canlı aranma talepleri doğrudan e-posta iletilir. Vercel Production ortamında `RESEND_API_KEY`, doğrulanmış gönderici `CALLBACK_EMAIL_FROM` ve alıcı posta kutusu `CALLBACK_EMAIL_TO` birlikte tanımlandığında form açılır. Preview her zaman test modundadır. Doğrudan arama ve WhatsApp bağlantıları için `CONTACT_PHONE` değerini uluslararası biçimde tanımlayın (ör. `+905550000000`). WhatsApp için ayrı bir numara kullanılacaksa `CONTACT_WHATSAPP` yazın. +90 530 359 40 34 yalnızca giriş kodu gönderir ve gelen mesajları okunmaz, bu yüzden bu numaraya WhatsApp bağlantısı verilmez. Ortam değişkeni eklendiğinde yeniden dağıtım gerekir.

## Arama ve reklam açılış sayfaları

Google, Meta ve web sitesi açılış sayfaları ana sayfadaki hizmetlerden erişilebilir. Vercel Production dağıtımında robots.txt taramaya izin verir ve sitemap.xml kanonik adresleri listeler. Özel kanonik adres için Production ortamında `SITE_URL` tanımlanabilir. Aksi hâlde Vercel projesinin üretim alan adı kullanılır.

Canlı formun başarılı e-posta yanıtından sonra tarayıcı `dataLayer` dizisine `generate_lead` olayını ekler. Olay yalnızca hizmet kimliğini ve sayfa yolunu içerir. Google Ads, GA4 veya Meta etiketi kurulduğunda dönüşüm bu olaya bağlanabilir.

## Hadi Konsol (paneller)

Müşteri paneli `/musteripaneli`, personel paneli `/admin` adresindedir. Bu iki yol `next.config.mjs` içinde ayrı Vercel projesi olan Hadi Konsol'a (`https://hadi-konsol.vercel.app`) aktarılır ve yanıtları önbelleğe alınmaz. Sitede bu yollarla aynı adlı sayfa açılmamalıdır. `/kayıtol` formu başvuruyu `POST /musteripaneli/api/m/signup` adresine gönderir. Hadi Konsol'da iyzico ayarları tamamsa (`GET /musteripaneli/api/m/subscriptions/config` → `enabled`) aynı form kartla ödeme akışına geçer; ödeme dönüşü `/kayitol/sonuc` sayfasına gelir. Paket ücretleri (`lib/packages.js`) iyzico'daki planlarla aynı olmalıdır, farklıysa ödeme başlamaz. Yerelde kendi Konsol'unuza bağlanmak için `KONSOL_ORIGIN=http://localhost:5174` kullanın. Panelin kodu: https://github.com/App-Vault-TR/hadi-konsol
