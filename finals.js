// Shared presentation for the playoff tree, match calendar and team records.
const championshipCup=`<svg class="cup-art" aria-hidden="true" viewBox="0 0 120 52">
 <g fill="#e8bf6d"><path d="M2 12h31l3 4H10zm10 8h24l3 4H20zm11 8h17l3 4H31z"/>
 <path d="M118 12H87l-3 4h26zm-10 8H84l-3 4h19zm-11 8H80l-3 4h12z"/></g>
 <path fill="none" stroke="#e6af50" stroke-width="3.5" d="M47 9H37q0 16 16 17m20-17h10q0 16-16 17"/>
 <path fill="#ffdc8a" d="M44 5h32c-1 17-6 25-13 28v6q1 4 9 4v4H48v-4q8 0 9-4v-6C50 30 45 22 44 5Z"/>
 <path fill="#dfa445" d="M60 33c10-1 15-13 16-28h-7q0 19-9 28M48 44h24v3H48z"/>
 <path fill="#fff1bd" d="M42 2h36v4H42zm5 46h26v3H47z"/>
 <path fill="#805421" d="m60 10 2.3 4.7 5.3.8-3.8 3.6.9 5.3-4.7-2.5-4.7 2.5.9-5.3-3.8-3.6 5.3-.8z"/>
</svg>`
function roundTitle(m){
 return m.week===conferenceFinal?clubs[m.teams[0]].conf+' Conference final':weekName(m.week)
}
function finalBoard(m,bracket=false){
 const grand=m.week===grandFinal
 const conf=clubs[m.teams[0]].conf
 const name=roundTitle(m)
 const sc=m.points
 const score=m.scheduled?'<span class="decider-score"><span>vs</span></span>':`<span class="decider-score"><b class="${sc[0]>sc[1]?'victor':''}">${sc[0]}</b><span>–</span><b class="${sc[1]>sc[0]?'victor':''}">${sc[1]}</b></span>`
 const side=n=>`<span class="contender ${m.winner===n?'victor':''}">
  <span class="crest">${teamMark(clubs[n].id)}</span>
  <span class="side-name">${bracket?'<small>#'+season.entries[n].rank+'</small> ':''}${clubs[n].name}</span>
 </span>`
 const date=`${fmt(m.date,true)} · Best of ${grand?7:5}`
 const winner=m.scheduled?'':clubs[m.winner].name
 const summary=clubs[m.teams[0]].name+' '+(m.scheduled?'vs':sc.join(' – '))+' '+clubs[m.teams[1]].name
 const award=grand?'League champion':conf+' champion'
 const label=m.scheduled?'Match preview':award+' · '+winner+' · Match details'
 return `<div class="decider ${grand?'major':'regional'} ${bracket?'tree-card':'schedule-card'}">
  <button class="decider-card" data-game="${m.id}" aria-label="${name} · ${summary} · ${label}">
   ${grand?'':`<span class="banner ${conf.toLowerCase()}">${name}</span>`}
   <span class="duel">
    ${side(m.teams[0])}
    <span class="decider-middle">
     ${grand?championshipCup+(bracket?'':'<strong class="grand-label">Grand final</strong>'):''}
     ${score}
     ${grand&&!bracket?'<span class="big-date">'+date+'</span>':''}
    </span>
    ${side(m.teams[1])}
   </span>
   ${m.scheduled?'<span class="award-line"><strong>Match preview</strong></span>':bracket?`<span class="award-line">${icon('cup')}${award}<strong>${winner}</strong></span>`:
    `<span class="board-foot">${grand?`<span class="cup-result">${icon('cup')}${winner} · League champion</span>`:'<span>'+date+'</span>'}<strong>Match details</strong></span>`}
  </button>
 </div>`
}
function playoffs(){
 if(!seedsSet(season))return toolsBar('Playoffs',formatBtn)+`<section class="panel postseason-wait"><h2>Playoff spots are still open</h2><p>The top four teams in each conference qualify after Week ${regularWeeks} ends on ${fmt(season.games.at(-1).date,true)}.</p><a class="league-link" ${href('matches')}>View regular-season schedule</a></section>`+archive()
 const game=m=>`<button class="bracket-match" data-game="${m.id}">${m.teams.map((n,i)=>`<span class="bracket-team ${n===m.winner?'winner':''}"><small>${season.entries[n].rank}</small>${teamMark(clubs[n].id)}<span>${clubs[n].name}</span><b>${m.scheduled?'–':m.points[i]}</b></span>`).join('')}</button>`
 const firstRound=new Date(season.games.find(m=>m.week===quarters).date)
 const tree=[quarters,conferenceFinal,grandFinal].map((w,k)=>{
  const games=season.games.filter(m=>m.week===w)
  const date=games[0]?.date||dateShift(firstRound,k*7)
  const pending=w===conferenceFinal?confs.map(c=>c+' quarterfinal winners'):['North and South champions']
  const slots=games.length?games.map((m,j)=>`<div class="slot">${w===quarters&&j%2===0?'<span class="conf-label">'+confs[j/2]+' Conference</span>':''}${w===quarters?game(m):finalBoard(m,true)}</div>`):pending.map(text=>`<div class="slot"><div class="bracket-pending">${text}</div></div>`)
  return `<section class="round ${['quarter-stage','conference-stage','grand-stage'][k]}"><div class="round-head"><h2>${weekName(w)}</h2><span>${fmt(date)} · Best of ${w===grandFinal?'7':'5'}</span></div>
  <div class="round-games">${slots.join('')}</div></section>`
 }).join('')
 return toolsBar('Playoffs',formatBtn)+`<div class="bracket panel">${tree}</div>`+archive()
}
function regularGames(){
 return season.games.filter(m=>m.week<=regularWeeks)
}
function matches(){
 const weeks=Array.from({length:regularWeeks},(_,i)=>!seedsSet(season)?i+1:regularWeeks-i)
 const status=season.played&&!seedsSet(season)?[['played','Results'],['future','Upcoming matches']]:[]
 const phase=choice('Filter matches','phase',[['all','All matches'],...status,['rivals','Rivalry games'],['in','In conference'],['cross','Cross-conference'],...weeks.map(w=>[w,weekName(w)])],filter.phase)
 const phaseOK=m=>{
  switch(filter.phase){
   case 'played':return !m.scheduled
   case 'future':return m.scheduled
   case 'rivals':return !!regularRivalry(m)
   case 'in':return !isCrossover(m)
   case 'cross':return isCrossover(m)
   default:return !filter.phase||filter.phase==='all'||+filter.phase===m.week
  }
 }
 const games=regularGames().filter(m=>m.teams.some(inClub)&&m.teams.some(inConf)&&phaseOK(m))
 const span=!seedsSet(season)?`<span class="schedule-span">${icon('calendar')} ${fmt(season.games[0].date)} – ${fmt(season.games.at(-1).date,true)}</span>`:''
 return toolsBar('Matches')+`<div class="filters">${phase}${filterConfs()}${filterTeams()}${span}</div>`+(games.length?weeks.map(week=>{
  const fixtures=games.filter(m=>m.week===week)
  if(!fixtures.length)return ''
  const count=`<span class="round-type">${fixtures.length} ${fixtures.length===1?'match':'matches'}</span>`
  return sectionTitle(weekName(week),count)+matchList(fixtures,false)
 }).join(''):noMatches('No matches fit these filters.'))
}
