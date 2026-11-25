# Hadi Ajans

Next.js App Router ile Hadi Ajans satış sitesi. Vercel önizleme dalında müşteri ekranı örnek verilerle görünür ve aranma formu, doğrulamadan sonra test sonucu döner. Örnek talepler kaydedilmez.

## Yerelde çalıştırma

```sh
npm ci
npm run dev
```

## Aranma talepleri

Canlı form için Hadi Ajans’a ait Supabase projesine `supabase/migrations` altındaki migration uygulanır. Vercel'in Production ortamında `SUPABASE_URL`, sunucuya özel `SUPABASE_SECRET_KEY` ve `CALLBACK_MODE=live` tanımlanır. Preview dağıtımları test modunda kalır.

## Sonraki adım

Müşteri giriş yolları `/giris` ve `/panel`, ekip yolları `/ekip/giris` ve `/ekip` olarak planlandı. Kimlik kontrolü, işletme üyeliği ve erişim kuralları, gerçek reklam verisi bağlanmadan önce uygulanır.
