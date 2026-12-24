# Yapay zekâ kullanım günlüğü

Araç olarak OpenAI Codex ile PowerShell, Node.js, Git, Vitest, Chrome, Playwright, Firebase Emulator Suite ve FFmpeg kullanıldı. Ana istemler Stanley mağazasını yerelde göstermek, görsel ve logolar için öğretmenin güncellemesini uygulamak, PDF’deki teknik koşullarla projeyi geliştirmek ve hareketleri korumaktı. Aşağıdaki başlıklar ana istemlerin teknik alt görevleridir. Öğrenci tarafından yazılmış ayrı istemler veya bağımsız öğrenci doğrulamaları değildir. Kod ve düzeltmeler Codex tarafından yapıldı.

| Adım | Alt görev ve sonuç | Değerlendirme ve düzeltme |
|---|---|---|
| 01 | Gereksinimleri PDF’den çıkar | Görsel istisnasını metin ve veri için genellemeden örnek katalog planlandı. |
| 02 | Arşivden medya ve URL envanteri oluştur | İlk kopyalama yolunda public öneki eksikti. Hedef düzeltildi ve kapaksız ürün kalmadığı kontrol edildi. |
| 03 | Katalog ve rotaları tiple | Express JSON ve Vue için merkezi tipler oluşturuldu. İlk liste tipi tek kayıt döndürüyordu. Dizi olarak düzeltildi. |
| 04 | Express uçlarını oluştur | Ürün, arama ve kampanya filtreleri ortaklaştırıldı. Yerel port erişim sorunu sonrası API yeniden başlatıldı. |
| 05 | Arayüzü Atomic Design ile böl | Prop ve emit bağımlılıkları ayrıldı. Vue düğmesinde eksik makro çağrısı ve renk seçimi tipi düzeltildi. |
| 06 | Yerel Firebase bağlantısını kur | Auth ve Firestore emülatörleri kullanıldı. Başkasının verisine okuma isteğinin reddedildiği örnek veri betiğinde sınandı. |
| 07 | Sipariş akışı kur | Adres, kargo ve onay sayfalarında gerçek ödeme bilgisi toplanmadı. Siparişin yenileme sonrası göründüğü doğrulandı. |
| 08 | Referans görselle karşılaştır | Ana sayfa ve menü için masaüstü ve mobil ekran görüntüleri alındı. Hero boyutu ve görsel kırılımı referansa göre ayarlandı. |
| 09 | SSR uyumunu kontrol et | Kullanıcıya özel rozetler için tarayıcı hazır durumu kullanıldı. Chrome testinde hidrasyon uyarısı kaydedilmedi. |
| 10 | Statik üretim ve SSR ayrımını doğrula | Ana sayfa zorunlu statik listeden çıkarıldı. Statik üretime ayrı çıktı yolu verildi. İki derleme de geçti. |
| 11 | İçerik bağlantılarını iyileştir | İlk ortak sayfa yetersizdi. Yerel eşleştirmeyle 1.848 hedef, ilişkili ürünler ve hediye seçici eklendi. Birebir sayfa düzeni eksikleri sürüyor. |
| 12 | Tarayıcıda işlemleri sınama | Hesap, adres, yorum, favori, sıfırlama ve 404 akışları sınandı. Chrome oturumunda örnek adres, favori ve yorum yeniden yüklendi. |
| 13 | Video ve teslim belgeleri | Ekran görüntülerinden 3 dakika 5 saniyelik sessiz bir demo oluşturuldu. Süre ve karşılaştırma karesi doğrulandı. |
| 14 | Temiz kurulumu doğrula | Ayrı çalışma klasöründe kaynak ve kilit dosyalarıyla npm ci ve tip kontrolü geçti. Medya ve tarayıcı testleri asıl klasörde yapıldı. |

## Öğrencinin incelemesi

Henüz öğrenci tarafından yapılmış elle değişiklik veya savunma kaydı yoktur. Sonraki kişisel değişiklikler gerçek içerikleri ve kontrol sonuçlarıyla eklenmelidir.
## Ana sayfa güncellemesi
Yerel referans sayfa başlıkları ve ürün kartları incelendi. Kaydırma çubuğu yerine oklarla hareket eden ortak karusel eklendi. 301 ürünün 2042 renk/fotoğraf eşleşmesi yerel arşivden çıkarıldı. Gerçek görseli bulunmayan renkler için ürün kartında önizleme gösterilmiyor. Hediye ve destek bölümleri mevcut özgün eğitim arayüzünde geliştirildi.

