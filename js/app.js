/* Beyond the Brush: site and learning app.
 * Content: js/content.js · Settings: js/config.js · User data: js/backend.js */

(function(){
  var root=document.documentElement;

  // Drawn beauty visuals for photo spots
  var artN=0;
  function rnd(s){s=Math.abs(s)%233280||1;return function(){s=(s*9301+49297)%233280;return s/233280}}
  function art(type,seed){
    var n=++artN,R=rnd(seed*7+n),f="tx"+n,g="gl"+n,h="hl"+n;
    var o='<svg class="art" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+
      '<filter id="'+f+'" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.45" numOctaves="3" seed="'+seed+'"/><feDisplacementMap in="SourceGraphic" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter>'+
      '<radialGradient id="'+g+'" cx="38%" cy="32%" r="75%"><stop offset="0" style="stop-color:var(--bg)"/><stop offset=".5" style="stop-color:var(--soft)"/><stop offset="1" style="stop-color:var(--ph-b)"/></radialGradient>'+
      '<radialGradient id="'+h+'" cx="35%" cy="30%" r="65%"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
    if(type==="stroke"){
      o+='<path filter="url(#'+f+')" d="M0 215C120 165 240 145 400 65L400 105C250 175 130 205 8 262Z" style="fill:var(--metal)" opacity=".8"/>';
      o+='<path filter="url(#'+f+')" d="M18 300C110 230 230 212 400 118L400 190C260 262 140 292 28 372Z" style="fill:var(--accent)" opacity=".92"/>';
      o+='<path filter="url(#'+f+')" d="M60 362C160 322 260 302 400 252L400 278C270 322 170 347 70 388Z" style="fill:var(--deep)" opacity=".2"/>';
    } else if(type==="palette"){
      var cols=["var(--accent)","var(--metal)","var(--soft)","var(--ph-b)","color-mix(in srgb,var(--accent) 55%,var(--deep))","var(--bg)"];
      o+='<g transform="rotate(-8 200 200)"><rect x="62" y="92" width="276" height="216" rx="24" style="fill:var(--deep)" opacity=".92"/>';
      for(var k=0;k<6;k++){var cx=128+(k%3)*72,cy=160+Math.floor(k/3)*80;o+='<circle cx="'+cx+'" cy="'+cy+'" r="29" style="fill:'+cols[k]+'"/><circle cx="'+cx+'" cy="'+cy+'" r="29" fill="url(#'+h+')"/>'}
      o+='</g><path filter="url(#'+f+')" d="M40 360C150 330 260 330 380 300L384 330C260 360 150 365 46 390Z" style="fill:var(--accent)" opacity=".55"/>';
    } else if(type==="compact"){
      o+='<circle cx="200" cy="200" r="150" style="fill:var(--metal)"/><circle cx="200" cy="200" r="138" style="fill:var(--deep)" opacity=".12"/><circle cx="200" cy="200" r="122" fill="url(#'+g+')"/>';
      o+='<path d="M118 232C160 190 230 168 292 174" fill="none" style="stroke:var(--bg)" stroke-width="26" stroke-linecap="round" opacity=".55"/><circle cx="200" cy="200" r="122" fill="url(#'+h+')"/>';
    } else {
      o+='<path filter="url(#'+f+')" d="M10 330C110 280 210 270 330 230L338 268C220 305 120 320 20 372Z" style="fill:var(--accent)" opacity=".6"/>';
      o+='<g transform="rotate(18 200 200)"><path d="M178 184L178 112Q178 96 196 86L222 66L222 184Z" style="fill:var(--accent)"/><path d="M182 180L182 114Q182 102 194 94L198 92L198 180Z" fill="#fff" opacity=".25"/><rect x="172" y="180" width="56" height="36" rx="4" style="fill:var(--metal)"/><rect x="168" y="214" width="64" height="136" rx="7" style="fill:var(--deep)"/><rect x="176" y="222" width="8" height="120" rx="4" fill="#fff" opacity=".15"/></g>';
    }
    for(var j=0;j<34;j++){o+='<circle cx="'+(R()*400).toFixed(1)+'" cy="'+(R()*400).toFixed(1)+'" r="'+(0.6+R()*1.8).toFixed(2)+'" fill="#fff" opacity="'+(0.25+R()*0.6).toFixed(2)+'"/>'}
    return o+'</svg>';
  }
  function setPhoto(el,src,pos){var old=el.querySelector("img.photo");if(old)old.remove();el.classList.toggle("has-photo",!!src);if(!src)return;var im=new Image();im.className="photo";im.alt="";im.loading="lazy";im.decoding="async";im.src=src;im.style.objectPosition=pos||"50% 30%";el.insertBefore(im,el.querySelector("small"))}
  (function(){var g=document.getElementById("bristles");if(!g)return;var s="";for(var k=0;k<34;k++){var t=k/33,y0=272+t*92,y1=246+t*144,x1=-10+70*Math.pow(Math.abs(t-.5)*2,2),cy=(y0+y1)/2+(t-.5)*10;s+='<path d="M232 '+y0.toFixed(1)+'Q130 '+cy.toFixed(1)+' '+x1.toFixed(1)+' '+y1.toFixed(1)+'" fill="none" stroke="'+(k%2?"#fff":"#000")+'" stroke-opacity="'+(k%2?.13:.04)+'" stroke-width="2.4"/>'}g.innerHTML=s})();
  function decorate(scope){[].forEach.call(scope.querySelectorAll(".ph[data-art]"),function(el){if(!el.querySelector("svg.art"))el.insertAdjacentHTML("afterbegin",art(el.dataset.art,+el.dataset.seed||1));if(el.dataset.photo&&!el.querySelector("img.photo"))setPhoto(el,el.dataset.photo,el.dataset.pos)})}
  decorate(document);

  // Brands
  var brands=BTB_CONTENT.brands;
  var dup=function(h){return h+'<div aria-hidden="true" style="display:contents">'+h+'</div>'};
  document.getElementById("bv1").innerHTML=dup(brands.map(function(b){return "<span>"+b+"</span>"}).join(""));
  document.getElementById("bv2").innerHTML=brands.map(function(b,i){return '<li><span class="'+(((i+Math.floor(i/4))%2)?"s2":"s1")+'">'+b+'</span></li>'}).join("");
  // Each brand links to its reel, post or Instagram highlight. Missing ones open her profile.
  var REELS=BTB_CONTENT.brandLinks;
  var mk3=function(hid){return brands.map(function(b){return '<a href="'+(REELS[b]||"https://www.instagram.com/arafinartistry")+'" target="_blank" rel="noopener" title="Watch the '+b.replace(/"/g,"")+' reel"'+(hid?' tabindex="-1"':'')+'><span>'+b+'</span><em>Watch reel</em></a><i></i>'}).join("")};
  document.getElementById("bv3").innerHTML=mk3(0)+'<div aria-hidden="true" style="display:contents">'+mk3(1)+'</div>';
  var heads=[["Netflix","Reality TV makeup"],["Charlotte Tilbury","Event makeup artist"],["MAC x Sephora","Brand collaboration"]];
  document.getElementById("bv4").innerHTML='<div class="bv4-top">'+heads.map(function(h){return "<div><b>"+h[0]+"</b><small>"+h[1]+"</small></div>"}).join("")+'</div><p class="bv4-rest">'+brands.filter(function(b){return !heads.some(function(h){return h[0]===b})}).join("<i></i>")+"</p>";
  var bv5=document.getElementById("bv5"),g5=0;
  function show5(){bv5.innerHTML=brands.slice(g5*4,g5*4+4).map(function(b){return "<span>"+b+"</span>"}).join("")}
  show5();
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setInterval(function(){var sec=document.getElementById("brands");if(sec.dataset.bv!=="5"&&sec.dataset.bv!=="all")return;if(reduce){g5=(g5+1)%Math.ceil(brands.length/4);show5();return}bv5.classList.add("out");setTimeout(function(){g5=(g5+1)%Math.ceil(brands.length/4);show5();bv5.classList.remove("out")},900)},4000);
  document.getElementById("brands").dataset.bv="3";

  // Playlists
  // Courses come from js/content.js
  var PL=BTB_CONTENT.courses.map(function(c){return {id:c.id,img:c.image,pos:c.imagePosition,p:c.category,fmt:c.format,t:c.title,d:c.description,price:c.price,s:c.status,
    v:(c.lessons||[]).map(function(l){return {t:l.title,m:l.minutes,src:l.video||""}})}});
  function fmtDur(m){var h=Math.floor(m/60),r=m%60;return h?h+" hr"+(r?" "+r+" min":""):r+" min"}
  PL.forEach(function(c){c.ls=c.v.map(function(x){return x.t});c.dur=fmtDur(c.v.reduce(function(a,x){return a+x.m},0))});
  var C=PL;
  var plIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 6h12M4 11h12M4 16h7"/><path d="M15 14.5v6l5-3z" fill="currentColor"/></svg>';
  var grid=document.getElementById("grid");
  var lock='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  function render(f,target,list,onOpen){
    var gr=target||grid;gr.innerHTML="";
    (list||["brand","content","ai"].map(function(k){return C.find(function(c){return c.p===k&&c.s!=="soon"&&c.id!=="free"})})).forEach(function(c){
      var b=document.createElement(c.s==="soon"?"div":"button");
      if(c.s!=="soon"){b.type="button";b.addEventListener("click",function(){(onOpen||window.btbOpenPL)(c.id,0)})}
      b.className="card"+(c.s==="soon"?" is-soon":"");
      var st=c.id==="free"?'<span class="status">Free</span>':(typeof owns==="function"&&owns(c))?'<span class="status">Yours</span>':c.s==="free"?'<span class="status">Free preview</span>':c.s==="soon"?'<span class="status soon">Coming soon</span>':'<span class="status">'+lock+'Locked</span>';
      b.innerHTML='<div class="thumb"><div class="ph" data-art="'+["palette","stroke","compact","lips"][C.indexOf(c)%4]+'" data-seed="'+(C.indexOf(c)+3)+'"'+(c.img?' data-photo="img/'+c.img+'" data-pos="'+c.pos+'"':'')+'><small>Playlist</small></div>'+st+'<span class="pl-count">'+plIcon+'<b>'+(c.s==="soon"?"Soon":c.v.length)+'</b><span>'+(c.s==="soon"?"filming":"videos")+'</span></span></div>'+
        '<div class="card-body"><span class="fmt">'+(target?'Playlist · '+c.fmt:({brand:'Brand building',content:'Content',ai:'AI',makeup:'Makeup'}[c.p]+' · '+(function(n){return n+(n>1?' playlists':' playlist')})(C.filter(function(x){return x.p===c.p&&x.v.length}).length)))+'</span><h3>'+c.t+'</h3><p>'+c.d+'</p>'+
        '<div class="meta">'+(c.s==="soon"?'<span>Filming now</span><span>Join the list</span>':'<span>'+c.v.length+' videos · '+c.dur+'</span>'+((typeof owns==="function"&&owns(c)&&USER)?'<span class="owned">'+wcount(c)+'/'+c.v.length+' watched</span>':(target&&target.id==="ap-grid"?'<span class="price">'+c.price+'</span>':'<span class="price-free">Free intro →</span>')))+'</div></div>';
      gr.appendChild(b);
    });
    decorate(gr);
  }
  document.querySelectorAll("[data-filter]").forEach(function(b){b.addEventListener("click",function(){
    document.querySelectorAll("[data-filter]").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});curF=b.dataset.filter;render(curF)})});
  var curF="all",USER=null;
  render("all");

  // ===== Accounts, progress, notes (demo, saved in this browser only) =====
  USER=BTB.auth.current();
  function owns(c){return c.id==="free"||(!!USER&&BTB.access.owned().indexOf(c.id)>=0)}
  function unlocked(c,i){return owns(c)||i===0}
  function W(){return BTB.progress.all()}
  function isW(c,i){return (W()[c.id]||[]).indexOf(i)>=0}
  function wcount(c){return (W()[c.id]||[]).length}
  function setW(c,i,val){BTB.progress.set(c.id,i,!!val)}
  function N(){return BTB.notes.all()}
  function mmss(t){t=Math.max(0,Math.round(t));return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}
  function esc(t){return String(t).replace(/[&<>"]/g,function(ch){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]})}
  function initials(u){return ((u.first||" ")[0]+(u.last||" ")[0]).toUpperCase()}
  function fullName(u){return (u.first+" "+u.last).trim()}

  // Top bar
  var topbar=document.getElementById("topbar");
  function renderTopbar(){
    document.body.classList.toggle("signed-in",!!USER);
    if(!USER){topbar.innerHTML='<button class="tb-btn" type="button" id="tb-signin">Sign in</button><a class="join-pill" href="#pricing">Join now</a>';
      document.getElementById("tb-signin").addEventListener("click",function(){openAuth()});return}
    topbar.innerHTML='<a class="tb-btn tb-link" href="#learn">My learning</a><div class="acct"><button class="acct-btn" type="button" id="acct-btn" aria-expanded="false" aria-haspopup="true"><span class="av">'+esc(initials(USER))+'</span><span class="acct-name">'+esc(fullName(USER))+'</span></button><div class="acct-menu" id="acct-menu" hidden><p>Signed in with Google</p><b>'+esc(fullName(USER))+'</b><a href="#learn" id="am-learn">My learning</a><button type="button" id="am-out">Sign out</button></div></div>';
    var ab=document.getElementById("acct-btn"),am=document.getElementById("acct-menu");
    ab.addEventListener("click",function(e){e.stopPropagation();am.hidden=!am.hidden;ab.setAttribute("aria-expanded",String(!am.hidden))});
    document.getElementById("am-learn").addEventListener("click",function(){am.hidden=true});
    document.getElementById("am-out").addEventListener("click",function(){USER=null;BTB.auth.signOut();refreshAll()});
  }
  document.addEventListener("click",function(){var am=document.getElementById("acct-menu");if(am)am.hidden=true});

  // Sign in
  var auth=document.getElementById("auth"),a1=document.getElementById("auth-1"),a2=document.getElementById("auth-2"),afterAuth=null;
  function openAuth(cb){afterAuth=cb||null;a1.hidden=false;a2.hidden=true;auth.hidden=false;document.getElementById("g-btn").focus()}
  function closeAuth(){auth.hidden=true}
  document.getElementById("auth-close").addEventListener("click",closeAuth);
  auth.addEventListener("click",function(e){if(e.target===auth)closeAuth()});
  document.getElementById("g-btn").addEventListener("click",function(){
    // Real Google sign in returns a user. Demo mode returns null and shows the name form.
    BTB.auth.google().then(function(u){if(u){USER=u;closeAuth();refreshAll();if(afterAuth){afterAuth()}else{location.hash="#learn"}return}
      a1.hidden=true;a2.hidden=false;document.getElementById("a-first").focus()})});
  a2.addEventListener("submit",function(e){e.preventDefault();
    var fi=document.getElementById("a-first");if(!fi.value.trim()){fi.focus();return}var f=fi.value.trim(),l=document.getElementById("a-last").value.trim();
    USER=BTB.auth.signIn({first:f,last:l});
    closeAuth();refreshAll();
    if(afterAuth){afterAuth()}else{location.hash="#learn"}
  });

  // My learning
  var learn=document.getElementById("learning");
  function ownedList(){return C.filter(function(c){return owns(c)&&c.v.length})}
  function nextUp(){var ol=ownedList();for(var k=0;k<ol.length;k++){for(var i=0;i<ol[k].v.length;i++){if(!isW(ol[k],i))return {c:ol[k],i:i}}}return ol.length?{c:ol[0],i:0}:null}
  var lip='<g><rect x="-6" y="2" width="12" height="13" rx="2" fill="var(--deep)"/><rect x="-5.2" y="-2.5" width="10.4" height="5" rx="1" fill="var(--metal)"/><path d="M-4.4 -2.5V-9L4.4 -13V-2.5Z" fill="var(--accent-ink)"/></g>';
  function renderLearning(target){
    if(!target){document.getElementById("learning").hidden=true;return}
    var LT=target;
    if(!USER){return}
    var ol=ownedList(),tot=0,done=0,marks=[];
    ol.forEach(function(c){marks.push({c:c,start:tot});tot+=c.v.length;done+=wcount(c)});
    var pct=tot?done/tot:0,nu=nextUp(),notes=N(),nk=Object.keys(notes),allNotes=[];
    nk.forEach(function(k){var pid=k.split(":")[0],vi=+k.split(":")[1],c=C.find(function(x){return x.id===pid});if(!c)return;(notes[k]||[]).forEach(function(n){allNotes.push({c:c,i:vi,n:n})})});
    allNotes.reverse();
    var h='<div class="wrap"><div class="learn-head"><div><p class="eyebrow">My learning</p><h2 class="h2" id="learn-title" style="margin-top:12px">Welcome back, '+esc(USER.first)+'</h2><p class="muted">Signed in with Google as '+esc(fullName(USER))+'</p></div><div class="learn-stat"><b>'+Math.round(pct*100)+'%</b><span>'+done+' of '+tot+' videos watched</span></div></div>';
    h+='<div class="journey"><svg viewBox="0 0 1000 170" id="jsvg" aria-label="Your progress through your playlists"><path id="jbase" d="M30 120C170 30 300 160 470 92S800 20 970 70" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/><path id="jprog" d="M30 120C170 30 300 160 470 92S800 20 970 70" fill="none" stroke="var(--btn)" stroke-width="10" stroke-linecap="round"/><g id="jmarks"></g><g id="jfig"></g><text x="30" y="160" font-size="13" fill="var(--muted)" font-family="Inter,sans-serif">Start</text><text x="970" y="112" font-size="13" text-anchor="end" fill="var(--muted)" font-family="Inter,sans-serif">Certificate</text></svg></div>';
    h+='<div class="learn-grid"><div class="learn-card cont"><p class="eyebrow">Continue where you left off</p>';
    if(nu){h+='<div class="thumb"><div class="ph" data-art="stroke" data-seed="5"'+(nu.c.img?' data-photo="img/'+nu.c.img+'" data-pos="'+nu.c.pos+'"':'')+'></div></div><small class="eyebrow" style="color:var(--muted)">'+esc(nu.c.t)+' · Video '+(nu.i+1)+'</small><h3>'+esc(nu.c.v[nu.i].t)+'</h3><p>'+nu.c.v[nu.i].m+' min</p><button class="btn btn-primary" type="button" id="cont-btn">Continue watching</button>'}
    h+='</div><div class="learn-card"><p class="eyebrow">Your playlists</p><div class="mypl">';
    ol.forEach(function(c){var w=wcount(c);h+='<div class="mypl-row"><div class="mypl-top"><b>'+esc(c.t)+'</b><span>'+w+' of '+c.v.length+' watched</span></div><div class="bar"><i style="width:'+Math.round(w/c.v.length*100)+'%"></i></div><div class="vdots">'+c.v.map(function(v,i){var cls=isW(c,i)?"done":(nu&&nu.c===c&&nu.i===i?"next":"");return '<button type="button" class="vdot '+cls+'" data-pid="'+c.id+'" data-i="'+i+'" title="'+esc(v.t)+(isW(c,i)?" · watched":" · not watched yet")+'">'+(isW(c,i)?"✓":(i+1))+'</button>'}).join("")+'</div></div>'});
    h+='</div></div></div><div class="learn-card mynotes"><p class="eyebrow">My notes · private to you</p>';
    h+=allNotes.length?'<ul>'+allNotes.slice(0,6).map(function(x){return '<li data-pid="'+x.c.id+'" data-i="'+x.i+'"><small>'+esc(x.c.t)+' · Video '+(x.i+1)+' · '+esc(x.n.at)+'</small><p>'+esc(x.n.t)+'</p></li>'}).join("")+'</ul>':'<p class="empty">Your notes will show here. Open any video and write a note while you watch.</p>';
    h+='</div></div>';
    LT.innerHTML=h;
    decorate(LT);
    var base=document.getElementById("jbase"),prog=document.getElementById("jprog"),L=base.getTotalLength();
    prog.style.strokeDasharray=L;prog.style.strokeDashoffset=L*(1-pct);
    var mk="";marks.forEach(function(m){var pt=base.getPointAtLength(L*(tot?m.start/tot:0));var dn=m.start/tot<=pct;mk+='<circle cx="'+pt.x+'" cy="'+pt.y+'" r="9" fill="'+(dn?"var(--btn)":"var(--bg)")+'" stroke="var(--btn)" stroke-width="3"/><text x="'+pt.x+'" y="'+(pt.y-20)+'" font-size="12.5" text-anchor="middle" fill="var(--ink)" font-family="Inter,sans-serif" font-weight="700">'+esc(m.c.t.split(":")[0].split(",")[0])+'</text>'});
    document.getElementById("jmarks").innerHTML=mk;
    var fp=base.getPointAtLength(L*pct);
    document.getElementById("jfig").innerHTML='<circle cx="'+fp.x+'" cy="'+fp.y+'" r="30" fill="var(--accent)" opacity=".25"/><circle cx="'+fp.x+'" cy="'+fp.y+'" r="21" fill="var(--bg)" stroke="var(--accent-ink)" stroke-width="2.5"/><g transform="translate('+fp.x+' '+(fp.y+1)+')">'+lip+'</g><text x="'+fp.x+'" y="'+(fp.y+46)+'" font-size="12" text-anchor="middle" fill="var(--accent-ink)" font-family="Inter,sans-serif" font-weight="700">You are here</text>';
    var cb=document.getElementById("cont-btn");if(cb)cb.addEventListener("click",function(){openModal(nu.c.id,nu.i)});
    [].forEach.call(LT.querySelectorAll("[data-pid]"),function(el){el.addEventListener("click",function(){openModal(el.dataset.pid,+el.dataset.i)})});
  }

  // Player modal
  var modal=document.getElementById("modal"),last=null,cur=null,curIdx=0,playT=null,pos=0;
  function openModal(id,idx){
    var c=C.find(function(x){return x.id===id});if(!c||!c.v.length)return;cur=c;
    curIdx=(idx!=null&&unlocked(c,idx))?idx:0;
    if(modal.hidden)last=document.activeElement;
    stopPlay();pos=0;renderModal();
    modal.hidden=false;document.body.style.overflow="hidden";document.getElementById("m-close").focus();
  }
  function renderModal(){
    var c=cur,i=curIdx,v=c.v[i],ok=unlocked(c,i);
    document.getElementById("m-fmt").textContent="Playlist · "+c.v.length+" videos · "+c.dur;
    document.getElementById("m-title").textContent=c.t;
    document.getElementById("m-desc").textContent=c.d;
    document.getElementById("m-player-title").textContent="Video "+(i+1)+" · "+v.t;
    document.getElementById("m-wm").textContent=USER?fullName(USER)+" · licensed to you":"Preview";
    document.getElementById("m-dur").textContent=mmss(v.m*60);
    document.getElementById("m-time").textContent=mmss(pos);
    document.getElementById("m-prog").style.width=(pos/(v.m*60)*100)+"%";
    setPhoto(document.querySelector(".player .ph"),c.img?"img/"+c.img:"",c.pos);
    mountVideo(document.querySelector("#modal .player"),ok&&v.src?v.src:"",function(t){pos=t;var sm=document.querySelector(".notes-actions small");if(sm)sm.textContent="Saved at "+mmss(pos)+" in the video"},function(){if(USER){setW(cur,curIdx,true);renderModal();renderLearning();render(curF)}});
    var mk=document.getElementById("m-mark");mk.hidden=!USER||!ok;mk.setAttribute("aria-pressed",String(isW(c,i)));mk.textContent=isW(c,i)?"✓ Watched":"Mark as watched";
    document.getElementById("m-msg").textContent="";
    var own=owns(c);
    document.getElementById("m-buy").hidden=own;document.getElementById("m-bundle").hidden=own;
    document.getElementById("m-buy").textContent="Unlock playlist · "+c.price;
    document.getElementById("m-access").innerHTML=own?'<span class="owned-note">'+(c.id==="free"?"Free for everyone":"This playlist is yours · 12 months access")+'</span>':"Video 1 is free. Unlock the playlist for 12 months access.";
    document.getElementById("m-lessons").innerHTML=c.v.map(function(x,k){var u=unlocked(c,k),w=USER&&isW(c,k);
      return '<li data-i="'+k+'" class="'+(k===i?"cur ":"")+(w?"done ":"")+(u?"":"locked")+'" tabindex="0"><span class="n">'+(w?"✓":(k+1))+'</span><span>'+esc(x.t)+'</span><em>'+x.m+' min '+(u?(own?"":"· Free"):lock)+'</em></li>'}).join("");
    [].forEach.call(document.querySelectorAll("#m-lessons li"),function(li){function go(){var k=+li.dataset.i;if(!unlocked(cur,k)){document.getElementById("m-msg").textContent="This video unlocks with the playlist.";return}curIdx=k;stopPlay();pos=0;renderModal()}li.addEventListener("click",go);li.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
    document.getElementById("m-play").disabled=!ok;
    renderNotes();
  }
  function renderNotes(){
    var box=document.getElementById("m-notes");
    if(!USER){box.innerHTML='<div class="notes-head"><b>My notes</b><span>'+lock+' Private to you</span></div><div class="notes-locked"><p class="empty">Sign in to take private notes on every video. They stay saved to your account.</p><button class="btn btn-ghost" type="button" id="n-signin">Sign in to take notes</button></div>';
      document.getElementById("n-signin").addEventListener("click",function(){var c=cur,i=curIdx;openAuth(function(){openModal(c.id,i)})});return}
    var key=cur.id+":"+curIdx,list=N()[key]||[];
    box.innerHTML='<div class="notes-head"><b>My notes</b><span>'+lock+' Private, only you can see these</span></div><label for="n-text" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Note for this video</label><textarea id="n-text" placeholder="Write a note for this video..."></textarea><div class="notes-actions"><small>Saved at '+mmss(pos)+' in the video</small><button class="btn btn-primary" type="button" id="n-save">Save note</button></div><ul class="note-list">'+list.map(function(n,k){return '<li><span class="ts">'+esc(n.at)+'</span><p>'+esc(n.t)+'</p><button type="button" data-k="'+k+'" aria-label="Delete note">×</button></li>'}).join("")+'</ul>';
    document.getElementById("n-save").addEventListener("click",function(){var ta=document.getElementById("n-text"),t=ta.value.trim();if(!t){ta.focus();return}BTB.notes.add(cur.id,curIdx,t,mmss(pos));renderNotes();renderLearning()});
    [].forEach.call(box.querySelectorAll("[data-k]"),function(b){b.addEventListener("click",function(){BTB.notes.remove(cur.id,curIdx,+b.dataset.k);renderNotes();renderLearning()})});
  }
  // Real video: when a lesson has a video link it plays instead of the placeholder.
  function videoNode(src){
    var embed=/youtube\.com|youtu\.be|vimeo\.com|mediadelivery\.net|cloudflarestream\.com|videodelivery\.net/.test(src),el;
    if(embed){
      var u=src;var y=src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);if(y)u="https://www.youtube-nocookie.com/embed/"+y[1]+"?rel=0&modestbranding=1";
      var vm=src.match(/vimeo\.com\/(\d+)/);if(vm)u="https://player.vimeo.com/video/"+vm[1];
      el=document.createElement("iframe");el.src=u;el.allow="autoplay; fullscreen; picture-in-picture; encrypted-media";el.allowFullscreen=true;el.title="Video lesson";
    }else{
      el=document.createElement("video");el.src=src;el.controls=true;el.playsInline=true;el.preload="metadata";
      el.setAttribute("controlsList","nodownload noplaybackrate");el.disablePictureInPicture=true;el.addEventListener("contextmenu",function(e){e.preventDefault()});
    }
    el.className="vid";return el;
  }
  function mountVideo(box,src,onTime,onEnd,poster){
    var old=box.querySelector(".vid");if(old)old.remove();box.classList.toggle("has-vid",!!src);if(!src)return null;
    var el=videoNode(src);if(poster&&el.tagName==="VIDEO")el.poster=poster;box.appendChild(el);
    if(el.tagName==="VIDEO"){el.addEventListener("timeupdate",function(){onTime&&onTime(el.currentTime)});el.addEventListener("ended",function(){onEnd&&onEnd()})}
    return el;
  }
  function stopPlay(){if(playT){clearInterval(playT);playT=null}var ic=document.getElementById("m-play-ico");if(ic)ic.setAttribute("d","M22 18l14 9-14 9z")}
  document.getElementById("m-play").addEventListener("click",function(){
    if(playT){stopPlay();return}
    var v=cur.v[curIdx],len=v.m*60;if(pos>=len)pos=0;
    document.getElementById("m-play-ico").setAttribute("d","M20 18h5v18h-5zM29 18h5v18h-5z");
    playT=setInterval(function(){pos=Math.min(len,pos+len/90);document.getElementById("m-time").textContent=mmss(pos);document.getElementById("m-prog").style.width=(pos/len*100)+"%";
      var sm=document.querySelector(".notes-actions small");if(sm)sm.textContent="Saved at "+mmss(pos)+" in the video";
      if(pos>=len){stopPlay();if(USER){setW(cur,curIdx,true);renderModal();renderLearning();render(curF)}}},100);
  });
  document.getElementById("m-mark").addEventListener("click",function(){setW(cur,curIdx,!isW(cur,curIdx));renderModal();renderLearning();render(curF)});
  function closeModal(){stopPlay();modal.hidden=true;document.body.style.overflow="";if(last)last.focus()}
  document.getElementById("m-close").addEventListener("click",closeModal);
  modal.addEventListener("click",function(e){if(e.target===modal)closeModal()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){if(!auth.hidden)closeAuth();else if(!modal.hidden)closeModal()}});
  document.getElementById("m-bundle").addEventListener("click",closeModal);
  document.getElementById("m-buy").addEventListener("click",function(){document.getElementById("m-msg").textContent="Demo only. Checkout will connect here."});
  document.querySelectorAll("[data-open]").forEach(function(b){b.addEventListener("click",function(){openModal(b.dataset.open)})});

  // ===== Learning app: separate page at #learn =====
  var appEl=document.getElementById("app"),appMain=document.getElementById("app-main"),apF="all",apPos=0,apT=null;
  var CATS=[["all","All"],["free","Free"],["brand","Brand building"],["content","Content"],["ai","AI"],["makeup","Makeup"]];
  function catOf(c){return c.id==="free"?"free":c.p}
  function goApp(id,i){location.hash=id?("#learn/"+id+"/"+(i||0)):"#learn"}
  function needLogin(id,i){if(USER){goApp(id,i);return}openAuth(function(){goApp(id,i)})}
  function playIco(on){return on?'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z" fill="currentColor"/></svg>'}
  function apStop(){if(apT){clearInterval(apT);apT=null}}
  function route(){
    var h=location.hash||"";
    if(h.indexOf("#learn")!==0){apStop();apAIback();if(!appEl.hidden){appEl.hidden=true;document.body.classList.remove("app-mode")}return}
    if(!USER){location.hash="";openAuth(function(){location.hash=h});return}
    appEl.hidden=false;document.body.classList.add("app-mode");
    var u=document.getElementById("app-user");
    u.innerHTML='<span class="av">'+esc(initials(USER))+'</span><b>'+esc(fullName(USER))+'</b><button type="button" id="ap-out">Sign out</button>';
    document.getElementById("ap-out").onclick=function(){USER=null;BTB.auth.signOut();location.hash="";refreshAll()};
    var parts=h.split("/");apStop();apPos=0;apAIback();
    if(parts[1]==="ai"){apAI(parts[2]);window.scrollTo(0,0);return}
    if(parts[1]){var c=C.find(function(x){return x.id===parts[1]});if(c&&c.v.length){apPlaylist(c,+parts[2]||0);window.scrollTo(0,0);return}}
    apDash();window.scrollTo(0,0);
  }
  var aiSec=document.getElementById("ai"),aiHome=document.createComment("ai-home");aiSec.parentNode.insertBefore(aiHome,aiSec);
  function apAIback(){if(aiSec.parentNode!==aiHome.parentNode){aiHome.parentNode.insertBefore(aiSec,aiHome.nextSibling)}aiSec.classList.remove("in-app")}
  function apTabs(cur){return '<div class="ap-nav"><a href="#learn" aria-current="'+(cur==="learn")+'">My learning</a><a href="#learn/ai" aria-current="'+(cur==="ai")+'">AI tools <i>Free</i></a></div>'}
  function apAI(tool){appMain.innerHTML=apTabs("ai");aiSec.classList.add("in-app");appMain.appendChild(aiSec);if(tool&&window.btbAiTab)window.btbAiTab(tool)}
  function aiCards(){return '<div class="ap-ai"><div class="ap-ai-h"><p class="ap-eb">Your AI tools</p><a href="#learn/ai">Open all →</a></div><div class="ap-ai-g">'+[["tone","Shade &amp; undertone finder","Find my shade"],["edit","Hook generator","Write my hooks"],["neg","Brand negotiation practice","Start practising"],["score","BRUSH score quiz","Get my score"]].map(function(t){return '<a class="ap-ai-c" href="'+(t[0]==="score"?"#learn/ai":"#learn/ai/"+t[0])+'" data-t="'+t[0]+'"><b>'+t[1]+'</b><span>'+t[2]+' →</span></a>'}).join("")+'</div></div>'}
  function ring(p){var r=30,L=2*Math.PI*r;return '<svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="'+r+'" fill="none" stroke="#EEE7DC" stroke-width="8"/><circle cx="38" cy="38" r="'+r+'" fill="none" stroke="#A3121C" stroke-width="8" stroke-linecap="round" stroke-dasharray="'+L+'" stroke-dashoffset="'+(L*(1-p))+'" transform="rotate(-90 38 38)"/></svg>'}
  function apDash(){
    var ol=ownedList(),tot=0,done=0,mins=0;ol.forEach(function(c){tot+=c.v.length;done+=wcount(c);c.v.forEach(function(v,i){if(isW(c,i))mins+=v.m})});
    var notes=N(),nn=0;Object.keys(notes).forEach(function(k){nn+=(notes[k]||[]).length});
    var nu=nextUp(),pct=tot?done/tot:0;
    var h=apTabs("learn")+'<p class="ap-eb">My learning</p><h1 class="ap-h1">Welcome back, <em>'+esc(USER.first)+'</em></h1>';
    h+='<div class="ap-stats"><div class="ap-tile ap-ring">'+ring(pct)+'<div><b>'+Math.round(pct*100)+'%</b><span>Overall progress</span></div></div><div class="ap-tile"><b>'+done+'<small style="font-size:18px;color:#9a948c">/'+tot+'</small></b><span>Videos watched</span></div><div class="ap-tile"><b>'+fmtDur(mins)+'</b><span>Time learning</span></div><div class="ap-tile"><b>'+nn+'</b><span>My notes</span></div></div>';
    h+=aiCards();
    h+='<div class="ap-journey" id="ap-journey"></div>';
    h+='<div class="ap-row">';
    if(nu){h+='<div class="ap-cont"><div class="im">'+(nu.c.img?'<img src="img/'+nu.c.img+'" alt="" style="object-position:'+nu.c.pos+'">':'')+'<i>'+playIco(false).replace('<svg','<svg style="color:#F6F1EA;filter:drop-shadow(0 4px 12px rgba(0,0,0,.5))"')+'</i></div><div class="tx"><small>Continue watching</small><h3>'+esc(nu.c.v[nu.i].t)+'</h3><p>'+esc(nu.c.t)+' · Video '+(nu.i+1)+' of '+nu.c.v.length+' · '+nu.c.v[nu.i].m+' min</p><button type="button" data-go="'+nu.c.id+'" data-i="'+nu.i+'">Resume</button></div></div>'}
    h+='<div class="ap-cats"><h4>Progress by category</h4>';
    CATS.slice(1).forEach(function(k){var cs=ol.filter(function(c){return catOf(c)===k[0]});if(!cs.length)return;var t=0,d=0;cs.forEach(function(c){t+=c.v.length;d+=wcount(c)});h+='<div class="ap-bar"><div>'+k[1]+'<span>'+d+' of '+t+'</span></div><i><em style="width:'+Math.round(d/t*100)+'%"></em></i></div>'});
    h+='</div></div>';
    h+='<div class="ap-lib"><p class="ap-eb">Library</p><h2 class="ap-h2" style="margin-top:8px">All playlists</h2><div class="ap-tabs">'+CATS.map(function(k){return '<button type="button" data-cat="'+k[0]+'" aria-pressed="'+(apF===k[0])+'">'+k[1]+'</button>'}).join("")+'</div><div class="grid" id="ap-grid"></div></div>';
    appMain.innerHTML=h;
    renderLearning(document.getElementById("ap-journey"));
    apGrid();
    [].forEach.call(appMain.querySelectorAll('.ap-ai-c[data-t="score"]'),function(a){a.addEventListener('click',function(){setTimeout(function(){var o=document.getElementById('bq-open');if(o)o.click()},60)})});
    [].forEach.call(appMain.querySelectorAll("[data-cat]"),function(b){b.onclick=function(){apF=b.dataset.cat;[].forEach.call(appMain.querySelectorAll("[data-cat]"),function(x){x.setAttribute("aria-pressed",String(x===b))});apGrid()}});
    [].forEach.call(appMain.querySelectorAll("[data-go]"),function(b){b.onclick=function(){goApp(b.dataset.go,+b.dataset.i)}});
  }
  function apGrid(){
    var g=document.getElementById("ap-grid");
    var list=C.filter(function(c){return apF==="all"||catOf(c)===apF});
    list.sort(function(a,b){return ((owns(b)?2:0)+(b.s==="soon"?-1:0))-((owns(a)?2:0)+(a.s==="soon"?-1:0))});
    render(apF,g,list,function(id){goApp(id,0)});
  }
  function apPlaylist(c,i){
    if(!unlocked(c,i))i=0;
    var v=c.v[i],o=owns(c),ok=unlocked(c,i),w=wcount(c),notes=N();
    var h='<button class="pv-back" type="button" id="pv-back">← All playlists</button><div class="pv"><div>';
    h+='<div class="pv-player">'+(c.img?'<img src="img/'+c.img+'" alt="" style="object-position:'+c.pos+'">':'')+'<span class="wm">'+esc(fullName(USER))+' · licensed to you</span><div class="c"><button type="button" id="pv-play" aria-label="Play">'+playIco(false)+'</button><b>Video '+(i+1)+' · '+esc(v.t)+'</b></div><div class="bar"><span id="pv-t">00:00</span><i><em id="pv-p"></em></i><span>'+mmss(v.m*60)+'</span></div></div>';
    h+='<div class="pv-head"><div><small>'+esc(c.t)+' · Video '+(i+1)+' of '+c.v.length+'</small><h2>'+esc(v.t)+'</h2></div><button class="pv-mark" type="button" id="pv-mark" aria-pressed="'+isW(c,i)+'">'+(isW(c,i)?'✓ Watched':'Mark as watched')+'</button></div>';
    var list=notes[c.id+":"+i]||[];
    h+='<div class="pv-notes"><div class="hd"><b>My notes</b><span>'+lock+' Only you can see these</span></div><textarea id="pv-ta" placeholder="Write a note for this video…"></textarea><div class="act"><small id="pv-at">Saved at 00:00 in the video</small><button type="button" id="pv-save">Save note</button></div>'+(list.length?'<ul>'+list.map(function(n,k){return '<li><time>'+esc(n.at)+'</time><p>'+esc(n.t)+'</p><button type="button" data-del="'+k+'" aria-label="Delete note">×</button></li>'}).join("")+'</ul>':'')+'</div>';
    h+='</div><aside class="pv-side"><div class="hd"><b>'+esc(c.t)+'</b><span>'+c.v.length+' videos · '+c.dur+(o?' · '+w+' watched':'')+'</span>'+(o?'<i><em style="width:'+Math.round(w/c.v.length*100)+'%"></em></i>':'')+'</div><ul class="pv-list">';
    h+=c.v.map(function(x,k){var u=unlocked(c,k),d=isW(c,k),nc=(notes[c.id+":"+k]||[]).length;return '<li data-k="'+k+'" class="'+(k===i?'cur ':'')+(d?'done ':'')+(u?'':'locked')+'"><span class="n">'+(d?'✓':k+1)+'</span><span class="t">'+esc(x.t)+'<small>'+x.m+' min'+(u?'':' · Locked')+'</small></span>'+(nc?'<span class="nt">'+nc+' note'+(nc>1?'s':'')+'</span>':'')+(u?'':lock)+'</li>'}).join("");
    h+='</ul>'+(o?'':'<div class="pv-buy"><button type="button" id="pv-buy">Unlock playlist · '+c.price+'</button><small id="pv-msg">12 months access · or get the full academy</small></div>')+'</aside></div>';
    appMain.innerHTML=h;
    mountVideo(appMain.querySelector(".pv-player"),ok&&v.src?v.src:"",function(t){apPos=t;var a=document.getElementById("pv-at");if(a)a.textContent="Saved at "+mmss(t)+" in the video"},function(){if(!isW(c,i)){setW(c,i,true);render(curF);var m=document.getElementById("pv-mark");if(m){m.setAttribute("aria-pressed","true");m.textContent="✓ Watched"}}},c.img?"img/"+c.img:"");
    document.getElementById("pv-back").onclick=function(){goApp()};
    [].forEach.call(appMain.querySelectorAll(".pv-list li"),function(li){li.onclick=function(){var k=+li.dataset.k;if(!unlocked(c,k)){var m=document.getElementById("pv-msg");if(m)m.textContent="This video unlocks with the playlist.";return}goApp(c.id,k)}});
    var len=v.m*60;
    document.getElementById("pv-play").onclick=function(){var b=this;if(apT){apStop();b.innerHTML=playIco(false);return}if(apPos>=len)apPos=0;b.innerHTML=playIco(true);
      apT=setInterval(function(){apPos=Math.min(len,apPos+len/90);document.getElementById("pv-t").textContent=mmss(apPos);document.getElementById("pv-p").style.width=(apPos/len*100)+"%";document.getElementById("pv-at").textContent="Saved at "+mmss(apPos)+" in the video";
        if(apPos>=len){apStop();setW(c,i,true);apPlaylist(c,i);render(curF)}},100)};
    document.getElementById("pv-mark").onclick=function(){setW(c,i,!isW(c,i));var p=apPos;apPlaylist(c,i);apPos=p;render(curF)};
    document.getElementById("pv-save").onclick=function(){var ta=document.getElementById("pv-ta"),t=ta.value.trim();if(!t){ta.focus();return}BTB.notes.add(c.id,i,t,mmss(apPos));apStop();apPlaylist(c,i)};
    [].forEach.call(appMain.querySelectorAll("[data-del]"),function(b){b.onclick=function(){BTB.notes.remove(c.id,i,+b.dataset.del);apPlaylist(c,i)}});
    var bb=document.getElementById("pv-buy");if(bb)bb.onclick=function(){document.getElementById("pv-msg").textContent="Demo only. Checkout will connect here."};
  }
  document.getElementById("app-home").onclick=function(){location.hash="";setTimeout(function(){var el=document.getElementById("classes");if(el)el.scrollIntoView()},30)};
  window.addEventListener("hashchange",route);
  (function(){var shown=["brand","content","ai"].map(function(k){return C.find(function(c){return c.p===k&&c.s!=="soon"&&c.id!=="free"})});
    var rest=C.filter(function(c){return c.id!=="free"&&c.v.length&&shown.indexOf(c)<0});
    document.getElementById("sa-n").textContent="+"+rest.length+" more playlists";
    var pics=rest.filter(function(c){return c.img}).concat(rest.filter(function(c){return !c.img}));
    render("all",document.getElementById("more-grid"),pics.slice(0,3),function(){});})();
  document.getElementById("sa-btn").onclick=function(){if(USER){location.hash="#learn"}else{openAuth(function(){location.hash="#learn"})}};
  // landing free block
  (function(){var f=C.find(function(x){return x.id==="free"});document.getElementById("fh-list").innerHTML=f.v.map(function(x,k){return '<li><i>'+(k+1)+'</i>'+esc(x.t)+'<span>'+x.m+' min</span></li>'}).join("");
    document.getElementById("fh-go").onclick=function(){needLogin("free",0)};})();
  // everything that used to open the popup now opens the learning page
  openModal=function(id,idx){needLogin(id,idx||0)};
  window.btbOpenPL=openModal;window.btbNeedLogin=function(cb){if(USER){cb&&cb()}else openAuth(cb)};
  function refreshAll(){renderTopbar();renderLearning();render(curF);if(!modal.hidden)renderModal()}
  refreshAll();
  route();

  // ===== AI Studio =====
  {
    function getS(){return BTB.ai.model()}
    var PAL={
      warm:{name:"Warm",orb:"radial-gradient(circle at 35% 30%,#f7d2b4,#c98a5c)",why:"Golden, peachy or yellow tones show through your skin.",blush:[["Peach","#F4A483"],["Apricot","#E8916B"],["Warm coral","#E2725B"]],lips:[["Caramel nude","#B5715A"],["Brick rose","#B4574A"],["Terracotta","#C0603F"]],eyes:[["Bronze","#A0673A"],["Copper","#B5651D"],["Warm taupe","#8C6A55"]],jewel:"Gold",easy:"Icy pinks and grey taupes can look flat on you.",tips:["Mix a dot of orange or coral lipstick into your blush for a warm flush.","Use your bronzer as an eyeshadow transition shade.","Warm up a cool lipstick by layering a peachy gloss on top."]},
      cool:{name:"Cool",orb:"radial-gradient(circle at 35% 30%,#f6d3dc,#b9768c)",why:"Pink, red or bluish tones show through your skin.",blush:[["Rose","#E58C9C"],["Berry","#C2577A"],["Cool pink","#EBA2B5"]],lips:[["Mauve","#A8657A"],["Berry","#8E3B5B"],["Blue red","#B0203A"]],eyes:[["Plum","#6E3A5E"],["Cool taupe","#8A7F80"],["Silver","#B9B6C2"]],jewel:"Silver",easy:"Orange corals and very yellow golds can fight your skin.",tips:["Tap a berry lipstick on cheeks as a cream blush.","Use a cool taupe matte to soften a warm palette.","Pick lip liners with a hint of mauve, not orange."]},
      neutral:{name:"Neutral",orb:"radial-gradient(circle at 35% 30%,#f5d6c8,#c08a7c)",why:"You show a balance of warm and cool, so most shades work.",blush:[["Soft rose","#DE8F8F"],["Dusty pink","#D49A9A"],["Peachy pink","#EDA08A"]],lips:[["Rosewood","#9E5A5A"],["Pink nude","#C98B84"],["Classic red","#B5262E"]],eyes:[["Champagne","#D8C3A5"],["Mauve brown","#8A6A6A"],["Soft bronze","#A97B55"]],jewel:"Gold and silver",easy:"Only the most extreme neons and very icy shades.",tips:["You can borrow from both palettes, so mix warm and cool in one look.","Rosewood and dusty pinks are your everyday safe bet.","Match blush and lip in the same family for a polished finish."]},
      olive:{name:"Olive",orb:"radial-gradient(circle at 35% 30%,#e8d2a8,#9c8455)",why:"A soft green or grey cast sits under warm or neutral tones.",blush:[["Terracotta pink","#C9705E"],["Warm mauve","#B3726E"],["Dusty coral","#D98972"]],lips:[["Brown nude","#9A6450"],["Deep rose","#9C4A57"],["Spiced red","#9E2B25"]],eyes:[["Olive gold","#9A8A4A"],["Khaki bronze","#8B7650"],["Plum brown","#6A4550"]],jewel:"Gold and rose gold",easy:"Very pale pink nudes and ashy beiges can look grey.",tips:["Choose foundations with a slight golden or olive base, not pink.","A deep rose blush brings life to olive skin.","Plum brown liner makes green and olive eyeshadows glow."]}
    };
    var QZ=[
      {q:"The veins on your inner wrist look…",a:[["Green","warm"],["Blue or purple","cool"],["A mix","neutral"]]},
      {q:"Which jewellery makes your skin glow?",a:[["Gold","warm"],["Silver","cool"],["Both","neutral"]]},
      {q:"In the sun you usually…",a:[["Tan easily","warm"],["Burn first","cool"],["Burn, then tan","neutral"]]},
      {q:"Some foundations make you look a bit grey or green",a:[["Yes, often","olive"],["Not really","none"]]}
    ];
    var toneMode="photo",toneFile=null,quizAns=[];
    var tPhoto=document.getElementById("tone-photo"),tQuiz=document.getElementById("tone-quiz"),tGo=document.getElementById("tone-go"),tRes=document.getElementById("tone-res"),tNote=document.getElementById("tone-note");
    var mP=document.getElementById("tone-mode-photo"),mQ=document.getElementById("tone-mode-quiz");
    tQuiz.innerHTML=QZ.map(function(x,k){return '<div class="q"><b>'+(k+1)+'. '+esc(x.q)+'</b><div class="opts">'+x.a.map(function(o,m){return '<button type="button" data-k="'+k+'" data-m="'+m+'" aria-pressed="false">'+esc(o[0])+'</button>'}).join("")+'</div></div>'}).join("");
    [].forEach.call(tQuiz.querySelectorAll("button"),function(b){b.addEventListener("click",function(){var k=+b.dataset.k;quizAns[k]=QZ[k].a[+b.dataset.m][1];[].forEach.call(tQuiz.querySelectorAll('button[data-k="'+k+'"]'),function(x){x.setAttribute("aria-pressed",String(x===b))});syncGo()})});
    function setMode(m){toneMode=m;mP.setAttribute("aria-pressed",String(m==="photo"));mQ.setAttribute("aria-pressed",String(m==="quiz"));tPhoto.hidden=m!=="photo";tQuiz.hidden=m!=="quiz";tNote.hidden=m!=="photo";syncGo()}
    function syncGo(){var n=quizAns.filter(Boolean).length;tGo.disabled=toneMode==="photo"?!toneFile:n<QZ.length;var h=document.getElementById("tone-hint"),s2=document.getElementById("tone-step2");if(s2)s2.textContent=toneMode==="photo"?"Add your selfie":"Tap your answers";if(h)h.textContent=!tGo.disabled?"":(toneMode==="photo"?"Add a selfie first":"Answer all 4 ("+n+" of 4 done)")}
    mP.addEventListener("click",function(){setMode("photo")});mQ.addEventListener("click",function(){setMode("quiz")});
    document.getElementById("tone-file").addEventListener("change",function(e){var f=e.target.files&&e.target.files[0];if(!f||!/^image\//.test(f.type))return;toneFile=f;var d=document.getElementById("tone-drop");d.classList.add("has");var inner=document.getElementById("tone-drop-inner");inner.innerHTML="";var im=new Image();im.alt="Your photo";im.src=URL.createObjectURL(f);inner.appendChild(im);syncGo()});
    function hexOk(h){return /^#[0-9a-fA-F]{6}$/.test(h||"")}
    function chipList(arr){return '<div class="chips">'+arr.filter(function(x){return x&&hexOk(x[1])}).map(function(x){return '<span class="sw-chip"><i style="background:'+x[1]+'"></i>'+esc(x[0])+'</span>'}).join("")+'</div>'}
    function showTone(key,extra){
      var P=PAL[key]||PAL.neutral,e=extra||{};
      var blush=e.blush||P.blush,lips=e.lips||P.lips,eyes=e.eyes||P.eyes,tips=(e.tips&&e.tips.length?e.tips:P.tips);
      tRes.hidden=false;
      tRes.innerHTML='<div class="res-top"><span class="orb" style="background:'+P.orb+'"></span><div><small>Your undertone</small><h4>'+esc(P.name)+'</h4></div></div><p>'+esc(e.why||P.why)+'</p>'+
        '<div class="shades"><div class="shade-row"><span>Blush</span>'+chipList(blush)+'</div><div class="shade-row"><span>Lips</span>'+chipList(lips)+'</div><div class="shade-row"><span>Eyes</span>'+chipList(eyes)+'</div><div class="shade-row"><span>Jewellery</span><div class="chips"><span class="sw-chip"><i style="background:'+(/silver/i.test(P.jewel)&&!/gold/i.test(P.jewel)?"linear-gradient(135deg,#eee,#9a9aa6)":"linear-gradient(135deg,#f6e3a1,#b8872e)")+'"></i>'+esc(P.jewel)+'</span></div></div></div>'+
        '<div><h5 style="font:700 12px var(--f-body);letter-spacing:.1em;text-transform:uppercase;color:var(--accent-ink);margin:0 0 8px">Use what you already own</h5><ul class="tips">'+tips.slice(0,3).map(function(t){return "<li>"+esc(t)+"</li>"}).join("")+'</ul></div>'+
        '<p><b style="color:var(--ink)">Go easy on:</b> '+esc(e.easy||P.easy)+'</p>'+(e.light?'<p class="ai-note">'+esc(e.light)+'</p>':'')+
        '<button class="btn btn-ghost" type="button" id="tone-again" style="align-self:flex-start">Try again</button>';
      document.getElementById("tone-again").addEventListener("click",function(){tRes.hidden=true;document.getElementById("tool-tone").scrollIntoView({behavior:"smooth",block:"start"})});
    }
    function quizResult(){var c={warm:0,cool:0,neutral:0};quizAns.slice(0,3).forEach(function(a){c[a]++});if(quizAns[3]==="olive")return "olive";var best="neutral",v=-1;["warm","cool","neutral"].forEach(function(k){if(c[k]>v){v=c[k];best=k}});return v<2?"neutral":best}
    function thinking(el,t){el.hidden=false;el.innerHTML='<p class="thinking"><i></i>'+esc(t)+'</p>'}
    tGo.addEventListener("click",function(){
      if(toneMode==="quiz"){showTone(quizResult());return}
      thinking(tRes,"Looking at your skin in this light…");tGo.disabled=true;
      getS().then(function(sample){
        if(!sample){setMode("quiz");tRes.innerHTML='<p>The photo reader is resting right now. Take the quiz instead, it takes 20 seconds.</p>';return}
        var prompt='You are a professional makeup artist helping someone choose makeup colours. Look at the face in the photo and judge only their skin undertone for makeup: warm, cool, neutral or olive. Judge from the skin, not the lighting, hair or clothes, and mention if the lighting makes it hard. Do not comment on attractiveness, age, weight, features or ethnicity. If there is no clear face, set "undertone" to "unclear". Reply with JSON only: {"undertone":"warm|cool|neutral|olive|unclear","why":"one short friendly sentence about what you saw","blush":[["shade name","#RRGGBB"],x3],"lips":[x3],"eyes":[x3],"easy":"shades to go easy on, one sentence","tips":["3 short tips that use makeup people usually already own, nothing to buy"],"light":"one short sentence about the photo lighting"}';
        return sample.json(prompt,{images:[toneFile],modelTier:"default"}).then(function(r){
          if(!r||!r.undertone||r.undertone==="unclear"||!PAL[r.undertone]){tRes.innerHTML='<p>I could not see your skin clearly. Try a front facing selfie in daylight without a filter, or take the quiz.</p>';return}
          showTone(r.undertone,{why:r.why,blush:r.blush,lips:r.lips,eyes:r.eyes,easy:r.easy,tips:r.tips,light:r.light});
        });
      }).catch(function(err){tRes.innerHTML='<p>'+(err&&err.code==="rate_limited"?"Lots of people are playing right now. Try again in a minute, or take the quiz.":"That did not work this time. Try again, or take the quiz.")+'</p>'}).then(function(){syncGo()});
    });
    setMode("photo");

    // Edit planner
    var eIn=document.getElementById("edit-in"),eRes=document.getElementById("edit-res"),eGo=document.getElementById("edit-go");
    function pickVal(id){var b=document.querySelector("#"+id+' button[aria-pressed="true"]');return b?b.textContent:""}
    ["edit-plat","edit-len"].forEach(function(id){[].forEach.call(document.querySelectorAll("#"+id+" button"),function(b){b.addEventListener("click",function(){[].forEach.call(document.querySelectorAll("#"+id+" button"),function(x){x.setAttribute("aria-pressed",String(x===b))})})})});
    var EX={hooks:["The bride asked for no makeup makeup. Here is what that really took.","3 steps that keep bridal makeup on until the last dance","Stop skipping this before foundation"],cuts:["0 to 3 sec: finished look close up, then hard cut to bare skin","Speed up skin prep to 4x and keep one line of voice","Cut the long talk in the middle, keep the one tip about setting spray","Hide the lighting change with a quick zoom transition","End on a slow turn to the light with the nude lip"],captions:["Bare skin","Prep is 80% of it","Thin layers only","Soft brown, no harsh lines","Lash glue: wait 30 sec","Bride ready"],steps:["Import the clip and split at every pause","Delete the middle talking section, keep your best tip","Set skin prep to 4x speed","Add a zoom transition where the light changes","Add the captions as text, one per shot","Pick a soft trending sound at low volume"],next:["Here is my transcript. Cut it to 30 seconds and keep only the best tips.","Write a caption for this post with 3 questions to get comments.","Turn this tutorial into 3 more short videos for this week."]};
    function copyBtn(t){return '<button class="copy" type="button" data-copy="'+esc(t)+'">Copy</button>'}
    function showPlan(r,isEx){
      eRes.innerHTML=(isEx?'<span class="ex-tag">Example plan</span>':'')+
        '<div><h5>Hooks for the first 2 seconds</h5><div class="hooks">'+(r.hooks||[]).slice(0,3).map(function(h){return '<div class="hook"><p>'+esc(h)+'</p>'+copyBtn(h)+'</div>'}).join("")+'</div></div>'+
        '<div><h5>Cut plan</h5><ol>'+(r.cuts||[]).slice(0,7).map(function(c){return "<li>"+esc(c)+"</li>"}).join("")+'</ol></div>'+
        '<div><h5>On-screen captions</h5><div class="capline">'+(r.captions||[]).slice(0,8).map(function(c){return "<span>"+esc(c)+"</span>"}).join("")+'</div></div>'+
        '<div><h5>Steps in CapCut or InShot</h5><ol>'+(r.steps||[]).slice(0,7).map(function(c){return "<li>"+esc(c)+"</li>"}).join("")+'</ol></div>'+
        '<div><h5>Ask Claude next</h5><div class="hooks">'+(r.next||[]).slice(0,3).map(function(h){return '<div class="hook"><p>'+esc(h)+'</p>'+copyBtn(h)+'</div>'}).join("")+'</div></div>'+
        '<button class="btn btn-ghost" type="button" id="edit-pl" style="align-self:flex-start">Watch the full playlist</button>';
      [].forEach.call(eRes.querySelectorAll("[data-copy]"),function(b){b.addEventListener("click",function(){var t=b.getAttribute("data-copy");try{navigator.clipboard.writeText(t).then(function(){b.textContent="Copied"},function(){b.textContent="Select to copy"})}catch(e){b.textContent="Select to copy"}})});
      document.getElementById("edit-pl").addEventListener("click",function(){openModal("claude-edit")});
    }
    var eHint=document.getElementById("edit-hint");
    function syncE(){var ok=!!eIn.value.trim();eGo.disabled=!ok;eHint.textContent=ok?"":"Pick what you filmed first"}
    eIn.addEventListener("input",function(){[].forEach.call(document.querySelectorAll("#edit-quick button"),function(x){x.setAttribute("aria-pressed","false")});syncE()});
    [].forEach.call(document.querySelectorAll("#edit-quick button"),function(b){b.setAttribute("aria-pressed","false");b.addEventListener("click",function(){[].forEach.call(document.querySelectorAll("#edit-quick button"),function(x){x.setAttribute("aria-pressed",String(x===b))});eIn.value=b.dataset.t;syncE()})});
    syncE();
    (function(){var T={tone:"tool-tone",edit:"tool-edit",neg:"tool-neg"};
      function sel(w){if(w==="score"){var o=document.getElementById("bq-open");if(o)o.click();return}Object.keys(T).forEach(function(k){document.getElementById("tab-"+k).setAttribute("aria-selected",String(k===w));document.getElementById(T[k]).hidden=k!==w})}
      ["tone","edit","neg","score"].forEach(function(k){document.getElementById("tab-"+k).addEventListener("click",function(){sel(k)})});
      window.btbAiTab=sel;})();
    eGo.addEventListener("click",function(){
      var txt=eIn.value.trim();if(!txt){eIn.focus();return}
      eGo.disabled=true;thinking(eRes,"Claude is planning your edit…");
      getS().then(function(sample){
        if(!sample){showPlan(EX,true);eRes.insertAdjacentHTML("afterbegin",'<p class="ai-note">Here is an example plan to get you started.</p>');return}
        var prompt='You help beauty and makeup creators edit short videos fast. Platform: '+pickVal("edit-plat")+'. Target length: '+pickVal("edit-len")+'. What they filmed:\n"""'+txt.slice(0,1500)+'"""\nReply with JSON only: {"hooks":[3 short spoken or on-screen hooks for the first 2 seconds],"cuts":[4 to 6 concrete cut instructions with rough timings],"captions":[4 to 7 very short on-screen caption lines],"steps":[4 to 6 simple steps to do this in CapCut or InShot],"next":[3 short prompts they can paste into Claude next to keep going]}. Plain friendly words, no emoji, no hashtags.';
        return sample.json(prompt,{modelTier:"default"}).then(function(r){if(!r||!r.hooks)throw {code:"bad"};showPlan(r,false)});
      }).catch(function(err){eRes.innerHTML='<p>'+(err&&err.code==="rate_limited"?"Claude is busy right now. Try again in a minute.":"That did not work this time. Try again.")+'</p>'}).then(function(){syncE()});
    });
  }

  // Hero sparkles
  (function(){var cv=document.getElementById("sparkles");if(!cv||!cv.getContext)return;var ctx=cv.getContext("2d"),P=[],w=0,h=0,dpr=1,still=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function size(){var r=cv.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);w=r.width;h=r.height;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
    function col(){var cs=getComputedStyle(document.documentElement);return [cs.getPropertyValue("--accent").trim(),cs.getPropertyValue("--metal").trim(),cs.getPropertyValue("--accent-ink").trim()]}
    function seed(){P=[];var n=Math.round(Math.min(70,w*h/22000));for(var k=0;k<n;k++)P.push({x:Math.random()*w,y:Math.random()*h,r:2+Math.random()*6,ph:Math.random()*6.28,sp:.4+Math.random()*.9,dy:.05+Math.random()*.18,c:k%3})}
    function star(x,y,r){ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.quadraticCurveTo(x,y,x,y+r);ctx.quadraticCurveTo(x,y,x-r,y);ctx.quadraticCurveTo(x,y,x,y-r);ctx.fill()}
    var C3=col(),t0=performance.now();
    function frame(t){var s=(t-t0)/1000;ctx.clearRect(0,0,w,h);C3=col();
      P.forEach(function(p){var a=.25+.55*(.5+.5*Math.sin(s*p.sp+p.ph));if(!still){p.y-=p.dy;if(p.y<-10){p.y=h+10;p.x=Math.random()*w}}ctx.globalAlpha=a;ctx.fillStyle=C3[p.c]||"#d9a7ae";star(p.x,p.y,p.r*(.8+.2*Math.sin(s*p.sp*1.3+p.ph)))});
      ctx.globalAlpha=1;if(!still)requestAnimationFrame(frame)}
    size();seed();requestAnimationFrame(frame);window.addEventListener("resize",function(){size();seed();if(still)requestAnimationFrame(frame)});
  })();

  document.querySelectorAll("[data-checkout]").forEach(function(b){b.addEventListener("click",function(){
    var t=b.textContent;b.textContent="Demo: checkout goes here";setTimeout(function(){b.textContent=t},2200)})});

  // Waitlist
  document.getElementById("waitlist").addEventListener("submit",function(e){
    e.preventDefault();var v=document.getElementById("wl-email").value.trim(),m=document.getElementById("wl-msg");
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){m.textContent="Please enter a valid email address.";return}
    var btn=this.querySelector("button");btn.disabled=true;m.textContent="Sending…";
    BTB.waitlist.join(v).then(function(ok){btn.disabled=false;
      if(ok){m.textContent="You're on the list. Welcome to Beyond the Brush 🤍";document.getElementById("wl-email").value=""}
      else{m.textContent="Something went wrong. Please try again, or message @arafinartistry on Instagram."}});
  });
})();

(function(){
  var m=document.getElementById("nav-menu"),l=document.getElementById("nav-links");
  if(m)m.addEventListener("click",function(e){e.stopPropagation();var o=l.classList.toggle("open");m.setAttribute("aria-expanded",String(o))});
  [].forEach.call(l.querySelectorAll("a"),function(a){a.addEventListener("click",function(event){l.classList.remove("open");m.setAttribute("aria-expanded","false");if(a.id==="nav-signin"){var t=document.getElementById("tb-signin");if(t){event.preventDefault();t.click()}return}var at=a.getAttribute("data-ai");if(at&&window.btbAiTab)window.btbAiTab(at);var f=a.getAttribute("data-goto-filter");if(f){var b=document.getElementById("f-"+f);if(b)b.click()}})});
})();

(function(){
  var P=[
    {k:"B",n:"Brand",pl:"present",plT:"Presenting Yourself",tip:"Get clear on your story and signature look, so people know it is you before they see your name."},
    {k:"R",n:"Rates",pl:"clients",plT:"Finding Clients & Pricing",tip:"Build packages you are proud of, and decide in advance which collabs are worth doing for free."},
    {k:"U",n:"Uploads",pl:"content",plT:"Creating Content",tip:"Set up a simple weekly content rhythm that fits around your bookings, starting with strong first seconds."},
    {k:"S",n:"Sales",pl:"brand-deals",plT:"Brand Deals & Working with Brands",tip:"Make it easy to book you from your profile, and start pitching brands with a short, confident message."},
    {k:"H",n:"Hours back",pl:"claude-edit",plT:"Edit Your Videos with Claude",tip:"Let AI and simple systems take the editing, captions and admin, so you get your evenings back."}
  ];
  var Q=[
    [0,"If someone sees your page, can they tell in a few seconds what makes your makeup different?"],
    [0,"Do you have one signature look or style people book you for?"],
    [1,"Do you have set prices or packages you share with confidence?"],
    [1,"Do you know when a free or gifted collab is worth it, and when to charge?"],
    [2,"Do you post at least 3 times a week, even on busy booking weeks?"],
    [2,"Do your videos hook people in the first 2 seconds?"],
    [3,"Do most of your bookings come from your content and profile?"],
    [3,"Have you pitched a brand or agency in the last 3 months?"],
    [4,"Do you use AI or templates for editing, captions or replies?"],
    [4,"Do you earn from anything other than booking your own hands?"]
  ];
  var A=[["Yes, already",2],["Sometimes",1],["Not yet",0]];
  var m=document.getElementById("bq"),body=document.getElementById("bq-body"),ans=[],i=0;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function open(){ans=[];i=0;start();m.hidden=false;document.body.style.overflow="hidden"}
  function close(){m.hidden=true;document.body.style.overflow=""}
  function start(){
    body.innerHTML='<p class="bq-eb">Free quiz · 2 minutes</p><h3 id="bq-title">Your <em>BRUSH</em> score</h3><p class="bq-p">10 quick questions, two for each pillar of the BRUSH Method. You get a score out of 100, your strongest and weakest pillar, and which playlist to start with. No email needed.</p><div class="bq-acts"><button class="bq-red" type="button" id="bq-go">Start the quiz</button></div>';
    document.getElementById("bq-go").addEventListener("click",function(){ask()});
  }
  function ask(){
    var q=Q[i],p=P[q[0]];
    body.innerHTML='<div class="bq-prog">'+Q.map(function(_,k){return '<i class="'+(k<=i?"on":"")+'"></i>'}).join("")+'</div>'+
      '<div class="bq-pillar"><b>'+p.k+'</b><span>'+esc(p.n)+' · '+(i+1)+' of '+Q.length+'</span></div>'+
      '<p class="bq-q" id="bq-title">'+esc(q[1])+'</p><div class="bq-ans">'+A.map(function(a,k){return '<button type="button" data-v="'+a[1]+'">'+a[0]+'</button>'}).join("")+'</div>'+
      (i>0?'<button class="bq-back" type="button" id="bq-back">Back</button>':'');
    [].forEach.call(body.querySelectorAll(".bq-ans button"),function(b){b.addEventListener("click",function(){ans[i]=+b.dataset.v;i++;if(i<Q.length)ask();else result()})});
    var bk=document.getElementById("bq-back");if(bk)bk.addEventListener("click",function(){i--;ask()});
    var f=body.querySelector(".bq-ans button");if(f)f.focus({preventScroll:true});
  }
  function result(){
    var ps=P.map(function(_,k){var t=0;Q.forEach(function(q,j){if(q[0]===k)t+=ans[j]||0});return t*5});
    var total=ps.reduce(function(a,b){return a+b},0);
    var lo=0,hi=0;ps.forEach(function(v,k){if(v<ps[lo])lo=k;if(v>ps[hi])hi=k});
    var msg=total>=80?"You are running a real beauty business. Time to scale it.":total>=50?"Strong foundations. One or two pillars are holding you back.":"Great talent, and lots of room to grow the business side.";
    body.innerHTML='<p class="bq-eb">Your result</p><h3 id="bq-title">Your <em>BRUSH</em> score</h3>'+
      '<div class="bq-score"><b>'+total+'</b><span>out of 100</span></div><p class="bq-p">'+msg+'</p>'+
      '<div class="bq-bars">'+P.map(function(p,k){return '<div class="bq-bar'+(k===lo?" low":"")+'"><b>'+p.k+'</b><div class="tr" title="'+esc(p.n)+'"><i style="width:'+Math.max(4,ps[k]*5)+'%"></i></div><small>'+ps[k]+'/20</small></div>'}).join("")+'</div>'+
      '<div class="bq-focus"><p class="k">Start with '+esc(P[lo].n)+'</p><h4>'+esc(P[lo].plT)+'</h4><p>'+esc(P[lo].tip)+'</p><div class="bq-acts"><button class="bq-red" type="button" id="bq-pl">Open the playlist</button><button class="bq-ghost" type="button" id="bq-again">Retake the quiz</button></div></div>'+
      '<p class="bq-p" style="font-size:13.5px">Your strongest pillar: <b>'+esc(P[hi].n)+'</b>.</p><div class="bq-plan" id="bq-plan"><button class="bq-ghost" type="button" id="bq-7">Get my 7 day AI plan</button></div>';
    document.getElementById("bq-pl").addEventListener("click",function(){close();if(window.btbOpenPL)window.btbOpenPL(P[lo].pl)});
    document.getElementById("bq-again").addEventListener("click",function(){ans=[];i=0;ask()});
    document.getElementById("bq-7").addEventListener("click",function(){var box=document.getElementById("bq-plan");box.innerHTML='<p class="bq-p">Writing your plan…</p>';
      var low=P[lo].n,base={"Brand":["Write your one line: who you do makeup for and what makes it yours","Pick 3 brand colours and fonts","Rewrite your Instagram bio with that line","Choose 6 portfolio shots that show your signature","Make 3 highlight covers in your colours","Post a Reel telling your story","Ask 3 past clients for a review"],"Rates":["List every service and how long it really takes","Work out your hourly cost","Build 3 packages: essential, signature, luxury","Write a rate card in AED","Decide your rule for unpaid collabs","Raise prices for new clients","Send your new rate card to one brand"],"Uploads":["Pick 3 content pillars","Write 10 hooks with the hook generator","Film 3 Reels on your next booking","Batch captions for the week","Post at the same 3 times this week","Reply to every comment within an hour","Check which Reel kept people watching"],"Sales":["Add a clear booking link to your bio","Pin 3 posts that show results and prices","Make a simple media kit","List 10 brands you would love to work with","Send 3 pitches","Follow up on last month's DMs","Practise a brand negotiation with AI"],"Hours back":["Track where your time goes for 2 days","Save a Claude brand profile","Use AI for this week's captions","Set up quick replies for common DMs","Edit one Reel with Claude","Batch your admin into one slot","Pick one new income stream to test"]}[low];
      function draw(days){box.innerHTML='<p class="bq-eb" style="margin-top:14px">Your 7 day plan · '+esc(low)+'</p><ol class="bq-days">'+days.map(function(d){return '<li>'+esc(d)+'</li>'}).join("")+'</ol>'}
      BTB.ai.model().then(function(sample){if(!sample){draw(base);return}
        return sample.json('You coach makeup artists in Dubai on personal branding. Their BRUSH score is '+total+'/100 and their weakest pillar is '+low+'. Write a 7 day action plan, one short practical task per day, that uses AI tools where it saves time. JSON only: {"days":[7 short strings]}. No dashes.',{modelTier:"default"}).then(function(r){draw(r&&r.days&&r.days.length?r.days.slice(0,7):base)})}).catch(function(){draw(base)});
    });
  }
  document.getElementById("bq-open").addEventListener("click",open);
  document.getElementById("bq-close").addEventListener("click",close);
  m.addEventListener("click",function(e){if(e.target===m)close()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!m.hidden)close()});
})();

(function(){
  var cb=document.getElementById("chat-body");if(!cb)return;
  [].forEach.call(document.querySelectorAll("[data-quiz]"),function(b){b.addEventListener("click",function(){var o=document.getElementById("bq-open");if(o)o.click()})});
  var ty=cb.querySelector(".typing");
  if(!window.matchMedia||window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window)){if(ty)ty.style.display="none";return}
  cb.classList.add("anim");var ms=[].slice.call(cb.querySelectorAll(".msg"));
  function follow(m){var y=m.offsetTop+m.offsetHeight-cb.clientHeight+24;if(y>cb.scrollTop)cb.scrollTo({top:y,behavior:"smooth"})}
  var T=[],playing=false;
  function reset(){T.forEach(clearTimeout);T=[];ms.forEach(function(m){m.classList.remove("in","gone")});cb.scrollTop=0;playing=false}
  function play(){reset();playing=true;var t=300;ms.forEach(function(m){
      if(m===ty){T.push(setTimeout(function(){m.classList.add("in");follow(m)},t));t+=1700;T.push(setTimeout(function(){m.classList.add("gone")},t));t+=150;return}
      (function(d){T.push(setTimeout(function(){m.classList.add("in");follow(m)},d))})(t);t+=m.classList.contains("out-msg")?900:650;
    })}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting&&e.intersectionRatio>=.3){if(!playing)play()}
    else if(!e.isIntersecting){reset()}
  })},{threshold:[0,.3]});
  io.observe(cb);
})();

