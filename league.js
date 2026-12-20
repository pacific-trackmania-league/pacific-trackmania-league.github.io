// The same match ledger drives the standings, brackets and all profiles.
const franchises = [
 ['Evergreen','Seattle, WA','Velo Moss kepler Oren'],
 ['Orcas','Tacoma, WA','Kaio shio reef Jetty'],
 ['Summit','Portland, OR','Niko Slate riff Riven'],
 ['Redline','Spokane, WA','Axel bitcrush Blink Finch'],
 ['Cobras','Bellingham, WA','glide Kestrel jaybird Sage'],
 ['Timber','Salem, OR','Wes breezy Dash Dusty'],
 ['Vortex','Vancouver, WA','skew Tidal Lyric Taro'],
 ['Frost','Bend, OR','Sleet NovaGlide pixel Eli'],
 ['Skyscrapers','San Francisco, CA','AeroWest Rook northbound Vale'],
 ['Solstice','San Diego, CA','Kiro daylight Melo Remy'],
 ['Breakers','Santa Cruz, CA','kayzeo Seabass benny Marlin'],
 ['Monarchs','Sacramento, CA','Crown UrbanGamer nixie SunnyD'],
 ['Redwoods','Medford, OR','terryB Jett alder Cosmo'],
 ['Sidewinders','Fresno, CA','Haze Rio Wavy Clutch'],
 ['Lightning','Los Angeles, CA','Pulse shiftz ivory Rain'],
 ['Snakes','San Jose, CA','Lyne maeve Arlo Milo']
].map(([name,city,list],idx)=>({id:name.toLowerCase(),idx,name,city,conf:idx<8?'North':'South',list:list.split(' ')}))
// Franchise slots stay stable when a club changes its identity.
const rebrands=[
 {year:2023,idx:3,name:'Rush',city:'Spokane, WA'},
 {year:2024,idx:15,name:'Quakes',city:'Oakland, CA'},
 {year:2025,idx:5,name:'Pioneers',city:'Eugene, OR'},
 {year:2025,idx:14,name:'Comets',city:'Anaheim, CA'},
 {year:2026,idx:1,name:'Tritons',city:'Tacoma, WA'},
 {year:2027,idx:4,name:'Talons',city:'Bellingham, WA',kind:'replacement'},
 {year:2027,idx:14,name:'Sparks',city:'Los Angeles, CA',kind:'rename'},
 {year:2027,idx:15,name:'Echo',city:'San Jose, CA',kind:'rename'}
]
function lineupFor(year){
 return franchises.map(c=>{
  const old=rebrands.find(r=>r.idx===c.idx&&r.year>year)
  return old?{...c,name:old.name,city:old.city,id:old.name.toLowerCase()}:c
 })
}
const teamIndex=Object.fromEntries([...franchises,...rebrands].map(c=>[c.name.toLowerCase(),c.idx]))
const names=Object.fromEntries(franchises.flatMap(c=>c.list).map(n=>[n,{id:n,name:n}]))
const changes=[
 [],
 [[0,2,'flint'],[5,2,6,1],[10,0,13,1],[7,2,'luge'],[3,3,6,3]],
 [[11,1,8,0],[6,1,2,0],[13,1,10,2],[15,2,'lowpass'],[0,3,12,3]],
 [[2,2,5,1],[3,1,0,2],[8,1,11,2],[14,0,'Juno'],[14,3,'Len']],
 [[7,2,4,1],[15,2,6,0],[10,1,12,2],[1,2,'Nori'],[8,2,'Weston'],[9,3,11,3]],
 [[11,1,14,2],[9,1,11,0],[0,1,2,0],[5,1,'Dovetail'],[13,1,'Zipline'],[2,3,'Lux']],
 [[13,0,'stutter'],[12,1,14,2],[3,0,2,1],[11,1,7,2],[6,0,'GusTM'],[8,3,10,3]],
 [[13,2,1,1],[5,2,7,1],[8,1,10,0],[15,1,'soundcheck'],[0,2,'sumi'],[4,3,5,3]],
 [[8,2,'Coda'],[12,0,15,2],[2,1,5,1],[7,0,4,0],[9,1,'Sunkist'],[1,0,'Reiko'],[12,3,'Vee']],
 [[11,1,9,2],[8,1,14,1],[1,1,2,1],[4,2,3,2],[13,2,'Dune'],[6,2,'aiko'],[10,1,'offsuit'],[7,3,11,3]]
]
const tracks=['Westbound','Harbor Loop','Cinder Cone','Bayside','Long Exposure','Driftwood','Red Shift','Sound Barrier','Cloud Cover','Union Station','Switchback','Gold Coast','Backshore','Alpenglow','Underpass','King Tide','Fruitvale','Sunbreak','Ridgeline','Lands End','Blacktop','Last Light','South Jetty','Trailhead','Cable Run','Side Street','Point Reyes','Moonrise','Slipstream','Hawthorne','Alley Oop','Twin Peaks']
const regularWeeks=14, quarters=15, conferenceFinal=16, grandFinal=17
const weekName=n=>n<=regularWeeks?'Week '+n:['Quarterfinals','Conference finals','Grand final'][n-quarters]
const isCrossover=m=>franchises[m.teams[0]].conf!==franchises[m.teams[1]].conf
// The original position in each team's 22-match rotation determines its two starters.
const interleagueStarts=[3,5,8,10,13,15,18,20]
const localStarts=Array.from({length:22},(_,i)=>i+1).filter(n=>!interleagueStarts.includes(n))

