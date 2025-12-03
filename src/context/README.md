# Context Klasörü

Bu klasör, React uygulamasında kullanılan tüm Context API'leri ve ilgili sağlayıcı (provider) bileşenlerini içermektedir. Context, uygulamanın farklı bölümleri arasında veri paylaşımını kolaylaştırmak için kullanılır ve global durum yönetimini sağlar.

## İçerik

- **UserContext.js**: Kullanıcı bilgilerini (giriş durumu, kullanıcı adı, yetkiler vs.) yöneten context.
- **ThemeContext.js**: Uygulamanın tema (ışık / karanlık) durumunu yöneten context.
- **LanguageContext.js**: Uygulama dilini ve dil seçimini yöneten context.
- **AppContextProvider.js**: Birleşik context sağlayıcı bileşeni. Tüm context'leri burada sağlayarak, uygulamanın genelinde erişilebilir hale getirir.

## Kullanım

Context'ler, uygulamanın herhangi bir yerinde global verilere erişmek için kullanılır. Aşağıda, bir `UserContext` kullanım örneği verilmiştir:

### UserContext Kullanımı

1. **Context'i Sağlama**:
   Uygulamanın en üst katmanında `UserContextProvider` bileşenini kullanarak global kullanıcı verisini sağlıyoruz.

   ```js
   import { UserContextProvider } from "./context/UserContext";

   function App() {
     return (
       <UserContextProvider>
         <MainComponent />
       </UserContextProvider>
     );
   }
   ```
