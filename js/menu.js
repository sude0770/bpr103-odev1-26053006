import {urunler,kategoriler} from "./menuVerisi.js";import {adet,degistir,temizle,liste} from "./sepet.js";
const fotograflar={
"Sıcak Kahveler":"photo-1495474472287-4d71bcdd2085",
"Soğuk Kahveler":"photo-1461023058943-07fcbe16d735",
"Çaylar":"photo-1544787219-7f47ccb76574",
"Serinleticiler":"photo-1513558161293-cdaf765edfd4",
"Kahvaltı":"photo-1533089860892-a7c6f0a88666",
"Sandviçler":"photo-1553909489-cd47e0ef937f",
"Salatalar":"photo-1512621776951-a57141f2eefd",
"Tatlılar":"photo-1488477181946-6428a0291777",
"Atıştırmalıklar":"photo-1573080496219-bb080dd4f877",
"Dondurma":"photo-1563805042-7684c019e1cb",
"Biralar":"photo-1535958636474-b021ee887b13",
"Kokteyller":"photo-1536935338788846bb9981813",
"Şaraplar":"photo-1510812431401-41d2bd2722f3"
};
const $=s=>document.querySelector(s);let kategori="Tümü",arama="";
const filtre=$("#filtreler"),alan=$("#urunler");
function button(text,action,cls){const b=document.createElement("button");b.type="button";b.textContent=text;if(cls)b.className=cls;b.addEventListener("click",action);return b}
function filtreleriGoster(){filtre.replaceChildren();["Tümü",...kategoriler].forEach(k=>{const b=button(k,()=>{kategori=k;goster()},k===kategori?"selected":"");b.setAttribute("aria-pressed",String(k===kategori));filtre.append(b)})}
function goster(){filtreleriGoster();const sonuc=urunler.filter(u=>(kategori==="Tümü"||u.kategori===kategori)&&u.ad.toLocaleLowerCase("tr").includes(arama));$("#urun-sayisi").textContent="("+sonuc.length+")";alan.replaceChildren();if(!sonuc.length){const p=document.createElement("p");p.textContent="Aramanıza uygun ürün bulunamadı.";alan.append(p)}for(const u of sonuc){const card=document.createElement("article");card.className="urun-karti";const emoji=document.createElement("span");emoji.className="emoji";emoji.textContent=u.emoji;const h=document.createElement("h3");h.textContent=u.ad;const p=document.createElement("p");p.textContent=u.kategori;const price=document.createElement("strong");price.textContent=u.fiyat+" TL";const img=document.createElement("img");img.className="product-photo";img.loading="lazy";img.alt=u.kategori+" için temsili ürün fotoğrafı";img.src="https://images.unsplash.com/"+fotograflar[u.kategori]+"?auto=format&fit=crop&w=550&q=75";img.onerror=()=>{img.remove();emoji.style.display="block"};card.append(img,emoji,h,p,price,button("Sepete ekle",()=>{degistir(u.id,1);sepetGoster()},"btn"));alan.append(card)}sepetGoster()}
function sepetGoster(){const items=liste(urunler),root=$("#sepet-listesi");root.replaceChildren();let toplam=0,sayi=0;for(const u of items){toplam+=u.fiyat*u.adet;sayi+=u.adet;const row=document.createElement("div");row.className="cart-item";const title=document.createElement("span");title.textContent=u.ad+" × "+u.adet;const actions=document.createElement("span");actions.append(button("−",()=>{degistir(u.id,-1);sepetGoster()}),button("+",()=>{degistir(u.id,1);sepetGoster()}));row.append(title,actions);root.append(row)}if(!items.length){const p=document.createElement("p");p.textContent="Sepetiniz boş.";root.append(p)}$("#sepet-toplam").textContent=toplam.toLocaleString("tr-TR")+" TL";$("#sepet-adet").textContent=sayi}
$("#arama").addEventListener("input",e=>{arama=e.target.value.trim().toLocaleLowerCase("tr");goster()});$("#sepet-temizle").addEventListener("click",()=>{temizle();sepetGoster()});goster();
