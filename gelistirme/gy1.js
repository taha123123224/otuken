// Ana menü. İlk yükleme ve oturum ekranları kendi özgün arka planlarını kullanır.
{
 const mm=document.getElementById('mainmenu');
 const M='html body:not(#_u1):not(#_u2):not(#_u3):not(#_u4) #mainmenu';
 const st=document.createElement('style');st.id='gy1';
 st.textContent=`
 ${M}{
   position:fixed!important;inset:0!important;width:100%!important;height:100%!important;
   box-sizing:border-box!important;overflow:hidden!important;padding:0!important;margin:0!important;
   isolation:isolate;align-items:center!important;justify-content:flex-start!important;
   background:#121513 url("veri/otuken_vadi.png") 58% 50%/cover no-repeat!important;
 }
 ${M}:not([hidden]){display:flex!important}
 ${M}::before{content:""!important;display:block!important;position:absolute!important;inset:0!important;
   background:linear-gradient(90deg,#080906ed 0%,#100d09cc 17%,#140d0696 30%,#1510090c 56%,transparent 80%),
   linear-gradient(0deg,#0908079c 0%,transparent 28%,transparent 80%,#11100c33)!important;
   pointer-events:none!important;z-index:0!important}
 ${M}::after,${M} .mcorner,${M} .lb-vig,${M} .mcard::before,${M} .mcard::after,${M} .mcard .tag,${M} .mcard>.emblem,${M} .mcard>.audiohint{display:none!important}
 ${M} .mcard{
   position:relative!important;z-index:2!important;inset:auto!important;transform:none!important;scale:none!important;zoom:1!important;
   width:clamp(320px,29vw,424px)!important;max-width:94vw!important;min-height:0!important;
   height:auto!important;max-height:98vh!important;overflow-x:hidden!important;overflow-y:auto!important;
   margin:0 0 0 clamp(24px,5vw,106px)!important;padding:18px 8px!important;
   background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;
   display:flex!important;flex-flow:column nowrap!important;justify-content:flex-start!important;align-items:stretch!important;
   gap:0!important;box-sizing:border-box!important;scrollbar-width:thin;scrollbar-color:#967044 transparent;
 }
 ${M} .mcard>*{flex-shrink:0!important}
 ${M} .mcard h1.logo{position:relative!important;display:block!important;text-align:center!important;
   font:700 clamp(47px,min(5.1vw,8.7vh),74px)/1.14 'Cinzel',Georgia,serif!important;letter-spacing:.045em!important;
   color:#ffe3a2!important;-webkit-text-fill-color:#ffe3a2!important;background:none!important;
   margin:0 0 clamp(16px,3.6vh,42px)!important;text-shadow:none!important;filter:drop-shadow(0 3px 2px #090600)!important}
 ${M} .mcard h1.logo .gokturk{display:block!important;letter-spacing:.36em!important;margin:0 auto 9px!important;
   font-size:14px!important;line-height:1.3!important;color:#dec08b!important;-webkit-text-fill-color:#dec08b!important}
 ${M} .mcard h1.logo .sub{display:block!important;margin:8px 0 0!important;
   font:600 13px/1.35 'Alegreya SC',Georgia,serif!important;letter-spacing:.32em!important;color:#f5d49c!important;-webkit-text-fill-color:#f5d49c!important}
 ${M} .mcard #mbtns{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;
   width:100%!important;gap:clamp(6px,1vh,12px) 8px!important;padding:0!important;margin:0!important}
 ${M} #mbtns button.mbtn{
   grid-column:1/-1!important;box-sizing:border-box!important;min-width:0!important;width:100%!important;min-height:0!important;
   height:clamp(45px,6.7vh,64px)!important;flex-direction:row!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;
   position:relative!important;overflow:hidden!important;clip-path:none!important;margin:0!important;padding:0 21px!important;
   text-align:left!important;gap:15px!important;border:1px solid #9d7846!important;border-radius:4px!important;
   background:linear-gradient(100deg,#412d1bf5,#291f16e6 45%,#191510d9)!important;filter:none!important;
   box-shadow:inset 0 0 0 3px #130e09,inset 0 0 0 4px #e3b77024,0 3px 7px #0004!important;
   transition:background .16s,border-color .16s,box-shadow .16s!important;transform:none!important}
 ${M} #mbtns button.mbtn::before,${M} #mbtns button.mbtn::after{display:none!important}
 ${M} #mbtns button.mbtn>span{display:block!important;margin:0!important;font:600 clamp(16px,1.28vw,20px)/1.2 'Alegreya SC',Georgia,serif!important;letter-spacing:.045em!important;color:#f8e8c5!important;text-shadow:0 2px 3px #090602!important}
 ${M} #mbtns button.mbtn>small{display:none!important}
 ${M} #mbtns button.mbtn svg{display:block!important;width:22px!important;height:22px!important;position:static!important;flex:none!important;stroke:#e4bd75!important;fill:none!important;stroke-width:1.6!important;opacity:1!important;filter:drop-shadow(0 1px 2px #0007)}
 ${M} #mbtns button.mbtn:first-child{height:clamp(56px,8.4vh,82px)!important;justify-content:center!important;
   background:linear-gradient(180deg,#396958fa,#1b4239fa 54%,#142d29)!important;border-color:#ffda8c!important;
   box-shadow:inset 0 0 0 3px #0c211e,inset 0 0 0 4px #eac27e66,0 4px 14px #0007!important}
 ${M} #mbtns button.mbtn:first-child>span{font-size:clamp(20px,1.65vw,26px)!important;letter-spacing:.09em!important}
 ${M} #mbtns button.mbtn[data-menu=cont]{flex-direction:column!important;gap:3px!important}
 ${M} #mbtns button.mbtn[data-menu=cont]>svg{display:none!important}
 ${M} #mbtns button.mbtn[data-menu=cont]>small{display:block!important;font:500 14px/1.15 'Alegreya Sans',sans-serif!important;color:#c6ded1!important;letter-spacing:.02em!important}
 ${M} #mbtns button.mbtn:is([data-menu=intro],[data-menu=destan],[data-menu=help],[data-menu=full]){
   grid-column:auto!important;justify-content:center!important;gap:8px!important;height:clamp(37px,5.6vh,51px)!important;padding:0 5px!important;
   border-color:#906e4399!important;background:linear-gradient(#251b13df,#19120de0)!important}
 ${M} #mbtns button.mbtn:nth-last-child(-n+4)>span{font:600 clamp(13px,1vw,16px)/1.1 'Alegreya Sans',sans-serif!important;letter-spacing:0!important}
 ${M} #mbtns button.mbtn:nth-last-child(-n+4)>svg{width:17px!important;height:17px!important}
 ${M} #mbtns button.mbtn:is(:hover,:focus-visible){border-color:#ffe5aa!important;background:linear-gradient(100deg,#72502a,#3d2b1a)!important;box-shadow:inset 0 0 0 3px #24180c,inset 0 0 0 4px #f0c17580,0 0 15px #fdbe451f!important}
 ${M} #mbtns button.mbtn:first-child:is(:hover,:focus-visible){background:linear-gradient(#4a8670,#1f4f44)!important}
 ${M} .mfoot{display:block!important;position:static!important;margin:16px 0 0!important;padding:0!important;text-align:center!important;
   font:500 13px/1.3 'Alegreya Sans',sans-serif!important;color:#dfd0b4!important;background:none!important;text-shadow:0 1px 4px #000!important}
 ${M} .lb-news{display:block!important;position:absolute!important;inset:auto clamp(18px,3vw,60px) clamp(18px,4vh,60px) auto!important;
   max-height:76vh!important;overflow-y:auto!important;max-width:90vw!important;width:clamp(260px,21vw,326px)!important;margin:0!important;
   transform:none!important;z-index:3!important;padding:0!important;box-sizing:border-box!important;
   border:1px solid #b18f55!important;border-radius:5px!important;background:linear-gradient(120deg,#302318f2,#140f0cf5)!important;box-shadow:0 8px 24px #0006!important}
 ${M} .lb-news::before,${M} .lb-news::after,${M} .lb-news:not(.expanded)>article{display:none!important}
 ${M} .lb-news header{padding:0!important;border:none!important;margin:0!important;display:block!important}
 ${M} .gyUpdates{display:flex;align-items:center;justify-content:space-between;gap:12px;color:#f6d698;font:600 17px 'Alegreya SC',Georgia,serif;padding:14px 16px;width:100%;background:none;border:0;cursor:pointer}
 ${M} .gyUpdates em{font:600 13px 'Alegreya Sans',sans-serif!important;margin-left:auto!important;color:#dfc891!important;background:none!important}
 ${M} .gyUpdates::after{content:"";width:7px;height:7px;transform:rotate(45deg);border-left:1px solid;border-top:1px solid}
 ${M} .expanded .gyUpdates::after{transform:rotate(225deg)}
 ${M} .lb-news article{margin:0 15px 10px!important;padding:6px 5px!important}
 ${M} .lb-news article p{font:400 14px/1.35 'Alegreya Sans',sans-serif!important;color:#e4d9c3!important}
 ${M} .lb-news footer{margin:0!important;padding:10px 16px!important;border-top:1px solid #94764d66!important}
 @media(max-width:780px){
   html body #hwOk{top:75px!important;pointer-events:none}
   ${M}::before{background:linear-gradient(90deg,#0b0908a1,#100e0b44),linear-gradient(0deg,#100d09ac,transparent 75%)!important}
   ${M} .mcard .mfoot{text-shadow:0 1px 4px black!important;color:#fff4d6!important}

   ${M}{background-position:68% center!important}
   ${M} .mcard{width:min(345px,92vw)!important;margin:0 auto!important;padding:70px 6px 66px!important}
   ${M} .lb-news{bottom:6px!important;right:4vw!important;width:min(92vw,330px)!important}
   ${M} .lb-news:not(.expanded) footer{display:none!important}
   ${M} .gyUpdates{padding:9px 14px!important}
 }
 @media(max-width:780px) and (max-height:590px){
   ${M} .mcard{margin:0 0 0 3vw!important}
   ${M} .lb-news{right:8px!important;max-width:42vw!important}
 }
 @media(max-height:590px){
   ${M} .mcard{padding:12px 6px 56px!important}
   ${M} .mcard h1.logo{font-size:36px!important;margin-bottom:12px!important}
   ${M} .mcard h1.logo .gokturk{display:none!important}
   ${M} #mbtns button.mbtn{height:36px!important}
   ${M} #mbtns button.mbtn:first-child{height:50px!important}
 }
 `;
 document.head.appendChild(st);
 const icons={
   cont:'M7 4l12 8-12 8z',chars:'M15 21v-2a6 6 0 00-12 0v2M9 11a4 4 0 100-8 4 4 0 000 8M16 4a4 4 0 010 7m1 3q5 1 5 7',
   new:'M4 20L19 5l2-2-1 6-12 11M4 12l8 8M3 21l5-5',settings:'M4 7h5m4 0h7M4 17h10m4 0h2M9 4v6h4V4zM14 14v6h4v-6z',
   intro:'M3 5h18v14H3zM10 9l5 3-5 3z',destan:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
   help:'M12 2a10 10 0 100 20 10 10 0 000-20M9 9a3 3 0 116 0q0 2-3 3v2m0 3v.2',
   full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6'
 };
 const update=renderMenu;
 renderMenu=function(){
   const r=update.apply(this,arguments);
   for(const b of mm.querySelectorAll('#mbtns [data-menu]')){
     const d=icons[b.dataset.menu];if(d)b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>');
   }
   const news=mm.querySelector('.lb-news'),head=news&&news.querySelector('header');
   if(head&&!head.querySelector('button')){
     const btn=document.createElement('button');btn.type='button';btn.className='gyUpdates';btn.setAttribute('aria-expanded','false');
     btn.append(...head.childNodes);head.appendChild(btn);
     btn.onclick=()=>btn.setAttribute('aria-expanded',String(news.classList.toggle('expanded')));
   }
   return r;
 };
}
