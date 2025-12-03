# Data Klasörü

Bu klasör, uygulamanın veri yönetimi ile ilgili tüm dosyaları ve işlemleri içermektedir. Burada, sabit veri, API entegrasyonları, veri formatlama ve modelleme işlemleri yapılır. Uygulama tarafından kullanılan tüm veri kaynaklarına erişimi bu klasördeki dosyalar sağlar.

## İçerik

- **api/**: Uygulama ile iletişim kurmak için kullanılan API çağrıları ve servisler.

  - **userApi.js**: Kullanıcı verilerine dair API çağrılarını yöneten dosya.
  - **productApi.js**: Ürün verileri için API servisleri.
  - **orderApi.js**: Siparişler ile ilgili API işlevleri.

- **mock/**: Uygulama geliştirme aşamasında kullanılan sahte veriler (mock data).
  - **mockUsers.js**: Kullanıcı verilerini içeren örnek veriler.
  - **mockProducts.js**: Ürün verilerini içeren örnek veriler.
- **models/**: Veritabanı modelleri veya veri işleme yapılarını içeren dosyalar.
  - **userModel.js**: Kullanıcı veri modelini tanımlar.
  - **productModel.js**: Ürün veri modelini tanımlar.
  - **orderModel.js**: Sipariş veri modelini tanımlar.

## Kullanım

Bu klasördeki dosyalar, uygulamanın farklı bileşenlerinden veya sayfalarından veri almak ve işlemek için kullanılabilir. Aşağıda, API çağrılarına nasıl erişileceği ve mock verilerle nasıl çalışılacağına dair örnekler bulunmaktadır.

### API Kullanımı

`api` klasöründeki dosyalar, belirli bir veri kaynağıyla iletişim kuran fonksiyonlar içerir. Örneğin, kullanıcı verilerini çekmek için `userApi.js` dosyasındaki fonksiyonları şu şekilde kullanabilirsiniz:
