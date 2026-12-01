window.I18N={"sop": {"en": {"_title": "CRC SOP Templates — C.A.R.E.", "org_name": "C.A.R.E.", "badge": "Quality · SOP Library", "hero_title": "CRC SOP Templates", "hero_desc": "Editable standard operating procedure templates for clinical trial coordination, in EN / 中文. Use them as a starting point and adapt to your institution and SOPs.", "hero_btn": "Browse Templates", "hero_data": "View Raw Data", "disclaimer": "Editable starting points based on common practice. Adapt to your institution's SOPs, current regulations and the approved protocol before use.", "foot_note": "Dedicated to subject safety and data integrity.", "foot_home": "Organization Home ↑", "nav_informed-consent": "Informed Consent Management", "nav_visit-management": "Study Visit Management", "nav_data-entry-sdv": "Data Entry & Source Verification", "nav_sae-reporting": "AE / SAE Reporting", "nav_document-control": "Essential Document Control", "nav_protocol-deviation": "Protocol Deviation Management"}, "zh": {"_title": "CRC SOP 模板库 — C.A.R.E.", "org_name": "C.A.R.E.", "badge": "质量 · SOP 库", "hero_title": "CRC SOP 模板库", "hero_desc": "面向临床试验协调的可编辑标准操作规程模板，支持中英文。可作为起点，结合本机构 SOP 调整使用。", "hero_btn": "浏览模板", "hero_data": "查看原始数据", "disclaimer": "基于通用实践的可编辑起点。使用前请结合本机构 SOP、现行法规与已批准方案进行调整。", "foot_note": "致力于受试者安全与数据完整性。", "foot_home": "组织主页 ↑", "nav_informed-consent": "知情同意管理", "nav_visit-management": "研究访视管理", "nav_data-entry-sdv": "数据录入与源数据核查", "nav_sae-reporting": "AE / SAE 报告", "nav_document-control": "必备文件管理", "nav_protocol-deviation": "方案偏离管理"}}};

(function(){
  var PAGE=document.body.getAttribute('data-page')||'home';
  var D=(window.I18N||{})[PAGE]||{};
  function cur(){return localStorage.getItem('site-lang')||'en';}
  function setLang(lang){
    if(lang!=='en'&&lang!=='zh')lang='en';
    localStorage.setItem('site-lang',lang);
    document.documentElement.setAttribute('lang',lang==='zh'?'zh-CN':'en');
    document.querySelectorAll('.lang-switch button').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-lang')===lang)});
    var d=D[lang]||{};
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k=el.getAttribute('data-i18n');
      if(d[k]!==undefined){
        if(el.getAttribute('data-i18n-html')==='1'){el.innerHTML=d[k]}
        else{el.textContent=d[k]}
      }
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function(el){
      var k=el.getAttribute('data-i18n-title');
      if(d[k]!==undefined){el.setAttribute('title',d[k])}
    });
    if(d._title){document.title=d._title}
    if(PAGE==='home' && typeof window.restartTyped==='function'){window.restartTyped(d._typed||[])}
  }
  window.setLang=setLang;
  document.addEventListener('DOMContentLoaded',function(){setLang(cur())});
})();