## Ana sayfa referans karşılaştırması
Arşivdeki on bölüm aynı sıralamaya taşındı. 12 ürün kartı ve 159 varyant fotoğrafı, üç kampanya, iki görsel karusel, iki yaşam tarzı görseli, hizmet alanı ve hareketli duyuru bandı yeniden oluşturuldu. Teaser ve ürün karusellerinin kırılım ölçüleri ve ok ilerlemeleri arşivdeki ayarlardan alındı. Renk değiştirme ve ok hareketi localhost:3000 üzerinde denendi. Menü ve alt bilgi, arşiv bağlantılarından tamamlandı. Canlı orijinal sekmenin yeniden okunması izin denetiminin zaman aşımına uğraması nedeniyle doğrulanamadı.

## Ana sayfa ayrıntı ve hareket kontrolü
Özgün arşivdeki CSS ve SVG sembollerinden gezinme ikonları, duyuru süresi (3 saniye), masaüstü ürün karuseli üst kontrol yerleşimi, kategori grupları, köşeli renk çipleri ve stok işaretleri incelendi ve uygulandı. Ürün kartlarının 159 renk seçeneği ile yerel fotoğraf ve katalog bağları test edildi. Özgün renk çipi görseli yerelde bulunmayan 125 seçenek ürün görselinin yakın planıyla gösteriliyor. Canlı orijinal ve son yerel sayfanın tarayıcıdan yeniden okunması, otomatik izin denetiminin zaman aşımına uğraması nedeniyle tamamlanamadı.

## Koleksiyon sayfaları ve ortak ürün kartı
İki ekran görüntüsüne göre liste başlığı, arama, filtre ve sıralama düzeni ile ürün kartları güncellendi. Ana sayfa ve ürün listeleri aynı kart bileşenini kullanıyor. Ürün adları, fiyatlar ve değerlendirmeler yerel arşivden alındı. Flowstate Spring Bottle 20 OZ için ekran görüntüsündeki 492 yorum ve Pale Earth Ripple seçimi kullanıldı. Renk görseli bulunmadığında yerel fotoğrafın yakın planı gösteriliyor. New Arrivals sayacı 44 yerel ürüne bağlı. Fiyat sınırı seçilmediğinde tüm ürünler listeleniyor. Sekiz test geçti. Masaüstünde filtre paneli, renk okları, seçili renk bağlantısı ve mobil genişlikte taşma kontrol edildi.

## Üst duyuru şeridi
Masaüstündeki ortak başlıkta Stanley 1913 Club, yuvarlak hesap bağlantısı, Support ve USA seçicisi referansa göre düzenlendi. Misafirler K, giriş yapanlar profil baş harfini görür. Tarayıcıda hesap bağlantısı ve üst şerit doğrulandı. Sekiz test ve tip kontrolü geçti.

## Hesap menüsü ve profil
Giriş yapan kullanıcı için altı bağlantılı hesap penceresi ve profil düzeni eklendi. İletişim adresi giriş e-postasından ayrı saklanıyor. Ödeme tercihi yalnızca demo siparişlerde geçerli. Masaüstü ve mobil görünüm, profil bağlantısı, düzenleme ve ekleme formları kayıt yapılmadan kontrol edildi. Sekiz test ve tip kontrolü geçti.

## Ürün detay sayfaları
385 ürün için yerel arşivden açıklamalar, mevcut olduğunda boyut, renk grubu, stok kodu, stok durumu ve özellikler eşleştirildi. Ortak galeri, yakınlaştırma, sabit sepet çubuğu, öneriler ve yorum araması eklendi. Örnek 30 OZ Rose Quartz için üç katalog fotoğrafı indirildi. Dört yorum ve sekiz yorum görseli kullanıcının verdiği ekran görüntüsünden alındı. Diğer renklerde ek açılar varsa ürünün ortak galerisinden gelir. Canlı yorum veya kişiselleştirme servisi yoktur. Boyut ve renk geçişleri, galeri ve mobil genişlik tarayıcıda kontrol edildi. Tip kontrolü ve dokuz test geçti.

## Sepet ve demo ödeme
Sağ sepet paneli, ürün önerileri, kargo eşiği, misafir sepetinin hesaba aktarımı ve tek sayfalı ödeme görünümü eklendi. Ödeme yöntemleri simülasyondur. Gerçek kart verisi alınmaz. Kargo ve indirim hesabı için birim testleri eklendi.

## Katalog filtreleri
Sağdan açılan filtre paneli, ürün türü, boyut, renk grubu ve fiyat aralığı seçenekleri eklendi. Ürün adı ve renk adlarından sınıflandırma yapılıyor. Sayfalama öncesi filtreleme ve çoklu seçim test edildi.

## Hesap menüsü
Avatar menüsüne ve hesap yan menüsüne mevcut favoriler sayfasını açan Favorites bağlantısı eklendi.

