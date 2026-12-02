'use strict';
let deferred=null, accepted=false;
const install=document.getElementById('install'), status=document.getElementById('installStatus'), guide=document.getElementById('guide');
const standalone=()=>accepted||window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function sync(){install.hidden=standalone();if(standalone())status.textContent='أنت تستخدم التطبيق في نافذته المثبتة.';else if(deferred)status.textContent='جهازك جاهز للتثبيت.';else status.textContent='اضغط تثبيت لعرض الخطوات المناسبة إذا لم يظهر طلب المتصفح.';}
function openGuide(){document.getElementById('guideText').textContent='إذا لم يعرض المتصفح نافذة التثبيت تلقائيًا، اتبع الخطوات التالية حسب جهازك.';if(!guide.open)guide.showModal();}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;sync();});
window.addEventListener('appinstalled',()=>{accepted=true;deferred=null;sync();});
install.addEventListener('click',async()=>{if(!deferred){openGuide();return;}const request=deferred;deferred=null;try{await request.prompt();const choice=await request.userChoice;if(choice.outcome==='accepted')accepted=true;}catch(e){openGuide();}finally{sync();}});
document.getElementById('help').addEventListener('click',openGuide);document.getElementById('closeGuide').addEventListener('click',()=>guide.close());
function online(){document.getElementById('connection').hidden=navigator.onLine;}
window.addEventListener('online',online);window.addEventListener('offline',online);online();sync();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{if(!standalone())status.textContent='تعذر تفعيل الغلاف دون اتصال. يمكن استخدام إرشادات التثبيت.';});