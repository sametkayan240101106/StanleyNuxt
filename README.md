# Stanley 1913 · Eğitim mağazası

Stanley 1913 ABD mağazasının gezinme, kampanya, varyant ve alışveriş akışlarını çalışmak için hazırlanmış bağımsız bir Nuxt uygulaması. Siteyi seçme gerekçesi, geniş koleksiyon yapısı ile aynı ürünün farklı renk ve boyutlarını masaüstü ve mobilde karşılaştırma olanağıdır. Ticari kullanıma veya herkese açık yayına yönelik değildir.

## Kurulum

Node.js 22.12 veya üstü, npm ve JDK 21 veya üstü gereklidir. Geliştirme bilgisayarında Node 26 ve Java 25 kullanıldı. Proje kökünde çalıştırın.

```sh
npm install
npm run demo
```

İlk açılışta npm Firebase CLI paketini ve resmi Firestore emülatörünü indirir. Java komutunun PATH içinde olması gerekir. Windows PowerShell betik kısıtlamasında npm.cmd kullanabilirsiniz. Demo komutu Express, yerel Auth, Firestore, örnek veri ve Nuxt geliştirme sunucusunu sırayla hazırlar. Terminalde gösterilen adresi açın. Varsayılan adres http://localhost:3000 olur. Bir hizmet zaten açıksa aynı eğitim projesine ait olduğundan emin olun. Çalışan üretim önizlemesi ayrı olarak 3100 portunu kullanır.

| Hizmet | Adres |
|---|---|
| Express | 127.0.0.1:3001 |
| Authentication | 127.0.0.1:9099 |
| Firestore | 127.0.0.1:8080 |

Yerel test hesabı **student@example.test** ve parola **Classroom123!**. Bunlar yalnızca demo emülatörü için oluşturulmuş örnek bilgilerdir. İlk sipariş sample01 ve hayali bir adres hazır gelir. Alternatif olarak yeni kullanıcı oluşturun. Şifre sıfırlama bağlantısı emülatör terminalindedir. Yenilemede veriler korunur. Emülatörler kapatılınca kayıtlar silinir. Tekrar başlatırken örnek hesap yeniden hazırlanır. Gerçek adres, kart veya parola kullanmayın.

## Proje yapısı

- pages ve layouts dosya tabanlı sayfaları ve dört yerleşimi içerir.
- components/atoms, molecules ve organisms katmanları sırasıyla temel kontroller, prop/emit ile çalışan birleşimler ve işlevsel bölümlerdir.
- stores içinde auth, cart, favorites, catalog ve ui bulunur. composables içinde doğrulama, SEO, katalog adresi, arama gecikmesi, duyuru döngüsü ve satın alma işlemleri yer alır.
- middleware içindeki auth, guest ve filled korumaları hesap, giriş ve ödeme akışlarını sınırlar.
- types merkezi modelleri, plugins/firebase.client.ts kimlik ve veri eşitlemesini, firestore.rules kullanıcı bazlı erişim kurallarını içerir.
- server-api/data yerel örnek JSON deposudur. public/media yerel medya arşividir. Canlı Stanley servisine istek yapılmaz.
- tests, scripts ve docs altında otomatik kontroller, başlatma araçları ve rota dökümü bulunur.

## Sayfalar ve render seçimi

| Mod | Rotalar | Gerekçe |
|---|---|---|
| SSR | /, /search, /sale, /collections/[slug], /products/[id], /brands/[brand], /explore | Değişken katalog için ilk HTML ve başlıklar sunucuda hazırlanır. |
| SSR | /pages/**, /blogs/**, /policies/** | Ortak yakalayıcı yerel içerik ve ilgili bağlantıları okur. |
| SSG | /about, /help, /contact, /privacy, /returns, /terms | Seyrek değişen bilgi sayfaları derlemede üretilir. |
| CSR | /login, /register, /reset, /cart | Tarayıcı oturumu ve kullanıcıya özel içerik gerekir. |
| CSR | /checkout/address, /checkout/shipping, /checkout/payment, /checkout/confirmation/[id] | Kimlik, sepet ve simülasyon durumu kullanılır. |
| CSR | /account, /account/orders, /account/orders/[id], /account/addresses, /account/favorites, /account/reviews | Kişisel veriler HTML önbelleğine girmez. |

Tüm örnek adresler [rota envanterinde](docs/ROUTES.md) bulunur. Tanımsız adresler error.vue üzerinden hata ekranına gider. Mağazada /explore sayfası dizin olarak kullanılabilir.

## API ve kontroller

Express GET yolları /products, /products/:id, /search, /campaigns/sale, /suggest, /categories, /categories/:id, /story, /stories, /brands, /banners, /tiles, /campaigns ve /home. Örnek istek `/search?q=quencher&sort=asc&page=1&limit=12&max=70`. Kategori ve marka için category ve brand kullanılır. Sıralama asc veya desc değerini alır. Eksik kayıt 404, geçersiz sayfalama 400 döndürür.

```sh
npm test
npm run check
npm run generate
npm run build
npm start
```

Test, tip denetimi, statik üretim ve üretim derlemesi ayrı komutlardır. Aynı klasörde Nuxt dev sunucusunu durdurduktan sonra derleyin. Üretim kullanımı için Express ile emülatörleri açık tutun. Gerekirse farklı terminallerde npm run api ve npm run emulators çalıştırıp ardından npm run seed kullanın. Statik çıktı .static/public altında, SSR çıktısı .output altındadır. Statik önizleme dinamik adresler için SPA fallback gerektirir. Tam demo SSR sunucusunda yapılmalıdır.

## Kapsam ve sınırlar

- Öğretmenin görsel ve logo düzeltmesi doğrultusunda önceden yerelde bulunan görseller kullanıldı. İngilizce arayüz, yeniden yazılmış içerik, örnek ürün adları, markalar, fiyatlar ve renkler içerir. Gerçek envanter veya ödeme sağlayıcısı yoktur.
- Ürün fotoğrafları renk seçeneklerini birebir temsil etmeyebilir. 22 ürün tek fotoğraflı, 14 koleksiyon boş. Koleksiyonlar 12 kartlık sayfalara ayrılır.
- Arayüz ve hareketler Vue ile yeniden uygulandı. Özgün tipografi, tüm alt bölümler, kampanya bileşenleri, kurumsal metinler ve geçişler piksel düzeyinde doğrulanmadı. Blog ve bilgi sayfaları ortak şablon kullanır. Mağaza haritası, kişiselleştirme editörü, sadakat hizmeti ve harici başvuru formları tam uygulanmadı.
- Firebase yerel emülatörlerle sınandı. Canlı Firebase kurulumu ve harici yayın yapılmadı. .env.example örnek ayarlar içerir. Gizli bilgi depoya eklenmemelidir. Bu güvenlik kuralları eğitim akışına yöneliktir.
- [Demo videosu](Demo.mp4) altyazılı, sessiz bir ekran kaydı derlemesidir. Referans tarafı önceki yerel arşivin ekran görüntüleridir. İçerik şablonunun son iyileştirmeleri video çekiminden sonra tamamlandı.
- [Rapor](RAPOR.md), [AI günlüğü](AI-LOG.md), [ajan kuralları](AGENTS.md). Git geçmişi yereldir. Özel uzak depo, öğretim üyesi erişimi ve sözlü savunma ayrıca tamamlanmalıdır.