## Holiday Gift Guide
Genel şablon yerine bağımsız sayfa oluşturuldu. Arşivdeki kapak, koleksiyonlar ve renk eşleşmeleri kullanıldı. Dokuz renk ve 72 ürün varyantının görsel yolları kontrol edildi. Yerel hediye bulucu ve sepet eklendi.

## Choose a hue
Renk bölümü masaüstünde beş sütun, telefonda üç sütun olacak şekilde düzenlendi. Her renk için 15 ürün seçildi. Kartlar seçilen varyantın hızlı alışveriş penceresini açıyor.

## Sekme simgesi
Nuxt başlık ayarında yerel siyah kanatlı ayı simgesi kullanıldı. Site içindeki logo korundu.

## Ürün kişiselleştirme
Customize isteği için yazı, renk, yön ve konum seçimiyle SVG önizleme oluşturuldu. Farklı tasarımların sepet ve oturum geçişinde birleştirilmesi önlendi. Sepet ve sipariş satırlarının serileştirilmesi Vitest ile denetlendi. Fiziksel baskı simüle edilir.

## Boş koleksiyonlar
14 koleksiyon için yerel arşiv ve katalog karşılaştırıldı. Çok satanlarda 19 ürün bağlantısı eşleşti. İki fırsat sayfasında indirimli varyantlar seçildi. Orijinal ürünleri bulunamayan 11 sayfada kampanya görselleri ve açıkça etiketlenmiş benzer ürünler kullanıldı. 138 koleksiyonun doluluğu ve yeni eşleşmelerin fiyat ve görsel bütünlüğü test edildi.

## Kurumsal sayfalar ve mağaza bulucu
Alt menüdeki kurumsal bağlantılar, yerel haber ve blog arşivleri, SSS araması, destek önizlemesi ve çerez tercihleri düzenlendi. Mağaza bulucuda kurgusal kayıtlar, şematik harita, ürün grubu filtresi ve isteğe bağlı mesafe sıralaması kullanıldı. Yerel sunucuda 23 bağlantı kontrol edildi. Vitest ile içerik hedefleri ve mağaza aramaları sınandı.

## Sipariş takibi
Hesap siparişleri, ödeme onayı ve alt menü takip ekranına bağlandı. Oturumdaki sipariş numarası ile arama, zaman çizelgesi, tahmini teslim ve eski kayıt desteği eklendi. Standard ve Express aşamaları yerel simülasyondur. Vitest ile arama, hesap kapsamı ve tarihler, tarayıcıda misafir yönlendirmesi kontrol edildi.

## Üç adımlı ödeme
Delivery, Shipping ve Payment ayrı ekranlara ayrıldı. Eksik adım kontrolü, önceki adıma dönüş, teslimat özeti ve demo sipariş onayı eklendi. Seattle örnek adresine WA eklendi. 25 test ve Nuxt tür denetimi geçti. Vue bileşeni bellekte örnek sepet ve yönlendirme ile çalıştırılarak geri dönüş, indirim, ret ve çift gönderim sınandı.

## Mobil görünüm, veri eşitleme ve teslim
Ana sayfa ve koleksiyon dört genişlikte incelendi. Küçük ekranlarda ürün boyutları, ödeme özeti, sabit işlem alanı ve mağaza işaretleri düzenlendi. BagIcon sarmalayıcısı kaldırıldı. CheckField tercih formuna bağlandı. Misafir favorileri ve sepeti girişte birleştirilir. Yerel Firestore erişim denetimi altı koleksiyona genişletildi. 27 test, tür denetimi, üretim derlemesi, statik üretim ve 846 rota kontrolü geçti. Derleme paket boyutu ve Nitro önbellek sürücüsü uyarıları verdi. Canlı Firebase kullanılmadı. Eski kayıtlar videoda etiketlendi ve güncel akışlar yazıyla eklendi. docs/DEMO.md inceleme adımlarını içerir.

## Ana sayfa kampanya güncellemesi
Stanley ABD ana sayfasının 22 Aralık kampanyaları için 16 görsel yerelleştirildi. New arrivals ve Ready to go bağlantıları katalogdaki renk seçeneklerine bağlandı. Ana sayfadaki hediye alanlarının yerini yeni kampanyalar aldı. 27 test ve Nuxt tür kontrolü geçti. Chrome'da 1425 ve 390 piksel genişliklerde görsellerin yüklenmesi, sayfa genişliği ve iki ürün şeridinin okları kontrol edildi.

## Full HD sesli sunum
Güncel ana sayfa, referans karşılaştırmaları, kod görünümleri ve örnek sipariş akışı yeniden kaydedildi. Önceki Türkçe ses korundu. 1920×1080 piksel, 20 kare/saniye ve 9000 kare doğrulandı. README üzerinden sunuma erişilebilir. 27 test tekrar geçti.