[].forEach.call(document.querySelectorAll(".pl2-card[data-goto-filter]"),function(a){a.addEventListener("click",function(){var b=document.getElementById("f-"+a.getAttribute("data-goto-filter"));if(b)b.click()})});

(function(){
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function getS(){return BTB.ai.model()}
  var pick=document.getElementById("neg-pick"),chat=document.getElementById("neg-chat"),inp=document.getElementById("neg-in"),go=document.getElementById("neg-go"),res=document.getElementById("neg-res");
  if(pick){
    function offer(){var b=pick.querySelector('[aria-pressed="true"]');return b?b.dataset.o:""}
    function draw(){chat.innerHTML='<div class="nc-brand"><small>Brand manager</small><p>'+esc(offer())+'</p></div>'+(inp.value.trim()?'<div class="nc-me"><small>You</small><p>'+esc(inp.value.trim())+'</p></div>':'')}
    [].forEach.call(pick.querySelectorAll("button"),function(b){b.addEventListener("click",function(){[].forEach.call(pick.querySelectorAll("button"),function(x){x.setAttribute("aria-pressed",String(x===b))});res.innerHTML="";draw()})});
    inp.addEventListener("input",draw);draw();
    function fallback(t){var hasRate=/aed|\d/i.test(t),polite=/thank|love|excited|happy/i.test(t),firm=/rate|fee|budget|invoice|paid|package/i.test(t);var sc=4+(hasRate?2:0)+(polite?2:0)+(firm?2:0);
      return {score:Math.min(10,sc),good:[polite?"You stayed warm and professional.":"Short and to the point."].concat(hasRate?["You named a number."]:[]),fix:[hasRate?"Anchor a little higher, then offer a smaller package.":"Name your rate in AED, don't wait for them to.","Offer a clear package: what they get, when, and usage rights."],better:"Thank you so much, I love the collection! For 2 Reels and 3 stories my rate is AED 2,500, including 30 days of usage. If the budget is tighter, I can do 1 Reel and 3 stories for AED 1,500. Happy to send my media kit."}}
    function show(r){res.innerHTML='<div class="neg-r"><div class="neg-sc"><b>'+esc(r.score)+'</b><span>/10</span></div><div><h4>What worked</h4><ul>'+(r.good||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul><h4>Make it stronger</h4><ul>'+(r.fix||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div></div><div class="neg-better"><small>A stronger reply</small><p>'+esc(r.better||"")+'</p></div>'+(r.next?'<div class="nc-brand"><small>Brand manager replies</small><p>'+esc(r.next)+'</p></div>':'')}
    go.addEventListener("click",function(){var t=inp.value.trim();if(!t){inp.focus();return}go.disabled=true;res.innerHTML='<p class="thinking"><i></i>The brand manager is reading your reply…</p>';
      getS().then(function(sample){
        if(!sample){show(fallback(t));res.insertAdjacentHTML("afterbegin",'<p class="ai-note">Here is quick feedback on your reply.</p>');return}
        var prompt='You coach makeup artists in Dubai to negotiate paid brand collaborations confidently. A brand manager wrote: """'+offer()+'""" The artist replied: """'+t.slice(0,1200)+'""". Judge the reply on confidence, naming a clear rate in AED, offering a package, staying warm and professional, and protecting usage rights. Reply with JSON only: {"score":number 1-10,"good":[1-3 short points],"fix":[2-3 short concrete fixes],"better":"a stronger reply she could send, under 70 words, in AED","next":"what the brand manager would realistically reply next, under 35 words"}. Plain English, no dashes.';
        return sample.json(prompt,{modelTier:"default"}).then(function(r){if(!r||!r.better)throw 0;show(r)});
      }).catch(function(){show(fallback(t))}).then(function(){go.disabled=false});
    });
  }
  // generic wiring
  function needSignin(cb){var b=document.getElementById("tb-signin");if(window.btbNeedLogin){window.btbNeedLogin(cb)}else if(b)b.click()}
  [].forEach.call(document.querySelectorAll("[data-open-pl]"),function(b){b.addEventListener("click",function(){if(window.btbOpenPL)window.btbOpenPL(b.getAttribute("data-open-pl"),0)})});
  [].forEach.call(document.querySelectorAll("[data-signin]"),function(b){b.addEventListener("click",function(){if(window.btbOpenPL)window.btbOpenPL("free",0)})});
  [].forEach.call(document.querySelectorAll("[data-quiz]"),function(b){b.addEventListener("click",function(){var o=document.getElementById("bq-open");if(o)o.click()})});
  [].forEach.call(document.querySelectorAll("a[data-ai]"),function(a){a.addEventListener("click",function(){if(window.btbAiTab)window.btbAiTab(a.getAttribute("data-ai"))})});
  var tm=document.getElementById("tips-more");if(tm)tm.addEventListener("click",function(){document.getElementById("tips-sm").classList.add("all");tm.remove()});
})();
