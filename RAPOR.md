# Stanley 1913 ön yüz çalışması

## Amaç ve yöntem

Bu çalışma, görsel referansın modern bileşen mimarisine taşınmasını ve kişisel verinin katalogdan ayrı yönetilmesini ele alır. Logo ve ürün fotoğrafları için öğretmenin bildirdiği istisna esas alındı. Ders uygulaması ürün adları, markalar ve fiyatlar için örnek veriler kullanır. Satın alma işlemi bütünüyle simülasyondur.

## Karşılaşılan sorunlar

Arşivde bazı koleksiyonlar boştu ve her ürün için aynı sayıda fotoğraf bulunmuyordu. Kategoriler ürün kimlikleriyle eşleştirildi. Boş koleksiyon için durum ekranı kullanıldı. Arama ve filtreleme Express içinde yapıldığı için özel kullanıcı verileri bu sunucuya taşınmadı.

Sunucuda üretilen HTML ile tarayıcıdaki oturum arasında fark oluşma riski vardı. Kişisel sayfalara CSR uygulandı. Genel sayfalardaki sepet ve favori işaretleri tarayıcı hazır olduktan sonra gösterildi. Katalog SSR, sabit bilgilendirme sayfaları SSG kullanır.

## Yapay zekâ katkısı ve denetim

Codex bileşenler, servisler, güvenlik kuralları, testler ve belge taslaklarını üretti. İlk denetimde yanlış liste tipi, eksik Vue makro çağrısı ve seçim tipindeki belirsizlik bulundu. Bunlar düzeltildi. Tarayıcıda örnek sipariş verilip yeniden yükleme sonrasında geçmişte göründüğü kontrol edildi. Firestore üzerinde bir başka kullanıcı kimliğiyle ilişkilendirilmiş kaydı okuma girişiminin reddedildiği sınandı.

## Sınırlamalar ve savunma

Görsel yakınlık ekran örnekleri üzerinden değerlendirildi. Her kampanya ve kurumsal sayfa özgün tasarımıyla yeniden üretilmedi. Emülatör testi bulut ortamı denetiminin yerine geçmez. Öğrenci savunmada ürün kartından sepete veri akışını, Pinia durumunun Firebase ile eşitlenmesini, rota korumasını ve statik üretim kararlarını kaynak üzerinden gösterebilmelidir. Bu belge yapay zekâ tarafından hazırlanmış teknik rapordur. Öğrencinin kişisel deneyimi veya manuel değerlendirmesi olarak sunulmaz.