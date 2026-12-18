/* Shared Skod UI helpers. */
(()=>{'use strict';
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const role=(location.pathname.match(/\/portals\/([^/]+)/)||[])[1]||'school';
 const home='../../index.html';
 const logo='<span class="skod-wordmark" aria-label="Skod"><b>S</b><i>k</i><em>o</em><strong>d</strong></span>';
 const add=(tag,attrs={},html='')=>{const e=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>k==='class'?e.className=v:k==='style'?e.setAttribute(k,v):e.setAttribute(k,v));e.innerHTML=html;return e};
 document.addEventListener('DOMContentLoaded',()=>{
  let lastEdit=null;
  document.addEventListener('focusin',e=>{const el=e.target;if(el.matches('input,textarea,select'))lastEdit={el,old:el.value};});
  const readTheme=()=>{try{return localStorage.getItem('skod-theme')}catch(_){return null}};
  const writeTheme=value=>{document.documentElement.dataset.theme=value;try{localStorage.setItem('skod-theme',value)}catch(_){}};
  const saved=readTheme(); document.documentElement.dataset.theme=saved==='dark'?'dark':'light';
  // Shared compact action rail, deliberately outside each portal's existing layout.
  if(location.pathname.includes('/portals/')&&!$('#skodQuickTools')){
   const hasNativeBack=!!$('.back-button, .back-btn, #backButton, [data-portal-back]');
   const rail=add('div',{id:'skodQuickTools','aria-label':'Skod quick actions',class:($('.sidebar, #sidebar'))?`with-sidebar with-sidebar-${role}`:''},`<details class="skod-tools-menu"><summary>⚙ Tools</summary><div class="skod-tools-panel">${hasNativeBack?'':'<button type="button" data-skod-back>← Home</button>'}<button type="button" data-skod-undo>↶ Undo field edit</button><button type="button" data-skod-settings>Settings</button><button type="button" data-skod-feedback>Help & feedback</button><button type="button" data-skod-theme>Light / dark mode</button></div></details>`);
   const portalHeader=$('header.topbar')||$('.topbar'); if(portalHeader)portalHeader.insertAdjacentElement('afterend',rail);else document.body.prepend(rail);
  }
  if(!$('#skodProgress'))document.body.append(add('div',{id:'skodProgress',class:'skod-progress','aria-live':'polite'},'<div class="skod-progress-card"><span class="skod-spinner"></span><span>Skod is working…</span></div>'));
  const modal=add('div',{id:'skodUtilityModal',class:'skod-modal','aria-hidden':'true'}); document.body.append(modal);
  let previousBodyOverflow='';
  const open=(title,body)=>{previousBodyOverflow=document.body.style.overflow;document.body.style.overflow='hidden';modal.innerHTML=`<div class="skod-modal-shade" data-close></div><section class="skod-modal-card" role="dialog" aria-modal="true"><header>${logo}<button type="button" data-close aria-label="Close">✕</button></header><h2>${title}</h2>${body}</section>`;modal.classList.add('open');modal.setAttribute('aria-hidden','false');};
  const close=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=previousBodyOverflow;};
  modal.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close();});
  document.addEventListener('click',e=>{
   const b=e.target.closest('button'); if(!b)return;
   if(b.hasAttribute('data-skod-back')){location.href=home;}
   if(b.hasAttribute('data-skod-undo')){if(confirm('Undo the current field edit and restore its value from when you focused it?')){if(lastEdit&&lastEdit.el&&lastEdit.el.isConnected){lastEdit.el.value=lastEdit.old;lastEdit.el.dispatchEvent(new Event('input',{bubbles:true}));lastEdit.el.dispatchEvent(new Event('change',{bubbles:true}));lastEdit=null;alert('Field edit undone.');}else{alert('Focus a field before editing it to use field undo. Saved records require a separate authorised undo action.');}}}
   if(b.hasAttribute('data-skod-theme')){const dark=document.documentElement.dataset.theme!=='dark';writeTheme(dark?'dark':'light');b.setAttribute('aria-pressed',String(dark));}
   if(b.hasAttribute('data-skod-settings'))open('Account settings',`<div class="skod-setting-row"><div><b>Profile</b><p>Manage your name and account details.</p></div><button type="button" class="skod-action" data-profile>View profile</button></div><div class="skod-setting-row"><div><b>Switch account</b><p>Choose another school or authorised role.</p></div><a class="skod-action" href="${home}">Switch account</a></div><div class="skod-setting-row"><div><b>Appearance</b><p>Use light or dark mode.</p></div><button class="skod-action" data-theme-modal>Change theme</button></div><div class="skod-setting-row"><div><b>Sign out</b><p>Return to the Skod home page.</p></div><a class="skod-action danger" href="${home}">Log out</a></div>`);
   if(b.hasAttribute('data-skod-feedback'))open('Help & feedback',`<div class="skod-help-links"><a href="tel:0780492928">Contact Skod support</a><button type="button" data-help="help">Help centre & report a problem</button><button type="button" data-help="privacy">Privacy policy</button><button type="button" data-help="terms">Terms & conditions</button></div><form id="skodFeedbackForm"><label for="skodFeedbackText">Describe your feedback or problem</label><textarea id="skodFeedbackText" rows="4" required placeholder="Write your message…"></textarea><button class="skod-action primary" type="submit">Send feedback</button></form>`);
  });
  modal.addEventListener('click',e=>{if(e.target.matches('[data-theme-modal]')){const dark=document.documentElement.dataset.theme!=='dark';writeTheme(dark?'dark':'light');close();}if(e.target.matches('[data-help]')){const kind=e.target.dataset.help;const content={help:'Use the feedback form to report a problem. For urgent support, contact Skod on 0780492928.',privacy:'The school privacy policy must be supplied and published by the school/Skod administrator before launch.',terms:'The current Skod terms and conditions must be supplied and published by the Skod administrator before launch.'};open(kind==='help'?'Help centre':kind==='privacy'?'Privacy policy':'Terms & conditions',`<p>${content[kind]||content.help}</p>`);}});
  modal.addEventListener('submit',e=>{if(e.target.id==='skodFeedbackForm'){e.preventDefault();let items=[];try{items=JSON.parse(localStorage.getItem('skod-feedback')||'[]')}catch(_){}items.push({message:$('#skodFeedbackText').value,role,created:new Date().toISOString()});try{localStorage.setItem('skod-feedback',JSON.stringify(items));alert('Your feedback has been saved on this device.')}catch(_){alert('Feedback could not be saved in this browser.')}close();}});
  // Dedicated anonymous comments workspace for teachers and parents only.
  if(['teacher','parent'].includes(role)){
   const canRead=role==='teacher';
   const section=add('section',{id:'view-comments',class:role==='teacher'?'view':'page-section',style:role==='teacher'?'':'display:none'},`<div class="skod-comments-workspace"><div class="skod-comments-head"><div><small>SCHOOL VOICE</small><h2>Anonymous comments</h2><p>Share a concern or suggestion privately. Names and account categories are not displayed.</p></div><span class="skod-private-tag">Private channel</span></div>${canRead?'<div id="skodCommentList" class="skod-comment-list" aria-live="polite"></div>':'<div class="skod-comment-guidance">Your message is submitted without displaying your name or account category.</div>'}<form id="skodCommentForm"><label for="skodCommentText">Your message</label><textarea id="skodCommentText" rows="5" required maxlength="1200" placeholder="Write your comment here…"></textarea><div class="skod-comment-actions"><small>Maximum 1,200 characters</small><button class="skod-action primary" type="submit">Submit anonymously</button></div></form></div>`);
   if(role==='teacher'){
    const content=$('.content'); if(content)content.append(section);
    const nav=$('.nav'); if(nav){const item=add('button',{'data-view':'comments'},'<span class="ico">✉</span>Anonymous Comments');nav.append(item);}
    document.addEventListener('click',e=>{const item=e.target.closest('[data-view="comments"]');if(item){e.preventDefault();if(typeof window.navigate==='function')window.navigate('comments');}});
    if(window.titles)window.titles.comments='Anonymous Comments';
   } else {
    window.skodParentCommentsSection=section;
    const nav=$('.navigation'); if(nav){const item=add('button',{class:'nav-item','data-section':'comments'},'<span class="nav-icon">✉</span> Anonymous Comments');nav.append(item);}
   }
   const read=()=>{try{return JSON.parse(localStorage.getItem('skod-anon-comments')||'[]')}catch{return []}};
   const render=()=>{const list=$('#skodCommentList');if(list){const comments=read();list.innerHTML=comments.length?comments.map(c=>`<article><p>${escapeHtml(c.message)}</p><small>${new Date(c.created).toLocaleDateString()}</small></article>`).join(''):'<p class="skod-empty">There are no comments to display yet.</p>';}};
   $('#skodCommentForm')?.addEventListener('submit',e=>{e.preventDefault();const field=$('#skodCommentText');const message=field.value.trim();if(!message)return;const comments=read();comments.unshift({message,created:new Date().toISOString()});localStorage.setItem('skod-anon-comments',JSON.stringify(comments));field.value='';render();alert('Your comment has been submitted.');});render();
  }
  document.addEventListener('submit',e=>{if(e.target.matches('form')){window.SkodUI?.busy(true);setTimeout(()=>window.SkodUI?.busy(false),450);}});
  // Keep shared undo confirmation in one place to avoid duplicate prompts.
  window.SkodUI={busy(on=true){$('#skodProgress')?.classList.toggle('is-visible',!!on)},confirmUndo(message){return confirm(message||'Undo this change or decision?')},safeText:escapeHtml,role};
 });
 function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
