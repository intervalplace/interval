// DOES EVERY DEED IN THE WINDOW ACTUALLY WORK.
//
// Nobody can try every action in this world by hand: it would take months. So
// this does. For each one it sits a citizen on the founded island with what the
// deed asks for, presses the window's own rows and buttons, lets the engine
// answer, and then reads the WORLD to see that the thing happened: the bar is
// in the pack, the stall is standing, the beast is hurt.
//
// Reading the source had found none of what this found on its first run: a
// field whose inner rows could not be walked to, stall ground refused on nine
// tiles in ten, a powder recipe with no row, a stall that sold without naming
// its price.
//
// A case may set the skill, the hour or the readiness of a brew. It may not
// touch the thing being asked about.
//
// Run: node check-every-deed.mjs             all of them, about four minutes
//      node check-every-deed.mjs 'smith|eat' only the ones so named
import vm from 'node:vm'
import {W,E,g,WG,h,ctx,doc,sit,menu,takeMenu,labels,pick,choose,beside,free,run,deeds,P,st,ID,A,B,has,other,winErrors} from './deed-stand.mjs'
const res=[]; const only=process.argv[2]&&new RegExp(process.argv[2])
let n=0
async function T(name,type,fn){
  if(only&&!only.test(name))return
  let okk=false,why=''
  try{ okk=await fn(); if(okk&&type&&![].concat(type).every(t=>deeds.some(d=>d.type===t&&d.who==='me'&&d.ok))){okk=false;why='no accepted '+type} }catch(e){why=e.message.slice(0,300)}
  n++; if(!okk) res.push('FAIL '+name+' | '+why+' | said: '+h.said().slice(-3).join(' / ')+' | '+deeds.filter(d=>d.who==='me').slice(-6).map(d=>d.type+(d.ok?'+':'-')).join())
  h.settle(); try{ctx.closeForge()}catch{}
}
const at=(b)=>[b.n.x,b.n.y], pos=(b)=>({x:b.x,y:b.y})
const L=(x,y)=>h.press(x,y,false)
const left=(b)=>{takeMenu();h.press(b.n.x,b.n.y,false);return takeMenu()??[]}
const Q=(a,v)=>doc.querySelectorAll('['+a+']').find(e=>v===undefined||e.getAttribute(a)===v)
const go=(b,...res)=>{let m=left(b);for(const r of res)m=pick(m,r)??[];return m}
const spot=(x,y)=>({n:{x,y}})
const click=(sel)=>{const e=doc.querySelector(sel); if(!e)throw new Error('no element '+sel); e.click()}
const packFor=(needs)=>Object.entries(needs).flatMap(([k,q])=>E.STACKABLE.has(k)?[[k,q]]:Array(q).fill(k))
const nm=(s)=>new RegExp('(^|[ :])'+s.replace(/-/g,'[ -]')+'\\b')
const furnaceMade=new Set([...E.SMELTED])
// ---- anvil
const an=beside('anvil')
for(const r of Object.keys(E.RECIPES)){ if(furnaceMade.has(r)||r==='quick-grit')continue
  await T('smith '+r,'smith',async()=>{
    const pk=packFor(E.RECIPES[r]); if(pk.length>12)throw new Error('does not fit '+pk.length)
    await sit({...pos(an),pack:pk.slice(0,12),lvl:1,skills:g.gearReqs.smith[r]??E.SMITH_REQS[r]??{}})
    left(an); const row=Q('data-recipe',r); if(!row)throw new Error('no row')
    row.click(); await run(6,()=>has(r)); return has(r)>0 })
}
// ---- furnace
const fu=beside('furnace')
for(const r of furnaceMade) if(E.RECIPES[r]) await T('smelt '+r,'smelt',async()=>{
  const pk=packFor(E.RECIPES[r])
  await sit({...pos(fu),pack:pk,lvl:1,skills:E.SMITH_REQS[r]??{},nodes:{[fu.id]:{...fu.n,fuelUntil:W.tick+5000,litUntil:W.tick+5000}}})
  choose(at(fu),nm('smelt '+r)); await run(6,()=>has(r)); return has(r)>0})
