# Services Klasörü

`services` klasörü, uygulamanın API iletişimini, iş mantığı servislerini ve uygulama genelinde kullanılan operasyonel fonksiyonları içerir. Her bir servis, belirli bir konuya veya modüle yönelik işlevsellik sunar ve UI (components/pages) katmanından tamamen bağımsız şekilde çalışır.

Bu yapı, **ayrılmış sorumluluk**, **tekrar kullanılabilirlik** ve **test edilebilirlik** prensiplerini destekler.

---

### Açıklamalar:

- **authService.js** – Login, Logout, Refresh Token gibi authentication işlemlerini içerir.
- **userService.js** – Kullanıcı bilgisi, profil yönetimi, kullanıcıya özel işlemler.
- **productService.js** – Ürün verilerinin alınması, filtreleme, detay sorguları.
- **http/httpClient.js** – Tüm API istekleri için ortak HTTP client (genellikle `fetch` veya `axios` tabanlı).
- **http/interceptors.js** – Token ekleme, hata yönetimi, global response handler.
- **index.js** – Tüm servislerin tek noktadan export edildiği dosya.

---

## Kullanım Örneği

### httpClient.js (Ortak HTTP İstemcisi)

```js
import axios from "axios";

const httpClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 8000,
});

// Interceptor ekleme
httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

httpClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default httpClient;
```
