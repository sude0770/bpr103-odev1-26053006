import {urunler,kategoriler} from "./menuVerisi.js";import {adet,degistir,temizle,liste} from "./sepet.js";
// Bilinen fotoğraf adresleri; başarısız bağlantıda ürünün kendi SVG kartı gösterilir.
const fotoHavuzu={
"Sıcak Kahveler":["photo-1495474472287-4d71bcdd2085","photo-1509042239860-f550ce710b93","photo-1461023058943-07fcbe16d735"],
"Soğuk Kahveler":["photo-1461023058943-07fcbe16d735","photo-1517701604599-bb29b565090c","photo-1509042239860-f550ce710b93"],
"Çaylar":["photo-1544787219-7f47ccb76574","photo-1511933801659-156d99ebea3e"],
"Serinleticiler":["photo-1513558161293-cdaf765edfd4","photo-1544145945-f90425340c7e","photo-1532635241-17e820acc59f"],
"Kahvaltı":["photo-1533089860892-a7c6f0a88666","photo-1525351484163-7529414344d8","photo-1490645935967-10de6ba17061"],
"Sandviçler":["photo-1553909489-cd47e0ef937f","photo-1528735602780-2552fd46c7af","photo-1550507992-eb63ffee0847"],
"Salatalar":["photo-1512621776951-a57141f2eefd","photo-1540420773420-3366772f4999","photo-1511690743698-d9d85f2fbf38"],
"Tatlılar":["photo-1488477181946-6428a0291777","photo-1565958011703-44f9829ba187","photo-1578985545062-69928b1d9587"],
"Atıştırmalıklar":["photo-1573080496219-bb080dd4f877","photo-1541592106381-b31e9677c0e5","photo-1565299624946-b28f40a0ae38"],
"Dondurma":["photo-1563805042-7684c019e1cb","photo-1493857671505-72967e2e2760","photo-1501446529957-6226bd447c46"],
"Biralar":["photo-1535958636474-b021ee887b13","photo-1513558161293-cdaf765edfd4"],
"Kokteyller":["photo-1536935338788846bb9981813","photo-1536935338788846bb9981813","photo-1544145945-f90425340c7e"],
"Şaraplar":["photo-1510812431401-41d2bd2722f3","photo-1528823872057-9c018a7a7553"]
};
function fotoAdres(u){
 const havuz=fotoHavuzu[u.kategori]||fotoHavuzu["Sıcak Kahveler"];
 const foto=havuz[(u.id-1)%havuz.length];
 return "https://images.unsplash.com/"+foto+"?auto=format&fit=crop&w=640&h=480&q=78";
}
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
function goster(){filtreleriGoster();const sonuc=urunler.filter(u=>(kategori==="Tümü"||u.kategori===kategori)&&u.ad.toLocaleLowerCase("tr").includes(arama));const siralama=$("#siralama").value;if(siralama==="artan")sonuc.sort((a,b)=>a.fiyat-b.fiyat);else if(siralama==="azalan")sonuc.sort((a,b)=>b.fiyat-a.fiyat);else if(siralama==="ad")sonuc.sort((a,b)=>a.ad.localeCompare(b.ad,"tr"));$("#sonuc-bilgi").textContent=sonuc.length+" ürün gösteriliyor"+(kategori!=="Tümü"?" • "+kategori:"");$("#urun-sayisi").textContent="("+sonuc.length+")";alan.replaceChildren();if(!sonuc.length){const p=document.createElement("p");p.textContent="Aramanıza uygun ürün bulunamadı.";alan.append(p)}for(const u of sonuc){const card=document.createElement("article");card.className="urun-karti";const emoji=document.createElement("span");emoji.className="emoji";emoji.textContent=u.emoji;const h=document.createElement("h3");h.textContent=u.ad;const p=document.createElement("p");p.textContent=u.kategori;const price=document.createElement("strong");price.textContent=u.fiyat+" TL";const img=document.createElement("img");img.className="product-photo";img.loading="lazy";img.alt=u.gorsel?(u.gorselTemsili?"Temsili ürün fotoğrafı: "+(u.gorselKaynakUrun||u.ad):u.ad+" fotoğrafı"):u.ad+" için tasarlanmış görsel kart";img.src=yedekGorsel(u);img.onerror=()=>{img.onerror=null;img.src=yedekGorsel(u)};img.src=u.gorsel||yedekGorsel(u);card.append(img,emoji,h,p,price,button("Sepete ekle",()=>{degistir(u.id,1);sepetGoster()},"btn"));alan.append(card)}sepetGoster()}
function sepetGoster(){const items=liste(urunler),root=$("#sepet-listesi");root.replaceChildren();let toplam=0,sayi=0;for(const u of items){toplam+=u.fiyat*u.adet;sayi+=u.adet;const row=document.createElement("div");row.className="cart-item";const title=document.createElement("span");title.textContent=u.ad+" × "+u.adet;const actions=document.createElement("span");actions.append(button("−",()=>{degistir(u.id,-1);sepetGoster()}),button("+",()=>{degistir(u.id,1);sepetGoster()}));row.append(title,actions);root.append(row)}if(!items.length){const p=document.createElement("p");p.textContent="Sepetiniz boş.";root.append(p)}$("#sepet-toplam").textContent=toplam.toLocaleString("tr-TR")+" TL";$("#sepet-adet").textContent=sayi}
$("#siralama").addEventListener("change",goster);$("#filtre-sifirla").addEventListener("click",()=>{kategori="Tümü";arama="";$("#arama").value="";$("#siralama").value="onerilen";goster()});$("#arama").addEventListener("input",e=>{arama=e.target.value.trim().toLocaleLowerCase("tr");goster()});$("#sepet-temizle").addEventListener("click",()=>{temizle();sepetGoster()});goster();