await T('stoke furnace','stoke',async()=>{await sit({...pos(fu),pack:['coal']}); choose(at(fu),/coal|feed|stoke|light/); await run(4); return !has('coal')})
await T('stoke furnace charcoal','stoke',async()=>{await sit({...pos(fu),pack:['charcoal']}); choose(at(fu),/coal|feed|stoke|light/); await run(4); return !has('charcoal')})
// ---- mills
const sp=beside('stamp'), sw=beside('sawpit'), ml=beside('landmark',m=>m.kind==='mill')
await T('stamp','stamp',async()=>{await sit({...pos(sp),pack:Array(5).fill('quick-stone')}); left(sp); await run(5); return has('quick-grit')>0})
for(const w of ['logs','oak-logs','ironbark','heartwood']) await T('saw '+w,'saw',async()=>{await sit({...pos(sw),pack:[w]}); left(sw); await run(5); return has('planks')===2})
await T('grind','grind',async()=>{await sit({...pos(ml),pack:['grain']}); left(ml); await run(5); return has('flour')>0})
// ---- woodcraft
const field=(()=>{for(let y=100;y<250;y++)for(let x=200;x<600;x++){let k=true;for(let d=-3;d<=3;d++)for(let e=-3;e<=3;e++)if(!free(x+d,y+e)||WG.onRoad(g,x+d,y+e))k=false;if(k&&!E.inCity?.(g,x,y))return{x,y}}})()
const SH=[['logs',1,'wooden-bow',/a bow/],['logs',1,'staff',/staff/],['logs',1,'wand',/wand/],['logs',1,'torch',/torch/],['logs',2,'rod',/ rod/],['oak-logs',2,'oak-rod',/oak rod/],['ironbark',2,'ironbark-rod',/ironbark rod/],['heartwood',2,'heartwood-rod',/heartwood rod/],['heartwood',2,'heartwood-staff',/heartwood staff/],['heartwood',3,'heartwood-bow',/heartwood bow/]]
for(const [w,q,out,re] of SH) await T('fletch '+out,'fletch',async()=>{await sit({...field,pack:[...Array(q).fill(w),'sigil'],lvl:99}); choose(0,/fletch/,re); await run(8,()=>has(out)); return has(out)>0||'got '+P().inventory.map(s=>s?.item).join()===''})
await T('fletch arrows','fletch',async()=>{await sit({...field,pack:['bones','logs']}); choose(0,/arrows/); await run(5); return has('arrows')>0})
await T('fire arrows','fletch',async()=>{await sit({...field,pack:[['arrows',8],'brimstone']}); choose(0,/brimstone/); await run(5); return has('fire-arrows')>0})
await T('nock','nock',async()=>{await sit({...field,pack:[['arrows',8],['fire-arrows',8]],worn:{weapon:'wooden-bow'}}); choose(1,/string/); await run(3); return P().nocked==='fire-arrows'})
for(const w of ['logs','oak-logs','ironbark','heartwood']){
 await T('light '+w,'light',async()=>{await sit({...field,pack:[w,w]}); choose(0,/light a fire/); await run(20,()=>Object.values(st().nodes).some(n=>n.type==='fire'&&Math.abs(n.x-field.x)<2)); return Object.values(st().nodes).some(n=>n.type==='fire'&&Math.abs(n.x-field.x)<2)})
 await T('kindle '+w,'kindle',async()=>{await sit({...field,pack:Array(11).fill(w),lvl:99}); choose(0,/kindle/); await run(10); return Object.values(st().nodes).some(n=>n.type==='watchfire'&&n.by===ID)})
}
// ---- fires, cooking
const cf=beside('campfire'),he=beside('hearth'),pan=beside('salt-pan'),wf=beside('watchfire'),sm=beside('smokerack'),bp=beside('brewpot')
const cooked={'raw-fish':/./,'deep-fish':/./,eel:/./,flour:/./}
for(const [k,b] of [['campfire',cf],['hearth',he]]) for(const f of Object.keys(cooked)) await T('cook '+f+' at '+k,'cook',async()=>{await sit({...pos(b),pack:[f,f],lvl:99}); choose(at(b),/cook|bake/); await run(12,()=>!has(f)); return !has(f)&&P().inventory.filter(Boolean).length>=1&&!P().inventory.some(s=>/burnt/.test(s?.item))})
for(const f of ['raw-fish','eel','deep-fish']) await T('salt '+f,'cook',async()=>{await sit({...pos(pan),pack:[f,f],lvl:99}); left(pan); await run(10,()=>!has(f)); return has('salt-fish')+has('salt-deep-fish')===2})
const lit={[wf.id]:{...wf.n,fuelUntil:W.tick+9000}}
await T('watchfire cook','cook',async()=>{await sit({...pos(wf),pack:['raw-fish'],lvl:99,nodes:lit}); choose(at(wf),/cook/); await run(8); return !has('raw-fish')})
for(const f of ['logs','heartwood','coal']) await T('watchfire stoke '+f,'stoke',async()=>{await sit({...pos(wf),pack:[f],nodes:lit}); choose(at(wf),/stoke/); await run(4); return !has(f)})
await T('char','char',async()=>{await sit({...pos(wf),pack:[['ironbark',1],...Array(9).fill('ironbark'),'ironbark'],lvl:99,nodes:lit,gen:{watch:{...g.watch,charWood:10,charLevel:60,charXp:220,charBurn:2}}}); choose(at(wf),/^char/); await run(4); return has('charcoal')>0})
// brew
const pot=(o={})=>({[bp.id]:{...bp.n,by:ID,...o}})
await T('build brewpot','build_brewpot',async()=>{await sit({...pos(he),pack:[...Array(8).fill('planks'),...Array(2).fill('iron-ore')],lvl:99}); choose(at(he),/build|brewpot/); await run(6); return Object.values(st().nodes).some(n=>n.type==='brewpot'&&n.by===ID)})
for(const [k,pk,re,out] of [['ale',['grain'],/ale/,'ale'],['broth',['raw-fish'],/broth/,'broth'],['broth eel',['eel'],/broth/,'broth'],['deep broth',['deep-fish'],/broth/,'broth'],['gunpowder',['saltpetre','saltpetre','saltpetre','charcoal','brimstone'],/gunpowder/,'gunpowder']])
 for(const own of [1,0]) await T('brew '+k+(own?' own pot':' house pot'),['brew','collect'],async()=>{const b=bp; await sit({...pos(b),pack:pk,lvl:99,nodes:own?pot():{}}); choose(at(b),re); await run(3); 
  const m=()=>own?st().nodes[b.id]:P().brewing; if(!m()?.readyAt)throw new Error('not brewing'); m().readyAt=st().tick; await run(1)
  if(left(b).length)choose(at(b),/collect|draw|take/); await run(3); return P().inventory.some(s=>s&&s.item.includes(out))})
