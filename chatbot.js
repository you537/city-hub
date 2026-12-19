/* ===== City-Hub Chatbot v2 (shared) ===== */
(function(){
  if(document.getElementById('chub-toggle')) return;

  const style=document.createElement('style');
  style.textContent=`
  #chub-toggle{position:fixed;bottom:22px;left:22px;width:62px;height:62px;border-radius:50%;background:linear-gradient(135deg,#0d9488,#0f766e);border:none;cursor:pointer;box-shadow:0 12px 32px rgba(13,148,136,.45);z-index:9998;display:flex;align-items:center;justify-content:center;transition:.3s cubic-bezier(.4,0,.2,1);font-size:28px;color:#fff}
  #chub-toggle:hover{transform:scale(1.08);box-shadow:0 16px 40px rgba(13,148,136,.55)}
  #chub-toggle.hidden{transform:scale(0);opacity:0;pointer-events:none}
  #chub-toggle::after{content:'';position:absolute;inset:-4px;border-radius:50%;border:2px solid #0d9488;animation:chub-ping 1.8s infinite;pointer-events:none}
  @keyframes chub-ping{0%{transform:scale(1);opacity:.6}100%{transform:scale(1.5);opacity:0}}

  #chub-panel{position:fixed;bottom:22px;left:22px;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 40px);background:#fff;border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.35);z-index:9999;display:flex;flex-direction:column;overflow:hidden;transform:translateY(20px) scale(.95);opacity:0;pointer-events:none;transition:.3s cubic-bezier(.4,0,.2,1);font-family:'Cairo',sans-serif;direction:rtl}
  #chub-panel.open{transform:translateY(0) scale(1);opacity:1;pointer-events:auto}

  .chub-head{background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff;padding:16px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;position:relative}
  .chub-head::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,#fbbf24,transparent)}
  .chub-head-info{display:flex;align-items:center;gap:12px}
  .chub-avatar{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.22);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;font-size:22px;border:2px solid rgba(255,255,255,.3)}
  .chub-head h4{font-size:15.5px;font-weight:900;margin-bottom:2px}
  .chub-head p{font-size:11.5px;opacity:.92;display:flex;align-items:center;gap:6px}
  .chub-head .online{width:8px;height:8px;border-radius:50%;background:#10b981;display:inline-block;box-shadow:0 0 8px #10b981;animation:pulse 1.5s infinite}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
  .chub-close{background:rgba(255,255,255,.18);border:none;color:#fff;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center;transition:.2s}
  .chub-close:hover{background:rgba(255,255,255,.35)}

  .chub-body{flex:1;overflow-y:auto;padding:18px;background:linear-gradient(180deg,#f8fafc,#f1f5f9);display:flex;flex-direction:column;gap:10px}
  .chub-body::-webkit-scrollbar{width:6px}
  .chub-body::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:3px}
  .chub-msg{max-width:85%;padding:11px 15px;border-radius:18px;font-size:13.5px;line-height:1.65;animation:chub-in .3s cubic-bezier(.4,0,.2,1);word-wrap:break-word}
  @keyframes chub-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  .chub-msg.bot{background:#fff;color:#111827;border:1px solid #e2e8f0;border-bottom-right-radius:6px;align-self:flex-start;box-shadow:0 2px 6px rgba(15,23,42,.05)}
  .chub-msg.user{background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff;border-bottom-left-radius:6px;align-self:flex-end;box-shadow:0 4px 12px rgba(13,148,136,.3)}
  .chub-msg.typing{background:#fff;padding:14px 16px;border:1px solid #e2e8f0;border-bottom-right-radius:6px;align-self:flex-start;display:flex;gap:4px}
  .chub-msg.typing span{width:6px;height:6px;background:#94a3b8;border-radius:50%;animation:typing 1.4s infinite}
  .chub-msg.typing span:nth-child(2){animation-delay:.2s}
  .chub-msg.typing span:nth-child(3){animation-delay:.4s}
  @keyframes typing{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-6px);opacity:1}}

  .chub-quick{display:flex;flex-wrap:wrap;gap:6px;padding:0 18px 12px;background:#f1f5f9}
  .chub-quick button{background:#fff;border:1.5px solid #0d9488;color:#0f766e;padding:7px 13px;border-radius:20px;font-family:inherit;font-size:12px;font-weight:800;cursor:pointer;transition:.2s;display:flex;align-items:center;gap:5px}
  .chub-quick button:hover{background:#ccfbf1;transform:translateY(-1px)}

  .chub-input{display:flex;gap:8px;padding:12px 14px;background:#fff;border-top:1px solid #e2e8f0}
  .chub-input input{flex:1;border:1.5px solid #e2e8f0;border-radius:24px;padding:11px 18px;font-family:inherit;font-size:13.5px;outline:none;background:#f8fafc;color:#111827;transition:.2s}
  .chub-input input:focus{border-color:#0d9488;background:#fff;box-shadow:0 0 0 3px rgba(13,148,136,.15)}
  .chub-input button{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff;border:none;cursor:pointer;font-size:17px;display:flex;align-items:center;justify-content:center;transition:.2s;flex-shrink:0}
  .chub-input button:hover{transform:scale(1.05);box-shadow:0 8px 20px rgba(13,148,136,.4)}

  @media(max-width:480px){
    #chub-panel{width:calc(100vw - 16px);left:8px;bottom:8px;height:calc(100vh - 16px);max-height:calc(100vh - 16px)}
    #chub-toggle{left:14px;bottom:14px;width:56px;height:56px;font-size:24px}
  }
  `;
  document.head.appendChild(style);

  const btn=document.createElement('button');
  btn.id='chub-toggle';
  btn.innerHTML='💬';
  btn.title='مساعد City Hub';
  document.body.appendChild(btn);

  const panel=document.createElement('div');
  panel.id='chub-panel';
  panel.innerHTML=`
    <div class="chub-head">
      <div class="chub-head-info">
        <div class="chub-avatar">🤖</div>
        <div>
          <h4>مساعد City Hub</h4>
          <p><span class="online"></span> متصل الآن</p>
        </div>
      </div>
      <button class="chub-close" aria-label="إغلاق">✕</button>
    </div>
    <div class="chub-body" id="chub-body"></div>
    <div class="chub-quick" id="chub-quick">
      <button data-q="أقرب المحلات">📍 أقرب المحلات</button>
      <button data-q="الفئات">🛒 الفئات</button>
      <button data-q="كيف أضيف محلي؟">🏪 أضيف محلي</button>
      <button data-q="العروض">🎁 العروض</button>
      <button data-q="المدينة 3D">🏙️ 3D</button>
      <button data-q="مساعدة">❓ مساعدة</button>
    </div>
    <form class="chub-input" id="chub-form">
      <input type="text" id="chub-text" placeholder="اكتب رسالتك..." autocomplete="off">
      <button type="submit">➤</button>
    </form>
  `;
  document.body.appendChild(panel);

  const body=document.getElementById('chub-body');
  const textInput=document.getElementById('chub-text');
  const form=document.getElementById('chub-form');

  function addMsg(text,who){
    const div=document.createElement('div');
    div.className='chub-msg '+who;
    if(who==='bot'&&typeof text==='string'&&text.includes('\n')){
      div.innerHTML=text.split('\n').map(l=>`<div>${l}</div>`).join('');
    }else{
      div.textContent=text;
    }
    body.appendChild(div);
    body.scrollTop=body.scrollHeight;
  }

  function typing(){
    const div=document.createElement('div');
    div.className='chub-msg typing';
    div.innerHTML='<span></span><span></span><span></span>';
    body.appendChild(div);
    body.scrollTop=body.scrollHeight;
    return div;
  }

  function getStats(){
    try{
      const users=JSON.parse(localStorage.getItem('cityhub_users')||'[]');
      const posts=JSON.parse(localStorage.getItem('cityhub_posts')||'[]');
      const shops=users.filter(u=>u.type==='shop');
      return {shops:shops.length,posts:posts.length,cats:new Set(shops.map(s=>s.category).filter(Boolean)).size};
    }catch(e){return {shops:0,posts:0,cats:0}}
  }

  function botReply(userText){
    const t=(userText||'').trim().toLowerCase();
    const s=getStats();
    if(!t) return 'اكتب سؤالك وأنا هساعدك 😊';
    if(/مرحب|اهلا|أهلا|سلام|هاي|hi|hello|صباح|مساء/.test(t)) return `أهلاً بك في City Hub! 👋\nأنا مساعدك الذكي. كيف أقدر أساعدك؟`;
    if(/شكرا|شكراً|تمام|ممتاز|تسلم/.test(t)) return 'العفو! 🌟 لو عندك أي سؤال تاني أنا موجود.';
    if(/أقرب|اقرب|قريب|قريب مني|خريطة|خريطه|موقعي|مكاني/.test(t)) return `📍 عندنا 3 طرق:\n1. الصفحة الرئيسية — قسم "أقرب المحلات" يفتح تلقائياً\n2. صفحة الخريطة — Full screen + فلاتر\n3. المدينة 3D — مبانٍ ثلاثية الأبعاد`;
    if(/3d|3D|مدينة|ثلاثي|المدينة/.test(t)) return `🏙️ صفحة "المدينة 3D" فيها كل المحلات على شكل مبانٍ ثلاثية الأبعاد!\n• اسحب لتدوير المدينة\n• Scroll للتكبير\n• اضغط على أي مبنى لعرض تفاصيل المحل\n\nافتحها من القائمة: 🏙️ 3D`;
    if(/فئات|فئه|فئة|تصنيف|اقسام|أقسام/.test(t)) return `🛒 عندنا 8 فئات:\n• بقالة وسوبر ماركت\n• مطاعم وكافيهات\n• صيدليات\n• ملابس وأزياء\n• مكتبات وقرطاسية\n• سيارات وقطع غيار\n• إلكترونيات\n• أدوات منزلية`;
    if(/اضيف|أضيف|محلي|سجل|تسجيل|حساب محل|بائع|انضم/.test(t)) return `🏪 عشان تضيف محلك:\n1. اضغط "إنشاء حساب" في الأعلى\n2. اختر "🏪 محل"\n3. املأ بيانات المحل\n4. ابدأ انشر إعلاناتك من لوحة التحكم!`;
    if(/عرض|عروض|خصم|تخفيض|سعر|اسعار|أسعار|منشور/.test(t)) return `🎁 العروض موجودة في بروفايل كل محل.\nادخل على أي محل من صفحة "المحلات" وهتشوف كل الإعلانات والعروض اللي ناشرها.\n\n📊 حالياً: ${s.posts} إعلان منشور على المنصة.`;
    if(/بحث|ابحث|أبحث|ادور|أدور/.test(t)) return `🔍 تقدر تبحث عن محل بالاسم أو الفئة أو العنوان.\nاستخدم مربع البحث في الرئيسية أو صفحة المحلات، أو استخدم فلاتر الخريطة.`;
    if(/مشتري|شراء|اطلب|أطلب|تسوق|تسوّق/.test(t)) return `🛍️ للشراء:\n1. تصفّح المحلات من الخريطة أو الفئات\n2. ادخل على المحل اللي يناسبك\n3. شوف إعلاناته وعروضه\n4. تواصل معاه عن طريق رقم الهاتف في بروفايله`;
    if(/كلم|تواصل|هاتف|رقم|اتصال|واتساب/.test(t)) return `📱 رقم المحل موجود في بروفايل كل محل تحت "الهاتف".\nتقدر تتصل مباشرة أو تزور المحل في عنوانه.`;
    if(/مين|من انت|انت مين|اسمك/.test(t)) return `أنا مساعد City Hub 🤖 — بجاوبك على أسئلتك عن المنصة والمحلات.`;
    if(/مساعدة|مساعدة|help|ساعدني|ايه عندك|إيه عندك/.test(t)) return `أقدر أساعدك في:\n📍 أقرب المحلات\n🛒 الفئات المتاحة\n🏪 إضافة محل\n🎁 العروض\n🏙️ المدينة 3D\n🔍 البحث\n📱 التواصل\n\nاسأل براحتك!`;
    if(/احصائيات|إحصائيات|كم|عدد|stats/.test(t)) return `📊 إحصائيات المنصة:\n• ${s.shops} محل مسجّل\n• ${s.posts} إعلان منشور\n• ${s.cats} فئة مغطاة`;
    return `مش متأكد إني فهمت سؤالك 🤔\nجرب تسألني عن:\n• "أقرب المحلات"\n• "الفئات"\n• "كيف أضيف محلي؟"\n• "العروض"\n• "المدينة 3D"`;
  }

  function send(text){
    const msg=(text||'').trim();
    if(!msg) return;
    addMsg(msg,'user');
    textInput.value='';
    const typingEl=typing();
    setTimeout(()=>{
      typingEl.remove();
      addMsg(botReply(msg),'bot');
    }, 500 + Math.random()*400);
  }

  form.addEventListener('submit', e=>{
    e.preventDefault();
    send(textInput.value);
  });

  document.querySelectorAll('#chub-quick button').forEach(b=>{
    b.addEventListener('click', ()=>send(b.dataset.q));
  });

  btn.addEventListener('click', ()=>{
    panel.classList.add('open');
    btn.classList.add('hidden');
    if(!body.children.length){
      setTimeout(()=>{
        addMsg('أهلاً بك في City Hub! 👋\nأنا مساعدك الذكي. اسألني عن أي حاجة تخص المنصة أو المحلات.', 'bot');
      }, 300);
    }
    textInput.focus();
  });

  panel.querySelector('.chub-close').addEventListener('click', ()=>{
    panel.classList.remove('open');
    btn.classList.remove('hidden');
  });
})();