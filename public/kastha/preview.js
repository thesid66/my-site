const demoBase='/kastha/'
const demoPT=location.pathname.startsWith('/kastha/pt/')
const store=demoPT?demoBase+'pt/':demoBase
const admin=demoBase+'admin/'
const menu=document.createElement('details')
menu.id='kastha-preview'
const entries=[
 [store,demoPT?'Loja':'Storefront'],
 [store+'account/',demoPT?'Área do cliente':'Customer account'],
 [store+'settings/security/',demoPT?'Segurança':'Account security'],
 [admin,'Admin dashboard'],
 [admin+'login/','Admin login']
]
if(location.pathname.startsWith(admin)){
 entries.push([admin+'purchases/1/edit/','Edit sample purchase'])
 entries.push([admin+'low-stock-products/','Low stock'],[admin+'newsletter-campaign-preview/1/','Newsletter preview'])
}
else {
 entries.push([store+'user/confirm-password/',demoPT?'Confirmar palavra-passe':'Confirm password'],[store+'reset-password/demo/',demoPT?'Repor palavra-passe':'Reset password'],[store+'email/verify/',demoPT?'Verificar email':'Verify email'],[store+'two-factor-challenge/',demoPT?'Verificação em dois passos':'Two-factor challenge'])
}
menu.innerHTML='<summary>Demo ↗</summary><nav>'+entries.map(([url,title])=>'<a href="'+url+'">'+title+'</a>').join('')+'</nav>'
document.body.append(menu)
const previewStyle=document.createElement('style')
previewStyle.textContent='#kastha-preview{position:fixed;z-index:999999;left:12px;bottom:12px;max-height:90vh;overflow:auto;font:600 13px/1.5 system-ui;color:#fff;background:#631c20;border:1px solid #fff6;border-radius:15px;box-shadow:0 3px 15px #0002}#kastha-preview summary{cursor:pointer;padding:5px 13px;list-style:none}#kastha-preview nav{padding:0 6px 6px}#kastha-preview a{display:block;color:white;padding:7px 10px;border-radius:9px;text-decoration:none}#kastha-preview a:hover,#kastha-preview a:focus{background:#ffffff30}@media print{#kastha-preview{display:none}}'
document.head.append(previewStyle)
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false})
if(document.body.classList.contains('fi-body')){
 const sidebar=document.querySelector('.fi-main-sidebar')
 const main=document.querySelector('.fi-main-ctn')
 const cover=document.querySelector('.fi-sidebar-close-overlay')
 const desktop=matchMedia('(min-width:1024px)')
 function togglePanel(show){
  sidebar?.classList.toggle('fi-sidebar-open',show)
  main?.classList.toggle('fi-main-ctn-sidebar-open',show)
  if(cover)cover.style.display=show&&!desktop.matches?'block':'none'
  for(const btn of document.querySelectorAll('.fi-topbar-open-sidebar-btn,.fi-topbar-close-sidebar-btn')){
   btn.style.display=!desktop.matches&&btn.classList.contains('fi-topbar-close-sidebar-btn')===show?'inline-flex':'none'
  }
 }
 togglePanel(desktop.matches)
 desktop.addEventListener('change',()=>togglePanel(desktop.matches))
 document.addEventListener('click',event=>{
  const target=event.target
  if(target.closest('.fi-topbar-open-sidebar-btn,.fi-topbar-open-collapse-sidebar-btn'))togglePanel(true)
  if(target.closest('.fi-topbar-close-sidebar-btn,.fi-topbar-close-collapse-sidebar-btn,.fi-sidebar-close-overlay'))togglePanel(false)
  const tab=target.closest('.fi-tabs-item')
  const group=tab?.closest('.fi-sc-tabs')
  if(tab&&!group&&location.pathname.replace(/\/$/,'')==='/kastha/admin/users'){
   const tabs=[...tab.closest('.fi-tabs').querySelectorAll('.fi-tabs-item')]
   const type=['','Admin','Staff','Customer','Blocked'][tabs.indexOf(tab)]
   tabs.forEach(el=>el.classList.toggle('fi-active',el===tab))
   document.querySelectorAll('tbody tr').forEach(row=>row.style.display=!type||[...row.cells].some(cell=>cell.innerText.trim()===type||cell.textContent.trim()===type)?'':'none')
  }
  if(group){
   const tabs=[...group.querySelectorAll('.fi-tabs-item')].filter(el=>el.closest('.fi-sc-tabs')===group)
   const panes=[...group.querySelectorAll('.fi-sc-tabs-tab')].filter(el=>el.closest('.fi-sc-tabs')===group)
   tabs.forEach((el,i)=>{el.classList.toggle('fi-active',el===tab);el.setAttribute('aria-selected',el===tab);panes[i]?.classList.toggle('fi-active',el===tab)})
  }
  const head=target.closest('.fi-sidebar-group-btn')
  if(head){const items=head.closest('.fi-sidebar-group')?.querySelector('.fi-sidebar-group-items');if(items)items.style.display=items.style.display==='none'?'':'none'}
  if(!target.closest('a,button,input,select,textarea')&&target.closest('tr')?.querySelector('a[href]'))target.closest('tr').querySelector('a[href]').click()
 })
}
document.addEventListener('submit',e=>e.preventDefault(),true)
