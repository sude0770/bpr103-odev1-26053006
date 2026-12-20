const THEME_KEY="goldenHourTema";
export function kaydet(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(error){console.warn("Kayıt yapılamadı",error);return false}}
export function oku(key,fallback){try{const value=localStorage.getItem(key);return value===null?fallback:JSON.parse(value)}catch(error){console.warn("Bozuk kayıt temizlendi:",key,error);localStorage.removeItem(key);return fallback}}
export function kur(){const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector("#nav");toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});const theme=oku(THEME_KEY,"light");document.documentElement.classList.toggle("dark",theme==="dark");const btn=document.querySelector("#tema");if(btn){btn.textContent=theme==="dark"?"☀ Açık tema":"🌙 Koyu tema";btn.addEventListener("click",()=>{const dark=document.documentElement.classList.toggle("dark");kaydet(THEME_KEY,dark?"dark":"light");btn.textContent=dark?"☀ Açık tema":"🌙 Koyu tema"})}}
kur();

console.info("BPR 103 | Sude Etyemez | 260053006 | Golden Hour");

