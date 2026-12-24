# Stanley 1913 · Eğitim mağazası

Stanley 1913 ABD mağazasının gezinme, kampanya, varyant ve alışveriş akışlarını çalışmak için hazırlanmış bağımsız bir Nuxt uygulaması. Siteyi seçme gerekçesi, geniş koleksiyon yapısı ile aynı ürünün farklı renk ve boyutlarını masaüstü ve mobilde karşılaştırma olanağıdır. Ticari kullanıma veya herkese açık yayına yönelik değildir.

**[Güncel sesli sunum · 7 dk 30 sn · 1080p](Stanley-Sesli-Sunum-1080p.mp4)** · [İnceleme rehberi](docs/DEMO.md) · [Teknik rapor](RAPOR.md)

Sunumda güncel ana sayfa, mobil menü, ürün seçimi ve örnek sipariş akışı ilgili Vue bileşenleri ve Pinia depolarıyla birlikte gösterilir. GitHub önizlemesi açılmazsa video sayfasındaki **Download raw file** düğmesiyle dosyayı indirebilirsiniz.

## Kurulum

Node.js 22.12 veya üstü, npm ve JDK 21 veya üstü gereklidir. Geliştirme bilgisayarında Node 26 ve Java 25 kullanıldı. Proje kökünde çalıştırın.

```sh
npm ci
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

## Customize

Üst menüde Customize bağlantısı ile veya desteklenen bir ürünün detayından tasarım sayfası açılır. /customize/[id] herkese açık ürün ve renkleri SSR ile yükler. Metin, yazı tipi, yazı rengi, yön ve konum seçimi tarayıcıda SVG ile önizlenir. Yerleşim yaklaşık olup üretim dosyası oluşturulmaz. Tasarım için ek ücret yoktur. Aynı ürün ve renkteki farklı tasarımlar sepette ayrı tutulur. Sipariş sırasında tasarım satırla birlikte saklanır.

## API ve kontroller

Express GET yolları /products, /products/:id, /search, /campaigns/sale, /suggest, /categories, /categories/:id, /story, /stories, /brands, /banners, /tiles, /campaigns ve /home. Örnek istek `/search?q=quencher&sort=asc&page=1&limit=12&max=70`. Kategori ve marka için category ve brand kullanılır. Sıralama asc veya desc değerini alır. Eksik kayıt 404, geçersiz sayfalama 400 döndürür.

```sh
npm test
npm run check
npm run build
npm run test:routes
npm run generate
npm start
```

Test, tip denetimi, statik üretim ve üretim derlemesi ayrı komutlardır. Geliştirme ve derleme dizinleri ayrıdır. Build ve generate komutlarını sırayla çalıştırın. Rota testi 3187 portunu kullanır ve yerel API gerektirir. Üretim kullanımı için Express ile emülatörleri açık tutun. Gerekirse farklı terminallerde npm run api ve npm run emulators çalıştırıp ardından npm run seed kullanın. Statik çıktı .static/public altında, SSR çıktısı .output altındadır. Statik önizleme dinamik adresler için SPA fallback gerektirir. Tam demo SSR sunucusunda yapılmalıdır.

## Kapsam ve sınırlar

- Öğretmenin görsel ve logo düzeltmesi doğrultusunda önceden yerelde bulunan görseller kullanıldı. İngilizce arayüz, yeniden yazılmış içerik, örnek ürün adları, markalar, fiyatlar ve renkler içerir. Gerçek envanter veya ödeme sağlayıcısı yoktur.
- Ürün fotoğrafları renk seçeneklerini birebir temsil etmeyebilir. 10 ürün tek fotoğraflı. 138 koleksiyonun tamamında ürün var. Arşivde ürün bağlantıları eksik olan 11 kampanyada benzer ürünler “Similar styles” olarak ayrıldı. İndirim sayfalarında yerel indirimli varyantlar, çok satanlarda arşivde eşleşen 19 ürün kullanıldı. Koleksiyonlar 12 kartlık sayfalara ayrılır.
- Arayüz ve hareketler Vue ile yeniden uygulandı. Kurumsal sayfalarda eğitim amaçlı özetler ve yerel görseller kullanılır. Blog ve haber arşivi başlık ve görsellere dayanır. Tam makale metinleri, ticari sadakat hizmeti ve gerçek başvuru gönderimi yoktur.
- `/pages/store-locator` sayfasında 15 kurgusal ABD mağazası bulunur. Şehir, eyalet veya posta kodu ile arama yapılabilir. Örneğin `Seattle` ve `Coolers` birlikte denenebilir. Şematik harita yol tarifi veya stok bilgisi vermez. Konum izni verilirse mesafeler tarayıcıda hesaplanır.
- Firebase yerel emülatörlerle sınandı. Canlı Firebase kurulumu ve harici yayın yapılmadı. .env.example örnek ayarlar içerir. Gizli bilgi depoya eklenmemelidir. Bu güvenlik kuralları eğitim akışına yöneliktir.
- [Demo videosu](Demo.mp4) altyazılı, sessiz bir ekran kaydı derlemesidir. Referans tarafı önceki yerel arşivin ekran görüntüleridir. 3 dakika 41 saniyelik videoda önceki sürümün ekranları işaretlendi. 03.13 sonrasında güncel ödeme, takip ve tasarım adımları yazılı olarak gösterilir.
- [Rapor](RAPOR.md), [AI günlüğü](AI-LOG.md), [ajan kuralları](AGENTS.md). [GitHub deposu](https://github.com/sametkayan240101106/StanleyNuxt) için öğretim üyesi erişimi ayrıca doğrulanmalıdır.

## Üç adımlı demo ödeme
Sepete ürün ekleyip Checkout düğmesini kullanın. Demo hesabıyla giriş yapın ve yalnızca hayali bilgiler kullanın.

1. Delivery adımında kayıtlı adresi seçin. Eski Seattle örnek kaydında eyalet boşsa WA seçin. Continue to shipping ile ilerleyin.
2. Shipping adımında Standard veya Express seçin. STANLEY20 koduyla ürün tutarına yüzde 20 indirim uygulayabilirsiniz. Continue to payment ile devam edin.
3. Payment adımında teslimat ve kargoyu kontrol edin. Edit ile önceki adıma dönüp değişiklik yapabilirsiniz. Confirm demo order kutusunu işaretleyin. Demo decline ile ret, Demo approval ile başarılı sipariş senaryosunu Pay now düğmesinden deneyin.

Adımlar arasında geçişte form bellekte tutulur. Tam sayfa yenilemesi teslimat adımından yeniden başlatır. Gerçek ödeme yapılmaz ve kart bilgileri alınmaz.

## Sipariş takibi
Demo hesabıyla /pages/order-tracking sayfasında sample01 numarasını arayın veya son siparişlerden birini seçin. Sipariş onayından da doğrudan ulaşılabilir. Durumlar sipariş zamanına göre dakika başı hesaplanır. Standard 84, Express 36 saatte teslim edilmiş görünür. Eski kayıtlarda başlangıç, kayıt gününün UTC gece yarısıdır. Gerçek gönderi oluşturulmaz.
