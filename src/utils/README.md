# Utils Klasörü

`utils` klasörü, uygulama geneline yayılmış, tekrar kullanılabilir küçük yardımcı fonksiyonları (utility functions) içerir. Bu fonksiyonlar, belirli bir iş mantığından bağımsızdır ve UI, servis veya context gibi yapılardan tamamen soyutlanmış şekilde çalışır.

Bu klasör, DRY (Don't Repeat Yourself) prensibini destekler ve kod tekrarını azaltarak proje mimarisini daha sağlıklı hale getirir.

---

## Klasör Yapısı

utils/
├── dateUtils.js
├── stringUtils.js
├── numberUtils.js
├── validationUtils.js
├── formatUtils.js
└── index.js

### Açıklamalar:

- **dateUtils.js** – Tarih işlemleri (formatlama, karşılaştırma, dönüşüm)
- **stringUtils.js** – Metin işleme fonksiyonları (capitalize, truncate)
- **numberUtils.js** – Sayı formatlama, yuvarlama işlemleri
- **validationUtils.js** – Form ve genel doğrulama fonksiyonları
- **formatUtils.js** – Genel formatlama (para birimi, telefon formatı vb.)
- **index.js** – Tüm util fonksiyonların tek noktadan export edildiği dosya

---

## Örnek Kodlar

### 1. dateUtils.js

```js
export const formatDate = (date, locale = "en-US") => {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const isPastDate = (date) => {
  return new Date(date) < new Date();
};
```