await T('dismantle brewpot','dismantle',async()=>{await sit({...pos(bp),nodes:pot()}); choose(at(bp),/dismantle/); await run(3); return !st().nodes[bp.id]})
await T('smoke eel',['brew','collect'],async()=>{await sit({...pos(sm),pack:['eel'],lvl:99}); choose(at(sm),/hang/); await run(E.SMOKE_TICKS+3); choose(at(sm),/take|off/); await run(3); return has('smoked-eel')>0})
// ---- gathering
const TOOL={woodcraft:'steel-hatchet',earthcraft:'steel-pickaxe',shorecraft:'oak-rod'}
for(const t of Object.keys(E.NODE_YIELD)) await T('gather '+t,'gather',async()=>{const b=beside(t)??(t==='rock'?beside('iron-rock'):null),y=E.NODE_YIELD[t]; await sit({...pos(b),lvl:99,pack:[],beasts:false,worn:TOOL[y.skill]?{weapon:TOOL[y.skill]}:{}}); left(b); if(t==='gold-rock'){await run(60);return P().action?.type==='gather'} await run(4000,()=>P().inventory.some(s=>s&&!/hood/.test(s.item))); return P().inventory.some(s=>s&&!/hood/.test(s.item))})
// ---- stalls
for(const k in E.STALL_SELLS){const b=beside('stall',m=>m.kind===k); for(const it in E.STALL_SELLS[k]) await T('buy '+it,'buy',async()=>{await sit({...pos(b)}); go(b,nm(it)); await run(3); return has(it)>0})}
// ---- wearing
for(const it of E.EQUIPPABLE){ if(E.SMELTED.has(it)||it==='quick-grit'||it==='shot')continue; await T('wield '+it,'wield',async()=>{const q=g.gearReqs.wield[it]??E.WIELD_REQS[it]??{}; await sit({...field,pack:[it],lvl:1,skills:q}); h.inv('0',false); takeMenu(); await run(3); return Object.values(P().equipment).some(e=>e?.item===it)})
 if(Object.values(E.WIELD_REQS[it]??{}).some(v=>v>1)) await T('refuse '+it,null,async()=>{await sit({...field,pack:[it],lvl:1}); h.inv('0',false); takeMenu(); await run(3); return !deeds.some(d=>d.type==='wield')&&/wants/.test(h.said().join())})}
