// Calendar slots persist across team changes. Rivalry records belong to the
// exact club identities that played, including the playoffs where they met.
// Echo and Sparks changed names. New franchises in other slots start fresh.
const clubHistoryKey=id=>id==='snakes'?'echo':id==='lightning'?'sparks':id
const rivalries=[
 ["snakes", "cobras", "The Venom Cup", "venom",
  "San Jose announced the Snakes name the same offseason Bellingham brought the Cobras into the North. Both captains wanted the first meeting on opening weekend. They got Saturday, February 6, the only time the two teams will meet in the regular season.", 2027],
 ["orcas", "cobras", null, null,
  "Bellingham’s first test against the defending champions comes in Week 4. The four drivers who raced for the Talons last fall get two shots at Tacoma in their first season as Cobras."],
 ["redline", "cobras", null, null,
  "Bellingham and Spokane traded Blink and Jay last fall. Their new clubs meet in Week 7, then race again on the last Saturday of the season."],
 ["skyscrapers", "evergreen", "Battle of the Bays", "bays",
  "San Francisco led Seattle by two maps in their first meeting. Moss and Oren won the next three for Evergreen, taking the decider on Trailhead. Evergreen won another 3–2 in the fall. The Skyscrapers won both regular-season meetings in 2023 and beat Evergreen 4–2 in the fall grand final."],
 ["evergreen", "orcas", "Puget Sound Series", "sound",
  "The Orcas took the opening map of their first race against Seattle by a single point. Wavy and Reiko finished the sweep on Point Reyes. That fall the two Puget Sound teams met again in the North final, where Tacoma beat the top seed 3–0 on the way to its first title as the Orcas."],
 ["summit", "vortex", "Columbia River Series", "crossing",
  "Portland and Vancouver sit across the Columbia River from each other. In their first meeting, Summit and Vortex traded 10–9 wins on maps three and four before Vortex took Cable Run. That fall they went the distance three more times, including a 3–2 win for Summit in the North final."],
 ["redline", "frost", "Frost Line Series", "frostline",
  "Spokane’s Redline won its first map against Bend, then Frost took the next three. That spring’s rematch came down to Bayside, where Axel and Taro won 10–7. In 2024 each team ended the other’s season, Redline in the spring quarterfinals and Frost in the fall North final."],
 ["skyscrapers", "echo", "Bay Area Series", "bayarea",
  "San Jose entered the league as Echo in Spring 2024 and drew San Francisco in Week 3. Echo tied the match on the second map, but Nix and Weston edged the third 10–9. The Skyscrapers won all three meetings that spring 3–1, including a quarterfinal. San Jose kept its record in the series when Echo became the Snakes in 2027."],
 ["redline", "sidewinders", "Full Throttle", "throttle",
  "Redline gave up just ten points across three maps in its first race against Fresno. In Fall 2023 the Sidewinders took the first two maps and reached nine points on the third. One more point would have sealed the sweep. Instead, flint and Taro won that map 10–9 and the next two 10–7."],
 ["timber", "redwoods", "The Lumberjack Classic", "forest",
  "Oregon’s conference line puts Salem and Medford on opposite sides of the draw, so Timber and the Redwoods get one shot at each other every season. Timber swept both meetings in 2025. The Redwoods won the 2026 opener, then held off a comeback on Driftwood that fall to even the series."],
 ["orcas", "breakers", "The Riptide Cup", "riptide",
  "Tacoma swept Santa Cruz in the opening week of 2026. The Breakers answered that fall by forcing a fifth map. With both teams on nine points on Harbor Loop, Dove and Nori took the last point for the Orcas."],
 ["solstice", "sparks", "Solar Flare Series", "solar",
  "The first season belonged to San Diego. Crown and SunnyD took the deciding map on Blacktop, then beat Los Angeles again seven weeks later. The Sparks got even that fall, winning both matches on Last Light. Los Angeles won both races again in Spring 2026 before San Diego swept the fall series. The Sparks became Lightning in 2027 with the series tied 4–4."],
 ["talons", "monarchs", "Crown & Claw", "crown",
  "Sacramento won back-to-back deciders against Bellingham in 2023. When the teams put a crown on the line the next spring, the Talons took it in four maps. In the last week of Fall 2024, Jay and Sage defended it by a single point, 10–9 on Underpass.", 2024],
 ["evergreen", "summit", null, null,
  "Seattle and Portland met in the league’s opening week. Summit won 3–1, then Evergreen swept the rematch. By Spring 2023, a single point separated them on the deciding map when riff and Riven beat Velo and Moss 10–9 on Westbound."],
 ["orcas", "talons", null, null,
  "Tacoma and Bellingham first met in Week 6 of Spring 2026. Reiko and Nori took the opener for the Orcas, then Nori teamed up with Jetty to win the rematch. The Talons finally took a map off Tacoma when they met again in the fall."],
 ["summit", "timber", null, null,
  "Portland and Salem split their first two meetings in Spring 2025. Both went five maps. Dove and Dusty won the first for Timber by one point on Backshore, then Moss and Axel answered for Summit with a 10–4 finish on Lands End."],
 ["redline", "talons", null, null,
  "Bellingham took the first map 10–4 when the Talons met Redline in Spring 2023. Blink and Taro won the next three for Spokane. The rematch went to five maps before Taro and Bit closed it out on Long Exposure."],
 ["vortex", "frost", null, null,
  "Vortex won the first three meetings. In Fall 2022, Frost finally had a two-map lead, but Dash and skew pulled Vortex back into the match. They took the last two maps 10–9, leaving Frost one point short twice in a row."],
 ["frost", "solstice", null, null,
  "Bend won the first meeting 3–1. San Diego answered in Fall 2022 when Day and Remy won a fifth map on Side Street. The teams needed all five maps again the following spring, and Solstice edged Frost for a second straight season."],
 ["skyscrapers", "breakers", null, null,
  "Santa Cruz nearly caught San Francisco in Week 2 of Spring 2022. The Breakers led 2–1 before Rook and Vale scraped through the fourth map 10–9 and took King Tide 10–4. The Breakers had to wait until Spring 2024 for their first win over the Skyscrapers."],
 ["breakers", "echo", null, null,
  "Echo won the first two maps of its first meeting with Santa Cruz by a combined 20–8. Rio and Kay kept the Breakers alive with back-to-back 10–8 wins, then finished the comeback on Red Shift. They swept the rematch seven weeks later."],
 ["monarchs", "sidewinders", "Central Valley Series", "valley",
  "Sacramento won both Central Valley meetings in Spring 2022. That fall the Sidewinders pushed the Monarchs to a fifth map for the first time. Crown and Nix had already won two maps 10–9 before pulling away 10–3 on Trailhead."],
 ["monarchs", "redwoods", null, null,
  "The Monarchs and Redwoods split their first season with a 3–1 win apiece. That fall Medford swept Sacramento twice in the regular season, then drew the Monarchs again in the quarterfinals. A third straight 3–0 ended Sacramento’s season."],
 ["sidewinders", "sparks", null, null,
  "Fresno swept the first match against Los Angeles in Spring 2025. The Sparks got within a map of winning the rematch. Zip and Wavy answered with a 10–5 win and took the decider 10–7 on Alpenglow."],
 ["skyscrapers", "quakes", "Bay Bridge Series", "bridge",
  "Oakland swept San Francisco in their first meeting. The Quakes beat the Skyscrapers twice more in the space of a week, both times 3–2, to end their Spring 2022 playoff run. San Francisco swept the next quarterfinal between the two teams in 2023. That fall was Oakland’s last season."],
 ["tritons", "talons", "Salish Sea Series", "salish",
  "The Tritons swept Bellingham in their opening week in 2022, winning two maps 10–9. The Talons lost two more maps by a point in the rematch but won the other three. Their final meeting was a five-map playoff match in Fall 2025, won by the Tritons."],
 ["pioneers", "comets", "The Frontier Cup", "frontier",
  "Eugene and Anaheim met once a season. The Comets won the first three meetings, then the Pioneers won the last three. The final sweep in Fall 2024 tied the record at 3–3. Both teams left the league that winter."],
 ["rush", "vortex", null, null,
  "Spokane and Vancouver met four times in 2022. Rush came within one point of taking a map in both spring matches. They finally got one in the fall, but Vortex won all four matches before Rush’s last season ended."],
 ["rush", "talons", null, null,
  "Spokane and Bellingham split four matches in 2022. Kestrel and Sage forced a fifth map in the opener with a 10–3 win. Bit and Finch took Ridgeline 10–6 for Rush, and the Talons answered in the last week of the spring season."],
 ["evergreen", "tritons", null, null,
  "Seattle and Tacoma met three times in Spring 2022. Evergreen won the opener and went two maps up in the rematch before the Tritons swept the last three. Two weeks later the Tritons knocked Evergreen out of the North final."],
 ["tritons", "redwoods", null, null,
  "In their first two meetings, Tacoma took the opening map 10–4 and Medford won the match. The second time around, the Tritons pushed the Redwoods to a fifth map before Terry and Cosmo took Side Street 10–6."],
 ["summit", "pioneers", null, null,
  "Eugene’s Pioneers swept Portland in their first Oregon matchup. Summit forced a fifth map in the rematch, but Bree and Dash held on 10–8 on King Tide. Summit answered with two straight 3–1 wins that fall."],
 ["solstice", "comets", null, null,
  "San Diego swept both meetings with Anaheim in Spring 2022. The Comets won both rematches that fall. In Spring 2024, Kiro and Day erased a two-map deficit for Solstice and stole the decider on Underpass 10–9."],
 ["breakers", "quakes", null, null,
  "The Breakers won the first two maps they played against Oakland. Then maeve and Lyne took three in a row for the Quakes, finishing 10–8 on Fruitvale. Santa Cruz had to wait until their fourth meeting to beat Oakland."],
 ["monarchs", "quakes", null, null,
  "Arlo and Milo swept Sacramento twice in Spring 2022. The Monarchs finally won in five maps that fall, then lost two more deciders the following spring. They won both meetings in the Quakes’ final season."],
 ["sidewinders", "comets", null, null,
  "Fresno beat Anaheim twice in Spring 2022, with Rio and Haze winning the second match on Blacktop. The Comets swept the next meeting before eliminating the Sidewinders 3–1 in the Spring 2023 quarterfinals."]
].map(([left,right,name,theme,origin,startYear])=>{
 const a=teamIndex[left],b=teamIndex[right]
 // A matchup may predate its official rivalry. Keep every meeting in the record.
 const shared=seasons.filter(s=>clubHistoryKey(s.clubs[a].id)===clubHistoryKey(left)&&clubHistoryKey(s.clubs[b].id)===clubHistoryKey(right))
 const years=shared.filter(s=>!startYear||s.year>=startYear)
 const games=shared.flatMap(s=>s.games.filter(m=>!m.scheduled&&m.teams.includes(a)&&m.teams.includes(b)).map(m=>({s,m}))).reverse()
 return {left,right,a,b,name,theme,origin,years,games,first:years[0],last:years.at(-1)}
})
// Sacramento and Fresno's existing rivalry gets its name in Spring 2027.
// Keep the original labels and match designs throughout the archive.
const rivalryEditions=seasons.map(s=>rivalries.map(r=>r.theme==='valley'&&s.year<2027?{...r,name:null,theme:null}:r))
function rivalryFor(a,b,s=season){
 return rivalryEditions[s.i].find(r=>r.years.includes(s)&&((r.a===a&&r.b===b)||(r.b===a&&r.a===b)))
}
const regularRivalry=(m,s=season)=>m.week<=regularWeeks&&rivalryFor(...m.teams,s)
function recordFor(n,r){
 const games=r.games
 const wins=games.filter(({m})=>m.winner===n).length
 return {games,wins,losses:games.length-wins}
}
// Keep the exact opponent ID in the URL. Tacoma's Tritons and Orcas, for
// instance, share a schedule slot but have different records against Seattle.
function opponentId(r,n,s=season){
 const era=r.years.includes(s)?s:r.last
 return era.clubs[r.a===n?r.b:r.a].id
}
function clubRivalries(n,s=season){
 const id=clubHistoryKey(s.clubs[n].id)
 const known=rivalryEditions[s.i].filter(r=>(clubHistoryKey(r.left)===id||clubHistoryKey(r.right)===id)&&r.first.i<=s.i)
 const active=known.filter(r=>r.years.includes(s)).sort((a,b)=>Number(!!b.name)-Number(!!a.name))
 const retired=known.filter(r=>r.last.i<s.i).sort((a,b)=>b.last.i-a.last.i)
 return {active,retired}
}
function selectedRival(n,id,s=season){
 const {active,retired}=clubRivalries(n,s)
 return [...active,...retired].find(r=>clubHistoryKey(opponentId(r,n,s))===clubHistoryKey(id))||active[0]
}
function rivalryTeamPath(n,opponent,s=season){
 return 'teams/'+s.clubs[n].id+'/rivalries/'+opponent
}
function seriesHistory(n,id){
 const {active,retired}=clubRivalries(n)
 const r=selectedRival(n,id)
 const other=r.a===n?r.b:r.a
 const {games,wins,losses}=recordFor(n,r)
 const choices=(list,past)=>list.map(pair=>{
  const c=(past?pair.last:season).clubs[teamIndex[opponentId(pair,n)]],record=recordFor(n,pair)
  const ended=past?`<small>Through ${pair.last.label}</small>`:''
  return `<a data-series="${c.id}" ${href(rivalryTeamPath(n,c.id))} ${pair===r?'aria-current="true"':''}>${teamMark(c.id)}<span>${c.name}</span><b>${record.games.length?record.wins+'–'+record.losses:'New'}</b>${ended}</a>`
 }).join('')
 const toolbar=`<div class="series-toolbar${retired.length?' has-retired':''}">
  <div class="series-choices" role="group" aria-label="Rivals this season">${choices(active,false)}</div>
  ${retired.length?`<div class="series-choices past-choices" role="group" aria-label="Retired rivals">
   <span class="past-label">Retired</span>${choices(retired,true)}
  </div>`:''}
  <a class="retired-link" ${href('league/retired')}>${retired.length?'All retired rivalries':'Retired rivalries'} ${icon('down')}</a>
 </div>`
 const results=games.map(({s,m})=>{
  const left=m.teams.indexOf(n)
  const score=[m.points[left],m.points[1-left]].join(' – ')
  const side=j=>`<span class="opponent ${m.winner===j?'won':''}">${j===n?s.clubs[j].name+teamMark(s.clubs[j].id):teamMark(s.clubs[j].id)+s.clubs[j].name}</span>`
  const stage=m.week===conferenceFinal?s.clubs[n].conf+' final':weekName(m.week)
  return `<button class="past-game" data-season="${s.slug}" data-game="${m.id}">
   <span class="meeting-time"><strong>${s.label}</strong><span>${fmt(m.date)} · ${stage}</span></span>
   <span class="pair">${side(n)}<b class="score">${score}</b>${side(other)}</span>
   <span class="meeting-result"><span class="outcome ${m.winner===n?'victory':'defeat'}">${m.winner===n?'W':'L'}</span><span class="view-match">Match details</span></span>
  </button>`
 }).join('')
 const side=j=>{
  const s=j===n||r.last.i>=season.i?season:r.last
  const c=s.clubs[j]
  return `<a class="series-side" ${href('teams/'+c.id,s)}><span>${c.name}</span><span class="series-logo">${teamMark(c.id)}</span></a>`
 }
 const playoffs=games.filter(({m})=>m.week>regularWeeks)
 const postWins=playoffs.filter(({m})=>m.winner===n).length
 const regularLabel=(wins-postWins)+'–'+(losses-playoffs.length+postWins)
 const breakdown=`<dl class="series-breakdown"><div><dt>Regular season</dt><dd>${regularLabel}</dd></div><div><dt>Playoffs</dt><dd>${playoffs.length?postWins+'–'+(playoffs.length-postWins):'No meetings'}</dd></div></dl>`
 const upcoming=season.upcoming&&r.years.includes(season)?season.games.filter(m=>m.scheduled&&m.teams.includes(n)&&m.teams.includes(other)):[]
 const upcomingList=upcoming.length?sectionTitle('Upcoming matches')+matchList(upcoming):''
 const first=games.at(-1)
 const title=r.name||'Head-to-head'
 const matchup={teams:[n,other]}
 return `<section class="series" aria-label="Rivalries">
  ${toolbar}
  <div class="panel series-summary">
   <div class="series-banner ${rivalryClass(r)}" ${rivalryTheme(r,matchup)}>
    ${rivalryScene(r,matchup)}
    <h2>${title}</h2>
    <div class="series-result">${side(n)}<div class="series-tally">${games.length?`<strong>${wins}</strong><span>–</span><strong>${losses}</strong>`:'<span>vs</span>'}</div>${side(other)}</div>
    <div class="series-caption">${games.length?(r.last===latest?'All-time record':'Final record')+' · '+games.length+(games.length===1?' meeting':' meetings'):'First meeting · '+fmt(upcoming[0].date,true)}</div>
   </div>
   <div class="series-copy"><div><h3>${games.length?'How it started':'New for Spring 2027'}</h3><p>${r.origin}</p>${r.last!==latest?'<small class="ended">Retired after '+r.last.label+'</small>':''}</div>${games.length?breakdown:''}</div>
  </div>
  ${upcomingList}
  ${games.length?sectionTitle('All meetings','<span class="round-type">'+(first.s===games[0].s?first.s.label:first.s.label+' – '+games[0].s.label)+'</span>')+'<div class="panel meeting-list">'+results+'</div>':''}
 </section>`
}

