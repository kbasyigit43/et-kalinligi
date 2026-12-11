# Et Kalınlığı Takip — GitHub Pages uygulaması

Telefonda **salt okunur**, bilgisayarda **düzenlenebilir** çalışır. Telefona uygulama gibi yüklenir, internet olmasa da son indirilen sürümle açılır.

## ÖNCE OKU — gizlilik
- GitHub Pages **herkese açık** yayın yapar (ücretsiz planda depo da herkese açık olmalıdır). Adresi bilen herkes dosyayı indirebilir.
- Şifre ekranı **ekran kilididir**; ölçüm verileri dosyanın içinde **şifrelenmemiş** durur. Dosyayı indiren biri kaynak kodundan okuyabilir.
- Bu yüzden gerçek veriyi yayınlamadan önce verilerin şifrelenmesini (veya yayını kapalı bir ağda yapmayı) düşün.

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Panelin kendisi (verilerin de içinde) |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Uygulama adı ve simgeleri |
| `sw.js` | Çevrimdışı açılış ve güncelleme |
| `.nojekyll` | GitHub'ın dosyaları değiştirmemesi için |

## Yayına alma
1. github.com → **New repository** → ad ver (ör. `et-kalinligi`) → **Public**.
2. Bu klasördeki **tüm dosyaları** (`.nojekyll` dahil) depoya koy. `index.html` 25 MB'ı geçerse tarayıcıdan yüklenmez; **GitHub Desktop** (veya `git`) kullan.
3. Depoda **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
4. 1–2 dk sonra adres hazır: `https://KULLANICI.github.io/DEPO/`

## Telefona uygulama olarak yükleme
- **Android (Chrome):** adresi aç → ⋮ menüsü → **Uygulamayı yükle** (veya Ana ekrana ekle).
- **iPhone (Safari):** adresi aç → **Paylaş** → **Ana Ekrana Ekle**.

Telefonda panel her açılışta şifre sorar ve yalnızca görüntüleme yapar: Veri Girişi ve Ayarlar sekmeleri, kaydet düğmeleri ve düzenleme alanları görünmez; veri değiştirilemez.

## Bilgisayarda düzenleme ve güncelleme
1. Depoyu bilgisayara klonla (GitHub Desktop → Clone).
2. Klasördeki `index.html` dosyasına çift tıkla (Chrome veya Edge).
3. Değişikliği yap → **Değişiklikleri kaydet** → açılan pencerede **aynı `index.html` dosyasını seç**.
4. GitHub Desktop'ta **Commit** → **Push**.
5. Telefon bir sonraki açılışta (internet varsa) yeni sürümü kendiliğinden alır.

Telefon görünümünü bilgisayarda denemek için adresin sonuna `?izle` ekle (ör. `index.html?izle`).

## İlk şifre
Paketteki boş panel ilk açılışta şifre ister (en az 4 karakter) ve bir **kurtarma kodu** gösterir. Kodu güvenli bir yere kaydet. Şifre, **Değişiklikleri kaydet** ile dosyaya yazılana kadar kalıcı olmaz. Şifreyi sonradan **Ayarlar → Yönetici alanı**ndan değiştirebilirsin.

## Dosya boyutu
Panel izometri görselleriyle büyür (gerçek verinle ~60 MB). GitHub 50 MB üstü dosyada uyarı verir, 100 MB üstünü kabul etmez. Her kayıt yeni bir kopya olarak geçmişe girdiği için depo zamanla şişer; bu olursa görsellerin dosyadan ayrılması gerekir.


---

## GitHub'a tek tıkla yükleme (yeni)

Panelin üst çubuğunda **⬆ GitHub'a yükle** düğmesi var (yalnızca bilgisayarda görünür, telefonda yok). Tıklayınca paneli ve uygulama dosyalarını depona tek commit olarak gönderir.

### Bir kerelik kurulum
1. github.com'da **yeni, boş** bir depo aç (ör. `et-kalinligi`). Başka depolarına dokunulmaz; panel yalnızca Ayarlar'a yazdığın depoya yazar.
2. github.com/settings/personal-access-tokens/new → **Only select repositories** → sadece bu depo → izin: **Contents: Read and write** (Pages'i panelden açtırmak istersen **Pages: Read and write** da).
3. Paneli aç → **Ayarlar → Yönetici alanı** (şifreni gir) → **GitHub bağlantısı**: kullanıcı adı, depo adı, dal (`main`), anahtar → **Bağlantıyı sına** → **Kaydet**.
4. **⬆ GitHub'a yükle** → onay penceresinde depo adını kontrol et → **Yükle**.
5. Pages kendiliğinden açılmazsa: depoda **Settings → Pages → Deploy from a branch → main / (root)**. Adres: `https://KULLANICI.github.io/DEPO/`
6. Telefonda bu adresi aç → "Ana ekrana ekle".

### Dikkat
- Anahtar yalnızca bu tarayıcıda saklanır; kaydedilen HTML dosyasına yazılmaz. Başka bilgisayarda yeniden girmen gerekir.
- Herkese açık depoda panel verisi, adresi bilen herkes tarafından okunabilir; şifre yalnızca ekran kilididir, şifreleme değildir. Veri gizli kalsın istiyorsan özel (private) depo kullan (Pages için ücretli plan gerekebilir).
- Dosya büyükse (50 MB üstü) GitHub uyarı verir, 100 MB üstünü reddeder. Her yükleme depo geçmişini büyütür.
- Bilgisayardaki dosyayı yine "Değişiklikleri kaydet" ile kaydet; GitHub yüklemesi bunun yerine geçmez.

### Dosya çok büyükse ("422 … too large")
GitHub ~60 MB'lık dosyayı reddediyor. Veriyi yükledikten sonra **Ayarlar → Yönetici alanı → İzometri resimlerini küçült**'e bas (önce JSON yedeği al). Resimler JPEG'e çevrilir, panel yaklaşık 4 kat küçülür; noktaların konumu bozulmaz. Sonra **Değişiklikleri kaydet** ve **GitHub'a yükle**.
