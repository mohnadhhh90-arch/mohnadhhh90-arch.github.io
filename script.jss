const screens=[
["تسجيل الدخول (login)","بيتحقق من اسم المستخدم والباسورد من جدول app_users، وبيحفظ الدور في Session.","app_users, roles"],
["الشاشة الرئيسية (home)","قايمة أزرار بتفتح باقي الشاشات، وكل زرار بيظهر حسب صلاحية المستخدم.","roles"],
["المستخدمين والصلاحيات","إضافة وتعديل وحذف المستخدمين وتحديد دور كل واحد.","app_users, roles"],
["التكويد الجغرافي (area)","تسجيل المحافظات والمناطق والأحياء اللي بتتبنى عليها الوحدات.","area"],
["الأطراف (party)","بيانات الملاك والمستأجرين والمشترين.","party"],
["الوحدات (coding)","تسجيل الوحدات: النوع والدور والمساحة وسعر الإيجار والبيع وحالة الوحدة.","units"],
["العقود (dash)","عقود الإيجار والبيع وربطها بالوحدة والطرفين والتواريخ.","contracts"],
["السندات والتحصيل","تسجيل الدفعات والمبالغ المستحقة وطريقة الدفع وحالة كل دفعة.","payments"],
["الصيانة (maintenance)","تسجيل أعمال الصيانة وتكلفتها والطرف المسؤول عنها.","maintenance"],
["الداشبورد والتقارير","بحث في الوحدات وتنبيهات وتقارير: شاغرة، عقود سارية، إيجارات متأخرة، تحصيل، عمولات، كشف حساب مالك.","كل الجداول"]
];
const tabs=document.getElementById("tabs");
function show(i){
  [...tabs.children].forEach((b,j)=>b.classList.toggle("on",i===j));
  document.getElementById("mockTitle").textContent=screens[i][0];
  document.getElementById("sName").textContent=screens[i][0];
  document.getElementById("sDesc").textContent=screens[i][1];
  document.getElementById("sTable").textContent="الجداول: "+screens[i][2];
}
screens.forEach((s,i)=>{const b=document.createElement("button");b.textContent=s[0].split(" (")[0];b.onclick=()=>show(i);tabs.appendChild(b)});
show(0);