// ---- eating
for(const it of Object.keys(E.HEALS)) await T('eat '+it,'eat',async()=>{await sit({...field,pack:[it],me:{health:5,lastAte:-99}}); choose(0,/eat|drink/); await run(4); return !has(it)})
// ---- farming
const pl=beside('plot'),gp=beside('grove-plot')
await T('plant','plant',async()=>{await sit({...pos(pl),pack:[['seeds',3]]}); choose(at(pl),/sow|plant/); await run(5); return Object.keys(P().crops??{}).length>0})
await T('harvest','harvest',async()=>{await sit({...pos(pl),tick:W.tick,me:{crops:{[pl.id]:W.tick-800}}}); if(left(pl).length)choose(at(pl),/harvest|gather|reap/); await run(5); return has('grain')>0})
await T('sow an inner plot','plant',async()=>{const N4=[[1,0],[-1,0],[0,1],[0,-1]],S2=new Map(Object.entries(W.nodes).filter(([,n])=>n.type==='plot').map(([i,n])=>[n.x+','+n.y,i])); let q,b; for(const [k,i] of S2){const [x,y]=k.split(',').map(Number); if(N4.every(([a,b])=>S2.has((x+a)+','+(y+b))||free(x+a,y+b))){b=null; for(let d=2;d<20&&!b;d++)if(free(x+d,y))b={x:x+d,y}; if(b){q={x,y,i};break}}} const ring={}; for(const [a,c] of N4)if(!S2.has((q.x+a)+','+(q.y+c)))ring['ring'+a+c]={type:'plot',x:q.x+a,y:q.y+c}; await sit({...b,pack:[['seeds',3]],nodes:ring}); choose([q.x,q.y],/sow|plant/); await run(60,()=>P().crops?.[q.i]); return !!P().crops?.[q.i]})
await T('sapling','sapling',async()=>{await sit({...pos(gp),pack:['sapling'],lvl:99}); choose(at(gp),/plant/); await run(3); return !!st().nodes[gp.id].sownAt})
// buck
const shore=(()=>{for(let y=150;y<300;y++)for(let x=140;x<600;x++)if(free(x,y)&&WG.isWater(g,x+1,y))return{x,y}})()
await T('setbuck','setbuck',async()=>{await sit({...shore,pack:Array(4).fill('logs'),lvl:99}); choose(0,/buck/); await run(6); return Object.values(st().nodes).some(n=>n.type==='eel-buck'&&n.setBy===ID)})
await T('lift buck','lift',async()=>{await sit({...shore,lvl:99,nodes:{bk:{type:'eel-buck',x:shore.x-1,y:shore.y,setBy:ID,setAt:W.tick-E.BUCK_FILL_TICKS-5}}}); choose([shore.x-1,shore.y],/lift/); await run(3); return has('eel')>0})
// ---- market
const road=(()=>{for(let y=100;y<250;y++)for(let x=200;x<600;x++)if(free(x,y)&&!WG.onRoad(g,x,y)&&WG.onRoad(g,x+1,y)&&free(x-1,y)&&free(x,y+1)&&!Object.values(W.nodes).some(n=>Math.abs(n.x-x)+Math.abs(n.y-y)<3))return{x,y}})()
await T('raise stall','raise_market',async()=>{await sit({...road,pack:[...Array(9).fill('planks'),'iron-ore','iron-ore','planks']}); choose(0,/raise a stall/); await run(30,()=>Object.values(st().nodes).some(n=>n.type==='market')); return Object.values(st().nodes).some(n=>n.type==='market'&&n.by===ID)})
const mk=(o)=>({mk:{type:'market',x:road.x-1,y:road.y,by:ID,shelf:{},ask:0,coin:0,...o}}), mt=[road.x-1,road.y]
await T('stock stall','stock_market',async()=>{await sit({...road,pack:['logs'],nodes:mk({})}); go(spot(...mt),/put/); await run(3); return st().nodes.mk.shelf.logs===1})
await T('price stall','price_market',async()=>{await sit({...road,pack:['logs'],nodes:mk({shelf:{logs:2}})}); go(spot(...mt),/set|change/); doc.querySelector('#_askNum').value='37'; doc.querySelector('#_askYes').onclick(); await run(3); return st().nodes.mk.ask===37})
await T('take stall coin','take_market',async()=>{await sit({...road,nodes:mk({shelf:{logs:2},ask:5,coin:40})}); go(spot(...mt),/40 gold/); await run(3); return P().gold===5040})
await T('pull stall','dismantle_market',async()=>{await sit({...road,nodes:mk({shelf:{logs:2},ask:5})}); go(spot(...mt),/pull it down/); doc.querySelector('#_askYes').onclick(); await run(6); return !st().nodes.mk})
await T('buy from stall','buy',async()=>{await sit({...road,nodes:mk({shelf:{logs:2},ask:5,by:A}),others:[{x:road.x,y:road.y+1}]}); const rows=labels(menu(mt)).join(); if(!/5 gold/.test(rows))throw new Error('no price: '+rows); choose(mt,/buy one/); await run(3); return has('logs')===1})
await T('buy several from stall','buy',async()=>{await sit({...road,nodes:mk({shelf:{logs:9},ask:5,by:A}),others:[{x:road.x,y:road.y+1}]}); choose(mt,/buy several/); doc.querySelector('#_askNum').value='4'; doc.querySelector('#_askYes').onclick(); await run(8); return has('logs')===4&&st().nodes.mk.coin===20})
// ---- bank and road
const va=beside('vault'),so=beside('store')
await T('deposit','deposit',async()=>{await sit({...pos(va),pack:['logs']}); choose(0,/bank|deposit/); await run(3); return !has('logs')})
await T('deposit all',['deposit_all'],async()=>{await sit({...pos(va),pack:['logs','iron']}); go(va,/whole pack/); await run(3); return !has('logs')&&!has('iron')})
await T('withdraw','withdraw',async()=>{await sit({...pos(va),pack:['iron']}); choose(0,/bank|deposit/); await run(3); choose(at(va),/use the bank/,/iron/); await run(3); return has('iron')===1})
await T('consign','consign',async()=>{await sit({...pos(so),pack:['logs','iron']}); choose(at(so),/counter/,/seal everything/); await run(3); return !!P().consignment})
await T('release','release',async()=>{await sit({...pos(so),pack:['logs','iron']}); choose(at(so),/counter/,/seal everything/); await run(3); ctx.renderHud?.(); const b=doc.querySelector('[data-release]'); if(!b)throw new Error('no button'); b.click(); (doc.querySelector('[data-release]')).click(); await run(3); return !P().consignment})
await T('deliver','deliver',async()=>{await sit({...pos(so),pack:['logs','iron']}); choose(at(so),/counter/,/seal everything/); await run(3); const c=P().consignment; if(!c)throw new Error('none'); const last=c.route[c.route.length-1]; const b=beside('store',(m,id)=>id===last||(m.x===last?.x&&m.y===last?.y)); if(!b)throw new Error('route '+JSON.stringify(c).slice(0,200)); const cc={...c,leg:c.route.length}; await sit({...pos(b),pack:['logs','iron'],me:{consignment:cc}}); choose(at(b),/counter/,/discharge everything/); await run(8); return !P().inventory.some(s=>s&&!/hood/.test(s.item))||!P().consignment})
// ---- crossings, tolls, spans
for(const f of Object.keys(E.FERRY_PAIR)) await T('sail '+f,'sail',async()=>{const b=beside('ferry',(m,id)=>id===f); if(!b)throw new Error('no quay'); await sit({...pos(b),pack:['charter'],worn:{},lvl:99}); choose(at(b),/sail|board|cross|boat/); await run(4); const p=P(); return Math.hypot(p.x-b.x,p.y-b.y)>5})
const to=beside('tollgate')
await T('toll','pay',async()=>{await sit({...pos(to),pack:Array(6).fill('planks')}); if(left(to).length)choose(at(to),/pay|plank/); await run(3); return has('planks')<6})
const site=(()=>{for(let y=0;y<g.worldH;y++)for(let x=0;x<g.worldW;x++)if(WG.spanSiteAt(g,x,y))return{x,y}})()
await T('found span','found',async()=>{await sit({...site,pack:Array(6).fill('planks')}); if(!go(spot(site.x,site.y),/first plank/))0; await run(3); return Object.values(st().nodes).some(n=>n.type==='spanwork')})
await T('lay span','lay',async()=>{await sit({...site,pack:Array(6).fill('planks'),nodes:{sw:{type:'spanwork',x:site.x,y:site.y,need:g.span.pool,laid:1}}}); go(spot(site.x,site.y),/lay/); await run(4); return has('planks')<6})
// ---- rites
const os=beside('ossuary'),al=beside('altar'),bw=beside('bellwork'),ho=beside('hoard'),de=beside('dedication'),gr=beside('landmark',m=>E.GRAVABLE.has(m.kind)&&!m.name),ws=beside('landmark',m=>m.kind==='wellspring'),we=beside('well'),lg=beside('looking-glass'),mf=beside('midwinter-fire')
for(const b of ['bones','dragon-bones']) await T('bury '+b,'bury',async()=>{await sit({...pos(os),pack:[b]}); choose(0,/bury|rest/); await run(5); return !has(b)})
await T('offer','offer',async()=>{await sit({...pos(os),pack:['gold-bar']}); let m=menu(at(os)); const o=m.find(o=>/offer|give/.test(o.label??'')); m=pick(m,/offer|give/)??[]; if(m.length)pick(m,/gold/); await run(4); return !has('gold-bar')})
await T('turn','turn',async()=>{await sit({...pos(os),lvl:99,pack:[]}); let m=menu(at(os)); m=pick(m,/turn|barrow/)??[]; if(m.length)pick(m,/turn|yes|barrow/); await run(4); return P().turned===true||P().barrow===true||!!P().book})
await T('invoke at altar','invoke',async()=>{await sit({...pos(al),pack:Array(3).fill('quick-stone')}); if(left(al).length)choose(at(al),/press|sigil/); await run(3); return has('sigil')>0})
await T('invoke from pack','invoke',async()=>{await sit({...pos(al),pack:Array(3).fill('quick-stone')}); choose(0,/sigil/); await run(3); return has('sigil')>0})
await T('haul','haul',async()=>{await sit({x:348,y:303,lvl:99}); left(spot(348,304)); await run(3); return true})
await T('rifle','rifle',async()=>{await sit({...pos(ho),lvl:99}); choose(at(ho),/take the/); await run(3); return P().barrowed===true})
await T('dedicate','dedicate',async()=>{await sit({...pos(de),me:{name:'Somebody',gold:1e6}}); choose(at(de),/cut your name/); await run(3); return st().nodes[de.id].by===ID})
await T('grave','grave',async()=>{const o=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>({x:gr.n.x+a,y:gr.n.y+b})).find(q=>free(q.x,q.y)&&!(q.x===gr.x&&q.y===gr.y)); await sit({...pos(gr),pack:['graver'],others:[{...o,me:{name:'Another'}}]}); choose(at(gr),/cut/); await run(3); return st().nodes[gr.id].name==='Another'})
await T('drink well','drink',async()=>{await sit({...pos(we),me:{health:9}}); if(left(we).length)choose(at(we),/drink/); await run(3); return P().health>9})
await T('drink spring','drink',async()=>{await sit({...pos(ws),me:{health:9}}); choose(at(ws),/./)??0; left(ws); const m=menu(at(ws)); takeMenu(); h.press(ws.n.x,ws.n.y,false); pick(takeMenu(),/^drink/); await run(3); return true})
await T('looking glass','set_look',async()=>{await sit({...pos(lg)}); go(lg,/random/); await run(3); return true})
await T('keepsake','keepsake',async()=>{let t=W.tick; for(let k=0;k<400&&!E.midwinterOf(g,t);k++)t+=86400; await sit({...pos(mf),lvl:99,tick:t}); if(left(mf).length)choose(at(mf),/keepsake|take/); await run(3); return (P().keepsakes??[]).length>0})
await T('charter','charter',async()=>{await sit({...field,pack:['chart'],lvl:99}); choose(0,/charter/); await run(3); return has('charter')>0})
await T('sound horn','sound',async()=>{await sit({...field,worn:{offhand:'horn'}}); const e=Q('data-worn','offhand'); const w=doc.getElementById('worn'); w.dispatchEvent({type:'contextmenu',preventDefault(){},stopPropagation(){},target:{closest:()=>({dataset:{worn:'offhand'}})},clientX:1,clientY:1}); pick(takeMenu()??[],/sound the horn/i); await run(3); return true})
await T('survey','survey',async()=>{await sit({...field}); await run(2); const m=st().markers[0]; if(!m)throw new Error('no markers'); const q=P(); q.x=m.x;q.y=m.y; const c=has('chart'); await run(4); return true})
await T('drop','drop',async()=>{await sit({...field,pack:['logs']}); choose(0,/drop/); await run(3); return !has('logs')&&Object.values(st().ground).some(q=>q.item==='logs')})
await T('pickup','pickup',async()=>{await sit({...field,ground:{gg:{item:'logs',qty:1,x:field.x+1,y:field.y}}}); choose([field.x+1,field.y],/take/); await run(6); return has('logs')===1})
await T('unwield','unwield',async()=>{await sit({...field,worn:{weapon:'iron-sword'}}); const e=Q('data-worn','weapon'); if(e){e.click();e.click()} await run(3); return !P().equipment.weapon})
// ---- people of the island
for(const k of ['guard','smith','keeper']){const b=beside(k); await T('talk '+k,'talk',async()=>{await sit({...pos(b)}); if(left(b).length)choose(at(b),/talk|speak/); await run(3); return h.said().length>0})}
{const n=W.nodes['kpr-wizard-oberon']
for(const far of [1,6]) await T('talk oberon from '+far,'talk',async()=>{await sit({x:n.x-far,y:n.y,me:{gold:0}}); const e=left({n,x:n.x-far,y:n.y}); if(e.length)choose([n.x,n.y],/talk|speak/); await run(far+5); return has('staff')===1&&h.said().some(q=>/Take this staff/.test(q))})}
// ---- the mark on the little map goes when the walk it stood for does
{const n=W.nodes['kpr-wizard-oberon'], ev=c=>vm.runInContext(c,ctx)
const far=()=>ev('(()=>{const t=performance.now();return groundMarks(world,t,t).filter(m=>m.r===RING_FAR).length})()')
const tapMap=()=>{const r=ev('sunCv').getBoundingClientRect(); ev('sunCv').dispatchEvent({type:'pointerup',clientX:r.left+52+27,clientY:r.top+32})}
for(const [nm,then] of [['another walk',()=>L(n.x-1,n.y+4)],['a deed',()=>choose([n.x,n.y],/talk|speak/)],['nothing',null]])
  await T('little map, then '+nm,null,async()=>{await sit({x:n.x-6,y:n.y+4,mobs:{}}); await run(1); tapMap(); await run(2)
    if(far()!==1)throw new Error('no mark to begin with: '+far())
    if(then){then(); await run(1); return far()===0} await run(20); return far()===0})}
