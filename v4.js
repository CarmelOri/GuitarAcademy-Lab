"use strict";
/* V4: the student shell, draft curriculum and shared pitch visualization system.
   Prior content and experimental lab routes are retained, but not in student navigation. */
const V4_NAV=[
 {name:"הלמידה שלי",id:"learn",icon:"⌂"},
 {name:"מערכי שיעור",id:"plans",icon:"▤"},
 {name:"ספריית שיעורים",id:"curriculum",icon:"▧"},
 {name:"תרגילים",id:"exercises",icon:"◎"},
 {name:"כלי תרגול",id:"tools",icon:"◇"},
 {name:"מילון מושגים",id:"glossary",icon:"Aa"},
 {name:"הפרופיל שלי",id:"profile",icon:"◉"}
];
/* Seven natural pitch classes. Accidentals share neighboring colors. The same
   semitone receives one visual identity, regardless of enharmonic spelling. */
const PITCH_COLORS={0:"#E5C238",2:"#DC9846",4:"#A39CD9",5:"#45C9D1",7:"#69B69A",9:"#E37F81",11:"#D39AC9"};
const ACCIDENTALS=new Set([1,3,6,8,10]);
const PITCH_NAMES=["C","C♯/D♭","D","D♯/E♭","E","F","F♯/G♭","G","G♯/A♭","A","A♯/B♭","B"];
const PITCH_HE=["דו","דו דיאז / רה במול","רה","רה דיאז / מי במול","מי","פה","פה דיאז / סול במול","סול","סול דיאז / לה במול","לה","לה דיאז / סי במול","סי"];
const paletteMode=()=>state.settings.notePalette==="mono"?"mono":"color";
function pitchPaint(pc,ctx,x1,x2){
 const accidental=ACCIDENTALS.has(pc),mono=paletteMode()==="mono";
 if(mono)return {fill:accidental?"#151923":"#f8fafc",ink:accidental?"#ffffff":"#111827",stroke:accidental?"#777f8c":"#74808e"};
 if(!accidental)return {fill:PITCH_COLORS[pc],ink:"#121720",stroke:"#495567"};
 const g=ctx.createLinearGradient(x1,0,x2,0);g.addColorStop(0,PITCH_COLORS[pc-1]);g.addColorStop(.5,PITCH_COLORS[pc-1]);g.addColorStop(.5,PITCH_COLORS[pc+1]);g.addColorStop(1,PITCH_COLORS[pc+1]);return {fill:g,ink:"#111827",stroke:"#495567"};
}
function chipPitch(pc,text=PITCH_NAMES[pc],extra=""){return '<span class="pitch-chip '+extra+'" data-note="'+pc+'" dir="ltr">'+esc(text)+'</span>'}
function paletteMarkup(){return '<button class="palette-option" type="button" data-palette="color" aria-pressed="'+(paletteMode()==="color")+'" title="צבעוני"><i class="palette-rainbow" aria-hidden="true"></i><span>צבעוני</span></button><button class="palette-option" type="button" data-palette="mono" aria-pressed="'+(paletteMode()==="mono")+'" title="שחור־לבן"><i class="palette-mono" aria-hidden="true"></i><span>שחור־לבן</span></button>'}
function applyPalette(){
 document.documentElement.dataset.notePalette=paletteMode();
 $$(".palette-switch").forEach(el=>el.innerHTML=paletteMarkup());
 $$('canvas[data-chord]',main).forEach(drawChord);
}
for(const [pc,color] of Object.entries(PITCH_COLORS))document.documentElement.style.setProperty("--pitch-"+pc,color);
document.addEventListener("click",e=>{const b=e.target.closest("[data-palette]");if(!b)return;state.settings.notePalette=b.dataset.palette;save();applyPalette()});
/* The proposed 10-slot route is explicitly unreviewed. Links point to old drafts
   for reference only, not approved lessons. Future lessons can be published one at a time
   by setting approved and a new unit ID. */
