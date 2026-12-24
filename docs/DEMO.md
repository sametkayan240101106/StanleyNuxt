# Öğretim üyesi için uygulama rehberi

Bu proje yerel bilgisayarda çalışır. Bağlantılar sunucuyu başlattığınız bilgisayarı gösterir. Sunum sırasında gerçek kişisel bilgi girmeyin.

## Başlatma

Node.js 22.12 veya üzeri ve JDK 21 veya üzeri kurulu olmalıdır. İlk kurulum internet bağlantısı gerektirir. Depo klasöründe aşağıdaki komutları çalıştırın.

```sh
npm ci
npm run demo
```

Terminali açık bırakın. [Ana sayfayı açın](http://localhost:3000/). Terminal farklı bir port gösterirse bağlantılardaki 3000 yerine o portu kullanın.

Demo hesabı için `student@example.test` ve `Classroom123!` kullanın. Bunlar yalnızca yerel emülatörün örnek verileridir. İlk sipariş `sample01` numaralıdır.

## Beş dakikalık inceleme

| Süre | İşlem | Beklenen sonuç |
|---|---|---|
| 0–1 dk | Ana sayfada ürün satırını oklarla kaydırın. Aramada Quencher yazın. [New Arrivals](http://localhost:3000/collections/new-arrivals) ekranında Filter ile bir renk ve fiyat aralığı seçin. | Ürün sayısı değişir. Ürün kartındaki renkler önizlemeyi değiştirir. |
| 1–2 dk | [Customize](http://localhost:3000/customize/adventure-quencher-travel-tumbler-30-oz) ekranında Ada yazın. Yazı tipi ve konumunu değiştirin. Add to Cart ile ekleyin. | Önizleme ve mini sepet aynı kişiselleştirmeyi gösterir. |
| 2–3 dk | View Full Cart ile [sepete](http://localhost:3000/cart) gidin. Adedi değiştirip Checkout seçin. İstenirse demo hesabıyla giriş yapın. | Sepet hesaba taşınır. Delivery adımında kayıtlı Seattle adresini seçin. Eyalet eksikse WA seçin. |
| 3–4 dk | Continue to shipping ile ilerleyin. Express seçip STANLEY20 uygulayın. Continue to payment ile ilerleyin. Edit üzerinden Standard seçin. | İndirim ürün bedelinin %20’sidir. Express ücreti 12 dolardır. Standard, indirim öncesinde 50 dolar ve üzeri için ücretsizdir. |
| 4–5 dk | Confirm demo order ile önce Demo decline, ardından Demo approval ve Pay now deneyin. Onay ekranından Track my order seçin. | Reddedilen işlem sipariş oluşturmaz. Onaylanan sipariş takip ekranına ve yenilemeden sonra [Orders](http://localhost:3000/account/orders) listesine yansır. |

## Diğer kontroller

- [Giriş](http://localhost:3000/login) sonrasında profil simgesinden Favorites ve Orders açılır. Favoriye bir ürün ekleyip sayfayı yenileyin.
- [Takip](http://localhost:3000/pages/order-tracking) için sayfa altındaki Track My Order bağlantısını kullanın. Önce sample01 sonra var olmayan bir numara arayın. Kargo zaman çizelgesi simülasyondur.
- [Mağaza bulucu](http://localhost:3000/pages/store-locator) sayfa altında Support → Find a Retail Store yolundadır. Seattle ve Coolers birlikte tek kurgusal mağaza döndürür. Konum izni isteğe bağlıdır.
- [Site haritası](http://localhost:3000/pages/site-map) Company menüsündedir. [SSS](http://localhost:3000/pages/faq), [blog](http://localhost:3000/pages/blog) ve [hediye rehberi](http://localhost:3000/pages/holiday-gift-guide) örneklerini inceleyin.
- Mobil görünümde menü, kartlar, filtre çekmecesi ve ürün boyutlarını kontrol edin. Masaüstünde aynı işlemleri tekrarlayın.

## Teknik doğrulama

İlk terminalde demo çalışırken ikinci terminalden sırayla çalıştırın.

```sh
npm test
npm run check
npm run build
npm run test:routes
npm run generate
```

Rota testi 3187 portunda geçici bir sunucu başlatır. [846 örnek adres](ROUTES.md) için yanıtı ve genel sayfalarda ana başlığı kontrol eder. Oturum gerektiren işlemler yukarıdaki akışla ayrıca denenebilir. Emülatör kapatıldığında kalıcı olmayan test verileri silinebilir. Demo hesabı yeniden başlatmada hazırlanır.