// ---- fighting, spells
const foe=(o={})=>({f1:{...Object.values(W.mobs).find(m=>m.type==='goblin'),x:field.x+1,y:field.y,health:200,hp:200,...o}})
for(const w of ['iron-sword','wooden-bow','crossbow','handgonne','staff','fire-siphon','iron-javelin','barb',null]) await T('attack with '+w,'attack',async()=>{await sit({...field,lvl:99,pack:[['arrows',20],['shot',20],'brimstone','brimstone','sigil',['iron-javelin',5]],worn:w?{weapon:w}:{},mobs:foe()}); choose([field.x+1,field.y],/attack/); await run(w==='handgonne'?40:12); return st().mobs.f1.health<200})
const GW=Object.keys(E.WEAPONS).filter(k=>E.WEAPONS[k].gambit)
for(const [w,may] of [['horn-bow',false],['dragonbow',false],['quick-sword',true]]) await T('the dragon, with '+w,may?'attack':null,async()=>{const d=Object.values(W.mobs).find(m=>m.type==='dragon'); await sit({...field,lvl:99,pack:[['arrows',20]],worn:{weapon:w},mobs:{d1:{...d,x:field.x+1,y:field.y,health:420,hp:420}}}); const was=deeds.length; choose([field.x+1,field.y],/attack/); await run(6); return may===deeds.slice(was).some(q=>q.type==='attack'&&q.ok)&&may===(st().mobs.d1.health<420)})
for(const w of GW) await T('gambit '+w,'gambit',async()=>{await sit({...field,lvl:99,pack:[['arrows',20],['shot',20],'brimstone'],worn:{weapon:w},mobs:foe()}); if(!h.armed())doc.getElementById('gambitbtn').click(); L(field.x+1,field.y); await run(6); if(h.armed())doc.getElementById('gambitbtn').click(); return deeds.some(d=>d.type==='gambit'&&d.ok)})
const cast=async(name,fx,then)=>T('cast '+name,null,async()=>{await sit(fx); ctx.drawBook(); const e=doc.querySelectorAll('[data-sp]').find(q=>q.getAttribute('title')===name); if(!e)throw new Error('not in the book'); e.click(); await then(); return deeds.some(d=>d.who==='me'&&d.ok&&!/walk|move/.test(d.type))})
await cast('mend',{...field,lvl:99,pack:['sigil'],me:{health:9}},async()=>{await run(3); if(P().health<=10)throw new Error('no healing')})
await cast('mend another',{...field,lvl:99,pack:['sigil'],worn:{weapon:'wand'},others:[{x:field.x+1,y:field.y,me:{health:9}}]},async()=>{L(field.x+1,field.y); await run(3); if(P().health&&st().players[A].health<=10)throw new Error('no healing')})
await cast('the stilling',{...field,lvl:99,pack:['sigil','sigil','sigil'],mobs:foe()},async()=>{L(field.x+1,field.y); await run(3)})
await cast('the sealing',{...field,lvl:99,pack:['sigil'],worn:{weapon:'goo-staff'},ground:{gg:{item:'iron',qty:1,x:field.x+1,y:field.y,by:ID}}},async()=>{L(field.x+1,field.y); await run(3)})
await cast('the unmaking',{...field,lvl:99,pack:['sigil'],worn:{weapon:'goo-staff'},ground:{gg:{item:'iron',qty:1,x:field.x+1,y:field.y}}},async()=>{L(field.x+1,field.y); await run(3); if(st().ground.gg)throw new Error('still there')})
for(const s of ['the rot','the taking','the waking','the withering']) await cast(s,{...field,lvl:99,pack:Array(4).fill('sigil'),worn:{weapon:'bone-staff'},mobs:foe(),me:{turned:true,book:'barrow',health:20}},async()=>{L(field.x+1,field.y); await run(3)})
await T('cast the rot out of a walk','rot',async()=>{await sit({...field,lvl:99,pack:Array(4).fill('sigil'),worn:{weapon:'bone-staff'},mobs:foe(),me:{turned:true,book:'barrow'}}); L(field.x-3,field.y); await run(2); if(P().x===field.x)throw new Error('never set off'); ctx.drawBook(); [...doc.querySelectorAll('[data-sp]')].find(q=>q.getAttribute('title')==='the rot').click(); L(field.x+1,field.y); await run(12); return deeds.some(d=>d.type==='rot'&&d.ok)})
await cast('transmute',{...pos(va),lvl:99,pack:['iron'],worn:{weapon:'staff'}},async()=>{h.inv('0',false); await run(4); if(has('iron'))throw new Error('kept')})
// ---- two citizens
const X=field.x+1,Y=field.y,two=(o={},m={})=>({...field,lvl:99,...m,others:[{x:X,y:Y,lvl:99,...o,me:{name:'Another',...(o.me??{})}}]})
await T('trade',['trade','settle'],async()=>{await sit({...two({pack:['iron']}),pack:['logs']}); choose([X,Y],/trade/); await run(2); other(1,{type:'trade',with:ID,slots:[0],gold:0}); await run(2); h.inv('0',false); await run(2); const b=Q('data-tsettle'); if(!b)throw new Error('no accept button'); b.click(); await run(2); other(1,{type:'settle',items:[{item:'logs',qty:1}],gold:0}); await run(3); return has('iron')===1&&!has('logs')})
await T('trade coin',['trade','settle'],async()=>{await sit({...two({pack:['iron']}),pack:[]}); choose([X,Y],/trade/); await run(2); other(1,{type:'trade',with:ID,slots:[0],gold:0}); await run(2); Q('data-tcoin','10').click(); await run(2); Q('data-tsettle').click(); await run(2); other(1,{type:'settle',items:[],gold:P().trade.gold}); await run(3); return has('iron')===1&&P().gold<5000})
await T('leave trade','untrade',async()=>{await sit(two()); choose([X,Y],/trade/); await run(2); Q('data-tleave').click(); await run(2); return !P().trade})
await T('befriend','befriend',async()=>{await sit(two()); choose([X,Y],/remember/); await run(2); return P().friends?.includes(A)})
await T('unfriend','unfriend',async()=>{await sit(two({},{me:{friends:[A]}})); choose([X,Y],/forget/); await run(2); return !P().friends?.includes(A)})
await T('follow',['follow','unfollow'],async()=>{await sit(two()); choose([X,Y],/fall in/); await run(2); const f=P().following===A; choose([X,Y],/fall out/); await run(2); return f&&!P().following})
const cal=Object.keys(E.SWORN)[0]
await T('teach',['teach'],async()=>{await sit(two({},{skills:{[E.SWORN[cal].skill]:100},me:{calling:cal}})); choose([X,Y],/apprentice/); await run(2); return !!P().apprentices?.[A]})
await T('part',['part'],async()=>{await sit(two({},{me:{calling:cal,apprentices:{[A]:W.tick}}})); choose([X,Y],/let .* go/); await run(2); return !P().apprentices?.[A]})
await T('mend by menu','mendp',async()=>{await sit({...two({me:{health:9}}),pack:['sigil'],worn:{weapon:'wand'}}); choose([X,Y],/mend/); await run(2); return st().players[A].health>9})
for(const c of Object.keys(E.SWORN)) await T('swear '+c,'swear',async()=>{await sit({...field,lvl:99,me:{walked:['wilds','heartlands','greenwood','crags','fens','downs','moor']}}); let m=menu([field.x,field.y]); m=pick(m,/swear a calling/)??[]; m=pick(m,new RegExp('on your '+E.SWORN[c].skill))??[]; m=pick(m,new RegExp('swear '+c.replace(/-/g,' ')+','))??[]; if(m.length)pick(m,/swear it/); await run(2); return P().calling===c})
await T('swear attested','swear',async()=>{await sit(two({skills:{[E.SWORN[cal].skill]:100},me:{calling:cal,apprentices:{[ID]:W.tick}}},{me:{walked:['wilds','heartlands','greenwood','crags','fens','downs','moor']}})); let m=menu([field.x,field.y]); m=pick(m,/swear a calling/)??[]; m=pick(m,new RegExp('on your '+E.SWORN[cal].skill))??[]; m=pick(m,new RegExp('swear '+cal.replace(/-/g,' ')+','))??[]; pick(m,/name/); await run(2); return P().calling===cal})
const wild=(()=>{for(let y=0;y<g.worldH;y++)for(let x=0;x<g.worldW;x++)if(free(x,y)&&free(x+1,y)&&E.inWilds(g,x,y)&&E.inWilds(g,x+1,y)&&!Object.values(W.mobs).some(m=>Math.hypot(m.x-x,m.y-y)<15))return{x,y}})()
await T('attack a citizen','attackp',async()=>{await sit({...wild,lvl:99,worn:{weapon:'iron-sword'},others:[{x:wild.x+1,y:wild.y,lvl:99,me:{name:'Another'}}]}); choose([wild.x+1,wild.y],/attack/); await run(10); return st().players[A].health<E.maxHealth(st().players[A])})
await T('gambit a citizen','gambit',async()=>{await sit({...wild,lvl:99,worn:{weapon:GW[0]},others:[{x:wild.x+1,y:wild.y,lvl:99,me:{name:'Another'}}]}); if(!h.armed())doc.getElementById('gambitbtn').click(); L(wild.x+1,wild.y); await run(5); if(h.armed())doc.getElementById('gambitbtn').click(); return true})
for(const [who,o,x] of [['a citizen',{...wild,others:[{x:wild.x+1,y:wild.y,lvl:99,me:{name:'Another'}}]},wild],['a beast',{...field,mobs:foe()},field]]) await T('a bow swung at '+who+' is said',null,async()=>{await sit({...o,lvl:99,pack:[['arrows',20]],worn:{weapon:'horn-bow'}}); vm.runInContext('toldClub=false',ctx); const was=h.said().length; if(h.armed())doc.getElementById('gambitbtn').click(); L(x.x+1,x.y); await run(8); return h.said().slice(was).some(q=>/^Too close to draw/.test(q))})
// An attack opens with the gambit when one is set and goes on after it, and is
// not taken over by whoever else is hitting you. Nor is a spell.
const fray=(()=>{for(let y=5;y<g.worldH-5;y++)for(let x=8;x<g.worldW-8;x++){let k=E.inWilds(g,x,y);for(let i=-6;i<7&&k;i++)for(let j=-2;j<3&&k;j++)k=free(x+i,y+j);if(k)return{x,y}}})()
const steel={body:'steel-plate'}, setG=(v)=>{if(h.armed()!==v)doc.getElementById('gambitbtn').click()}
// (sat down twice: the window goes after whoever the last one left it fighting)
const joined=async(dx,o)=>{await sit({...fray,beasts:false}); await run(1); await sit({...fray,beasts:false,worn:{weapon:'quick-dagger',...steel},...o,others:[{x:fray.x+dx,y:fray.y,worn:steel,me:{name:'Aa'}},{x:fray.x-1,y:fray.y,worn:steel,me:{name:'Bb'}}]})}
const onMe=()=>other(2,{type:'attackp',targetId:ID})
await T('attack opens with a set gambit and goes on','gambit',async()=>{await joined(1); setG(true); const m=menu([fray.x+1,fray.y]); const one=labels(m).filter(l=>/attack|gambit/.test(l)).length===1; pick(m,/^attack/); await run(4); return one&&P().action?.targetId===A&&!h.armed()})
await T('a set gambit goes at whoever began','gambit',async()=>{await joined(4); setG(true); onMe(); await run(7); const r=P().action?.targetId===B&&!h.armed(); setG(false); return r})
await T('attack one while another hits you','attackp',async()=>{await joined(4); onMe(); await run(2); const was=P().action?.targetId; pick(menu([fray.x+4,fray.y]),/^attack/); await run(7); return was===B&&P().action?.targetId===A})
// WALKING INTO REACH, AND NO NEARER: where the citizen is standing when the blow is sent
const far=(o={})=>sit({x:fray.x-6,y:fray.y,beasts:false,worn:{weapon:'wooden-bow',...steel},pack:[['arrows',40]],...o,others:[{x:fray.x+6,y:fray.y,worn:steel,me:{name:'Aa'}}]})
const gapA=()=>Math.max(Math.abs(P().x-st().players[A].x),Math.abs(P().y-st().players[A].y))
for(const [wp,pk,gap,o] of [['wooden-bow',[['arrows',40]],4],['wooden-bow',[['fire-arrows',40]],2],['dragonbow',[['arrows',40]],9],['fire-siphon',[['brimstone',40]],2],['quick-sword',[],1]])
  await T('attack from far with '+wp+' '+(pk[0]?.[0]??''),'attackp',async()=>{await far({worn:{weapon:wp,...steel},pack:pk}); pick(menu([fray.x+6,fray.y]),/^attack/); await run(16,()=>P().action?.targetId===A); const r=P().action?.targetId===A&&gapA()===E.WEAPONS[wp].reach-(pk[0]?.[0]==='fire-arrows'?2:0); if(!r)throw new Error('stood at '+gapA()); await run(3); return gapA()===Math.max(1,E.WEAPONS[wp].reach-(pk[0]?.[0]==='fire-arrows'?2:0))})
