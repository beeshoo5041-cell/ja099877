import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";
import { getFirestore, collection, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const itemsEl = document.getElementById("items");
const statusEl = document.getElementById("status");
const counterEl = document.getElementById("documentsCounter");
let allItems = [];

function card(x){
  const img = x.fileUrl ? `style="background-image:url('${x.fileUrl}')"` : "";
  const link = x.fileUrl ? `<a href="${x.fileUrl}" target="_blank">فتح الملف</a>` : "";
  return `<article class="item"><div class="itemImg" ${img}></div><p>${x.title||"بدون عنوان"}</p><span>${x.location||""} ${x.date||""}</span>${link}</article>`;
}
function render(filter=""){
  const q = filter.trim();
  const shown = allItems.filter(x => !q || [x.title,x.location,x.date,x.type,x.region,x.desc].join(" ").includes(q));
  itemsEl.innerHTML = shown.map(card).join("") || "<p>لا توجد نتائج.</p>";
}
async function load(){
  try{
    if(firebaseConfig.apiKey.includes("PUT_")) throw new Error("Firebase config missing");
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    const snap = await getDocs(query(collection(db, "archive_items"), orderBy("createdAt","desc")));
    allItems = snap.docs.map(d => ({id:d.id, ...d.data()}));
    statusEl.textContent = allItems.length ? "متصل بقاعدة البيانات" : "لا توجد إضافات بعد";
    counterEl.textContent = allItems.length;
    render();
  }catch(e){
    allItems = [
      {title:"صورة لمدينة صبيا القديمة",date:"عام 1370 هـ",location:"صبيا",type:"صورة نادرة"},
      {title:"وثيقة بيع أرض زراعية",date:"1287 هـ",location:"قرية الحقو",type:"وثيقة رقمية"},
      {title:"صورة لجزر فرسان",date:"عام 1355 هـ",location:"فرسان",type:"صورة نادرة"}
    ];
    statusEl.textContent = "وضع المعاينة - أضيفي بيانات Firebase للتشغيل الرسمي";
    counterEl.textContent = allItems.length;
    render();
  }
}
document.getElementById("searchBtn")?.addEventListener("click",()=>render(document.getElementById("searchInput").value));
document.querySelectorAll(".tags button").forEach(b=>b.addEventListener("click",()=>{document.getElementById("searchInput").value=b.dataset.q;render(b.dataset.q)}));
load();
