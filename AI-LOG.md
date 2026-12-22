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