function retiredRivalries(){
 const ended=rivalries.filter(r=>r.last!==latest).sort((x,y)=>y.last.i-x.last.i||Number(!!y.name)-Number(!!x.name))
 const periods=[...new Set(ended.map(r=>r.last))]
 const group=s=>{
  const cards=ended.filter(r=>r.last===s).map(r=>{
   const a=s.clubs[r.a],b=s.clubs[r.b]
   const {wins,losses}=recordFor(r.a,r)
   const stage=r.name||(a.conf===b.conf?a.conf+' Conference':'Cross-conference')
   return `<a class="retired-pair" ${href(rivalryTeamPath(r.a,r.right,s),s)}>
    <span class="retired-marks">${teamMark(a.id)}${teamMark(b.id)}</span>
    <span class="retired-names"><strong>${a.name} vs ${b.name}</strong><span>${stage}</span></span>
    <span class="retired-record"><strong>${wins}–${losses}</strong>${icon('down')}</span>
   </a>`
  }).join('')
  return `<section class="retired-group"><h3>Ended in ${s.label}</h3><div class="retired-grid panel">${cards}</div></section>`
 }
 return `<section class="retired" id="retired">
  ${sectionTitle('Retired rivalries')}
  <p>These rivalries ended when one or both teams left the league. Select a matchup to see its final record and every meeting.</p>
  ${periods.map(group).join('')}
 </section>`
}
