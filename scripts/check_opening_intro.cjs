// Exercise the real movie script with a controlled clock and media elements.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('site/opening-crawl.html','utf8');
assert(!/<nav class="controls"|id="play"|id="seek"|id="start-gate"/.test(html),'movie has no playback controls');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const events={},media=()=>({duration:203.64,currentTime:0,paused:true,volume:1,listeners:{},addEventListener(k,f){this.listeners[k]=f},play(){this.paused=false;return Promise.resolve()},pause(){this.paused=true}});
const first=media(),second=media();second.duration=308.784;
const elements={crawl:{offsetHeight:4400,style:{}},intro:{style:{}},stage:{style:{}},'prologue-audio':first,'flame-audio':second,'music-switch':{hidden:true},endcard:{style:{},setAttribute(){}},sky:{getContext:()=>({setTransform(){},clearRect(){},beginPath(){},arc(){},fill(){}})}};
let queued,ended=false;
const context={document:{getElementById:id=>elements[id],body:{classList:{toggle(){}}},hidden:false,addEventListener(k,f){events['document:'+k]=f}},location:{search:'?embed=1',origin:'https://fenumion.com'},parent:{postMessage(d){ended=d.type==='fenumion-intro-ended'}},window:{addEventListener(k,f){events[k]=f}},URLSearchParams,innerWidth:1440,innerHeight:900,devicePixelRatio:1,performance:{now:()=>0},requestAnimationFrame:f=>queued=f};
vm.runInNewContext(script,context);
(async()=>{
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(first.currentTime,0);assert(!first.paused,'first track starts');assert(second.paused,'second track does not start early');assert.equal(first.loop,false);
 let now=1;const tick=()=>{const f=queued;queued=null;if(f)f(now+=150)};
 first.currentTime=first.duration-5;tick();await new Promise(resolve=>setImmediate(resolve));assert(!second.paused,'second track starts during the outgoing fade');assert.equal(second.volume,0);
 first.currentTime=first.duration-2.5;tick();assert(Math.abs(first.volume-.65/Math.sqrt(2))<.001);assert(Math.abs(second.volume-first.volume)<.001,'midpoint has equal-power gains');
 first.currentTime=first.duration;tick();assert(first.paused);assert(first.volume<1e-10);assert.equal(second.volume,.65);
 for(let i=0;i<2010&&!ended;i++)tick();assert(ended,'movie finishes and dismisses the overlay');assert(first.paused&&second.paused,'all music stops at the end');assert.equal(second.volume,0);
 // A dismissed movie also stops both elements even if a track was playing.
 first.paused=false;second.paused=false;events.message({source:context.parent,origin:context.location.origin,data:{type:'fenumion-intro-stop'}});assert(first.paused&&second.paused);
 console.log('PASS: start at 0:00; five-second equal-power crossfade; final fade and automatic close; skip stops both tracks; no playback controls.');
})().catch(e=>{console.error(e);process.exitCode=1});