function scheduleSeason(games,start,seasonSeed){
 // Keep the draw reproducible on every page and independent of the results.
 let state=seasonSeed*7919+47515
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const shuffle=list=>{
  for(let j=list.length-1;j>0;j--){
   const k=Math.floor(rand()*(j+1))
   ;[list[j],list[k]]=[list[k],list[j]]
  }
  return list
 }
 const groups=[0,8].map(n=>shuffle(Array.from({length:8},(_,j)=>j+n)))
 const slots=[0,7].map(start=>shuffle(Array.from({length:7},(_,i)=>i+1+start)))
 const weeks=Array.from({length:regularWeeks},()=>[])
 for(const game of games){
  if(isCrossover(game)){
   // Each club faces four teams from the opposite conference in each half.
   // The shifts give 4 or 5 cross-conference fixtures each week, all disjoint.
   const x=groups[0].indexOf(Math.min(...game.teams))
   const y=groups[1].indexOf(Math.max(...game.teams))
   const half=(x>>2)^(y>>2)
   game.week=slots[half][(x%4+3*(y%4)+3*(x>>2))%7]
  }
  weeks[game.week-1].push(game)
 }
 for(const week of weeks){
  // Two fixtures sharing a team must use opposite days. The two sets of
  // pairings form paths or even cycles, so each component can flip freely.
  const byClub=Array.from({length:16},()=>[])
  for(const game of week)for(const n of game.teams)byClub[n].push(game)
  const assigned=new Set()
  let balance=0
  for(const first of shuffle(week)){
   if(assigned.has(first))continue
   const sides=[[],[]]
   const visit=(game,side)=>{
    if(assigned.has(game))return
    assigned.add(game)
    sides[side].push(game)
    for(const n of game.teams)for(const neighbor of byClub[n])visit(neighbor,1-side)
   }
   visit(first,0)
   const diff=sides[0].length-sides[1].length
   if(diff*balance>0||(!diff||!balance)&&rand()<.5)sides.reverse()
   balance+=sides[0].length-sides[1].length
   sides.forEach((day,k)=>day.forEach(game=>{
    game.date=dateShift(start,(game.week-1)*7+(k?0:-3))
   }))
  }
 }
 games.sort((a,b)=>a.date.localeCompare(b.date))
}
const crossoverSeeds=[1,34,3,6,132,14,2,3,20,1]
const captainSeats=[0,1,0,0,1,0,1,0,2,0,0,0,1,1,0,1]
const pairings=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]]
const scorePts=(w,l)=>w>l?(l===2?2:3):(w===2?1:0)
function dateShift(start,days){return new Date(+start+86400000*days).toISOString().slice(0,10)}
// Season indices alternate spring and fall, starting in 2022.
// Career keys stay fixed when a current display name is edited.
const staffBook={
 northcut:['northcut','Cut'],keel:['keel.tm','Keel'],switchback:['Switchback','Switch'],split:['split_41','Split'],
 grip:['lowgrip','Grip'],grain:['woodgrain','Grain'],rotation:['rotationz','Ro'],cold:['coldstart','Cold'],
 ghostline:['Ghostline','Josh'],goldie:['goldenhour','Goldie'],swell:['southswell','Swell'],miles:['miles916','Miles'],
 canopy:['canopyTM','Canopy'],clutch:['clutchless','Clutch'],afterglow:['afterglow','Glow'],pace:['offpace','Pace'],
 static:['static.exe','Static'],ocean:['ocean_55','Ocean'],coastbound:['coastbound','Nate'],
 camber:['zerocamber','Camber'],flick:['flicker','Flick'],latch:['latchkey','Latch'],
 delta:['delta.v','Delta'],shunt:['shunt_08','Shunt'],relay:['relayTM','Relay'],hush:['hush.zip','Hush'],
 sector:['sector3','Sector'],flow:['flowstate','Flow'],apex:['apex.wav','Apex'],slip:['sl1pstream','Slip']
}
// Each change starts with the indicated season and lasts until the next one.
const staffHistory=[
 ['delta',3,'northcut'],['ocean',8,'keel'],['ghostline',2,'switchback'],['static',2,'split',6,'slip',9,'split'],
 ['latch',6,'sector',10,'grip'],['northcut',2,'grain',7,'relay',9,'grain'],['relay',4,'rotation',7,'grain',9,'rotation'],['cold'],
 ['hush',2,'ghostline'],['flow',5,'goldie'],['goldie',4,'swell',7,'flow',10,'swell'],['miles',4,'delta',7,'hush',10,'miles'],
 ['canopy',5,'static',8,'canopy'],['shunt',4,'slip',6,'clutch'],['swell',3,'afterglow',7,'shunt',9,'afterglow'],['apex',4,'pace',7,'split',9,'slip',10,'pace']
]
// [team slot, first season, last season, assistant]. No assistant outside these stints.
const assistantStints=[
 [2,1,1,'switchback'],[15,1,3,'slip'],[1,1,1,'split'],[2,2,3,'rotation'],
 [8,3,10,'coastbound'],[7,4,10,'flick'],[0,4,5,'clutch'],[3,4,5,'sector'],
 [1,6,7,'keel'],[1,8,10,'camber'],[0,8,9,'grip'],[12,9,9,'pace'],[3,9,9,'swell']
]
function assignStaff(club,i,edits={}){
 const n=club.idx,line=staffHistory[n]
 let key=line[0]
 for(let k=1;k<line.length;k+=2)if(i>=line[k])key=line[k+1]
 const second=assistantStints.find(([team,start,end])=>team===n&&start<=i&&i<=end)?.[3]||null
 const coachData=id=>({handle:staffBook[id][0],nickname:staffBook[id][1]})
 return {...club,coach:key==='ghostline'&&n!==8?{handle:'Ghostline',nickname:'Ghost'}:coachData(key),coachKey:key,assistantKey:second,assistant:second?coachData(second):null,...edits}
}
function staffPositions(clubs){
 return clubs.flatMap(c=>['coach','assistant'].filter(slot=>c[slot]).map(slot=>({team:c.idx,slot,key:c[slot+'Key'],person:c[slot]})))
}
function staffDirectoryData(s){
 const people=Object.fromEntries(Object.entries(staffBook).map(([id,[handle,nickname]])=>[id,{handle,nickname}]))
 for(const {key,person} of [...(s.staffMoves||[]),...staffPositions(s.clubs)])people[key]=person
 return people
}
function mapPack(i){
 const first=((i+5)*3)%21
 return tracks.slice(first,first+11)
}
function makeSeason(i,prev,seed,crossSeed=crossoverSeeds[i]){
 const year=2022+Math.floor(i/2),fall=i%2,label=(fall?'Fall ':'Spring ')+year
 const clubs=lineupFor(year).map(c=>assignStaff(c,i))
 const t=new Date(Date.UTC(year,fall?7:1,fall?15:1))
 const start=new Date(Date.UTC(year,t.getUTCMonth(),t.getUTCDate()+(6-t.getUTCDay()+7)%7))
 const rosters=prev?prev.rosters.map(r=>[...r]):clubs.map(c=>[...c.list])
 const moves=[]
 changes[i].forEach(([a,b,c,d],k)=>{
  const date=dateShift(start,-7-(changes[i].length-k)*3)
  const old=rosters[a][b]
  if(typeof c==='number'){
   const incoming=rosters[c][d]
   moves.push({id:old,from:a,to:c,date},{id:incoming,from:c,to:a,date})
   rosters[a][b]=incoming;rosters[c][d]=old
  }else{
   names[c]={id:c,name:c}
   rosters[a][b]=c
   moves.push({id:old,from:a,to:null,date},{id:c,from:null,to:a,date})
  }
 })
 if(!i)rosters.forEach((r,n)=>r.forEach(id=>moves.push({id,from:null,to:n,date:dateShift(start,-14)})))
 const captains=rosters.map((r,n)=>{
  if(n===8&&year>=2024)return 'UrbanGamer'
  if(prev&&r.includes(prev.captains[n]))return prev.captains[n]
  return r[captainSeats[n]]
 })
 const entries=clubs.map(c=>({team:c.idx,w:0,l:0,diff:0,pts:0,mf:0,form:[]}))
 let state=seed
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const mix=list=>{for(let j=list.length-1;j>0;j--){const k=Math.floor(rand()*(j+1));[list[j],list[k]]=[list[k],list[j]]}return list}
 const power=i===9?[.83,.78,.65,.54,.47,.42,.37,.3,.79,.83,.76,.47,.57,.43,.38,.29]:clubs.map(()=>.22+.66*rand())
 power[8]=[.64,.71,.7,.85,.79,.72,.76,.83,.87,.79][i]
 const games=[]
 function play(a,b,week,rotation=week+8){
  const winTarget=week===grandFinal?4:3
  const pick=n=>{
   const r=rosters[n]
   if(week>regularWeeks){
    const captain=captains[n]
    const partner=r.filter(id=>id!==captain)[(rotation+n+i)%3]
    return [captain,partner]
   }
   // All six pairings rotate, plus a few extra starts for the top pair.
   const order=[captains[n],...r.filter(id=>id!==captains[n])]
   const round=(rotation-1+n*7+i*3)%22
   const pair=round<18?pairings[round%6]:[[0,1],[0,2],[1,3],[0,1]][round-18]
   return pair.map(k=>order[k])
  }
  const drivers=[pick(a),pick(b)]
  const maps=[],points=[0,0],pool=mix(mapPack(i))
  const chance=.5+(.79*(power[a]-power[b]))+(rand()-.5)*.22
  while(Math.max(...points)<winTarget){
   let side=rand()<chance?0:1
   // Fall 2026 was decided on the last map of the grand final.
   if(i===9&&week===grandFinal&&maps.length===6)side=0
   const scores=[Math.floor(3+rand()*7),Math.floor(3+rand()*7)]
   scores[side]=10
   maps.push({name:pool.pop(),scores});points[side]++
  }
  const winner=points[0]>points[1]?a:b
  const match={id:games.length,date:week>regularWeeks?dateShift(start,(week-1)*7):null,week,teams:[a,b],drivers,maps,points,winner}
  games.push(match)
  if(week<=regularWeeks)[a,b].forEach((n,j)=>{
    const e=entries[n],p=points[j],q=points[1-j]
    if(winner===n)e.w++;else e.l++
    e.pts+=scorePts(p,q);e.diff+=p-q;e.mf+=p
  })
  return winner
 }
 const tables=[]
 for(let k=0;k<2;k++){
  const round=mix(clubs.slice(8*k,8*k+8).map(c=>c.idx))
  for(let w=1;w<=regularWeeks;w++){
   for(let g=0;g<4;g++){
    const pair=[round[g],round[7-g]]
    if(((w-1)%7+g)%2===+(w>7))pair.reverse()
    play(...pair,w,localStarts[w-1])
   }
   round.splice(1,0,round.pop())
  }
 }
 // Use an independent draw for cross-conference fixtures so legacy map results stay intact.
 const playoffState=state
 state=crossSeed
 const north=mix([0,1,2,3,4,5,6,7]),south=mix([8,9,10,11,12,13,14,15])
 interleagueStarts.forEach((rotation,j)=>{
  north.forEach((a,k)=>{
   const b=south[(k+j)%8]
   play(...(j%2?[b,a]:[a,b]),0,rotation)
  })
 })
 state=playoffState
 scheduleSeason(games,start,seed)
 games.forEach((m,id)=>{
  m.id=id
  m.teams.forEach(n=>entries[n].form.push(id))
 })
 for(let k=0;k<2;k++){
  let rank=entries.slice(k*8,k*8+8).sort((a,b)=>b.pts-a.pts||b.diff-a.diff||b.mf-a.mf||b.w-a.w||clubs[a.team].name.localeCompare(clubs[b.team].name))
  rank.forEach((e,n)=>e.rank=n+1)
  tables.push(rank)
 }
 const semifinalists=tables.flatMap(r=>[play(r[0].team,r[3].team,quarters),play(r[1].team,r[2].team,quarters)])
 const finalists=[play(...semifinalists.slice(0,2),conferenceFinal),play(...semifinalists.slice(2),conferenceFinal)]
 const champ=play(...finalists,grandFinal)
 const drivers=Object.fromEntries(rosters.flatMap((r,team)=>r.map(id=>[id,{id,team,w:0,l:0,maps:0,diff:0,starts:[]}])))
 games.forEach(m=>m.drivers.forEach((pair,j)=>pair.forEach(id=>{
  let d=drivers[id]; d.starts.push(m.id)
  if(m.winner===d.team)d.w++;else d.l++
  d.maps+=m.points[j];d.diff+=m.points[j]-m.points[1-j]
 })))
 return {i,year,clubs,label,slug:label.toLowerCase().replace(' ','-'),rosters,captains,drivers,moves:moves.reverse(),entries,tables,games,champ,finalists,semifinalists}
}
const seasons=[]
;[1936,3441,2000,1939,2028,2059,3655,2916,2201,551].forEach((seed,i)=>seasons.push(makeSeason(i,seasons[i-1],seed)))
// Rebuild the season from published results in fixture order. Edits and undo
// replay the same schedule, so they cannot double-count starts or standings.
function springCalendar(previous,seed,results={}){
 const config=results[-1]||{}
 const year=2027,clubs=lineupFor(year).map(c=>assignStaff(c,previous.i+1,config.teams?.[c.idx])),start=new Date(Date.UTC(year,1,6))
 const rosters=previous.rosters.map(r=>r.slice()),captains=previous.captains.slice()
 const moves=rebrands.filter(r=>r.year===year&&r.kind==='replacement')
  .flatMap(({idx})=>rosters[idx].map(id=>({id,from:idx,to:idx,date:'2026-12-20'})))
 if(config.rosters){
  rosters.splice(0,16,...config.rosters.map(r=>r.slice()))
  captains.splice(0,16,...config.captains)
  moves.unshift(...config.moves)
  moves.sort((a,b)=>b.date.localeCompare(a.date))
 }
 const drivers=Object.fromEntries(rosters.flatMap((r,team)=>r.map(id=>[id,{id,team,w:0,l:0,maps:0,diff:0,starts:[]}])))
 for(const move of moves)if(move.current&&move.from!==null&&!drivers[move.id])drivers[move.id]={id:move.id,team:move.from,former:true,w:0,l:0,maps:0,diff:0,starts:[]}
 const entries=clubs.map(c=>({team:c.idx,rank:null,w:0,l:0,diff:0,pts:0,mf:0,form:[]}))
 const tables=[0,8].map(n=>entries.slice(n,n+8).sort((a,b)=>clubs[a.team].name.localeCompare(clubs[b.team].name)))
 const games=[]
 const add=(teams,week)=>games.push({teams,week,scheduled:true})
 let state=seed
 const shuffle=list=>{
  for(let j=list.length-1;j>0;j--){
   state=(Math.imul(1664525,state)+1013904223)>>>0
   const k=Math.floor((state/4294967296)*(j+1))
   ;[list[k],list[j]]=[list[j],list[k]]
  }
  return list
 }
 const groups=[0,8].map(base=>shuffle(clubs.slice(base,base+8).map(c=>c.idx)))
 // Each divisional opponent appears once per half, with the sides swapped.
 for(const group of groups){
  const ring=group.slice()
  for(let w=1;w<=regularWeeks;w++){
   for(let g=0;g<4;g++){
    const pair=[ring[g],ring[7-g]]
    if(((w-1)%7+g)%2===+(w>7))pair.reverse()
    add(pair,w)
   }
   ring.splice(1,0,ring.pop())
  }
 }
 groups[0].forEach((a,x)=>groups[1].forEach((b,y)=>add((x+y)%2?[b,a]:[a,b],0)))
 scheduleSeason(games,start,seed)
 const spring={staffMoves:config.staffMoves||[],i:previous.i+1,year,clubs,label:'Spring 2027',slug:'spring-2027',upcoming:true,rosters,captains,drivers,moves,entries,tables,games,champ:null,finalists:[],semifinalists:[],played:0,regularComplete:false}
 function apply(m,id){
  m.id=id
  const result=results[id]
  if(!result)return
  const points=[0,0]
  for(const map of result.maps)points[map.scores[0]>map.scores[1]?0:1]++
  const winner=m.teams[points[0]>points[1]?0:1]
  Object.assign(m,{scheduled:false,drivers:result.drivers,maps:result.maps,points,winner})
  spring.played++
  m.teams.forEach((n,j)=>{
   const p=points[j],q=points[1-j]
   if(m.week<=regularWeeks){
    const e=entries[n]
    e.form.push(id)
    if(winner===n)e.w++;else e.l++
    e.pts+=scorePts(p,q);e.diff+=p-q;e.mf+=p
   }
   for(const driverId of m.drivers[j]){
    const d=drivers[driverId]
    d.starts.push(id)
    if(winner===n)d.w++;else d.l++
    d.maps+=p;d.diff+=p-q
   }
  })
 }
 games.forEach(apply)
 if(!spring.played)return spring
 for(const table of tables){
  table.sort((a,b)=>b.pts-a.pts||b.diff-a.diff||b.mf-a.mf||b.w-a.w||franchises[a.team].name.localeCompare(franchises[b.team].name))
  table.forEach((e,n)=>e.rank=n+1)
 }
 if(spring.played!==games.length)return spring
 spring.regularComplete=true
 // Only assign IDs to fixtures with both teams known. Results never select
 // their own opponents or contribute points to regular-season standings.
 function stage(week,pairs){
  return pairs.map(teams=>{
   const m={teams,week,date:dateShift(start,(week-1)*7),scheduled:true}
   apply(m,games.length)
   games.push(m)
   return m
  })
 }
 const q=stage(quarters,tables.flatMap(r=>[[r[0].team,r[3].team],[r[1].team,r[2].team]]))
 spring.semifinalists=q.filter(m=>!m.scheduled).map(m=>m.winner)
 if(spring.semifinalists.length<4)return spring
 const c=stage(conferenceFinal,[spring.semifinalists.slice(0,2),spring.semifinalists.slice(2)])
 spring.finalists=c.filter(m=>!m.scheduled).map(m=>m.winner)
 if(spring.finalists.length<2)return spring
 const [final]=stage(grandFinal,[spring.finalists])
 if(!final.scheduled){
  spring.champ=final.winner
  spring.upcoming=false
 }
 return spring
}
seasons.push(springCalendar(seasons.at(-1),2027,globalThis.PTL_RESULTS||{}))
const latest=seasons.at(-1)
const isPreseason=s=>s.upcoming&&!s.played
const seedsSet=s=>!s.upcoming||s.regularComplete
function placement(s,n){
 if(!seedsSet(s))return 'Pending'
 if(s.entries[n].rank>4)return 'Missed playoffs'
 if(s.champ===n)return 'Champion'
 if(s.finalists.includes(n))return s.upcoming?'Grand final':'Runner-up'
 return s.semifinalists.includes(n)?'Conference finals':'Quarterfinals'
}
// Drivers use a short name on the scoreboard and a full account name on profiles.
const handles={
 Oren:'Oren_88',Jetty:'southJetty',Riven:'RivenRoad',Finch:'finch.tm',Sage:'Sagebrush',Dusty:'dusty_tires',Taro:'taroMilk',Eli:'EliSlide',
 Vale:'valence',Remy:'remy84',Marlin:'BlueMarlin',SunnyD:'SunnyD_',Cosmo:'cosmoRun',Clutch:'clutchKick',Rain:'raincheck',Milo:'milo_07',Len:'LenDrives',Lux:'luxline',Vee:'VeeShift',
 Velo:'VeloCity_',Moss:'mossTM',flint:'flintlock',Kaio:'kaio.pnw',shio:'shio_22',reef:'Reefline',
 Niko:'NikoMode',Slate:'slategray',riff:'riff.wav',Axel:'AxelRacing',bitcrush:'bitcrush',Blink:'blinktwice',
 glide:'glide_TM',Kestrel:'Kestrel_9',jaybird:'jaybird',Wes:'WesOnWheels',breezy:'breezy',Dash:'Dash27',
 skew:'skewed',Tidal:'TidalRush',Lyric:'lyric.mp3',Sleet:'sleet.exe',NovaGlide:'NovaGlide',luge:'luge42',
 AeroWest:'AeroWest',Rook:'rookieMove',northbound:'northbound',Kiro:'kiroTM',daylight:'daylight',Melo:'melodic',
 kayzeo:'kayzeo',Seabass:'Seabass',benny:'bennyboy',Crown:'crown_916',Arlo:'ArloDrives',nixie:'nixie',
 terryB:'terryB',Jett:'JettLag',alder:'alderwood',Haze:'hazeydays',Rio:'RioTM',Wavy:'wavyrider',
 Pulse:'pulseCheck',shiftz:'shiftz',ivory:'ivoryKeys',Lyne:'lyneup',maeve:'maeveTM',lowpass:'lowpass',
 Juno:'junorbiter',Nori:'norimaki',Weston:'Weston_8',Dovetail:'Dovetail',Zipline:'Zipline',
 UrbanGamer:'UrbanGamer',GusTM:'GusTM',soundcheck:'soundcheck',sumi:'sumikko',Coda:'Coda_36',Sunkist:'Sunkist',
 Reiko:'reiko.runs',Dune:'dunebuggy',aiko:'aikoTM',offsuit:'offsuit',pixel:'pixelperfect',kepler:'Kepler_62',stutter:'stutterstep'
}
const nicknames={UrbanGamer:'Urban',NovaGlide:'Nova',AeroWest:'Aero',GusTM:'Gus',terryB:'Terry',bitcrush:'Bit',jaybird:'Jay',northbound:'North',daylight:'Day',kayzeo:'Kay',Seabass:'Bass',benny:'Ben',nixie:'Nix',shiftz:'Shift',lowpass:'Low',Dovetail:'Dove',Zipline:'Zip',soundcheck:'Check',Sunkist:'Sunny',offsuit:'Suit',breezy:'Bree',stutter:'Stu'}
let profiles=globalThis.PTL_RESULTS?.[-1]?.profiles||{}
for(const id of Object.keys(profiles))names[id]={id,name:id}
const driverName=id=>profiles[id]?.nickname||nicknames[id]||id
const driverHandle=id=>profiles[id]?.handle||handles[id]||id
const searchName=id=>[id,driverName(id),driverHandle(id)].join(' ').toLowerCase()
const rookieClass=new Set(['UrbanGamer','Kestrel','maeve','northbound','Arlo','Moss','Lyne','Jett','glide','reef'])
const rookieYear=id=>{
 const first=seasons.find(s=>s.drivers[id])
 return first&&(first.i||rookieClass.has(id))?first.year:null
}
