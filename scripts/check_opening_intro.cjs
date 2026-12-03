// Exercise the real movie script with a controlled clock and media elements.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('site/opening-crawl.html','utf8');
assert(!/<nav class="controls"|id="play"|id="seek"|id="start-gate"/.test(html),'movie has no playback controls');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const events={},media=()=>({duration:203.64,currentTime:0,paused:true,volume:1,listeners:{},addEventListener(k,f){this.listeners[k]=f},play(){this.paused=false;return Promise.resolve()},pause(){this.paused=true}});
const first=media(),second=media();second.duration=308.784;
const elements={crawl:{offsetHeight:4400,style:{}},intro:{style:{}},stage:{style:{}},'prologue-audio':first,'flame-audio':second,'music-switch':{hidden:true},'reading-note':{textContent:''},endcard:{style:{},setAttribute(){}},sky:{getContext:()=>({setTransform(){},clearRect(){},beginPath(){},arc(){},fill(){}})}};
let queued,ended=false;
const context={document:{getElementById:id=>elements[id],body:{classList:{toggle(){}}},hidden:false,addEventListener(k,f){events['document:'+k]=f}},location:{search:'?embed=1',origin:'https://fenumion.com'},parent:{postMessage(d){if(d.type==='fenumion-intro-ended')ended=true}},window:{addEventListener(k,f){events[k]=f}},URLSearchParams,innerWidth:1440,innerHeight:900,devicePixelRatio:1,performance:{now:()=>0},requestAnimationFrame:f=>queued=f};
vm.runInNewContext(script,context);
(async()=>{
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(first.currentTime,0);assert(!first.paused,'first track starts');assert(second.paused,'second track does not start early');assert.equal(first.loop,false);
 let now=1;const tick=()=>{const f=queued;queued=null;if(f)f(now+=150)};
 first.currentTime=first.duration-5;tick();await new Promise(resolve=>setImmediate(resolve));assert(!second.paused,'second track starts during the outgoing fade');assert.equal(second.volume,0);
 first.currentTime=first.duration-2.5;tick();assert(Math.abs(first.volume-.65/Math.sqrt(2))<.001);assert(Math.abs(second.volume-first.volume)<.001,'midpoint has equal-power gains');
 first.currentTime=first.duration;tick();assert(first.paused);assert(first.volume<1e-10);assert.equal(second.volume,.65);
 const catchUp=queued;queued=null;now+=20000;catchUp(now);
 assert(Number(elements.crawl.style.transform.match(/translate3d\(0,([^p]+)px/)[1])<800,'foreground clock catches up after a slow frame');
 const finalFrame=queued;queued=null;now+=300000;finalFrame(now);
 assert(ended,'movie finishes and dismisses the overlay');
 assert(Math.abs(4400+Number(elements.crawl.style.transform.match(/translate3d\(0,([^p]+)px/)[1]))<.01,'final line and close time coincide; no overscrolled blank tail');assert(first.paused&&second.paused,'all music stops at the end');assert.equal(second.volume,0);
 // A dismissed movie also stops both elements even if a track was playing.
 first.paused=false;second.paused=false;events.message({source:context.parent,origin:context.location.origin,data:{type:'fenumion-intro-stop'}});assert(first.paused&&second.paused);
 checkManualReading();
 checkParentCompletion();
 console.log('PASS: start at 0:00; five-second equal-power crossfade; final fade and automatic close; scroll/swipe/keyboard pause music and hold position; manual reading cancels timeout; skip stops both tracks; no playback controls.');
})().catch(e=>{console.error(e);process.exitCode=1});

function checkParentCompletion(){
 const listeners={},timers=new Map(),session=new Map(),local=new Map();let nextTimer=0,replay,focusCount=0;
 const node=()=>({events:{},addEventListener(k,f){this.events[k]=f},setAttribute(){},focus(){focusCount++}});
 const frame={contentWindow:{postMessage(){}},removeAttribute(name){if(name==='src')this.src=null}};
 const skip=node(),remember=node(),status={},dialog=node();dialog.open=false;
 dialog.querySelector=s=>s==='iframe'?frame:s==='button'?skip:s==='input'?remember:status;
 dialog.showModal=()=>dialog.open=true;dialog.close=()=>dialog.open=false;
 const storage=map=>({getItem:key=>map.get(key)||null,setItem:(key,value)=>map.set(key,value),removeItem:key=>map.delete(key)});
 const classes=new Set();const active={isConnected:true,focus(){focusCount++}};
 const document={activeElement:active,body:{append(){}},documentElement:{classList:{add:v=>classes.add(v),remove:v=>classes.delete(v)}},createElement:type=>type==='dialog'?dialog:node(),getElementById:()=>null,querySelector:()=>({append(n){replay=n}}),addEventListener(){}};
 const parentContext={document,window:{localStorage:storage(local),sessionStorage:storage(session),addEventListener(k,f){listeners[k]=f}},location:{origin:'https://fenumion.com',hash:'#world-index'},matchMedia:()=>({matches:false}),setTimeout:(f,ms)=>{const id=++nextTimer;timers.set(id,{f,ms});return id},clearTimeout:id=>timers.delete(id),HTMLMediaElement:class{}};
 vm.runInNewContext(fs.readFileSync('site/opening-intro.js','utf8'),parentContext);
 replay.events.click();assert(dialog.open);assert.equal(timers.size,1);
 listeners.message({origin:'https://other.example',source:frame.contentWindow,data:{type:'fenumion-intro-ended'}});assert(dialog.open,'unrelated frames cannot dismiss the movie');
 listeners.message({origin:parentContext.location.origin,source:frame.contentWindow,data:{type:'fenumion-intro-ended'}});
 assert(!dialog.open,'real completion message closes the parent dialog');assert.equal(frame.src,null,'closing unloads the film');assert.equal(timers.size,0);assert(!classes.has('opening-intro-active'));assert.equal(session.get('fenumion-opening-seen-v1'),'1');assert.equal(focusCount,2,'focus is restored after the Skip focus');
 replay.events.click();assert(dialog.open);const deadline=[...timers.values()][0];assert.equal(deadline.ms,305000);deadline.f();assert(!dialog.open,'fallback dismisses a stalled child');assert.equal(timers.size,0);
 replay.events.click();
 listeners.message({origin:parentContext.location.origin,source:frame.contentWindow,data:{type:'fenumion-intro-manual'}});assert.equal(timers.size,0,'manual reading cancels the deadline');assert(dialog.open);
 listeners.message({origin:parentContext.location.origin,source:frame.contentWindow,data:{type:'fenumion-intro-playing',remainingMs:12000}});assert.equal([...timers.values()][0].ms,17000,'resuming uses the remaining movie time');
 skip.events.click();assert(!dialog.open);assert.equal(timers.size,0,'manual dismissal cancels its fallback');
}

function checkManualReading(){
 // A fresh child instance with the same fake media, reset after the finish test.
 ended=false;first.paused=second.paused=true;first.currentTime=0;elements.stage.clientHeight=600;
 vm.runInNewContext(script,context);
 const target={closest:()=>false};let prevented=0;
 const key=key=>events.keydown({key,target,preventDefault(){prevented++}});
 key('PageDown');assert(first.paused&&second.paused,'manual navigation pauses both tracks');
 const before=elements.crawl.style.transform;
 queued(60000);assert.equal(elements.crawl.style.transform,before,'manual reading holds position even as time passes');
 events.wheel({deltaY:120,deltaMode:0,target,preventDefault(){prevented++}});
 assert.notEqual(elements.crawl.style.transform,before,'wheel moves the text');
 const wheelPosition=elements.crawl.style.transform;
 events.touchstart({touches:[{clientY:500}],target});
 events.touchmove({touches:[{clientY:400}],target,preventDefault(){prevented++}});
 assert.notEqual(elements.crawl.style.transform,wheelPosition,'swipe moves the text');
 events['document:visibilitychange']();assert(first.paused&&second.paused,'returning to the tab preserves manual silence');
 assert.equal(elements['reading-note'].textContent,'Music paused · Scroll or swipe to read');
 key('End');assert(ended,'scrolling to the end closes the movie');assert(first.paused&&second.paused);assert(prevented>=4);
}
