# Hadi Ajans

Next.js App Router ile Hadi Ajans satış sitesi. Vercel önizleme dalında müşteri ekranı örnek verilerle görünür ve aranma formu, doğrulamadan sonra test sonucu döner. Örnek talepler kaydedilmez.

## Yerelde çalıştırma

```sh
npm ci
npm run dev
```

## Aranma talepleri

Canlı form için Hadi Ajans’a ait Supabase projesine `supabase/migrations` altındaki migration uygulanır. Vercel'in Production ortamında `SUPABASE_URL`, sunucuya özel `SUPABASE_SECRET_KEY` ve `CALLBACK_MODE=live` tanımlanır. Preview dağıtımları test modunda kalır. Ek hizmet talepleri için tüm migration dosyaları sırasıyla uygulanmalıdır.

## Arama ve reklam açılış sayfaları

Google, Meta ve web sitesi açılış sayfaları ana sayfadaki hizmetlerden erişilebilir. Canlı form etkin olan Vercel Production dağıtımında robots.txt taramaya izin verir ve sitemap.xml kanonik adresleri listeler. Özel kanonik adres için Production ortamında `SITE_URL` tanımlanabilir. Aksi hâlde Vercel projesinin üretim alan adı kullanılır.

Canlı formun başarılı kayıt yanıtından sonra tarayıcı `dataLayer` dizisine `generate_lead` olayını ekler. Olay yalnızca hizmet kimliğini ve sayfa yolunu içerir. Google Ads, GA4 veya Meta etiketi kurulduğunda dönüşüm bu olaya bağlanabilir.

## Sonraki adım

Müşteri giriş yolları `/giris` ve `/panel`, ekip yolları `/ekip/giris` ve `/ekip` olarak planlandı. Kimlik kontrolü, işletme üyeliği ve erişim kuralları, gerçek reklam verisi bağlanmadan önce uygulanır.