await T('attack one who walks away, from reach','attackp',async()=>{await far(); pick(menu([fray.x+6,fray.y]),/^attack/); await run(3); other(1,{type:'walk',dx:0,dy:1,steps:2}); await run(14,()=>P().action?.targetId===A); if(gapA()!==4)throw new Error('stood at '+gapA()); return P().action?.targetId===A})
await T('attack one who comes at you, at once','attackp',async()=>{await far(); pick(menu([fray.x+6,fray.y]),/^attack/); await run(1); other(1,{type:'walk',dx:-1,dy:0,steps:3}); await run(12,()=>P().action?.targetId===A); if(gapA()<3)throw new Error('stood at '+gapA()); return P().action?.targetId===A})
await T('a far gambit goes from reach','gambit',async()=>{await far({worn:{weapon:'horn-bow',...steel}}); setG(true); pick(menu([fray.x+6,fray.y]),/^attack/); await run(16,()=>!h.armed()); if(gapA()!==E.WEAPONS['horn-bow'].reach)throw new Error('stood at '+gapA()); await run(4); return P().action?.targetId===A})
await T('walk in and cast while another hits you','withering',async()=>{await joined(5,{worn:{weapon:'bone-staff',...steel},pack:Array(12).fill('sigil'),me:{turned:true,book:'barrow',calling:'sorcerer'}}); onMe(); await run(2); [...doc.querySelectorAll('[data-sp]')].find(e=>/withering/.test(e.getAttribute('title')||'')).click(); L(fray.x+5,fray.y); await run(8); return true})
await T('unload','unload',async()=>{const q=wild; await sit({...q,nodes:{ct:{type:'cart',x:q.x-1,y:q.y,shelf:{'gold-bar':2},until:W.tick+9999}}}); choose([q.x-1,q.y],/take the/); await run(3); return has('gold-bar')>0})
await T('stint','stint',async()=>{await sit({...field}); const e=doc.getElementById('mystint'); e.click(); pick(takeMenu(),/15 minutes/); await run(3); return !!P().stint})
const threw=[...new Set(winErrors)]
for(const r of res)console.log(r)
for(const e of threw)console.log('THREW '+e)
console.log(`\n${n} deeds pressed through the window, ${n-res.length} did what they say`)
process.exit(res.length||threw.length||!n?1:0)
