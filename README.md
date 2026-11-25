# Hadi Ajans

Next.js App Router ile Hadi Ajans satış sitesi. Vercel önizleme dalında müşteri ekranı örnek verilerle görünür ve aranma formu, doğrulamadan sonra test sonucu döner. Örnek talepler kaydedilmez.

## Yerelde çalıştırma

```sh
npm ci
npm run dev
```

## Aranma talepleri

Canlı aranma talepleri doğrudan e-posta iletilir. Vercel Production ortamında `RESEND_API_KEY`, doğrulanmış gönderici `CALLBACK_EMAIL_FROM` ve alıcı posta kutusu `CALLBACK_EMAIL_TO` birlikte tanımlandığında form açılır. Preview her zaman test modundadır. Doğrudan arama ve WhatsApp bağlantıları için `CONTACT_PHONE` değerini uluslararası biçimde tanımlayın (ör. `+905550000000`). Ortam değişkeni eklendiğinde yeniden dağıtım gerekir.

## Arama ve reklam açılış sayfaları

Google, Meta ve web sitesi açılış sayfaları ana sayfadaki hizmetlerden erişilebilir. Vercel Production dağıtımında robots.txt taramaya izin verir ve sitemap.xml kanonik adresleri listeler. Özel kanonik adres için Production ortamında `SITE_URL` tanımlanabilir. Aksi hâlde Vercel projesinin üretim alan adı kullanılır.

Canlı formun başarılı e-posta yanıtından sonra tarayıcı `dataLayer` dizisine `generate_lead` olayını ekler. Olay yalnızca hizmet kimliğini ve sayfa yolunu içerir. Google Ads, GA4 veya Meta etiketi kurulduğunda dönüşüm bu olaya bağlanabilir.

## Sonraki adım

Müşteri giriş yolları `/giris` ve `/panel`, ekip yolları `/ekip/giris` ve `/ekip` olarak planlandı. Kimlik kontrolü, işletme üyeliği ve erişim kuralları, gerçek reklam verisi bağlanmadan önce uygulanır.
