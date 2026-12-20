// The same art runs from edge to edge on match rows and series headers.
const clubInk=['#06745a','#088bab','#345cc6','#d13632','#7e49b1','#267150','#6753bf','#177ebc','#3e3579','#f08a16','#0a6dbf','#ca8620','#b53a4b','#26905a','#e39510','#d12c88']
const identityInk={tritons:'#186aba',comets:'#df5422',pioneers:'#176949',quakes:'#632690',rush:'#d51e45',cobras:'#009879',lightning:'#1686f2',snakes:'#ef217d'}
const rivalryClass=r=>r.theme?'landscape '+r.theme:'track-stripe'
function rivalryTheme(r,m){
 const ink=n=>identityInk[n===r.a?r.left:r.right]||clubInk[n]
 return `style="--home:${ink(m.teams[0])};--away:${ink(m.teams[1])}"`
}
function rivalryScene(r,m){
 const flip=r.theme&&m.teams[0]!==r.a?' flip':''
 return `<span class="panorama${flip}" aria-hidden="true"></span>`
}
