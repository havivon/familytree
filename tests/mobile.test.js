// כפתורי ההוספה בטלפון לא מוסתרים, ופוסטר של אילן קטן ממלא את הדף
const {chromium}=require('playwright');let ok=0,bad=0;const T=(n,c,x='')=>{c?ok++:bad++;if(!c||process.argv[2])console.log(c?'✓':'✗ FAIL',n,x)};
(async()=>{const b=await chromium.launch(),E=[],U='file://'+require('path').resolve(__dirname,'../index.html');
const open=async(w,h)=>{const c=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>E.push(e.stack));await p.goto(U);await p.waitForTimeout(700);return p};
const hidden=p=>p.evaluate(()=>[...document.querySelectorAll('#world [data-act=add]')].filter(e=>{const r=e.getBoundingClientRect();return[.12,.5,.88].some(f=>!document.elementFromPoint(r.left+r.width*f,r.top+r.height/2)?.closest('[data-act=add]'))}).map(e=>e.dataset.kind));
for(const[w,h]of[[320,568],[360,640],[360,800],[390,844],[412,915],[768,1024]]){const p=await open(w,h);await p.click('#empty [data-do=first]');await p.fill('#aG','דנה');await p.fill('#aS','כרמי');await p.click('#ok');await p.waitForTimeout(400);
 T(`ארבעת כפתורי ההוספה גלויים ${w}×${h}`,await p.locator('#world [data-act=add]').count()===4&&!(await hidden(p)).length,await hidden(p));
 if(w===360&&h===800){await p.keyboard.press('Escape');T('סרגל התצוגה חוזר בסגירת החלונית',await p.isVisible('#look'));
  const f=await p.evaluate(()=>{const e=x=>(0,eval)(x),q=e('poster')(e('T'),'family','botanic',{ratio:Math.SQRT1_2});return 212/q.w});T('אדם יחיד בפוסטר: הכרטיס תופס לפחות 40% מהרוחב',f>.4,f)}
 await p.context().close()}
const p=await open(360,780);await p.click('#empty [data-do=demo]');await p.waitForTimeout(300);const ids=await p.$$eval('#world [data-pid]',x=>[...new Set(x.map(e=>e.dataset.pid))]);let miss=0;for(const id of ids){await p.evaluate(i=>(0,eval)('select')(i),id);await p.waitForTimeout(40);if((await hidden(p)).length)miss++}T(`בחירת כל ${ids.length} האנשים באילן הדוגמה`,ids.length>20&&!miss,miss);
T('בלי שגיאות JS',!E.length,E.slice(0,3).join('\n'));console.log(`עברו ${ok}, נכשלו ${bad}`);await b.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
