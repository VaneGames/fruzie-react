# Hooks Klasörü

Bu klasör, uygulamanın özel React hook'larını içermektedir. React hook'ları, bileşenlerin mantığını soyutlamak ve yeniden kullanılabilir hale getirmek için kullanılır. Buradaki her bir hook, belirli bir işlevselliği yönetir ve bileşenler arasında kod tekrarını önler.

## İçerik

- **useAuth.js**: Kullanıcı kimlik doğrulama ve yetkilendirme işlemlerini yöneten hook.
- **useFetch.js**: API'den veri çekmek için kullanılan genel amaçlı hook.
- **useLocalStorage.js**: `localStorage` ile veri saklamak ve almak için kullanılan hook.
- **useDebounce.js**: Bir değerin belirli bir süre sonra güncellenmesini sağlayan debounce işlemi için hook.
- **usePrevious.js**: Bir değişkenin önceki değerini takip eden hook.

## Kullanım

### useAuth Hook Kullanımı

`useAuth` hook'u, kullanıcının giriş durumunu yönetir ve giriş yapmışsa kullanıcı bilgilerini sağlar. Aşağıda, bu hook'un nasıl kullanılacağına dair bir örnek bulunmaktadır:
