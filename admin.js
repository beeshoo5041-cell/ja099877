import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, deleteDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-storage.js";
import { firebaseConfig } from "./firebase-config.js";

const loginBox=document.getElementById("loginBox"), adminBox=document.getElementById("adminBox"), listBox=document.getElementById("listBox"), logoutBtn=document.getElementById("logoutBtn");
const loginMsg=document.getElementById("loginMsg"), saveMsg=document.getElementById("saveMsg"), adminList=document.getElementById("adminList"), adminStatus=document.getElementById("adminStatus");

let app, auth, db, storage;

function init(){
  if(firebaseConfig.apiKey.includes("PUT_")){
    loginMsg.textContent="لم يتم وضع بيانات Firebase بعد. افتحي firebase-config.js وضعي بيانات المشروع.";
    return false;
  }
  app=initializeApp(firebaseConfig); auth=getAuth(app); db=getFirestore(app); storage=getStorage(app); return true;
}

async function loadList(){
  const snap=await getDocs(query(collection(db,"archive_items"), orderBy("createdAt","desc")));
  adminStatus.textContent=`${snap.size} عنصر`;
  adminList.innerHTML=snap.docs.map(d=>{
    const x=d.data();
    return `<div class="adminRow"><div><b>${x.title}</b><br><small>${x.type||""} - ${x.location||""} - ${x.date||""}</small></div><button data-id="${d.id}">حذف</button></div>`;
  }).join("") || "<p>لا يوجد محتوى منشور.</p>";
  adminList.querySelectorAll("button").forEach(btn=>btn.onclick=async()=>{if(confirm("حذف هذا العنصر؟")){await deleteDoc(doc(db,"archive_items",btn.dataset.id));loadList();}});
}

if(init()){
  onAuthStateChanged(auth,user=>{
    loginBox.classList.toggle("hidden",!!user);
    adminBox.classList.toggle("hidden",!user);
    listBox.classList.toggle("hidden",!user);
    logoutBtn.classList.toggle("hidden",!user);
    if(user) loadList();
  });

  document.getElementById("loginForm").addEventListener("submit",async e=>{
    e.preventDefault(); loginMsg.textContent="جاري الدخول...";
    try{await signInWithEmailAndPassword(auth,email.value,password.value); loginMsg.textContent="";}catch(err){loginMsg.textContent="تعذر الدخول: تأكدي من البريد وكلمة المرور.";}
  });

  logoutBtn.onclick=()=>signOut(auth);

  document.getElementById("contentForm").addEventListener("submit",async e=>{
    e.preventDefault(); saveMsg.textContent="جاري الحفظ...";
    try{
      let fileUrl="";
      const f=document.getElementById("file").files[0];
      if(f){
        const safeName = `${Date.now()}-${f.name.replaceAll(" ","-")}`;
        const fileRef = ref(storage, `archive/${safeName}`);
        await uploadBytes(fileRef, f);
        fileUrl = await getDownloadURL(fileRef);
      }
      await addDoc(collection(db,"archive_items"),{
        title:title.value,date:date.value,location:location.value,region:region.value,type:type.value,desc:desc.value,fileUrl,createdAt:serverTimestamp()
      });
      e.target.reset(); saveMsg.textContent="تم الحفظ والنشر بنجاح."; loadList();
    }catch(err){saveMsg.textContent="حدث خطأ أثناء الحفظ: "+err.message;}
  });
}
