# Lib Klasörü

Bu klasör, uygulamanın yeniden kullanılabilir yardımcı fonksiyonları, API bağlantıları, custom hook'ları ve diğer genel işlevselliği içeren dosyaları barındırır. `lib` klasörü, uygulamanın çeşitli bileşenleri ve modülleri arasında paylaşılabilen ve bağımsız olarak test edilebilen işlevselliği sağlamaktadır.

## İçerik

- **api/**: API bağlantıları ve servis işlevleri.
  - **fetchData.js**: Genel amaçlı veri çekme fonksiyonu.
  - **authApi.js**: Kullanıcı kimlik doğrulama işlemleri için API servisleri.
- **hooks/**: Özel React hook'ları.
  - **useLocalStorage.js**: `localStorage` ile veri saklama ve okuma işlemleri.
  - **useDebounce.js**: Gecikmeli (debounced) değerler yönetimi.
- **utils/**: Yardımcı fonksiyonlar.

  - **dateUtils.js**: Tarih işlemleri için yardımcı fonksiyonlar.
  - **validationUtils.js**: Veritabanı ve form doğrulama işlemleri.

- **constants.js**: Uygulama genelinde kullanılan sabit değerler ve konfigurasyonlar.

## Kullanım

### API İşlevleri

`lib/api` içinde yer alan dosyalar, uygulamanın dış dünya ile iletişim kurmasına olanak tanır. Bu dosyalar API servisleri, HTTP istekleri ve hata yönetimi gibi işlemleri yönetir.
