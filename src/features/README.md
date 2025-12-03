# Features Klasörü

Bu klasör, uygulamanın tüm bağımsız özelliklerini ve modüllerini içermektedir. Her özellik, bir işlevi yerine getiren, bağımsız çalışabilen ve gerektiğinde diğer modüllerle entegre olabilen birimlerdir. `features` klasörü, her bir özelliğin kendi bileşenleri, state yönetimi, işlevselliği ve ilgili dosyalarını barındırır.

## İçerik

- **auth/**: Kullanıcı kimlik doğrulama ve yetkilendirme işlemleri.

  - **Login.js**: Kullanıcı girişi ekranı bileşeni.
  - **Register.js**: Kullanıcı kayıt ekranı bileşeni.
  - **authSlice.js**: Kullanıcı kimliği ve token yönetimini sağlayan Redux slice veya state yönetimi dosyası.

- **dashboard/**: Kullanıcı paneli ve ana kontrol ekranı.

  - **Dashboard.js**: Kullanıcıya özel içeriklerin gösterildiği ana panel bileşeni.
  - **widgets/**: Paneldeki çeşitli widget'lar.
    - **StatsWidget.js**: Kullanıcı istatistiklerini gösteren widget.
    - **RecentActivityWidget.js**: Son aktiviteleri gösteren widget.

- **settings/**: Kullanıcı ayarları yönetimi.

  - **SettingsPage.js**: Kullanıcı ayarlarını düzenleme sayfası.
  - **NotificationSettings.js**: Kullanıcı bildirim ayarlarını düzenleme bileşeni.
  - **PrivacySettings.js**: Kullanıcı gizlilik ayarlarını yönetme bileşeni.

- **products/**: Ürün yönetimi ve listeleme.
  - **ProductList.js**: Ürünlerin listelendiği bileşen.
  - **ProductDetail.js**: Ürün detaylarını gösteren bileşen.
  - **productSlice.js**: Ürün verisi ile ilgili state yönetimi dosyası (örneğin, Redux slice).

## Kullanım

Her bir özellik, genellikle bağımsız olarak çalışabilir ve uygulamanın diğer bölümleri ile etkileşime girebilir. Aşağıda, `auth` modülünü kullanarak bir giriş işlemi yapma örneği bulunmaktadır.
