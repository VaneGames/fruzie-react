# Layouts Klasörü

Bu klasör, uygulamanın genel düzen bileşenlerini içerir. Layout bileşenleri, tüm sayfalarda tekrarlanan yapıları (örneğin, üst bilgi, alt bilgi, kenar çubuğu) yönetir ve sayfa içeriğini belirli bir düzen içinde sunar. Her layout bileşeni, bir sayfanın genel görünümünü ve düzenini belirler ve içerik bileşenleri bu layout'larla sarmalanarak render edilir.

## İçerik

- **MainLayout.js**: Uygulamanın genel ana düzeni, header, footer ve içerik bölümü içerir.
- **AuthLayout.js**: Kullanıcı kimlik doğrulama sayfaları (giriş, kayıt vb.) için özel bir layout.
- **DashboardLayout.js**: Kullanıcı paneli (dashboard) sayfaları için özel bir layout, sidebar ve ana içerik alanı içerir.
- **MinimalLayout.js**: Az sayıda öğe içeren, sade bir düzen. Genellikle boş sayfalar veya yalnızca belirli bir içerik barındıran sayfalar için kullanılır.

## Kullanım

### MainLayout Kullanımı

`MainLayout`, uygulamanın temel yapısını sağlayan layout bileşenidir. Bu bileşen, tüm sayfalarda tekrarlanan öğeleri içerir ve sayfa içeriğini bu öğelerin arasında sarmalar.
