# Pages Klasörü

Bu klasör, uygulamanın tüm sayfa bileşenlerini barındırır. Her bir sayfa, kullanıcıya gösterilen tam bir ekranı veya belirli bir rotayı (route) temsil eder. Sayfalar genellikle belirli bir düzen (layout) içerisinde render edilir ve uygulamanın yönlendirme yapısı ile doğrudan ilişkilidir.

`pages` klasörü, uygulama modüllerinin ve özelliklerinin dışa açılan en üst katmanını oluşturur. Her sayfa, alt bileşenleri, layout'ları, servisleri ve gerekli mantığı içerebilir.

## İçerik

- **HomePage.js**: Ana giriş sayfası.
- **LoginPage.js**: Kullanıcı girişi için kimlik doğrulama sayfası.
- **RegisterPage.js**: Yeni kullanıcı kayıt ekranı.
- **DashboardPage.js**: Kullanıcıya özel dashboard paneli.
- **ProfilePage.js**: Kullanıcı profil yönetimi sayfası.
- **ErrorPage.js**: 404 / 500 gibi hata durumları için genel sayfa.

Alt klasörlü kullanım örneği:

- **products/**
  - **ProductsListPage.js**: Ürünlerin genel listesi.
  - **ProductDetailPage.js**: Tek bir ürünün detay görünümü.

## Kullanım ve Yapı Mantığı

Her sayfa genellikle şu öğeleri içerir:

1. **Bir Layout ile Sarılmış Yapı**
2. **İlgili Feature Bileşenleri**
3. **API Çağrıları (doğrudan veya hook aracılığıyla)**
4. **Sayfa içi State Yönetimi**
5. **Routing (React Router veya Next.js Router)**

### Örnek Kullanım

#### HomePage Örneği

```jsx
import React from "react";
import MainLayout from "../layouts/MainLayout";

function HomePage() {
  return (
    <MainLayout>
      <h1>Welcome</h1>
      <p>This is the homepage of the application.</p>
    </MainLayout>
  );
}

export default HomePage;
```
