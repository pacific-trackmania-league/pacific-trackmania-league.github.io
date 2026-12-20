// This snapshot keeps the archive usable if the championship site is offline.
// The live read-only feed supplies later titles and any scoring corrections.
const tncOrigin='https://trackmania-national-championship.bluishbud128.chatgpt.site',leagueSide='west'
let tncLedger={"years":[2022,2023,2024,2025,2026],"champions":[{"year":2022,"side":"east","team":"royals","drivers":["Noel","Skip","Tessa","Fox"]},{"year":2023,"side":"west","team":"skyscrapers","drivers":["UrbanGamer","nixie","northbound","Vale"]},{"year":2024,"side":"east","team":"rebellion","drivers":["Luka","Fuse","Reed","Fern"]},{"year":2025,"side":"west","team":"skyscrapers","drivers":["UrbanGamer","Rio","Weston","Marlin"]}]}
const nationalsURL=(year,path='overview')=>tncLedger.years.includes(year)?'https://trackmania-national-championship.github.io/#/'+year+'/'+path:'https://trackmania-national-championship.github.io/'
const tncMark='<img width="24" height="19" alt="" src="tnc-star.svg">'
function tncTab(){
  return '<a class="tnc-tab" title="Trackmania Amateur National Championship" href="'+nationalsURL(season.year)+'">'+tncMark+'TNC</a>'
}
function careerTitles(wins,kind,id){
  const team=kind==='teams'
  const national=tncLedger.champions.filter(c=>c.side===leagueSide&&
    (c.year<season.year||c.year===season.year&&season.slug.startsWith('fall-'))&&
    (team?clubHistoryKey(c.team)===clubHistoryKey(id):c.drivers.includes(id)))
  const title=(n,type)=>n+' '+type+' championship'+(n===1?'':'s')
  const link=c=>nationalsURL(c.year,kind+'/'+(team?c.team:leagueSide+'-'+encodeURIComponent(id)))
  return '<section class="career-honors" aria-label="Career championships through '+season.label+'">'+
    '<div class="title-list"><b>'+icon('cup')+title(wins.length,'PTL')+'</b><div>'+
    wins.map(s=>'<a '+href('playoffs',s)+'>'+s.label+'</a>').join('')+'</div></div>'+
    '<div class="title-list nationals"><b>'+tncMark+title(national.length,'national')+'</b><div>'+
    national.map(c=>'<a href="'+link(c)+'" title="View the '+c.year+' national championship">'+c.year+' TNC</a>').join('')+
    '</div></div></section>'
}
let refreshingNationals=false
async function refreshNationals(){
  if(refreshingNationals)return
  refreshingNationals=true
  try{
    const response=await fetch(tncOrigin+'/api/honors',{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(6000)})
    if(!response.ok)return
    const data=await response.json()
    if(!Array.isArray(data.years)||!data.years.length||!data.years.every(y=>Number.isInteger(y)&&y>=2022&&y<=2100)||
      !Array.isArray(data.champions)||!data.champions.every(c=>data.years.includes(c.year)&&['east','west'].includes(c.side)&&
      typeof c.team==='string'&&/^[a-z0-9-]+$/.test(c.team)&&Array.isArray(c.drivers)&&c.drivers.every(p=>typeof p==='string'))||
      new Set(data.champions.map(c=>c.year)).size!==data.champions.length)return
    if(JSON.stringify(data)===JSON.stringify(tncLedger))return
    tncLedger=data
    const tab=document.querySelector('.tnc-tab')
    if(tab)tab.href=nationalsURL(season.year)
    if(document.querySelector('.career-honors'))render()
  }catch{
    // Leave the last known board intact on a failed or interrupted request.
  }finally{refreshingNationals=false}
}
