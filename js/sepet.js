import {oku,kaydet} from "./ortak.js";
const KEY="goldenHourSepet";let sepet=oku(KEY,{});
if(!sepet||typeof sepet!=="object"||Array.isArray(sepet))sepet={};
export function adet(id){return Number(sepet[id])||0}
export function degistir(id,delta){const yeni=Math.max(0,Math.min(20,adet(id)+delta));if(yeni===0)delete sepet[id];else sepet[id]=yeni;kaydet(KEY,sepet)}
export function temizle(){sepet={};kaydet(KEY,sepet)}
export function liste(urunler){return urunler.filter(u=>adet(u.id)>0).map(u=>({...u,adet:adet(u.id)}))}