const V4_PLAN=[
 {name:"היכרות עם הגיטרה",en:"Guitar anatomy",topic:"anatomy",area:"טכניקה",summary:"חלקי הכלי, שמות המיתרים וכיוון."},
 {name:"אחיזה, ישיבה והפקת צליל",en:"Posture & clean tone",topic:"posture",area:"טכניקה",summary:"יציבה נוחה, יד שמאל וצליל נקי."},
 {name:"אצבוע ופריטה",en:"Fingering & picking",topic:"fingers",area:"טכניקה",summary:"מספור אצבעות, תיאום ושיטות פריטה ראשונות."},
 {name:"קריאת טאבים",en:"Tablature",topic:"tabs",area:"קריאה",summary:"מיתרים, סריגים וקריאת תרגיל קצר."},
 {name:"פעמה ותיבה",en:"Beat & measure",topic:"pulse",area:"קצב",summary:"ספירה, טמפו ומשקל בסיסי."},
 {name:"תווים וחצאי טונים",en:"Notes & semitones",topic:"notes",area:"תיאוריה",summary:"שמות התווים, דיאזים ובמולים והקשר לסריגים."},
 {name:"היכרות עם הצוואר",en:"Fretboard",topic:"neck-map",area:"תיאוריה",summary:"מפת תווים, מיתרים פתוחים ואוקטבות."},
 {name:"אקורדים ראשונים",en:"First open chords",topic:"first-chords",area:"טכניקה",summary:"היכרות עם צורות פתוחות והחלפה נקייה."},
 {name:"חלוקת פעמה",en:"Subdivision",topic:"subdivision",area:"קצב",summary:"רבעים, שמיניות וחלוקה פנימית."},
 {name:"מעברים ופריטה בקצב",en:"Chord transitions",topic:"strum",area:"יישום",summary:"תרגול משולב של אקורדים וקצב."}
].map((x,i)=>({...x,id:"starter-"+(i+1),approved:false,unit:null}));
const approvedV4=()=>V4_PLAN.filter(p=>p.approved&&p.unit&&unitBy(p.unit));
function v4NavItem(item,mapped){return '<a class="nav-link '+(mapped===item.id?"active":"")+'" href="#'+item.id+'" '+(mapped===item.id?'aria-current="page"':'')+'><span class="nav-i" aria-hidden="true">'+item.icon+'</span><span>'+item.name+'</span></a>'}
function navV4(page){
 const mapped=["lab","home","archive-progress"].includes(page)?"learn":["drafts","lesson"].includes(page)?"curriculum":["practice","chart","repertoire"].includes(page)?"exercises":["visuals","fretboard","chords","metronome","ear","tuner"].includes(page)?"tools":["onboarding","diagnostic"].includes(page)?"profile":page;
 $("#nav").innerHTML='<div class="nav-group">'+V4_NAV.slice(0,3).map(n=>v4NavItem(n,mapped)).join("")+'</div><div class="nav-group"><span class="nav-label">תרגול וידע</span>'+V4_NAV.slice(3,6).map(n=>v4NavItem(n,mapped)).join("")+'</div><div class="nav-group">'+v4NavItem(V4_NAV[6],mapped)+'</div>';
 $("#mobile-nav").innerHTML=[V4_NAV[0],V4_NAV[1],V4_NAV[2],V4_NAV[4]].map(n=>v4NavItem(n,mapped)).join("")+'<button type="button" class="nav-link v4-more" id="mobile-more" aria-expanded="false" aria-controls="sidebar"><span class="nav-i" aria-hidden="true">☰</span><span>עוד</span></button>';
 $("#mobile-more").onclick=()=>toggleV4Menu();
 const top=$(".top-practice");top.href="#profile";top.innerHTML='הפרופיל שלי <span aria-hidden="true">↗</span>';
}
function toggleV4Menu(force){
 const sidebar=$("#sidebar"),isOpen=force??!sidebar.classList.contains("open");sidebar.classList.toggle("open",isOpen);$("#v4-scrim").hidden=!isOpen;$("#menu-toggle").setAttribute("aria-expanded",String(isOpen));if($("#mobile-more"))$("#mobile-more").setAttribute("aria-expanded",String(isOpen));
}
$("#menu-toggle").onclick=()=>toggleV4Menu();
$("#v4-scrim").onclick=()=>toggleV4Menu(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape")toggleV4Menu(false)});
function v4Banner(text){return '<div class="v4-context"><span aria-hidden="true">◇</span><p>'+text+'</p></div>'}
function planRow(p,i){let u=p.unit?unitBy(p.unit):unitBy(p.topic);const approved=p.approved&&!!p.unit;let target=approved?p.unit:u?.id;return '<article class="v4-plan-row"><span class="v4-step" dir="ltr">'+String(i+1).padStart(2,"0")+'</span><div class="v4-plan-info"><div class="v4-plan-title"><h3>'+esc(p.name)+'</h3><span class="v4-area">'+esc(p.area)+'</span></div><p class="v4-english" dir="ltr">'+esc(p.en)+'</p><p>'+esc(p.summary)+'</p></div><div class="v4-plan-action"><span class="v4-status '+(approved?"approved":"")+'">'+(approved?"זמין":"בתכנון")+'</span>'+(target?'<a class="btn secondary" href="#lesson/'+target+'">'+(approved?"לשיעור":"טיוטה לעיון")+' ←</a>':'')+'</div></article>'}
function plansV4(){
 main.innerHTML=head("מערכי שיעור","מסלול התחלתי של עשרה נושאים. זהו סדר מוצע לעבודה משותפת, לא תוכנית סופית.")+'<section class="v4-path-hero"><div><span class="kicker">מסלול ראשון</span><h2>בסיס בגיטרה</h2><p>היכרות עם הכלי, קריאה, קצב, תווים ואקורדים ראשונים.</p></div><div class="v4-path-count" dir="ltr"><b>'+approvedV4().length+' / 10</b><small dir="rtl">שיעורים שאושרו</small></div></section>'+v4Banner("כל עשרת המקומות בתכנון כרגע. הטיוטות הקודמות זמינות לעיון, ואינן שיעורים שאושרו לתלמידים.")+'<div class="v4-plan-list">'+V4_PLAN.map(planRow).join("")+'</div>'+vFooter();
}
function libraryV4(){
 main.innerHTML=head("ספריית שיעורים","מצאו את נושאי המסלול הראשון. שיעורים חדשים יתווספו בהדרגה לאחר בדיקה.")+'<div class="v4-toolbar"><input class="search" id="v4-lesson-search" type="search" placeholder="חיפוש נושא בעברית או באנגלית…" aria-label="חיפוש שיעורים"><a class="btn secondary" href="#drafts">טיוטות קודמות · '+UNITS.length+'</a></div><div id="v4-library-list" class="v4-library-grid"></div>'+vFooter();
 const draw=()=>{let q=$("#v4-lesson-search").value.trim().toLowerCase();let filtered=V4_PLAN.filter(p=>(p.name+" "+p.en+" "+p.summary+" "+p.area).toLowerCase().includes(q));$("#v4-library-list").innerHTML=filtered.map(p=>{let u=unitBy(p.unit||p.topic);return '<article class="v4-topic-card"><span class="v4-area">'+esc(p.area)+'</span><h3>'+esc(p.name)+'</h3><span class="v4-english" dir="ltr">'+esc(p.en)+'</span><p>'+esc(p.summary)+'</p><div class="v4-card-foot"><span class="v4-status '+(p.approved?"approved":"")+'">'+(p.approved?"זמין":"בתכנון")+'</span>'+(u?'<a class="text-link" href="#lesson/'+u.id+'">'+(p.approved?"לשיעור":"לטיוטה")+' ←</a>':'')+'</div></article>'}).join("")||'<div class="empty card">לא נמצאו נושאים מתאימים.</div>'};$("#v4-lesson-search").oninput=draw;draw();
}
function dashboardV4(){
 const approved=approvedV4(),done=approved.filter(p=>isUnitDone(unitBy(p.unit))).length,legacy=completed(),last=V.lastUnit&&unitBy(V.lastUnit);
 main.innerHTML='<section class="v4-dashboard-hero"><div><span class="kicker">הלמידה שלי</span><h1>'+(V.profile?.nickname?'היי, '+esc(V.profile.nickname)+'.':'הגיע הזמן לנגן.')+'</h1><p>לומדים צעד־צעד, מחברים בין הידע לבין מה שקורה על הגיטרה.</p><div class="actions"><a class="btn" href="#plans">למערך השיעורים ←</a><a class="btn secondary" href="#tools">כלי תרגול</a></div></div><div class="v4-hero-pitches"><div class="v4-hero-pitch-title"><span>שפת התווים</span><a href="#visuals">להמחשה ←</a></div><div class="v4-natural-strip" dir="ltr">'+[0,2,4,5,7,9,11].map(pc=>'<button type="button" class="v4-hero-note" data-note="'+pc+'" data-tone="'+(60+pc)+'"><b>'+NOTES[pc]+'</b><small dir="rtl">'+PITCH_HE[pc]+'</small></button>').join("")+'</div><div class="v4-hero-caption">לחצו על תו כדי לשמוע אותו.</div></div></section>'+
 '<div class="v4-dash-grid"><section class="v4-surface v4-next"><div class="v4-section-head"><h2>מסלול ההתחלה</h2><span class="v4-count" dir="ltr">'+done+' / 10</span></div><p>'+(!approved.length?"המסלול נמצא בבנייה; נפתח שיעורים לאחר שנבדוק אותם.":"מעקב אחר השיעורים שאושרו במסלול הראשון.")+'</p>'+progress(done,10)+'<div class="v4-mini-plan">'+V4_PLAN.slice(0,3).map((p,i)=>'<a href="#plans"><span class="v4-mini-num">'+(i+1)+'</span><div><b>'+esc(p.name)+'</b><small>'+esc(p.area)+'</small></div><span class="v4-status">'+(p.approved?"זמין":"בתכנון")+'</span></a>').join("")+'</div><a class="text-link" href="#plans">לכל 10 הנושאים ←</a></section><section class="v4-surface"><div class="v4-section-head"><h2>כלים מהירים</h2><a class="text-link" href="#tools">כל הכלים ←</a></div><div class="v4-quick-tools">'+[{id:"tuner",icon:"♩",name:"טיונר",sub:"כיוון הגיטרה"},{id:"metronome",icon:"◴",name:"מטרונום",sub:"עבודה עם פעמה"},{id:"fretboard",icon:"♯",name:"מפת הצוואר",sub:"מצאו תווים"},{id:"chords",icon:"▦",name:"אקורדים",sub:"תרשימים ואצבוע"}].map(t=>'<a href="#'+t.id+'"><span class="v4-tool-symbol" aria-hidden="true">'+t.icon+'</span><span><b>'+t.name+'</b><small>'+t.sub+'</small></span><span class="arrow" aria-hidden="true">←</span></a>').join("")+'</div></section></div>'+
 '<section class="v4-surface v4-profile-strip"><div><h2>'+(V.profile?"ההתקדמות שלי":"פרופיל למידה")+'</h2><p>'+(V.profile?"הפרופיל המקומי שלך נשמר.":"אפשר להגדיר רמה והעדפות, בלי לפתוח חשבון.")+(legacy?" יחידות מהטיוטות הקודמות: "+legacy+" הושלמו.":"")+'</p></div><div class="actions"><a class="btn secondary" href="#profile">'+(V.profile?"לפרופיל":"הגדרת פרופיל")+' ←</a>'+(last?'<a class="btn ghost" href="#lesson/'+last.id+'">לטיוטה האחרונה</a>':'')+(legacy?'<a class="btn ghost" href="#archive-progress">התקדמות קודמת</a>':'')+'</div></section>'+vFooter();
 $$("[data-tone]",main).forEach(b=>b.onclick=()=>tone(Number(b.dataset.tone)));
}
function toolsV4(){
 const list=[...V_TOOLS,{id:"visuals",title:"מעגל התווים ופסנתר",icon:"◉",desc:"שפת התווים, חצאי טונים ובדיקה של שני מצבי הצבע."}];
 main.innerHTML=head("כלי תרגול","כלים זמינים לתרגול בכל זמן, ללא חשבון.")+'<div class="tool-grid v4-tools">'+list.map(t=>'<a class="card tool-card" href="#'+t.id+'"><span class="v4-tool-symbol" aria-hidden="true">'+t.icon+'</span><div><strong>'+t.title+'</strong><p>'+t.desc+'</p></div><span class="arrow" aria-hidden="true">←</span></a>').join("")+'</div>'+vFooter()
}
function visualsV4(){
 const naturals=[0,2,4,5,7,9,11],accs=[1,3,6,8,10];
 let picked=0;
 main.innerHTML=head("מעגל התווים ופסנתר","בחרו תו במעגל או בפסנתר. אותה זהות של צליל נשמרת בכל ההמחשות.")+'<div class="v4-palette-panel"><div><h3>תצוגת תווים</h3><p>צבעים קבועים, או טבעיים בלבן ודיאזים/במולים בשחור.</p></div><div class="palette-switch"></div></div><div class="v4-vis-grid"><section class="v4-surface"><h2>מעגל כרומטי <bdi dir="ltr">Chromatic circle</bdi></h2><div class="v4-circle" dir="ltr"><div class="v4-circle-track"></div>'+PITCH_NAMES.map((n,pc)=>'<button type="button" data-pitch-select="'+pc+'" data-note="'+pc+'" class="v4-circle-note" style="--px:'+(50+43*Math.sin(pc*Math.PI/6))+'%;--py:'+(50-43*Math.cos(pc*Math.PI/6))+'%" aria-label="'+esc(PITCH_HE[pc])+'" aria-pressed="false">'+(ACCIDENTALS.has(pc)?n.replace("/","<br>"):n)+'</button>').join("")+'<div class="v4-circle-center"><strong id="visual-note">C</strong><small id="visual-he">דו</small></div></div><p>כל צעד במעגל הוא חצי טון אחד. אחרי 12 צעדים חוזרים לאותו שם באוקטבה הבאה.</p></section><section class="v4-surface"><h2>מקלדת <bdi dir="ltr">Keyboard</bdi></h2><div class="v4-piano" dir="ltr"><div class="v4-piano-white">'+naturals.map(pc=>'<button type="button" data-note="'+pc+'" data-pitch-select="'+pc+'" aria-label="'+PITCH_HE[pc]+'" aria-pressed="false"><span>'+NOTES[pc]+'</span></button>').join("")+'</div><div class="v4-piano-black">'+accs.map((pc,i)=>'<button type="button" data-note="'+pc+'" data-pitch-select="'+pc+'" style="left:'+([1,2,4,5,6][i]/7*100)+'%" aria-label="'+PITCH_HE[pc]+'" aria-pressed="false"><span>'+NOTES[pc]+'<br>'+FLAT[pc]+'</span></button>').join("")+'</div></div><p id="visual-selection" role="status">דו · C</p><div class="actions"><a class="btn secondary" href="#fretboard">למפת הצוואר ←</a></div></section></div><section class="v4-surface"><h2>מקרא התווים</h2><div class="v4-legend" dir="ltr">'+PITCH_NAMES.map((n,pc)=>'<div>'+chipPitch(pc)+'<small dir="rtl">'+PITCH_HE[pc]+'</small></div>').join("")+'</div><p>במצב צבעוני, חמשת הצלילים שבין התווים הטבעיים משלבים את צבעי השכנים. במצב שחור־לבן, הם שחורים כמו קלידי פסנתר. שמות התווים נשארים גלויים בשני המצבים.</p></section>'+vFooter();
 function select(pc,play){picked=pc;$("#visual-note").textContent=PITCH_NAMES[pc];$("#visual-he").textContent=PITCH_HE[pc];$("#visual-selection").textContent=PITCH_HE[pc]+" · "+ltrText(PITCH_NAMES[pc]);$$("[data-pitch-select]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.pitchSelect)===picked)));if(play)tone(60+pc)}
 $$("[data-pitch-select]",main).forEach(b=>b.onclick=()=>select(Number(b.dataset.pitchSelect),true));select(0,false);applyPalette();
}
/* Keep existing chord shapes; show sounding pitch class as a separate layer, not finger identity. */
const v4OldChordCard=chordCard;
chordCard=function(n,small=false){const shape=CHORDS[n];if(!shape)return "";let sounding=shape[0].map((f,i)=>f<0?null:(STRINGS[5-i]+f)%12);const line='<div class="v4-chord-pitches" dir="ltr" aria-label="צלילים בפועל ממיתר 6 עד 1">'+sounding.map(pc=>pc===null?'<span class="v4-muted">×</span>':chipPitch(pc,NOTES[pc])).join("")+'</div>';return v4OldChordCard(n,small).replace('</canvas>','</canvas>'+line)};
const oldRenderProfile=profile;
function profileV4(){oldRenderProfile();const ui='<section class="v4-surface v4-profile-palette"><h2>העדפות תצוגה</h2><div class="v4-palette-panel"><p>צבעי תווים בכל ההמחשות. ההגדרה נשמרת במכשיר הזה.</p><div class="palette-switch"></div></div></section>';const footer=$(".app-footer",main);if(footer)footer.insertAdjacentHTML("beforebegin",ui);else main.insertAdjacentHTML("beforeend",ui);applyPalette()}
function routeV4(){
 stopLabChart();if(metroCleanup){metroCleanup();metroCleanup=null}if(tunerCleanup){tunerCleanup();tunerCleanup=null}if($("#gloss-dialog").open)$("#gloss-dialog").close();
 const hash=location.hash.slice(1)||"learn", [path,query]=hash.split("?"),[page,id]=path.split("/");
 document.body.classList.remove("landing");document.body.dataset.route=page;toggleV4Menu(false);navV4(page);
 switch(page){
  case "home":case "learn":case "lab":dashboardV4();break;
  case "plans":plansV4();break;
  case "curriculum":if(id&&byModule(id)){curriculumV(id);main.insertAdjacentHTML("afterbegin",v4Banner('טיוטות מהגרסאות הקודמות · <a href="#curriculum">חזרה לספרייה המצומצמת</a>'))}else libraryV4();break;
  case "drafts":curriculumV(id);main.insertAdjacentHTML("afterbegin",v4Banner('טיוטות מהגרסאות הקודמות · <a href="#curriculum">חזרה לספרייה המצומצמת</a>'));break;
  case "lesson":lessonV(id,query==="review");if(unitBy(id)&&!approvedV4().some(p=>p.unit===unitBy(id).id))main.insertAdjacentHTML("afterbegin",v4Banner("טיוטה לעיון · השיעור טרם עבר אישור פדגוגי."));break;
  case "tools":toolsV4();break;
  case "visuals":visualsV4();break;
  case "fretboard":fretboard();break;
  case "chords":chords();break;
  case "tuner":tuner();break;
  case "metronome":metronome();break;
  case "ear":ear();break;
  case "exercises":exerciseCatalog();main.insertAdjacentHTML("afterbegin",'<div class="v4-context"><a href="#practice">התרגול שלי ומשימות שנשמרו ←</a></div>');break;
  case "practice":practice();break;
  case "glossary":glossaryPage();break;
  case "profile":profileV4();break;
  case "onboarding":onboarding(id==="edit");break;
  case "diagnostic":diagnostic();break;
  case "archive-progress":if(V.profile)dashboard();else dashboardV4();break;
  case "lab-archive":labHome();break;
  case "chart":labChart();break;
  case "guide":labGuide(id);break;
  case "teacher":labTeacher();break;
  case "repertoire":repertoire();break;
  default:dashboardV4();
 }
 applyPalette();
 document.title=(page==="lesson"?(unitBy(id)?.fullTitle||"שיעור"):V4_NAV.find(x=>x.id===page)?.name||V_TOOLS.find(x=>x.id===page)?.title||"גיטרה עם אורי")+" | Guitar LAB 4";window.scrollTo({top:0,behavior:"instant"});
 main.classList.remove("v4-enter");void main.offsetWidth;main.classList.add("v4-enter");
}
window.addEventListener("hashchange",routeV4);routeV4();
