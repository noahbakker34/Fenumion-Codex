// Verify the new reading order, original destinations and regional navigation as a signed-out reader.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=process.env.CODEX_BASE_URL||'http://127.0.0.1:8880/',out=process.env.CODEX_SCREENSHOTS||'/tmp/fenumion-biographies-regions';
const originals=id=>JSON.parse(fs.readFileSync(__dirname+'/../content/records/'+id+'.json'));
(async()=>{
 fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'}),errors=[];page.on('pageerror',error=>errors.push(error.message));
  if(!process.env.CODEX_LIVE)await page.route('https://auth.fenumion.com/**',route=>route.fulfill({status:401,contentType:'application/json',body:'{"error":"signin"}'}));
  const symbolSources=new Set(['silver-star','emerald-veil','radiant-flame','verdant-circle'].map(id=>originals(id).image)),symbolRequests=[];
  page.on('request',request=>{if(symbolSources.has(new URL(request.url()).pathname.slice(1)))symbolRequests.push(request.url());});
  const go=async route=>{await page.goto(base+'#'+route,{waitUntil:'domcontentloaded'});await page.waitForFunction(route=>byId.get(route.split('?')[0])?.bodyLoaded&&document.querySelector('#article-content').dataset.route==='#'+route,route);};
  const fits=async width=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'page fits '+width);
  const picture=async file=>{await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:out+'/'+file,animations:'disabled'});};
  const newProfiles=["djohandrai","serath-vareth","marius-antares","bohlale-katsaros","kiralyn-mohrn","dorothea-waldner","trougar","discovery-047","thundering-coast","training-dungeon","archery-range","pilgrims-hearth",'discovery-013','vysaeth','talan','selwyn','aurelia','twilight-observatory','wheel-of-plenty','gael-refugee-settlement','oya','aravil','aerrow','jiangshi','st-anky','pelegia','thorn','jako','john-smith','forgax','claire-hearthford','keno','force','modeli','kvethe','quille','omari','kyrin-the-lost','grayward-littoral','strange-talon','captain-hildethrax','sophina','guardian-commander-yvette','kumai-218','kasiri-ruza','camilla','rolen','karnak','tobias','rahuvia','ciaranach','caislean-na-bron','pristinia-scroll-library','before-survey','arias-tomb','gate-clearing','pristinia-walls','public-square','crucible-of-gael','viotas-monument','first-forest','alpine-forest','old-earth-hills','crustacean-cove','veiled-watch','kun-ardaire','fenwick','scribonia','akarian','melian-starguard','herb','huoth','wren','eugene','arjahn','lady-severina','tarwen-silver-star','pristinia','eovar-harbor','shining-shores','larkhollow','draygar-warsmash','krone','lucido','brianna','papirak','tower-of-gael','fenwicks-tower','library-of-nuru','papiraks-mausoleum','dale','vaemyr','ithilrune','nymera','vessalia','common-man','last-grove','skylight-refuge','luminar-spires','silver-star','emerald-veil','radiant-flame','verdant-circle','fein-uaill-factions','thalanbor','thalanbor-library','lady-lucent','discovery-124','discovery-260','discovery-281','arandiel','miriel-emerald-veil','sheeva-dragonsister','kaiya-dragonsister','minyah-dragonsister','tyragol','mirwen-verdant-circle','swift-foot','ryvyt','bitoshi-nakamoto','quake','farkur','minerva','scout-lilian','ephraith','elder-hiram','elder-kaja','elder-magda','hawthorne','discovery-003','stella-sola','discovery-012','discovery-102','leo','gudlaug','empty','alyhotep-bin-baladin','nerias'];
  const places=new Set(["thundering-coast","training-dungeon","archery-range","pilgrims-hearth",'twilight-observatory','wheel-of-plenty','gael-refugee-settlement','grayward-littoral','rahuvia','ciaranach','caislean-na-bron','pristinia-scroll-library','before-survey','arias-tomb','gate-clearing','pristinia-walls','public-square','crucible-of-gael','viotas-monument','first-forest','alpine-forest','old-earth-hills','crustacean-cove','veiled-watch','kun-ardaire','pristinia','eovar-harbor','shining-shores','larkhollow','tower-of-gael','fenwicks-tower','library-of-nuru','papiraks-mausoleum','common-man','last-grove','skylight-refuge','luminar-spires','thalanbor-library']);
  for(const id of ["djohandrai","serath-vareth","marius-antares","bohlale-katsaros","kiralyn-mohrn","dorothea-waldner","trougar","discovery-047","thundering-coast","training-dungeon","archery-range","pilgrims-hearth","discovery-013", "vysaeth", "talan", "gael-refugee-settlement", "oya", "aravil", "aerrow", "jiangshi", "st-anky", "pelegia", "thorn", "jako", "john-smith", "forgax", "claire-hearthford", "keno", "force", "modeli", "kvethe", "quille", "omari", "kyrin-the-lost", "grayward-littoral", "strange-talon", "captain-hildethrax", "sophina", "guardian-commander-yvette", "kumai-218", "kasiri-ruza", "camilla", "rolen", "karnak", "tobias", "rahuvia", "ciaranach", "caislean-na-bron", "pristinia-scroll-library", "before-survey", "arias-tomb", "gate-clearing", "pristinia-walls", "public-square", "crucible-of-gael", "viotas-monument", "first-forest", "alpine-forest", "old-earth-hills", "crustacean-cove", "veiled-watch", "kun-ardaire", "olokun", "elenia", "aria-pride", "nienna", "gartina", "magnus", "saray", "adelia-hope", "fenwick", "scribonia", "akarian", "melian-starguard", "herb", "huoth", "wren", "eugene", "arjahn", "lady-severina", "tarwen-silver-star", "pristinia", "eovar-harbor", "shining-shores", "larkhollow", "draygar-warsmash", "krone", "lucido", "brianna", "papirak", "tower-of-gael", "fenwicks-tower", "library-of-nuru", "papiraks-mausoleum", "dale", "vaemyr", "ithilrune", "nymera", "vessalia", "common-man", "last-grove", "skylight-refuge", "luminar-spires", "silver-star", "emerald-veil", "radiant-flame", "verdant-circle", "fein-uaill-factions", "thalanbor", "thalanbor-library", "lady-lucent", "discovery-124", "discovery-260", "discovery-281", "arandiel", "miriel-emerald-veil", "sheeva-dragonsister", "kaiya-dragonsister", "minyah-dragonsister", "tyragol", "mirwen-verdant-circle", "swift-foot", "ryvyt", "bitoshi-nakamoto", "quake", "farkur", "minerva", "scout-lilian", "ephraith", "elder-hiram", "elder-kaja", "elder-magda", "hawthorne", "discovery-003", "stella-sola", "discovery-012", "discovery-102", "leo", "gudlaug", "empty", "alyhotep-bin-baladin", "nerias", "selwyn", "aurelia", "twilight-observatory", "wheel-of-plenty"]){
   const source=originals(id),place=places.has(id),count=source.biography.chapters.length;await go(id);
   assert.equal(await page.locator('.biography-navigation button').count(),count,id+' reading links');
   assert.equal(await page.locator('.biography-section').count(),count,id+' continuous chapters');
   assert(await page.locator('.article-body').evaluate(body=>{const intro=body.querySelector(':scope > p'),chapter=body.querySelector('.biography-section');return !intro||Boolean(intro.compareDocumentPosition(chapter)&Node.DOCUMENT_POSITION_FOLLOWING);}),id+' introduction precedes the chapters');
   assert.equal(await page.locator('.record-summary .fact').count(),Object.keys(source.facts).length,'all original facts remain visible');
   assert.equal(await page.locator('.record-visual-rail,.character-brief,.record-reading-controls,.chapter-guide').count(),0);
   assert.equal(await page.locator('#contents .toc-link').count(),count);
   for(const section of source.sections)assert.equal(await page.locator('[id="'+section.id+'"]').count(),1,id+' retains '+section.id);
   assert.deepEqual(await page.evaluate(id=>byId.get(id).sources,id),source.sources,'all original references retained');
   assert.equal(await page.locator('.section-evidence').count(),source.sections.length,'each original evidence panel retained');
   if(['olokun','elenia','aria-pride'].includes(id))assert(await page.locator('.biography-relationships a').count()>=4,'named linked relationships');
   assert(!/New York|\bUTC\b|\b[Bb]iblical\b/.test(await page.locator('.article-body').innerText()));
   if(source.video){
    const portrait=page.locator(place?'#article-content > .article-hero video, .biography-artwork > .article-hero video':'.chronicle-person-portrait video');
    assert.equal(await portrait.getAttribute('poster')||'',source.image||'','original poster or poster-free landscape film is preserved');
    assert(await portrait.evaluate(video=>video.paused&&!video.querySelector('source')?.hasAttribute('src')),'reduced motion does not load the animation');
   await portrait.evaluate(async video=>{if(video.getAttribute('poster')){const image=new Image();image.src=video.poster;await image.decode();}});
   }else if(source.image)await page.locator(place?'#article-content > .article-hero img':source.category==='Factions'?'.faction-emblem img':'.chronicle-person-portrait img').evaluate(image=>image.decode());
   if(source.category==='Factions')assert.equal(await page.locator('.biography-navigation').getAttribute('aria-label'),'Read this faction history');
   if(id==='thalanbor'){
    assert(await page.locator('#article-content').innerText().then(text=>text.includes('NPC')&&text.includes('Moonblade')&&text.includes('Hammer of Thunderbolts')&&text.includes('Master')),'NPC identity and practical crafting paths are visible');
    assert(await page.locator('.biography-section').allTextContents().then(text=>text.join(' ').includes('stewardship')),'the artwright retains his own beliefs');
    assert.equal(await page.evaluate(()=>archiveIndex.npcs.filter(p=>p.article==='thalanbor').length),1,'indexed once as NPC');
    assert.equal(await page.evaluate(()=>archiveIndex.characters.filter(p=>p.article==='thalanbor').length),0,'not indexed as player');
   }
   if(source.category==='Factions'&&source.image){
    assert.equal(await page.locator('.article-header.faction-heading .faction-emblem').count(),1,'one leading faction emblem');
    assert.equal(await page.locator('.faction-emblem a').getAttribute('href'),source.image,'full-resolution symbol remains available');
    assert.equal(await page.locator('.faction-emblem img').getAttribute('alt'),source.imageAlt,'owner-assigned symbol label');
    assert(await page.locator('.faction-emblem img').evaluate(img=>img.getAttribute('src')===window.FENUMION_CATALOG.browseImages[byId.get(location.hash.slice(1)).image].src&&getComputedStyle(img).objectFit==='contain'),'compact preview keeps the whole symbol');
   }

   if(place){
    assert.equal(await page.locator('.biography-navigation').getAttribute('aria-label'),'Read this location history');
    if(source.image)assert.equal(await page.locator('#article-content > .article-header + .article-hero').count(),1,'original place map/film leads the page');
    if(await page.locator('#article-content > .article-hero img').count())await page.locator('#article-content > .article-hero img').evaluate(image=>image.decode());
    if(source.mapId)assert.equal(await page.locator('#article-content > .article-hero [data-open-map]').getAttribute('data-open-map'),source.mapId,'original map destination retained');
   }
   if(id==='viotas-monument'){
    const parent=page.locator('.location-parent [data-location-title="Verdelune"]');
    assert.equal(await parent.getAttribute('data-location-article'),'verdelune','same-named parents keep the child’s regional identity');
    await parent.click();await page.locator('#record-dialog[open]').waitFor();
    assert.equal(await page.locator('#record-dialog-content [data-record-article="verdelune"]').count(),1,'parent opens its actual history rather than the older Gael overview');
    await page.keyboard.press('Escape');
   }
   if(id==='pristinia-walls'){
    assert.equal(await page.locator('#prima-rp-walls-wren').evaluate(el=>el.closest('.biography-section').querySelector('h2').id),'walls-work-and-decision','Wren’s early recovery stays before the later contaminated and Rahu assaults');
   }
   await picture(id+'-desktop.png');
   const target=source.biography.chapters[1].id;await page.locator('.biography-navigation [data-section="'+target+'"]').click();
   assert.equal(await page.evaluate(()=>document.activeElement.id),target,'chapter receives focus');
   await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(id=>document.activeElement.id===id,target);assert.equal(await page.evaluate(()=>document.activeElement.id),target,'chapter route reload');
   const legacy=source.sections.find(section=>section.id!==target&&source.biography.chapters.some(chapter=>chapter.sections.includes(section.id))).id;
   await go(id+'?section='+legacy);assert.equal(await page.evaluate(()=>document.activeElement.id),legacy,'legacy source section route');
   assert.equal(await page.locator('#'+legacy).evaluate(el=>el.closest('.biography-section')!==null),true);
   const scene=source.sections.find(section=>section.id.endsWith('-scene-sequence'));
   if(scene){await go(id+'?section='+scene.id);assert(await page.locator('#'+scene.id).evaluate(el=>el.closest('details').open),'legacy scene appendix opens');assert(await page.locator('#'+scene.id).evaluate(el=>el.parentElement.parentElement.querySelector('.scene-sequence')!==null));assert(await page.locator('#'+scene.id).evaluate(el=>el.closest('.article-evidence-ledger')?.open),'legacy scene opens its grouped source ledger');}
   if(source.relationshipMap?.nodes?.length){
   await go(id+'?section=relationship-map-'+id);assert(await page.locator('#relationship-map-'+id).evaluate(el=>el.closest('details').open),'relationship map remains accessible');
   const filter=page.locator('[data-relationship-filter]').last();await filter.click();assert.equal(await filter.getAttribute('aria-pressed'),'true','relationship filters survive reorganization');
   }
   if(id==='elenia'){
    const artwork=page.locator('.record-rail-art img[src="elenia-chibi.png"]');
    await artwork.scrollIntoViewIfNeeded();await artwork.evaluate(image=>image.decode());
    assert.equal(await artwork.locator('..').getAttribute('href'),'elenia-chibi.png','original artwork remains linked');
   }
   for(const width of [1440,1280,1100,1024,900,768,600,390,320]){
    await page.setViewportSize({width,height:844});await fits(width);
    assert(await page.locator('.biography-navigation button').evaluateAll(nodes=>nodes.every(el=>el.scrollWidth<=el.clientWidth&&el.getBoundingClientRect().height>=44)),id+' biography controls fit '+width);
    if(id==='elenia')assert(await page.locator('.record-rail-art img[src="elenia-chibi.png"]').evaluate(img=>{
     const box=img.getBoundingClientRect(),card=img.closest('figure').getBoundingClientRect();
     return box.width>0&&box.height>0&&box.width<=img.naturalWidth+1&&box.height<=img.naturalHeight+1&&card.width<=281&&Math.abs(box.width/box.height-img.naturalWidth/img.naturalHeight)<.02;
    }),'small artwork stays compact and proportional at '+width);
   }
   if(['nienna','gartina','magnus','saray','adelia-hope',...newProfiles].includes(id)){await page.setViewportSize({width:390,height:844});await go(id+'?section='+source.biography.chapters[0].id);assert(await page.locator('#'+source.biography.chapters[0].id).evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('.topbar').getBoundingClientRect().bottom),'chapter heading clears mobile controls');await picture(id+'-mobile.png');}
   if(id==='elenia'){await go('elenia?section=miracle');await page.locator('#miracle').scrollIntoViewIfNeeded();await picture('elenia-miracle-mobile.png');}
   await page.setViewportSize({width:1440,height:1000});
  }
  await go('fenwicks-tower');
  const floors=page.locator('nav[aria-label="Explore the tower’s floors"] button');
  assert.equal(await floors.count(),4,'all original interior floor controls retained');
  for(const section of ['spire-first-floor','spire-second-floor','spire-third-floor','spire-fourth-floor']){
   await page.locator('nav[aria-label="Explore the tower’s floors"] [data-section="'+section+'"]').click();
   assert.equal(await page.evaluate(()=>document.activeElement.id),section,'original floor control still focuses its full source section');
  }
  const plan=page.locator('.tower-floorplan a');
  assert.equal(await plan.getAttribute('href'),'assets/locations/silver-spire-floorplan.jpg','original full-size interior plan retained');
  await plan.locator('img').evaluate(image=>image.decode());
  for(const id of ['eovar-harbor','pristinia','tower-of-gael','luminar-spires']){
   await go(id);await page.locator('#article-content > .article-hero [data-open-map]').click();await page.locator('.map-heading h3').waitFor();assert.equal(await page.evaluate(()=>new URLSearchParams(location.hash.split('?')[1]).get('map')),originals(id).mapId,'place map opens at its original level');
   assert.equal(await page.locator('.biography-layout').count(),0,'place reading layout clears on entering atlas');
  }
  for(const id of ['prima-pristinia','gael','fein-uaill','voraketh','babel-ashur','aveilut']){
   const hub=originals(id).regionHub;await go(id);
   assert.equal(await page.locator('.region-hub').count(),1);assert.equal(await page.locator('.region-history').getAttribute('open'),null);
   assert.equal(await page.locator('#contents .toc-link').count(),5+(originals(id).scenes?.length?1:0),'hub contents include the available film collection');
   assert.equal(await page.locator('.region-hub-navigation button').count(),5+(originals(id).scenes?.length?1:0));
   const expected=await page.evaluate(region=>archiveIndex.islands.filter(place=>place.region===region&&place.level!=='region'&&isPlayerSafeArticle(place.article)).length,hub.region);
   assert.equal(await page.locator('.region-place-card').count(),expected,'all accessible child places retained');
   assert(await page.locator('.region-place-card>small').evaluateAll((nodes,region)=>nodes.every(el=>el.textContent.startsWith(region)),hub.region),'place parent labels');
   assert.equal(await page.locator('.region-people-grid>a').count(),hub.people.length);
   assert.equal(await page.locator('.region-journey-grid>a').count(),hub.journeys.length);
   assert(await page.locator('.region-event-grid>button').count()>0);
   await page.locator('.region-event-grid>button').first().click();await page.locator('#record-dialog[open]').waitFor();assert((await page.locator('#record-dialog-content').innerText()).includes('Month of'));await page.keyboard.press('Escape');
   for(const width of [1440,1280,1100,1024,900,768,600,390,320]){await page.setViewportSize({width,height:844});await fits(width);assert(await page.locator('.region-hub-navigation button').evaluateAll(nodes=>nodes.every(el=>el.scrollWidth<=el.clientWidth&&el.getBoundingClientRect().height>=44)),'regional controls fit '+width);}
   await page.setViewportSize({width:1440,height:1000});
   if(id==='aveilut'){
    assert.equal(await page.locator('.region-event-grid>button').count(),3);
    assert.deepEqual(await page.locator('.region-journey-grid>a').evaluateAll(links=>links.map(a=>a.hash)),['#uriel-ben-shimon?section=uriel-homecoming','#dorothea-waldner?section=dorothea-blue-light']);
    await page.locator('.region-place-card[data-location-title="Sela HaNer"]').click();
    await page.locator('#record-dialog-content [data-record-article="sela-haner"]').click();
    await page.locator('.article-header h1').filter({hasText:'Sela HaNer'}).waitFor();
    assert((await page.locator('#breadcrumbs').textContent()).includes('Aveilut'));
    assert.equal(await page.locator('.location-timeline-list [data-timeline-title]').count(),2);
    await go(id);
   }
   if(id==='prima-pristinia'){
    for(const name of ['Pristinia','Eovar Harbor']){const card=page.locator('.region-place-card').filter({has:page.getByText(name,{exact:true})});assert.equal(await card.count(),1);await card.click();assert.equal(await page.locator('#record-dialog-title').innerText(),name);assert((await page.locator('#record-dialog-content').innerText()).includes('Parent · Prima'));await page.keyboard.press('Escape');}
    await page.locator('#prima-pristinia-hub-places').scrollIntoViewIfNeeded();await picture('prima-hub-desktop.png');await page.setViewportSize({width:390,height:844});await page.locator('#prima-pristinia-hub-places').scrollIntoViewIfNeeded();await picture('prima-hub-mobile.png');await page.setViewportSize({width:1440,height:1000});
   }
   if(id==='gael'){
    await page.locator('.region-place-card').filter({has:page.getByText('Hope',{exact:true})}).click();
    await page.locator('#record-dialog-content [data-record-article="gael?section=gael-regional-history"]').click();
    assert(await page.locator('.region-history').evaluate(el=>el.open),'shared location opens its regional history');
    await go('gael?section=gael-fenwick-coast');assert(await page.locator('#gael-fenwick-coast').evaluate(el=>[...function*(el){for(let p=el.parentElement;p;p=p.parentElement)if(p.matches('details'))yield p;}(el)].every(el=>el.open)),'old deep links reveal both history and section');
    await go('gael');await picture('gael-hub-desktop.png');
   }
   await page.locator('.region-hub-actions [data-open-map]').click();await page.locator('.map-heading h3').waitFor();assert.equal(await page.evaluate(()=>new URLSearchParams(location.hash.split('?')[1]).get('map')),hub.mapId,'map opens at the regional level');assert.equal(await page.locator('#article-content').evaluate(el=>el.classList.contains('region-hub-layout')),false,'hub layout does not carry into the atlas');
   await go(id);await page.locator('.region-hub-actions>a').click();await page.locator('[data-timeline-region]').waitFor();assert.equal(await page.locator('[data-timeline-region]').inputValue(),hub.timelineRegion,'full timeline scoped to region');
  }
  await go('factions');
  assert.equal(await page.locator('#faction-records .index-card').count(),10,'six established factions and four Fein Uaill factions');
  assert.equal(await page.locator('#faction-records .faction-symbol img').count(),10,'all faction cards show their genuine symbols');
  assert(await page.locator('#faction-records img').evaluateAll(images=>images.every(img=>img.getAttribute('src').startsWith('assets/browse/'))),'faction directory loads small static previews');

  await page.locator('#article-content a[href="#fein-uaill-factions"]').click();
  await page.locator('#fein-factions-choose').waitFor();
  for(const id of ['silver-star','emerald-veil','radiant-flame','verdant-circle'])assert.equal(await page.locator('#fein-factions-choose').locator('..').locator('a[href="#'+id+'"]').count(),1,'direct full faction history: '+id);
  assert.equal(await page.locator('.faction-guide .faction-symbol img').count(),4,'the comparison guide shows all four matching symbols');
  await page.locator('.faction-guide img').evaluateAll(images=>Promise.all(images.map(img=>{img.loading='eager';return img.decode();})));
  await page.locator('.faction-guide').scrollIntoViewIfNeeded();await picture('faction-symbol-guide-desktop.png');
  for(const width of [900,768,600,390,320]){await page.setViewportSize({width,height:844});await fits(width);}
  await picture('faction-symbol-guide-mobile.png');await page.setViewportSize({width:1440,height:1000});

  await go('factions');await page.locator('#faction-query').fill('Fein Uaill');assert.equal(await page.locator('#faction-records .index-card').count(),4);
  for(const [needle,id] of [['Silver Star','silver-star'],['Emerald Veil','emerald-veil'],['Radiant Dawn','radiant-flame'],['Verdant Circle','verdant-circle']]){
   await page.locator('#faction-query').fill(needle);assert.equal(await page.locator('#faction-records .index-card').count(),1);
   await page.locator('#faction-records [data-article="'+id+'"]').click();await page.locator('.biography-navigation').waitFor();assert.equal(await page.locator('#article-content').getAttribute('data-route'),'#'+id);
   const body=await page.locator('.article-body').innerText();assert(!/Reputation Rewards|Rank [1-7]|[+]\d|\d+%|mechanical (?:counter|reward)/i.test(body),'faction history excludes the reward ladder');await go('factions');
  }
  await go('fein-uaill');assert.equal(await page.locator('.region-journey-grid a[href="#fein-uaill-factions"]').count(),1,'Fein hub links directly to the guide');
  assert.deepEqual(symbolRequests,[],'full-resolution faction symbols load only on explicit request');
  assert.deepEqual(await page.evaluate(()=>articles.filter(a=>isRestrictedArticle(a.id)&&(a.body||a.brief)).map(a=>a.id)),[]);assert.deepEqual(errors,[]);
  console.log('PASS continuous biographies and detailed place/faction histories; four faction directory routes, search and regional guide; full facts, source/evidence and legacy destinations; named relationships; six regional hubs; nested places and shared histories; region maps/timelines; dialogs, focus/reload and nine widths; protected boundaries');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});
