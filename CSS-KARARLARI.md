# CSS Kararları

## 1. Breakpoint Seçimi

Projede 640px ve 1024px breakpoint’lerini kullandım. 
640px’te navigasyon ve hakkımda bölümü yatay düzene geçebilecek kadar alan oluşuyor. 
1024px’te ise masaüstü düzeni için içerik genişliğini sınırlandırıp kartları 3 sütun yaptım.

## 2. Layout Tercihleri

Header ve navigasyon kısmında Flexbox kullandım çünkü tek satırda hizalama yapmak gerekiyordu.
Proje kartlarında ise iki boyutlu bir düzen gerektiği için Grid kullandım.
repeat(auto-fit, minmax(280px, 1fr)) ile ekran daraldıkça sütun sayısının otomatik azalmasını sağladım.

## 3. Design Tokens

Renk, boşluk ve font değerlerini :root içinde değişken olarak tanımladım.
Bu sayede sabit px yerine merkezi bir sistem kurmuş oldum.
Bir değeri değiştirmek gerektiğinde tek yerden düzenlenebilir hale geldi.

## 4. Responsive Strateji

Mobile-first yaklaşımı kullandım.
Önce mobil düzeni yazdım, sonra min-width media query ile tablet ve masaüstü düzenini ekledim.
Görsellerin taşmaması için max-width: 100% ve object-fit: cover kullandım.
Kartların alt hizasının düzgün olması için flex-grow kullandım.