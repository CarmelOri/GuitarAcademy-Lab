/* LAB only — all activities use local sample data and original exercises. */
const LAB_NAV=[["מעבדה","lab","✦"],["צ׳ארט חי","chart","▥"],["עזרה בלמידה","guide","?"],["ממשק מורה","teacher","◉"]];
const LAB_CHARTS=[
 {title:"מעברים בין אקורדים פתוחים",level:"מתחילים",bpm:64,desc:"המטרה: להחליף אקורד בזמן, בלי לעצור את הפעמה.",parts:[["A","ארבע פעימות לאקורד",["Am","Em","Dm","Am"]],["B","שתי פעימות לאקורד",[["Am","Dm"],["Em","Am"],["Dm","Em"],"Am"]]]},
 {title:"מעברים בסול מז׳ור",level:"בסיסי",bpm:72,desc:"תרגיל מקורי. שמרו על פריטה עקבית תוך שינוי צורת היד.",parts:[["A","מעברים מלאים",["G","C","Em","D"]],["B","מעברים מהירים",[["G","Em"],["C","D"],["Am","D"],"G"]]]},
 {title:"תרגיל מינור וסיום",level:"בסיסי+",bpm:80,desc:"הקשיבו למתח בין E לבין Am, והקפידו על הכניסה לפעמה הראשונה.",parts:[["A","מתח ושחרור",["Am","Dm",["E","Dm"],"Am"]],["B","חצי תיבה",[["Dm","Am"],["Dm","E"],["E","Am"],"Am"]]]}
];
const LAB_HEB={Am:"לה מינור",Em:"מי מינור",Dm:"רה מינור",G:"סול מז׳ור",C:"דו מז׳ור",D:"רה מז׳ור",E:"מי מז׳ור"};
function labHome(){
 main.innerHTML=`<section class="lab-hero"><div><span class="kicker">GUITAR LAB · גרסה 03</span><h1>לומדים לנגן.<br><span>מבינים מוזיקה.</span></h1><p>סביבת ניסוי נפרדת. כאן אנחנו בודקים איך שיעור גיטרה יכול להפוך לחוויית תרגול אינטראקטיבית.</p><div class="actions"><a href="#home" class="btn">כניסה למסלול התלמיד ←</a><a href="#chart" class="btn secondary">נסו צ׳ארט חי ▷</a></div></div><div class="lab-hero-demo" dir="ltr"><span class="micro-pill green">CHORD PRACTICE</span><div class="lab-demo-chords"><b>Am</b><b>Dm</b><b>E</b><b>Am</b></div><div class="lab-demo-beats"><i></i><i></i><i></i><i></i></div><div class="lab-demo-bottom"><span>4/4 · 64 BPM</span><a href="#chart" class="lab-play">▶</a></div></div></section>
 <div class="lab-section-title"><h2>מה בודקים בגרסה הזאת?</h2><span>שלושה פיצ׳רים חדשים</span></div>
 <section class="lab-feature-grid">
 <a class="lab-feature" href="#chart"><div class="lab-feature-icon chart-icon">♩</div><span class="lab-eyebrow">תרגול · Play along</span><h2>צ׳ארט אינטראקטיבי</h2><p>תיבות מסודרות לפי חלקים, מיקום אקורדים לפי פעימות, טמפו משתנה וסימון ההתקדמות.</p><span class="text-link">לנסות לנגן ←</span></a>
 <a class="lab-feature" href="#guide"><div class="lab-feature-icon guide-icon">?</div><span class="lab-eyebrow">הבנה · Guided practice</span><h2>נתקעתם בשיעור?</h2><p>הדרכה קצרה לפי נושא, שאלות, רמזים ובדיקת הבנה. כרגע המבנה מונחה מראש, לא AI.</p><span class="text-link">לקבל עזרה ←</span></a>
 <a class="lab-feature" href="#teacher"><div class="lab-feature-icon teacher-icon">▤</div><span class="lab-eyebrow">הוראה · Teacher view</span><h2>מאחורי הקלעים</h2><p>אב טיפוס לממשק מורה: מבט על ההתקדמות, הקצאת משימה ומשוב לדוגמה.</p><span class="text-link">לתצוגת המורה ←</span></a>
 </section><section class="lab-note"><h3>ממשיכים גם מהבסיס</h3><p>כל ${UNITS.length} יחידות הלימוד וכלי התרגול מהגרסה הקודמת זמינים כאן, עם התקדמות מקומית נפרדת. אין חשבון ענן, אין תלמידים אמיתיים ואין שליחת מידע.</p><div class="actions"><a class="btn secondary" href="#curriculum">ספריית שיעורים</a><a class="btn secondary" href="#tools">כלים</a><a class="btn secondary" href="#diagnostic">אבחון ידע</a></div></section>`+vFooter();
}
let labClock=null;
function stopLabChart(){if(labClock)labClock();labClock=null}
function labChart(){
 let chosen=0, bpm=LAB_CHARTS[0].bpm,bar=0,beat=0,running=false,loop=true,sound=false,timer=null;
 let flat=()=>LAB_CHARTS[chosen].parts.flatMap(p=>p[2].map(m=>Array.isArray(m)?m:[m]));
 main.innerHTML=head("צ׳ארט חי","תרגילים מקוריים לקריאת אקורדים ולתרגול קצב. כל אקורד משתרע על מספר הפעימות שלו.","מעבדה · Interactive chord chart")+`
 <section class="lab-chart-panel"><div class="lab-chart-top"><div class="control"><label for="lab-piece">בחירת תרגיל</label><select id="lab-piece">${LAB_CHARTS.map((x,i)=>`<option value="${i}">${x.title}</option>`).join("")}</select></div><div class="lab-chart-meta" id="lab-meta"></div></div>
 <div class="lab-transport"><div class="lab-transport-buttons"><button class="btn" id="lab-start">▶ נגן</button><button class="btn secondary" id="lab-reset" aria-label="חזרה להתחלה">↺</button><button class="btn secondary" id="lab-loop" aria-pressed="true">⟳ לולאה</button><button class="btn secondary" id="lab-sound" aria-pressed="false">♪ צליל כבוי</button></div><div class="lab-tempo"><label for="lab-bpm">טמפו <b dir="ltr" id="lab-bpm-label">${bpm} BPM</b></label><input id="lab-bpm" type="range" min="40" max="150" value="${bpm}"></div></div>
 <div class="lab-now"><span id="lab-position" dir="rtl"></span><div id="lab-pulses" dir="ltr" class="lab-pulse-row">${[1,2,3,4].map(i=>`<i>${i}</i>`).join("")}</div><span id="lab-current" dir="ltr"></span></div><div id="lab-chart-parts"></div><div id="lab-map" class="lab-map"></div>
 <p class="fineprint">לחיצה על תיבה מעבירה אליה את הסמן. האקורדים מרוכזים בתחום הזמן שלהם: אקורד יחיד = 4 פעימות, שניים = 2 פעימות לכל אחד. הצליל סינתטי ומיועד לייחוס בלבד.</p>
 </section><section class="lab-note"><h2>האקורדים בתרגיל</h2><p>בחרו אקורד לשמיעת צליל ייחוס.</p><div id="lab-chord-list" class="lab-chord-list"></div></section>`+vFooter();
 function draw(){
 const x=LAB_CHARTS[chosen];let b=0;
 $("#lab-meta").innerHTML=`<span class="micro-pill green">${x.level}</span><span class="micro-pill" dir="ltr">4/4</span><p>${x.desc}</p>`;
 $("#lab-chart-parts").innerHTML=x.parts.map(([name,desc,measures],part)=>`<section class="lab-part lab-part-${part}"><div class="lab-part-title"><strong>${name}</strong><span>${desc}</span></div><div class="lab-measures" dir="ltr">${measures.map(m=>{const chords=Array.isArray(m)?m:[m];const idx=b++;return `<button class="lab-bar" data-bar="${idx}" aria-label="תיבה ${idx+1}, ${chords.join(' ')}"><span class="lab-bar-num">${idx+1}</span><div class="lab-bar-chords" style="grid-template-columns:repeat(${chords.length},1fr)">${chords.map(c=>`<span>${c}</span>`).join("")}</div><div class="lab-beatmarks">${[1,2,3,4].map(i=>`<i>${i}</i>`).join("")}</div></button>`}).join("")}</div></section>`).join("");
 $("#lab-map").innerHTML='<b>מבנה התרגיל</b><div dir="ltr">'+x.parts.map(p=>`<span>${p[0]} · ${p[2].length} bars</span>`).join("<em>→</em>")+'</div>';
 $("#lab-chord-list").innerHTML=[...new Set(flat().flat())].map(c=>`<button class="lab-chord-preview" data-chord-preview="${c}"><b dir="ltr">${c}</b><span>${LAB_HEB[c]}</span><span>▷</span></button>`).join("");
 refresh();
 }
 function refresh(){const chord=flat()[bar]?.[Math.floor(beat/(4/flat()[bar].length))]||"";$("#lab-position").textContent="תיבה "+(bar+1)+" / "+flat().length;$("#lab-current").textContent=chord;$$(".lab-pulse-row i").forEach((e,i)=>e.classList.toggle("on",i===beat));$$(".lab-bar").forEach((e,i)=>{e.classList.toggle("active",i===bar);e.querySelectorAll(".lab-beatmarks i").forEach((p,j)=>p.classList.toggle("on",i===bar&&beat===j));e.querySelectorAll(".lab-bar-chords span").forEach((c,j)=>c.classList.toggle("active-chord",i===bar&&j===Math.floor(beat/(4/flat()[bar].length))))});$("#lab-start").textContent=running?"Ⅱ השהיה":"▶ נגן";$("#lab-bpm-label").textContent=bpm+" BPM"}
 function halt(){running=false;clearTimeout(timer);timer=null;if($("#lab-start"))refresh()}
 function tick(){if(!running)return;refresh();if(sound){const c=flat()[bar];if(beat%(4/c.length)===0)playChord(c[Math.floor(beat/(4/c.length))]);tone(beat===0?84:79,0,.075,.045,"sine")}timer=setTimeout(()=>{beat++;if(beat===4){beat=0;bar++;if(bar===flat().length){if(!loop){bar=flat().length-1;beat=3;halt();return}bar=0}}tick()},60000/bpm)}
 labClock=()=>{running=false;clearTimeout(timer)};
 $("#lab-start").onclick=()=>{if(running){halt();return}if(sound)audio();running=true;tick()};
 $("#lab-reset").onclick=()=>{halt();bar=beat=0;refresh()};
 $("#lab-loop").onclick=e=>{loop=!loop;e.currentTarget.setAttribute("aria-pressed",loop)};
 $("#lab-sound").onclick=e=>{sound=!sound;if(sound)audio();e.currentTarget.textContent=sound?"♫ צליל פועל":"♪ צליל כבוי";e.currentTarget.setAttribute("aria-pressed",sound)};
 $("#lab-bpm").oninput=e=>{bpm=Number(e.target.value);refresh()};
 $("#lab-piece").onchange=e=>{halt();chosen=Number(e.target.value);bar=beat=0;bpm=LAB_CHARTS[chosen].bpm;$("#lab-bpm").value=bpm;draw()};
 $("#lab-chart-parts").onclick=e=>{let el=e.target.closest("[data-bar]");if(!el)return;bar=Number(el.dataset.bar);beat=0;if(running){clearTimeout(timer);tick()}else refresh()};
 $("#lab-chord-list").onclick=e=>{let el=e.target.closest("[data-chord-preview]");if(el)playChord(el.dataset.chordPreview)};
 draw();
}
const LAB_GUIDES=[
 {id:"intervals",title:"מרווחים (Intervals)",prompt:"איך סופרים מרווח בין שני צלילים?",ex:"בגיטרה, כל סריג לאורך אותו מיתר שווה חצי טון (Semitone). מעבר מסריג 3 לסריג 7 הוא ארבעה חצאי טונים.",q:"מהו המרווח בין דו (C) למי (E)?",options:["טרצה קטנה (Minor third)","טרצה גדולה (Major third)","קוורטה זכה (Perfect fourth)"],answer:1,hint:"ספרו C → C♯ → D → D♯ → E. יש ארבעה צעדים, לא חמישה.",feedback:"טרצה גדולה כוללת ארבעה חצאי טונים. נסו לזהות אותה גם בין סריג 5 לסריג 9.",notes:[60,64]},
 {id:"tabs",title:"קריאת טאבים (TAB)",prompt:"איזה מיתר וסריג צריך לנגן?",ex:"ב-TAB, הקו העליון הוא המיתר הדק (E הגבוה). המספר מציין את הסריג; 0 מציין מיתר פתוח.",q:"מה אומר המספר 3 על הקו העליון?",options:["מיתר 3 פתוח","סריג 3 במיתר הדק","שלוש פריטות"],answer:1,hint:"הקו קובע את המיתר. המספר קובע את הסריג.",feedback:"במיתר E הגבוה, סריג 3 הוא G (סול).",notes:[67]},
 {id:"pulse",title:"פעמה וקצב (Beat & Rhythm)",prompt:"איך שומרים על פעמה קבועה?",ex:"הפעמה היא יחידת זמן קבועה. במשקל 4/4 סופרים ארבע פעימות רבע בכל תיבה.",q:"ב-60 BPM, כמה זמן נמשכת תיבה אחת של 4/4?",options:["שנייה","שתי שניות","ארבע שניות"],answer:2,hint:"60 פעימות בדקה הן פעמה אחת בכל שנייה.",feedback:"ארבע פעימות כפול שנייה אחת = ארבע שניות.",notes:null},
 {id:"first-chords",title:"אקורדים פתוחים (Open chords)",prompt:"למה מיתר באקורד לא מצלצל?",ex:"לחצו קרוב לסריג בכיוון הגשר (בלי ללחוץ על הברזל), ושמרו על צורת יד שמאפשרת למיתר השכן לרטוט.",q:"מה נכון לעשות אם מיתר פתוח נסתם?",options:["ללחוץ חזק יותר בכל האצבעות","לבדוק אם אצבע נוגעת במיתר הסמוך","להחליף את המיתר מיד"],answer:1,hint:"פרטו על כל מיתר לחוד וזהו מאיפה באה הבעיה.",feedback:"נגיעה לא מכוונת במיתר השכן היא סיבה שכיחה; מתקנים את זווית האצבע והלחיצה.",notes:null}
];
function labGuide(id){
 let selected=LAB_GUIDES.find(x=>x.id===id)||null;
 main.innerHTML=head("עזרה בלמידה","תהליך קצר של הסבר, רמז ושאלה. זהו אב טיפוס של הדרכה מונחית מראש — לא שיחה עם AI.","מעבדה · Guided help")+`<section class="lab-guide-layout"><aside class="lab-guide-topics"><h3>מה הייתם רוצים להבין?</h3>${LAB_GUIDES.map(g=>`<button data-guide="${g.id}" class="${g===selected?"chosen":""}">${g.title}<span>←</span></button>`).join("")}</aside><div id="lab-guide-body" class="lab-guide-body"></div></section>`+vFooter();
 const render=()=>{const g=selected;$$("[data-guide]").forEach(b=>b.classList.toggle("chosen",b.dataset.guide===g?.id));$("#lab-guide-body").innerHTML=g?`<span class="kicker">שלב 1 · הסבר</span><h2>${g.prompt}</h2><p>${g.ex}</p>${g.notes?'<button id="lab-guide-audio" class="btn secondary">▷ שמע דוגמה</button>':""}<div class="lab-guide-divider"></div><span class="kicker">שלב 2 · נסו בעצמכם</span><h3>${g.q}</h3><div class="lab-answers">${g.options.map((o,i)=>`<button data-answer="${i}">${o}</button>`).join("")}</div><button id="lab-hint" class="btn ghost">אני צריך רמז</button><p id="lab-response" aria-live="polite"></p><a id="lab-guide-next" class="btn" hidden href="#lesson/${g.id}">לשיעור המלא ←</a>`:`<div class="lab-guide-empty"><span>?</span><h2>לא נתקעים לבד.</h2><p>בחרו נושא מהתפריט כדי להתחיל.</p></div>`;
 if(!g)return;
 if(g.notes)$("#lab-guide-audio").onclick=()=>{const a=audio();if(a)g.notes.forEach((n,i)=>tone(n,a.currentTime+.45*i,.4,.08))};
 $("#lab-hint").onclick=()=>{$("#lab-response").textContent=g.hint;$("#lab-response").className="hint"};
 $$(".lab-answers button").forEach(b=>b.onclick=()=>{const good=Number(b.dataset.answer)===g.answer;$$(".lab-answers button").forEach(c=>c.classList.remove("correct","wrong"));b.classList.add(good?"correct":"wrong");$("#lab-response").textContent=good?"בדיוק! "+g.feedback:"לא בדיוק. "+g.hint;$("#lab-response").className=good?"correct":"hint";$("#lab-guide-next").hidden=!good});
 };
 $$("[data-guide]").forEach(b=>b.onclick=()=>{selected=LAB_GUIDES.find(x=>x.id===b.dataset.guide);render()});render();
}
const LAB_STUDENTS=[
 {name:"תלמיד/ה א׳",level:"מתחילים",done:7,total:47,focus:"מעברי אקורדים",strength:"קריאת TAB",miss:"שמירה על פעמה"},
 {name:"תלמיד/ה ב׳",level:"בסיסי",done:16,total:47,focus:"מרווחים",strength:"אקורדים פתוחים",miss:"מפת צוואר"},
 {name:"תלמיד/ה ג׳",level:"ביניים",done:29,total:47,focus:"טריאדות",strength:"סולם פנטטוני",miss:"קריאת קצב"}
];
let labAssignments={};
function labTeacher(){let chosen=0;
 main.innerHTML=head("ממשק מורה","תצוגת הדגמה בלבד. כל הפרופילים והנתונים כאן פיקטיביים; פעולות אינן נשלחות לאף אדם.","מעבדה · Teacher dashboard")+`<div class="lab-teacher-stats"><div><span>תלמידים לדוגמה</span><b>3</b></div><div><span>יחידות שהושלמו</span><b>52</b></div><div><span>פידבק למעקב</span><b>2</b></div></div><section class="lab-guide-layout"><aside class="lab-guide-topics"><h3>התלמידים</h3>${LAB_STUDENTS.map((s,i)=>`<button data-student="${i}">${s.name}<span>${s.level}</span></button>`).join("")}</aside><div class="lab-guide-body" id="lab-student"></div></section>`+vFooter();
 const render=()=>{const s=LAB_STUDENTS[chosen];$$("[data-student]").forEach(b=>b.classList.toggle("chosen",Number(b.dataset.student)===chosen));$("#lab-student").innerHTML=`<div class="lab-student-heading"><div><span class="kicker">${s.level}</span><h2>${s.name}</h2></div><b dir="ltr">${s.done}/${s.total}</b></div><div class="progress"><i style="width:${s.done/s.total*100}%"></i></div><div class="lab-student-details"><div><span>חוזקה</span><b>${s.strength}</b></div><div><span>עובדים עכשיו על</span><b>${s.focus}</b></div><div><span>דורש חיזוק</span><b>${s.miss}</b></div></div><h3>הקצאת תרגול לדוגמה</h3><label for="lab-assign">תרגיל</label><select id="lab-assign">${LAB_CHARTS.map((x,i)=>`<option value="${i}">${x.title}</option>`).join("")}</select><label for="lab-feedback">הערת מורה לדוגמה (ללא פרטים אישיים)</label><select id="lab-feedback"><option>התאמנו לאט, והעלו טמפו רק כשהצליל נקי.</option><option>הקפידו לספור ארבע פעימות בכל תיבה.</option><option>חזרו על המעבר בין שני האקורדים הקשים.</option></select><button class="btn" id="lab-assign-btn">הקצאת משימה לדמו</button><div id="lab-assigned" aria-live="polite"></div>`; const update=()=>{$("#lab-assigned").innerHTML=labAssignments[chosen]?`<div class="lab-note"><b>משימה לדוגמה: ${labAssignments[chosen].title}</b><p>${esc(labAssignments[chosen].feedback)}</p><small>נשמר בזיכרון של ההדגמה בלבד.</small></div>`:""};$("#lab-assign-btn").onclick=()=>{labAssignments[chosen]={title:LAB_CHARTS[Number($("#lab-assign").value)].title,feedback:$("#lab-feedback").value};update()};update()};
 $$("[data-student]").forEach(b=>b.onclick=()=>{chosen=Number(b.dataset.student);render()});render();
}
window.addEventListener("hashchange",navigationV);
navigationV();
