const $=selector=>document.querySelector(selector)
const navLinks={standings:'Standings',playoffs:'Playoffs',matches:'Matches',maps:'Maps',teams:'Teams',drivers:'Drivers',transfers:'Transfers',league:'Our League'}
const icons={
 down:'<path d="m6 9 6 6 6-6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.7v.1"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 search:'<circle cx="10.7" cy="10.7" r="7.5"/><path d="m16.3 16.4 5 5"/>',
 bracket:'<path d="M2 4h6v6H2m0 4h6v6H2M8 7h5v10H8m5-5h8"/>',
 cup:'<path d="M6 3h12v5q0 8-6 8T6 8zM6 5H2q0 6 5 6M18 5h4q0 6-5 6M12 16v4m-5 1h10"/>',
 filter:'<path d="M4 7h6m4 0h6M4 17h10m4 0h2"/><circle cx="12" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>'
}
const icon=name=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>'
const page=$('#page'),modal=$('#modal')
const fmt=(iso,year=false)=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',...(year?{year:'numeric'}:{})})
const confs=['North','South']
const reverseSeasons=seasons.slice().reverse()
let clubs=latest.clubs,sortedTeams=[]
const pct=d=>d.w+d.l?Math.round(100*d.w/(d.w+d.l))+'%':'—'
const pm=n=>(n>0?'+':'')+n
const diff=d=>'<span class="diff">'+pm(d)+'</span>'
const url=(p,s=season)=>'#/'+s.slug+'/'+p
const href=(p,s)=>'href="'+url(p,s)+'"'
const team=(n,s=season)=>`<a class="club" ${href('teams/'+s.clubs[n].id,s)}>${teamMark(s.clubs[n].id)}<span>${s.clubs[n].name}</span></a>`
const captain=(id,s=season)=>s.captains.includes(id)?'<span class="captain-mark" role="img" aria-label="Team captain" title="Team captain">C</span>':''
const rosterOrder=(n,s=season)=>[s.captains[n],...s.rosters[n].filter(id=>id!==s.captains[n])]
const driver=(id,s=season,showRole=true)=>`<a class="driver" ${href('drivers/'+id,s)}>${driverName(id)}${showRole?captain(id,s):''}<small>${driverHandle(id)}</small></a>`
let season=latest,view='standings',detail='',filter={}
function choice(label,id,options,value,pre=''){
 return `<label class="select ${pre?'with-icon':''}">${pre?icon(pre):''}<select id="${id}" aria-label="${label}">${options.map(([k,v])=>`<option value="${k}" ${String(k)===String(value)?'selected':''}>${v}</option>`).join('')}</select>${icon('down')}</label>`
}
function toolsBar(title,extra=''){
 return `<div class="heading"><div><div class="league">Pacific Amateur Trackmania League</div><h1>${title}</h1></div>
 <div class="page-tools">${extra}${choice('Season','season',reverseSeasons.map(s=>[s.slug,s.label]),season.slug,'calendar')}</div></div>`
}
const formatBtn=`<button class="format" aria-label="League format" data-show="format">${icon('info')} League format</button>`
const table=(labels,body,cls='')=>`<div class="table-scroll"><table class="${cls}"><thead><tr>${labels.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${body}</tbody></table></div>`
const sectionTitle=(title,sub='')=>`<div class="section-title"><h2>${title}</h2>${sub}</div>`
function confHead(c){return `<div class="banner ${c.toLowerCase()}"><h2>${c} Conference</h2></div>`}
function form(e){
 return `<div class="form">${e.form.slice(-5).map(id=>{
  const m=season.games[id],won=m.winner===e.team,op=m.teams.find(n=>n!==e.team)
  const text=weekName(m.week)+' · '+(won?'Won':'Lost')+' vs '+clubs[op].name+' · '+(m.teams[0]===e.team?m.points:m.points.slice().reverse()).join('–')
  return `<button data-game="${id}" aria-label="${text}" title="${text}"><span class="dot ${won?'win':'loss'}"></span></button>`
 }).join('')}</div>`
}
function standings(){
 if(isPreseason(season)){
  const body=season.tables.map((rank,k)=>{
   const rows=rank.map(e=>{
    const first=season.games.find(m=>m.teams.includes(e.team))
    const opponent=first.teams.find(n=>n!==e.team)
    return `<tr data-team="${e.team}"><td>${team(e.team)}</td><td>0</td><td>0</td><td>0</td><td><button data-game="${first.id}" class="opener-link">${fmt(first.date)} · ${clubs[opponent].name}</button></td></tr>`
   }).join('')
   return `<section class="panel standings">${confHead(confs[k])}${table(['Team','W','L','Pts','First match'],rows,'preseason-table')}</section>`
  }).join('')
  return toolsBar('Standings',formatBtn)+`<div class="preseason-line"><span>Standings begin ${fmt(season.games[0].date,true)}.</span><a class="league-link" ${href('matches')}>View schedule</a></div><div class="conference-grid">${body}</div>`+archive()
 }
 const qualified=seedsSet(season)
 const status=qualified?'':`<div class="preseason-line"><span>${season.played} of ${regularGames().length} matches completed</span><a class="league-link" ${href('matches')}>View schedule</a></div>`
 const legend=qualified?'<div><span class="qual-key"></span>Playoff qualification</div>':''
 const bracket=qualified?`<a class="key-help" ${href('playoffs')}>${icon('bracket')} View playoff bracket</a>`:''
 return toolsBar('Standings',formatBtn)+status+`<div class="conference-grid">${season.tables.map((rank,k)=>`
 <section class="panel standings">${confHead(confs[k])}
 ${table(['#','Team','MP','W','L','<abbr title="Map difference">MD</abbr>','Pts','Last 5'],rank.map(e=>
 `<tr class="${qualified&&e.rank<=4?'qualified':''}" data-team="${e.team}"><td>${e.rank}</td><td>${team(e.team)}</td><td>${e.w+e.l}</td><td>${e.w}</td><td>${e.l}</td><td>${diff(e.diff)}</td><td><strong>${e.pts}</strong></td><td>${form(e)}</td></tr>`).join(''),'rankings')}
 </section>`).join('')}</div>
 <div class="key">${legend}<div><span class="dot win"></span>Win</div><div><span class="dot loss"></span>Loss</div>${bracket}</div>`+archive()
}
function archive(){
 return `<section class="archive">${sectionTitle('Season archive')}<div class="panel">${table(['Season','Champion','Final','Runner-up','Season records'], reverseSeasons.filter(s=>!s.upcoming).map(s=>{
  const fin=s.games.at(-1)
  return `<tr><td><a class="strong" ${href('standings',s)}>${s.label}</a></td><td>${team(s.champ,s)}</td><td class="score">${[...fin.points].sort((a,b)=>b-a).join(' – ')}</td><td>${team(s.finalists.find(n=>n!==s.champ),s)}</td><td><div class="actions"><a ${href('standings',s)}>Standings</a><a ${href('playoffs',s)}>Bracket</a></div></td></tr>`
 }).join(''),'record-table archive-table')}</div></section>`
}
const filterTeams=()=>choice('Filter by team','club',[['all','All teams'],...sortedTeams.map(c=>[c.idx,c.name])],filter.club)
const filterConfs=()=>choice('Filter by conference','conference',[['all','All conferences'],...confs.map(c=>[c,c+' Conference'])],filter.conference)
const inConf=n=>!filter.conference||filter.conference==='all'||clubs[n].conf===filter.conference
const inClub=n=>!filter.club||filter.club==='all'||n===+filter.club
const noMatches=text=>`<div class="empty"><p>${text}</p><button data-show="clear" class="plain-btn">Clear filters</button></div>`
const fixtureDate=m=>new Date(m.date+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})
function matchList(matches,showWeek=true){
 const row=m=>{
  const r=regularRivalry(m)
  const date=m.week<=regularWeeks?fixtureDate(m):fmt(m.date)
  const header=r?`<span class="rival-name">${r.name||'Rivalry'}</span>`:''
  return `<button data-game="${m.id}" class="match${m.scheduled?' scheduled':''}${r?' rivalry '+rivalryClass(r):''}" ${r?rivalryTheme(r,m):''}>
   ${r?rivalryScene(r,m):''}
   <span class="fixture-label">${header}<span class="match-date">${date}${showWeek?' <span>'+roundTitle(m)+'</span>':''}</span></span>
   <span class="pair"><span class="opponent ${m.winner===m.teams[0]?'won':''}">${clubs[m.teams[0]].name}${teamMark(clubs[m.teams[0]].id)}</span><span class="score">${m.scheduled?'vs':m.points.join(' – ')}</span>
   <span class="opponent ${m.winner===m.teams[1]?'won':''}">${teamMark(clubs[m.teams[1]].id)}${clubs[m.teams[1]].name}</span></span>
   <span class="view-match">${m.scheduled?'Match preview':'Match details'}</span></button>`
 }
 return '<div class="panel match-list">'+matches.map(row).join('')+'</div>'
}
function clubChanges(){
 const rows=[...rebrands].reverse().map(({year,idx,kind})=>{
  const now=seasons.find(s=>s.year===year),before=seasons[now.i-1]
  return `<tr><td><a ${href('teams',now)}>${now.label}</a>${kind?'<small>'+(kind==='rename'?'Rebrand':'New team')+'</small>':''}</td><td>${team(idx,before)}<small>${before.clubs[idx].city}</small></td><td>${team(idx,now)}<small>${now.clubs[idx].city}</small></td></tr>`
 }).join('')
 return sectionTitle('Team changes')+'<section class="panel">'+table(['Effective','Former team','New team'],rows,'record-table team-changes')+'</section>'
}
function staffOf(c){
 const jobs=c.coach?[{c,key:c.coachKey,person:c.coach,role:'Head coach'}]:[]
 if(c.assistant)jobs.push({c,key:c.assistantKey,person:c.assistant,role:'Assistant coach'})
 return jobs
}
const coachPath=key=>'teams/coaches/'+key
function staffLink({person,key,role},s=season){
 return `<a class="coach-line" ${href(coachPath(key),s)}><span>${role}</span> <strong>${person.nickname}</strong> <span class="coach-tag">· ${person.handle}</span><span class="staff-arrow" aria-hidden="true">›</span></a>`
}
const vacancy=c=>c.coach?'':'<div class="coach-line"><span>Head coach</span> Vacant</div>'
function coachLine(c){
 return `<div class="team-staff">${vacancy(c)}${staffOf(c).map(job=>staffLink(job)).join('')}</div>`
}
function staffDirectory(c){
 return `<div class="coach-entry">${team(c.idx)}<div>${vacancy(c)}${staffOf(c).map(({key,person,role})=>`<a ${href(coachPath(key))}><small>${role}</small><strong>${person.nickname}</strong> <span>${person.handle}</span></a>`).join('')}</div></div>`
}
// Rewind staffing events so the original offseason changes and later moves stay distinct.
function staffHistoryFor(s){
 const current=staffPositions(s.clubs).map(p=>({...p,end:null}))
 const jobs=[...current]
 for(const move of [...(s.staffMoves||[])].reverse()){
  if(move.to){
   const index=current.findIndex(p=>p.key===move.key)
   const [job]=current.splice(index,1)
   job.start=move.date
  }
  if(move.from){
   const job={...move.from,key:move.key,person:move.person,end:move.date}
   current.push(job)
   jobs.push(job)
  }
 }
 return jobs.map(p=>({...p,c:s.clubs[p.team],role:p.slot==='coach'?'Head coach':'Assistant coach'}))
}
const appointments=seasons.map(staffHistoryFor)
function coachSeasons(id){
 return reverseSeasons.flatMap(s=>appointments[s.i].filter(job=>job.key===id).map(job=>{
  const n=job.team
  const matches=s.games.filter(m=>!m.scheduled&&m.teams.includes(n)&&(!job.start||m.date>=job.start)&&(!job.end||m.date<job.end))
  const regular=matches.filter(m=>m.week<=regularWeeks)
  const wins=games=>games.filter(m=>m.winner===n).length
  const w=wins(matches),l=matches.length-w,wr=wins(regular)
  const entry={...s.entries[n],w:wr,l:regular.length-wr}
  return {...job,s,n,entry,pw:w-wr,pl:l-entry.l,w,l,champion:s.champ===n&&matches.some(m=>m.week===grandFinal)}
 }))
}
const coachingRecord=(w,l)=>w+l?`${w}–${l}`:'—'
function coachProfile(id){
 const career=coachSeasons(id),selected=career.find(x=>x.s===season)
 const {c,person,role,s}=selected||career[0]
 const total=key=>career.reduce((sum,row)=>sum+row[key],0)
 const w=total('w'),l=total('l'),pw=total('pw'),pl=total('pl')
 const titles=career.filter(row=>row.champion).map(row=>row.s).reverse()
 const rows=career.map(({s,n,role,entry,pw,pl,w,l,end,champion})=>{
  const finish=champion?'Champion':end?'Left '+fmt(end):isPreseason(s)?'Upcoming':!seedsSet(s)?'In progress':placement(s,n)
  return `<tr ${s===season?'class="selected-stint"':''}><td><a ${href(coachPath(id),s)}>${s.label}</a></td><td>${team(n,s)}</td><td>${role}</td><td>${coachingRecord(entry.w,entry.l)}</td><td>${coachingRecord(pw,pl)}</td><td>${pct({w,l})}</td><td>${!end&&seedsSet(s)&&entry.rank<=4?`<a ${href('playoffs',s)} class="${s.champ===n?'winner-link':''}">${finish}</a>`:finish}</td></tr>`
 }).join('')
 const otherStaff=selected&&!selected.end?staffOf(c).filter(job=>job.key!==id):[]
 return toolsBar(`<a class="crumb" ${href('teams/coaches')}>Coaches</a> <span class="slash">/</span> ${person.nickname}`)+`
  <div class="profile panel coach-profile"><div class="identity">${teamMark(c.id)}<div><h2><a ${href('teams/'+c.id,s)}>${c.name}</a></h2><p>${person.handle} · ${role}</p><p>${selected?.end?'Left '+fmt(selected.end,true):selected?s.label:'Latest assignment · '+s.label}</p></div></div>
  ${stats([['Career record',coachingRecord(w,l)],['Win rate',pct({w,l})],['Playoffs',coachingRecord(pw,pl)],['Teams',new Set(career.map(row=>clubHistoryKey(row.c.id))).size]])}</div>
  ${selected?'':`<p class="note">No coaching assignment in ${season.label}. <a class="league-link" ${href(coachPath(id),s)}>View ${s.label}</a></p>`}
  ${titleHistory(titles)}
  ${sectionTitle('Coaching history',`<span class="season-count">${new Set(career.map(row=>row.s.i)).size} ${new Set(career.map(row=>row.s.i)).size===1?'season':'seasons'}</span>`)}
  <div class="panel">${table(['Season','Team','Role','Regular season','Playoffs','Win rate','Finish'],rows,'record-table coach-history')}</div>
  <p class="note">Career record and win rate include regular-season and playoff matches in both coaching roles.</p>
  ${coachTimeline(id)}
  ${otherStaff.length?sectionTitle('Also on staff')+'<div class="panel roster-panel">'+otherStaff.map(job=>staffLink(job)).join('')+'</div>':''}`
}
function directoryTabs(){
 const active=view==='drivers'?'drivers':detail==='coaches'?'teams/coaches':'teams'
 return `<div class="directory-tabs">${[['teams','Rosters'],['drivers','Drivers'],['teams/coaches','Coaches']].map(([path,label])=>`<a ${href(path)} ${active===path?'aria-current="page"':''}>${label}</a>`).join('')}</div>`
}
function teams(){
 const only=detail==='coaches'
 const tabs=directoryTabs()
 const header=toolsBar('Teams &amp; Drivers',only?'':'<span class="captain-key"><span class="captain-mark">C</span> Team captain</span>')
 return header+tabs+`<div class="conference-grid team-directory">${confs.map(conf=>`
 <section class="panel">${confHead(conf)}${sortedTeams.filter(c=>c.conf===conf).map(c=>only?
 staffDirectory(c):
 `<article class="team-line"><div>${team(c.idx)}<div class="location">${c.city}</div></div><div class="lineup">${rosterOrder(c.idx).map(id=>`<a ${href('drivers/'+id)}>${driverName(id)}${captain(id)}</a>`).join('')}</div>${coachLine(c)}</article>`).join('')}</section>`).join('')}</div>`+(only?'':clubChanges())
}
const finder=`<label class="finder">${icon('search')}<input type="search" id="find-driver" placeholder="Find a driver" aria-label="Find a driver"></label>`
function driverTable(list,teamPage=false){
 return table(['Driver',...(teamPage?[]:['Team']),'Starts','<span class="long">Wins</span><span class="short">W</span>','<span class="long">Losses</span><span class="short">L</span>','<span class="long">Win rate</span><span class="short">Win %</span>','<span class="long">Map diff.</span><span class="short">MD</span>'],list.map(d=>`<tr><td>${driver(d.id)}</td>${teamPage?'':'<td>'+team(d.team)+'</td>'}<td>${d.starts.length}</td><td>${d.w}</td><td>${d.l}</td><td>${pct(d)}</td><td>${diff(d.diff)}</td></tr>`).join(''),'record-table number-table'+(teamPage?' roster-table':''))
}
function driverResults(){
 const list=Object.values(season.drivers).filter(d=>!d.former&&inClub(d.team)&&inConf(d.team)&&(filter.role!=='captains'||season.captains.includes(d.id))&&searchName(d.id).includes((filter.term||'').trim().toLowerCase()))
 const sorters={wins:(a,b)=>b.w-a.w||b.diff-a.diff,alpha:(a,b)=>driverName(a.id).localeCompare(driverName(b.id)),rate:(a,b)=>b.w/(b.starts.length||1)-a.w/(a.starts.length||1),starts:(a,b)=>b.starts.length-a.starts.length}
 list.sort(sorters[filter.sort||(isPreseason(season)?'alpha':'wins')])
 return list.length?'<div class="panel">'+driverTable(list)+'</div>':noMatches('No drivers fit these filters.')
}
function drivers(){
 return toolsBar('Teams &amp; Drivers')+directoryTabs()+`<div class="filters">${finder}${filterTeams()}${choice('Roster role','role',[['all','All drivers'],['captains','Captains only']],filter.role)}${choice('Sort drivers','sort',[['wins','Most wins'],['alpha','Name A–Z'],['rate','Win rate'],['starts','Most starts']],filter.sort||(isPreseason(season)?'alpha':'wins'))}</div><div id="driver-results">${driverResults()}</div><p class="note"><span class="captain-mark">C</span> Team captain · Starts and records include playoff matches.</p>`
}
// Compare consecutive appointments by permanent coach key. A rebrand alone
// does not count as a transfer. The season owns the incoming staff list.
const coachingMoves=seasons.map((s,i)=>{
 const previous=seasons[i-1]
 const jobs=year=>new Map((year?.clubs||[]).flatMap(staffOf).map(job=>[job.key,job]))
 const before=jobs(previous),after=new Map(appointments[i].filter(job=>!job.start).map(job=>[job.key,job]))
 const initial=[...new Set([...after.keys(),...before.keys()])].flatMap((id,index)=>{
  const old=before.get(id),next=after.get(id)
  const from=old?.c.idx??null,to=next?.c.idx??null
  if(old&&next&&from===to&&old.role===next.role&&clubHistoryKey(old.c.id)===clubHistoryKey(next.c.id))return []
  const promotion=old?.role==='Assistant coach'&&next?.role==='Head coach'
  const kind=!old?'Signing':!next?'Departure':promotion?'Promotion':old.role!==next.role?'Role change':'Transfer'
  const start=previous?new Date(previous.games.at(-1).date):new Date(s.games[0].date)
  // Departures precede head coach changes, followed by assistant hires.
  const phase=!next?0:old&&old.role==='Head coach'?1:next.role==='Head coach'?2:3
  const span=i===10?3:i%2?13:9
  const offset=i===0?-18:3+phase*span+(index*7+i)%span
  return [{id,from,to,old,next,kind,coach:true,s,previous,date:dateShift(start,offset)}]
 }).sort((a,b)=>b.date.localeCompare(a.date))
const manual=(s.staffMoves||[]).map(move=>{
 const job=pos=>pos&&{c:s.clubs[pos.team],role:pos.slot==='coach'?'Head coach':'Assistant coach',person:move.person}
 const old=job(move.from),next=job(move.to)
 const kind=!old?'Signing':!next?'Departure':old.role===next.role?'Transfer':move.to.slot==='coach'?'Promotion':'Role change'
 return {id:move.key,old,next,from:move.from?.team??null,to:move.to?.team??null,kind,date:move.date,coach:true,current:true,s,previous:s}
}).reverse()
return manual.concat(initial)
})
function allMoves(s){
 return [...s.moves,...coachingMoves[s.i]].sort((a,b)=>b.date.localeCompare(a.date))
}
function movement(m){return m.kind||(m.from===null?'Signing':m.to===null?'Departure':'Transfer')}
function coachMoveRow(m){
 const job=m.next||m.old,who=job.person
 const side=(post,year)=>post?`${team(post.c.idx,year)}<small class="move-role">${post.role}</small>`:'—'
 const label=m.kind==='Signing'?'Appointment':m.kind
 return `<tr class="staff-move"><td>${fmt(m.date,true)}</td><td><a class="driver" ${href(coachPath(m.id),m.next?m.s:m.previous)}>${who.nickname}<small>${who.handle}</small></a></td><td><span class="staff-action">${label}</span><small class="move-role">Coaching staff</small></td><td>${side(m.old,m.previous)}</td><td>${side(m.next,m.s)}</td></tr>`
}
function movesTable(list){
 const label=list.every(m=>m.coach)?'Coach':list.some(m=>m.coach)?'Name':'Driver'
 return table(['Date',label,'Move','From','To'],list.map(m=>m.coach?coachMoveRow(m):`<tr><td>${fmt(m.date,true)}</td><td>${driver(m.id,!m.current&&m.to===null?seasons[season.i-1]:season,false)}</td><td>${movement(m)}</td><td>${m.from===null?'—':team(m.from,m.current?season:seasons[season.i-1])}</td><td>${m.to===null?'—':team(m.to)}</td></tr>`).join(''),'record-table moves')
}
function coachTimeline(id){
 const changes=coachingMoves.slice().reverse().flat().filter(m=>m.id===id)
 return sectionTitle('Coaching moves')+`<div class="panel">${changes.map(m=>{
  const previous=m.old?team(m.from,m.previous):''
  const current=m.next?team(m.to,m.s):''
  const desc=(!m.old?`Joined ${current} as ${m.next.role.toLowerCase()}`:
    !m.next?`Left ${previous} as ${m.old.role.toLowerCase()}`:
    m.kind==='Role change'&&m.to===m.from?`Became ${m.next.role.toLowerCase()} at ${current}`:
    m.kind==='Promotion'?(m.to===m.from?`Promoted from assistant to head coach at ${current}`:`Left an assistant role at ${previous} to become head coach of ${current}`):
    `Moved from ${previous} to ${current} as ${m.next.role.toLowerCase()}`)
  return `<div class="coach-event"><a ${href('transfers/coaches',m.s)}>${fmt(m.date,true)}</a><div>${desc}</div></div>`
 }).join('')}</div>`
}
function transferClubs(m){
 const origin=m.from===null?null:(m.current?season:seasons[season.i-1]).clubs[m.from]
 return [origin,clubs[m.to]].filter(Boolean)
}
function transfers(){
 const group=['coaches','drivers'].includes(detail)?detail:''
 const tabs=`<div class="directory-tabs">${[['','All moves'],['drivers','Drivers'],['coaches','Coaches']].map(([key,name])=>`<a ${href('transfers'+(key?'/'+key:''))} ${key===group?'aria-current="page"':''}>${name}</a>`).join('')}</div>`
 const kinds=[['all','All move types'],['Transfer','Transfers'],['Signing',group==='coaches'?'Appointments':group?'Signings':'Signings & appointments'],['Departure','Departures']]
 if(group!=='drivers')kinds.push(['Promotion','Promotions'],['Role change','Role changes'])
 const actions=choice('Filter by move type','kind',kinds,filter.kind)
 const pool=allMoves(season).filter(m=>!group||(group==='coaches'?m.coach:!m.coach))
 const options=new Map(clubs.map(c=>[c.id,c.name]))
 for(const c of pool.flatMap(transferClubs))options.set(c.id,c.name)
 const teamFilter=choice('Filter by team','club',[['all','All teams'],...[...options].sort((a,b)=>a[1].localeCompare(b[1]))],filter.club)
 const list=pool.filter(m=>{
  if(filter.club&&filter.club!=='all'&&!transferClubs(m).some(c=>c.id===filter.club))return false
  if(filter.kind==='Transfer'&&m.kind==='Promotion'&&m.from!==m.to)return true
  return !filter.kind||filter.kind==='all'||filter.kind===movement(m)
 })
 return toolsBar('Transfers')+tabs+`<div class="filters">${teamFilter}${actions}</div>`+(list.length?'<div class="panel">'+movesTable(list)+'</div>':noMatches('No moves fit these filters.'))
}
const stats=items=>`<dl class="stats">${items.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`
const tabRow=tabs=>`<div class="tabs">${tabs.map(([key,name])=>`<button class="${(filter.tab||tabs[0][0])===key?'active':''}" aria-pressed="${(filter.tab||tabs[0][0])===key}" data-tab="${key}">${name}</button>`).join('')}</div>`
const skinTeams=new Set([
 'evergreen','orcas','summit','redline','cobras','timber','vortex','frost',
 'solstice','breakers','monarchs','redwoods','sidewinders','lightning','snakes'
])
const skinViews=[['side','Side view'],['top','Top view'],['angle','Three-quarter view']]
function livery(c){
 const original=c.id==='skyscrapers'
 if(!original&&!skinTeams.has(c.id))return ''
 const photos=skinViews.map(([view,label])=>{
  const file=original?view:'skins/'+c.id+'/'+view
  const preview=original?file:file+'-thumb'
  const version=c.id==="evergreen"?"?v=3":""
  const title=c.name+(original?(view==='angle'?' #36':' #32'):'')+' · '+label
  return `<button type="button" data-image="${file}.webp${version}" aria-label="Enlarge ${title}"><img src="${preview}.webp${version}" alt="${title}" decoding="async" style="aspect-ratio:32/19"></button>`
 })
 const credit=original?'':`<p class="note"><a class="league-link" href="https://sketchfab.com/3d-models/trackmania-2020-carsport-c8b80bfc1ed1427eb37f3eba8d1ecfbf">3D model</a> by amogusstrikesback2 · <a class="league-link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Adapted with the ${c.name} livery and studio lighting.</p>`
 return `<div class="livery"><h2>${c.name} team skin</h2><div class="gallery">${photos.join('')}</div>${credit}</div>`
}
function titleHistory(wins){
 if(!wins.length)return ''
 return `<div class="title-list"><b>${icon('cup')} ${wins.length} ${wins.length===1?'championship':'championships'}</b><div>${wins.map(s=>`<a ${href('playoffs',s)}>${s.label}</a>`).join('')}</div></div>`
}
function teamProfile(c){
 const n=c.idx,e=season.entries[n]
 const split=rebrands.some(change=>change.idx===n&&change.kind)
 const clubSeasons=reverseSeasons.filter(s=>!split||clubHistoryKey(s.clubs[n].id)===clubHistoryKey(c.id))
 const history=clubSeasons.map(s=>{
  const z=s.entries[n]
  return `<tr><td><a ${href('teams/'+s.clubs[n].id,s)}>${s.label}</a>${s.clubs[n].id===c.id?'':'<small class="era">'+s.clubs[n].name+'</small>'}</td><td>${isPreseason(s)?'—':'#'+z.rank}</td><td>${z.w}–${z.l}</td><td>${z.pts}</td><td>${seedsSet(s)&&z.rank<=4?`<a ${href('playoffs',s)}>${placement(s,n)}</a>`:placement(s,n)}</td><td>${rosterOrder(n,s).map(id=>`<a ${href('drivers/'+id,s)}>${driverName(id)}${captain(id,s)}</a>`).join(' · ')}</td></tr>`
 }).join('')
 const priorChange=rebrands.find(r=>r.idx===n&&seasons.find(s=>s.year===r.year).clubs[n].id===c.id)
 const laterChange=rebrands.find(r=>r.idx===n&&r.name.toLowerCase()===c.id)
 const transitions=[]
 if(priorChange){
  const before=seasons[seasons.find(s=>s.year===priorChange.year).i-1]
  const where=priorChange.kind==='replacement'?'Replaced':'Formerly'
  const when=priorChange.kind==='replacement'?'in Spring '+priorChange.year:'through '+before.label
  transitions.push(`${where} <a ${href('teams/'+before.clubs[n].id,before)}>${before.clubs[n].name}</a> ${when}`)
 }
 if(laterChange){
  const after=seasons.find(s=>s.year===laterChange.year)
  const action=laterChange.kind==='replacement'?'Replaced by':laterChange.kind==='rename'?'Rebranded as':'Became'
  transitions.push(`${action} <a ${href('teams/'+after.clubs[n].id,after)}>${after.clubs[n].name}</a> in ${after.label}`)
 }
 const lineageLink=transitions.map(line=>'<p class="lineage">'+line+'</p>').join('')
 const list=allMoves(season).filter(m=>transferClubs(m).some(side=>clubHistoryKey(side.id)===clubHistoryKey(c.id)))
 const roster=rosterOrder(n).map(id=>season.drivers[id])
 const content=filter.tab==='rivalries'?seriesHistory(n,filter.other):
 filter.tab==='history'?'<div class="panel">'+table(['Season','Rank','W–L','Pts','Playoffs','Roster'],history,'record-table history-table')+'</div>':
 filter.tab==='matches'?matchList(regularGames().filter(m=>m.teams.includes(n)).sort((a,b)=>!seedsSet(season)?a.id-b.id:b.id-a.id)):
 filter.tab==='changes'?list.length?'<div class="panel">'+movesTable(list)+'</div>':'<div class="empty">No driver or coaching changes for '+season.label+'.</div>':
 '<div class="panel roster-panel">'+coachLine(c)+driverTable(roster,true)+'</div><p class="note"><span class="captain-mark">C</span> Team captain · Driver records include playoffs. The team record covers the regular season.</p>'+livery(c)
 return toolsBar(`<a class="crumb" ${href('teams')}>Teams</a> <span class="slash">/</span> ${c.name}`)+`
 <div class="profile panel"><div class="identity">${teamMark(c.id)}<div><h2>${c.city}</h2><p>${c.conf} Conference</p>${filter.tab&&filter.tab!=='roster'?coachLine(c):''}${lineageLink}</div></div>
 ${isPreseason(season)?stats([['Season','Upcoming'],['Matches','22'],['First match',fmt(season.games.find(m=>m.teams.includes(n)).date)]]):stats([['Rank','#'+e.rank],['Record',e.w+'–'+e.l],['Points',e.pts],['Playoffs',placement(season,n)]])}</div>
 ${careerTitles(clubSeasons.filter(s=>s.champ===n&&s.i<=season.i).reverse(),'teams',c.id)}
 ${tabRow([['roster','Roster'],['matches','Matches'],['rivalries','Rivalries'],['changes','Transfers'],['history','<span class="tab-prefix">Season </span>history']])}${content}`
}
function driverProfile(id){
 const d=season.drivers[id],current=reverseSeasons.find(s=>s.drivers[id])
 let head=toolsBar(`<a class="crumb" ${href('drivers')}>Drivers</a> <span class="slash">/</span> ${driverName(id)}`)
 if(d){
  head+=`<div class="profile panel"><div class="identity">${teamMark(clubs[d.team].id)}<div><h2><a ${href('teams/'+clubs[d.team].id)}>${clubs[d.team].name}</a></h2><p>${d.former?"Former driver · ":""}${driverHandle(id)}${season.captains.includes(id)?' · Team captain':''} · ${clubs[d.team].conf} Conference${season.year===rookieYear(id)?' · Rookie':''}</p></div></div>${stats([['Starts',d.starts.length],['Record',d.w+'–'+d.l],['Win rate',pct(d)],['Map difference',pm(d.diff)]])}</div>`
 }else head+=`<div class="empty">${driverName(id)} wasn’t on a roster in ${season.label}. <a ${href('drivers/'+id,current)}>View ${current.label}</a></div>`
 const hist=reverseSeasons.filter(s=>s.drivers[id]).map(s=>{
  const rec=s.drivers[id]
  return `<tr><td><a ${href('drivers/'+id,s)}>${s.label}</a>${s.year===rookieYear(id)?'<small class="era">Rookie</small>':''}</td><td><div class="career-club">${team(rec.team,s)}${captain(id,s)}</div></td><td>${rec.starts.length}</td><td>${rec.w}</td><td>${rec.l}</td><td>${pct(rec)}</td><td>${diff(rec.diff)}</td><td>${!seedsSet(s)?'Pending':s.entries[rec.team].rank<=4?`<a class="${s.champ===rec.team?'winner-link':''}" ${href('playoffs',s)}>${placement(s,rec.team)}</a>`:'Missed playoffs'}</td></tr>`
 }).join('')
 return head+careerTitles(seasons.filter(s=>!s.upcoming&&!s.drivers[id]?.former&&s.drivers[id]?.team===s.champ&&s.i<=season.i),'drivers',id)+sectionTitle('Career history')+'<div class="panel">'+table(['Season','Team','Starts','<span class="long">Wins</span><span class="short">W</span>','<span class="long">Losses</span><span class="short">L</span>','<span class="long">Win rate</span><span class="short">Win %</span>','<span class="long">Map diff.</span><span class="short">MD</span>','Team finish'],hist,'record-table number-table career')+'</div>'+(d&&!d.former&&season.upcoming&&!d.starts.length?`<p class="note">Starters are selected for each match. <a class="league-link" ${href('matches/team/'+clubs[d.team].id)}>View ${clubs[d.team].name} schedule</a></p>`:d?sectionTitle(season.label+' starts')+matchList(d.starts.map(n=>season.games[n]).reverse()):'')
}
function show(content,type=''){
 modal.className=type
 modal.innerHTML=`<button class="close" aria-label="Close" data-show="close">${icon('close')}</button>${content}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function formatDialog(){
 show(`<h2 id="modal-title">League format</h2>
 <h3>Conferences and seasons</h3><p>The 44th parallel splits Oregon. Washington and northern Oregon race in the North. California and southern Oregon race in the South.</p>
 <p>Each spring and fall, teams play 22 matches over 14 weeks. They race once or twice a week on Wednesdays and Saturdays, facing each conference opponent twice and every team in the other conference once. All 22 matches count toward the conference standings.</p><p>Each team has four drivers, including a captain marked with a C. Two drivers start each match.</p>
 <h3>Standings</h3><p>MP counts matches played. W and L are wins and losses. MD is maps won minus maps lost. The last five results run from oldest to newest. Select a dot for the match details.</p>
 <div class="panel">${table(['Result','Winner','Loser'],'<tr><td>3–0 or 3–1</td><td>3 pts</td><td>0 pts</td></tr><tr><td>3–2</td><td>2 pts</td><td>1 pt</td></tr>','record-table')}</div>
 <p>Teams tied on points are ranked by map difference, then maps won, then match wins. Remaining ties use team name order.</p>
 <h3>Playoffs</h3><p>Each conference sends four teams. First plays fourth and second plays third. The two conference winners meet in the grand final. Matches are best of five maps, except the best-of-seven grand final. Each map is first to 10 points.</p>`)
}
const mapText=name=>String(name).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const mapKey=name=>encodeURIComponent(name.trim().toLowerCase().toWellFormed())
function seasonMaps(s){
 const pack=new Map()
 const add=name=>{
  const key=mapKey(name)
  if(!pack.has(key))pack.set(key,{name,key,plays:[]})
  return pack.get(key)
 }
 mapPack(s.i).forEach(add)
 for(const m of s.games)if(!m.scheduled)m.maps.forEach((map,i)=>add(map.name).plays.push({m,scores:map.scores,number:i+1}))
 return pack
}
function maps(){
 const pack=seasonMaps(season),selected=pack.get(detail)
 if(!selected){
  const rows=[...pack.values()].map(({key,name,plays})=>{
   const playoff=plays.filter(p=>p.m.week>regularWeeks).length
   const last=plays.at(-1)
   return `<a class="map-row" ${href('maps/'+key)}><strong>${mapText(name)}</strong><span>${plays.length-playoff}</span><span>${playoff}</span><b>${plays.length}</b><span>${last?fmt(last.m.date):'—'}</span><i aria-hidden="true">›</i></a>`
  }).join('')
  return toolsBar('Maps')+sectionTitle('Season map pack',`<span class="season-count">${pack.size} maps</span>`)+`<section class="panel map-pack"><div class="map-row map-columns"><span>Map</span><span>Regular season</span><span>Playoffs</span><span>Matches</span><span>Last played</span><span></span></div>${rows}</section>`
 }
 const {name,plays}=selected
 const head=toolsBar(`<a class="crumb" ${href('maps')}>Maps</a> <span class="slash">/</span> ${mapText(name)}`)
 if(!plays.length)return head+'<div class="panel empty">No results yet for this map in '+season.label+'.</div>'
 const games=plays.slice().reverse().filter(({m})=>m.teams.some(inClub)&&(!filter.stage||filter.stage==='all'||(filter.stage==='playoffs')===(m.week>regularWeeks)))
 const rows=games.map(({m,scores,number})=>{
  const side=i=>`<span class="map-side ${scores[i]>scores[1-i]?'map-winner':''}">${teamMark(clubs[m.teams[i]].id)}<span>${clubs[m.teams[i]].name}</span></span>`
  return `<button class="map-game" data-game="${m.id}"><span class="map-meta">${fmt(m.date)} · ${weekName(m.week)}<small>Map ${number}</small></span><span class="map-pair">${side(0)}<b>${scores.join(' – ')}</b>${side(1)}</span><span class="map-series">Match ${m.points.join(' – ')} <i aria-hidden="true">›</i></span></button>`
 }).join('')
 return head+`<div class="filters">${filterTeams()}${choice('Competition stage','stage',[['all','All stages'],['regular','Regular season'],['playoffs','Playoffs']],filter.stage)}</div>`+sectionTitle('Map results',`<span class="season-count">${games.length} ${games.length===1?'match':'matches'}</span>`)+(rows?`<section class="panel">${rows}</section>`:noMatches('No matches fit these filters.'))
}
function showGame(id,s=season){
 const m=s.games[id],r=regularRivalry(m,s)
 const date=m.week<=regularWeeks?fixtureDate(m)+', '+s.year:fmt(m.date,true)
 const label=m.week===conferenceFinal?s.clubs[m.teams[0]].conf+' Conference final':weekName(m.week)
 const link=r?`<a class="series-link" ${href(rivalryTeamPath(m.teams[0],s.clubs[m.teams[1]].id,s),s)}>${r.games.length?'View rivalry history':'View rivalry'}</a>`:''
 if(m.scheduled){
  const scope=m.week>regularWeeks?'Playoffs':isCrossover(m)?'Cross-conference':s.clubs[m.teams[0]].conf+' Conference'
  const summary=r?recordFor(m.teams[0],r):null
  const record=summary?.games.length?`<p class="preview-format">All-time wins · ${s.clubs[m.teams[0]].name} ${summary.wins} · ${s.clubs[m.teams[1]].name} ${summary.losses}</p>`:''
  show(`<div class="mini-label">${date} · ${label}</div>
   <h2 id="modal-title">${r?.name||(r?'Rivalry game':'Match preview')}</h2>
   <div class="box-score preview-score">${team(m.teams[0],s)}<b>vs</b>${team(m.teams[1],s)}</div>
   <div class="starters preview-rosters">${m.teams.map(n=>'<div>'+rosterOrder(n,s).map(id=>driver(id,s)).join('')+'</div>').join('')}</div>
   <p class="preview-format">${scope} · Best of ${m.week===grandFinal?7:5} maps</p>${record}${link}`)
  return
 }
 show(`<div class="mini-label">${date}${r?' · '+label:''}</div><h2 id="modal-title">${r?r.name||'Rivalry game':label}</h2>
 <div class="box-score">${team(m.teams[0],s)}<b>${m.points.join(' – ')}</b>${team(m.teams[1],s)}</div>
 <div class="starters">${m.drivers.map(pair=>`<div>${pair.map(id=>driver(id,s)).join('')}</div>`).join('')}</div>
 <div class="panel">${table(['Map',...m.teams.map(n=>s.clubs[n].name)],m.maps.map(map=>`<tr><td><a class="league-link" ${href('maps/'+mapKey(map.name),s)}>${mapText(map.name)}</a></td>${map.scores.map(score=>`<td class="${score===10?'strong':''}">${score}</td>`).join('')}</tr>`).join(''),'record-table map-table')}</div>${link}`)
}
function searchResults(term){
 const search=term.toLowerCase().trim(),inc=s=>s.toLowerCase().includes(search)
 const teams=sortedTeams.filter(c=>inc(c.name+' '+c.city)).map(c=>({s:season,c}))
 if(search)for(const key of Object.keys(teamIndex)){
  const idx=teamIndex[key]
  if(clubs[idx].id===key)continue
  const s=reverseSeasons.find(item=>item.clubs[idx].id===key),c=s.clubs[idx]
  if(inc(c.name+' '+c.city))teams.push({s,c})
 }
 const coaches=new Map()
 for(const s of [season,...(search?reverseSeasons:[])]){
  for(const job of appointments[s.i]){
   const {key,c,person,role}=job
   if(!coaches.has(key)&&inc(person.nickname+' '+person.handle+' '+c.name+' '+role))coaches.set(key,{...job,s})
  }
 }
 const drivers=Object.keys(names).filter(id=>inc(searchName(id))).sort((a,b)=>driverName(a).localeCompare(driverName(b)))
 const row=(link,mark,label,meta)=>`<a class="search-hit" href="${link}">${mark}<span>${label}</span><small>${meta}</small></a>`
 $('#results').innerHTML=(teams.length?'<h3>Teams</h3>'+teams.map(({s,c})=>row(url('teams/'+c.id,s),teamMark(c.id),c.name,c.city+(s===season?'':' · '+s.label))).join(''):'')+(coaches.size?'<h3>Coaches</h3>'+[...coaches.values()].map(({key,c,person,role,s})=>row(url(coachPath(key),s),teamMark(c.id),person.nickname+' · '+person.handle,c.name+' · '+role+(s===season?'':' · '+s.label))).join(''):'')+(drivers.length?'<h3>Drivers</h3>'+drivers.map(id=>{
  const s=season.drivers[id]?season:reverseSeasons.find(s=>s.drivers[id])
  const c=s.clubs[s.drivers[id].team]
  return row(url('drivers/'+id,s),teamMark(c.id),driverName(id)+' · '+driverHandle(id),c.name+(s===season?'':' · '+s.label))
 }).join(''):'')||'<p>No teams, drivers or coaches found.</p>'
}
function openSearch(){
 show(`<h2 id="modal-title">Search the league</h2><label class="finder">${icon('search')}<input type="search" placeholder="Team, city, driver or coach" id="query" aria-label="Search the league" autocomplete="off"></label><div id="results"></div>`,'search-dialog')
 searchResults('');$('#query').focus()
 $('#query').oninput=e=>searchResults(e.target.value)
 $('#query').onkeydown=e=>{if(e.key==='Enter')$('#results a')?.click()}
}
function render(){
 let title=view==='teams'&&detail==='coaches'?'Coaches':navLinks[view]
 let contents=''
 if(view==='teams'&&filter.coach){
  const history=coachSeasons(filter.coach)
  title=(history.find(row=>row.s===season)||history[0]).person.nickname
  contents=coachProfile(filter.coach)
 }
 else if(view==='teams'&&Object.hasOwn(teamIndex,detail)){const club=clubs[teamIndex[detail]];title=club.name;contents=teamProfile(club)}
 else if(view==='drivers'&&Object.hasOwn(names,detail)){title=driverName(detail);contents=driverProfile(detail)}
 else contents=({standings,playoffs,matches,maps,teams,drivers,transfers,league})[view]()
 if(view==='maps'&&detail)title=seasonMaps(season).get(detail)?.name||'Maps'
 document.title=title+' · '+season.label+' · Pacific Amateur Trackmania League'
 $('#nav').innerHTML=Object.entries(navLinks).filter(([path])=>path!=='drivers').map(([path,label])=>`<a ${href(path)} ${(view==='drivers'?'teams':view)===path?'aria-current="page"':''}>${label}</a>`).join('')+tncTab()
 page.innerHTML=contents
 if($('#find-driver'))$('#find-driver').value=filter.term||''
}
function menu(open){
 $('#nav-toggle').setAttribute('aria-expanded',String(open))
 $('#nav').classList.toggle('open',open)
}
$('#nav-toggle').onclick=()=>menu(!$('#nav').classList.contains('open'))
function route(){
 menu(false)
 if(modal.open)modal.close()
 const [s,v,d,rivalTeam,opponent]=location.hash.replace(/^#\/?/,'').split('/')
 season=seasons.find(item=>item.slug===s)||latest
 clubs=season.clubs
 sortedTeams=[...clubs].sort((a,b)=>a.name.localeCompare(b.name))
 view=Object.hasOwn(navLinks,v)?v:'standings'
 detail=d||''
 filter=view==='drivers'&&detail==='captains'?{role:'captains'}:{}
 if(view==='teams'&&detail==='coaches'&&rivalTeam&&coachSeasons(rivalTeam).length)filter.coach=rivalTeam
 if(view==='teams'&&Object.hasOwn(teamIndex,detail)&&rivalTeam==='rivalries'){
  const n=teamIndex[detail]
  // A retired opponent is still available on the current team page. Only
  // switch seasons when the requested team itself belongs to a different era.
  if(clubs[n].id!==detail){
   season=reverseSeasons.find(s=>s.clubs[n].id===detail)
   clubs=season.clubs
   sortedTeams=[...clubs].sort((a,b)=>a.name.localeCompare(b.name))
  }
  const other=opponentId(selectedRival(n,opponent),n)
  filter={tab:'rivalries',other}
  const canonical=url(rivalryTeamPath(n,other))
  if(location.hash!==canonical)history.replaceState(null,'',canonical)
 }
 if(view==='matches'&&(detail==='rivalries'||detail==='team')){
  if(detail==='rivalries')filter.phase='rivals'
  if(Object.hasOwn(teamIndex,rivalTeam))filter.club=String(teamIndex[rivalTeam])
 }
 render()
 if(view==='league'&&detail==='retired')$('#retired')?.scrollIntoView({block:'start'})
 else window.scrollTo({top:0,behavior:'instant'})
 const active=$('#nav [aria-current]')
 if(active)$('#nav').scrollLeft=active.offsetLeft-$('#nav').offsetLeft-20
}
function matchesPath(s){
 const club=s.clubs[filter.club]
 const sub=filter.phase==='rivals'?'/rivalries':club?'/team':''
 return 'matches'+sub+(club?'/'+club.id:'')
}
function refreshControls(source){
 const pos=window.scrollY
 render()
 if(source)document.getElementById(source)?.focus({preventScroll:true})
 window.scrollTo(0,pos)
}
window.addEventListener('hashchange',route)
document.addEventListener('change',e=>{
 const el=e.target
 if(el.id==='season'){
   const next=seasons.find(s=>s.slug===el.value)
   if(view==='maps'){location.hash=url(seasonMaps(next).has(detail)?'maps/'+detail:'maps',next);return}
   if(view==='teams'&&filter.tab==='rivalries'){
    const n=teamIndex[detail]
    const other=opponentId(selectedRival(n,filter.other,next),n,next)
    location.hash=url(rivalryTeamPath(n,other,next),next)
    return
   }
   if(view==='matches'){
    location.hash=url(matchesPath(next),next)
    return
   }
   if(view==='teams'&&filter.coach){location.hash=url(coachPath(filter.coach),next);return}
   const target=view==='teams'&&Object.hasOwn(teamIndex,detail)?next.clubs[teamIndex[detail]].id:detail
   location.hash='#/'+el.value+'/'+view+(target?'/'+target:'')
 }else if(view==='matches'&&['phase','club'].includes(el.id)){
  filter[el.id]=el.value
  detail=filter.phase==='rivals'?'rivalries':clubs[filter.club]?'team':''
  history.replaceState(null,'',url(matchesPath(season)))
  refreshControls(el.id)
 }else if(el.id==='role'){
  detail=el.value==='captains'?'captains':''
  history.replaceState(null,'',url('drivers'+(detail?'/'+detail:'')))
  filter.role=el.value;refreshControls(el.id)
 }else if(el.tagName==='SELECT'){filter[el.id]=el.value;refreshControls(el.id)}
})
document.addEventListener('input',e=>{if(e.target.id==='find-driver'){filter.term=e.target.value;$('#driver-results').innerHTML=driverResults()}})
document.addEventListener('click',e=>{
 if(!e.target.closest('header')||e.target.closest('#search')) menu(false)
 const link=e.target.closest('a')
 if(link){
  if(link.hasAttribute('data-series')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault()
   filter.other=link.dataset.series
   history.replaceState(null,'',link.hash)
   refreshControls()
   document.querySelector('.series-choices [aria-current]')?.focus({preventScroll:true})
   return
  }
  if(modal.open)modal.close()
  if(link.hash&&link.hash===location.hash)route()
  return
 }
 const b=e.target.closest('button')
 if(b){
  const d=b.dataset
  if(b.id==='search')openSearch()
  if(d.show==='format')formatDialog()
  if(d.show==='close')modal.close()
  if(d.show==='clear'){
   if(view==='drivers'&&detail==='captains'||view==='matches'&&detail){detail='';history.replaceState(null,'',url(view))}
   filter={};render()
  }
  if(d.game!==undefined)showGame(+d.game,d.season?seasons.find(s=>s.slug===d.season):season)
  if(d.tab){
   filter.tab=d.tab
   const n=teamIndex[detail]
   if(d.tab==='rivalries')filter.other??=opponentId(selectedRival(n),n)
   history.replaceState(null,'',url(d.tab==='rivalries'?rivalryTeamPath(n,filter.other):'teams/'+clubs[n].id))
   refreshControls()
   document.querySelector('.tabs .active')?.focus({preventScroll:true})
  }
  if(d.image){
   const photo=new Image()
   photo.alt=b.querySelector('img').alt
   photo.src=d.image
   show('<h2 id="modal-title"></h2>','photo-dialog')
   modal.querySelector('h2').textContent=photo.alt
   modal.append(photo)
  }
  return
 }
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
 const tr=e.target.closest('[data-team]')
 if(tr)location.hash=url('teams/'+clubs[+tr.dataset.team].id)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#nav-toggle').focus()}
 if(e.key==='/'&&!modal.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();openSearch()}
})
route()

refreshNationals()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshNationals()})
window.addEventListener('pageshow',e=>{if(e.persisted)refreshNationals()})
