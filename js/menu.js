import {urunler,kategoriler} from "./menuVerisi.js";import {adet,degistir,temizle,liste} from "./sepet.js";
// Ürün bazlı fotoğraf araması: her ürünün kimliği farklı bir görsel seçer.
const aramaTerimleri={
"Sıcak Kahveler":"coffee,cup","Soğuk Kahveler":"iced,coffee",
"Çaylar":"tea,cup","Serinleticiler":"lemonade,drink",
"Kahvaltı":"breakfast,food","Sandviçler":"sandwich,food",
"Salatalar":"salad,food","Tatlılar":"dessert,cake",
"Atıştırmalıklar":"snack,food","Dondurma":"icecream,dessert",
"Biralar":"beer,glass","Kokteyller":"cocktail,drink",
"Şaraplar":"wine,glass"
};
function fotoAdres(u){return "https://loremflickr.com/640/480/"+(aramaTerimleri[u.kategori]||"cafe,food")+"?lock="+u.id}
function yedekGorsel(u){
 const renkler=["#d8ece7","#f7dfc4","#f4d7cf","#e4e9d1","#d6e6ed"];
 const renk=renkler[u.id%renkler.length];
 const guvenli=u.ad.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><rect width="640" height="480" fill="'+renk+'"/><circle cx="'+(120+(u.id*43)%400)+'" cy="100" r="95" fill="#ffffff55"/><text x="320" y="220" font-size="110" text-anchor="middle">'+u.emoji+'</text><text x="320" y="320" font-size="27" font-family="Arial" font-weight="bold" fill="#27565c" text-anchor="middle">'+guvenli.slice(0,32)+'</text><text x="320" y="365" font-size="18" font-family="Arial" fill="#58777a" text-anchor="middle">GOLDEN HOUR</text></svg>';
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
const $=s=>document.querySelector(s);let kategori="Tümü",arama="";
const filtre=$("#filtreler"),alan=$("#urunler");
function button(text,action,cls){const b=document.createElement("button");b.type="button";b.textContent=text;if(cls)b.className=cls;b.addEventListener("click",action);return b}
function filtreleriGoster(){filtre.replaceChildren();["Tümü",...kategoriler].forEach(k=>{const b=button(k,()=>{kategori=k;goster()},k===kategori?"selected":"");b.setAttribute("aria-pressed",String(k===kategori));filtre.append(b)})}
function goster(){filtreleriGoster();const sonuc=urunler.filter(u=>(kategori==="Tümü"||u.kategori===kategori)&&u.ad.toLocaleLowerCase("tr").includes(arama));const siralama=$("#siralama").value;if(siralama==="artan")sonuc.sort((a,b)=>a.fiyat-b.fiyat);else if(siralama==="azalan")sonuc.sort((a,b)=>b.fiyat-a.fiyat);else if(siralama==="ad")sonuc.sort((a,b)=>a.ad.localeCompare(b.ad,"tr"));$("#sonuc-bilgi").textContent=sonuc.length+" ürün gösteriliyor"+(kategori!=="Tümü"?" • "+kategori:"");$("#urun-sayisi").textContent="("+sonuc.length+")";alan.replaceChildren();if(!sonuc.length){const p=document.createElement("p");p.textContent="Aramanıza uygun ürün bulunamadı.";alan.append(p)}for(const u of sonuc){const card=document.createElement("article");card.className="urun-karti";const emoji=document.createElement("span");emoji.className="emoji";emoji.textContent=u.emoji;const h=document.createElement("h3");h.textContent=u.ad;const p=document.createElement("p");p.textContent=u.kategori;const price=document.createElement("strong");price.textContent=u.fiyat+" TL";const img=document.createElement("img");img.className="product-photo";img.loading="lazy";img.alt=u.ad+" için temsili ürün görseli";img.src=fotoAdres(u);img.onerror=()=>{img.onerror=null;img.src=yedekGorsel(u)};card.append(img,emoji,h,p,price,button("Sepete ekle",()=>{degistir(u.id,1);sepetGoster()},"btn"));alan.append(card)}sepetGoster()}
function sepetGoster(){const items=liste(urunler),root=$("#sepet-listesi");root.replaceChildren();let toplam=0,sayi=0;for(const u of items){toplam+=u.fiyat*u.adet;sayi+=u.adet;const row=document.createElement("div");row.className="cart-item";const title=document.createElement("span");title.textContent=u.ad+" × "+u.adet;const actions=document.createElement("span");actions.append(button("−",()=>{degistir(u.id,-1);sepetGoster()}),button("+",()=>{degistir(u.id,1);sepetGoster()}));row.append(title,actions);root.append(row)}if(!items.length){const p=document.createElement("p");p.textContent="Sepetiniz boş.";root.append(p)}$("#sepet-toplam").textContent=toplam.toLocaleString("tr-TR")+" TL";$("#sepet-adet").textContent=sayi}
$("#siralama").addEventListener("change",goster);$("#filtre-sifirla").addEventListener("click",()=>{kategori="Tümü";arama="";$("#arama").value="";$("#siralama").value="onerilen";goster()});$("#arama").addEventListener("input",e=>{arama=e.target.value.trim().toLocaleLowerCase("tr");goster()});$("#sepet-temizle").addEventListener("click",()=>{temizle();sepetGoster()});goster();
