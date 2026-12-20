;(() => {
'use strict'
const categories=['Announcement','Breaking news','Transfer','Match preview','Match recap','Interview']
const leagues={ata:'All ATA members',west:'PaTL',east:'EaTL',national:'TaNC'}
const statuses={draft:'Draft',pending:'Awaiting review',returned:'Needs changes',rejected:'Declined',published:'Published',removed:'Removed'}
const events={draft:'Saved draft',publish:'Published',submit:'Sent for review',approve:'Approved',reject:'Declined',return:'Requested changes',pin:'Pinned',unpin:'Unpinned',remove:'Removed',withdraw:'Withdrew from review'}
const marks={
 "west:evergreen": "<path fill=\"#064c3e\" d=\"M20 1 32 17 27 16 36 27 29 25 38 35 23 32 23 38 17 38 17 32 2 35 11 25 4 27 13 16 8 17Z\"/><path fill=\"#21b788\" d=\"M20 3 30 15 20 11ZM20 14 33 24 20 20ZM20 23 35 33 20 29Z\"/>",
 "west:orcas": "<path fill=\"#092f4c\" d=\"M1 27Q7 20 12 18Q17 13 14 3Q23 5 26 16Q34 15 39 23Q30 21 23 27Q14 35 1 27Z\"/><path fill=\"#fff\" d=\"M23 23Q24 17 31 19Q29 23 23 23\"/><path fill=\"#06b7d4\" d=\"M1 29Q13 34 24 27Q32 22 39 25Q33 26 27 32Q15 41 1 29M7 24Q11 20 19 18L14 22Z\"/>",
 "west:summit": "<path fill=\"#2359d2\" d=\"M0 34 17 4 34 34 24 34 17 20 10 34Z\"/><path fill=\"#14399c\" d=\"M17 4 34 34 24 34 17 20Z\"/><path fill=\"#5c9eff\" d=\"M24 12 28 5 40 32 35 32Z\"/>",
 "west:redline": "<path fill=\"#df202f\" d=\"M2 6H34Q40 6 38 12L35 20Q34 23 29 24L35 34H24L16 20H25L28 14H10ZM9 17H18L11 34H2Z\"/><path fill=\"#9a1227\" d=\"M16 20 28 26 35 34H24Z\"/><path fill=\"#ff5449\" d=\"M2 6 28 6 26 10 6 10Z\"/>",
 "west:cobras": "<path fill=\"#062638\" d=\"M20 1C10 1 2 6 2 15S13 30 16 37L20 40 24 37C27 30 38 24 38 15S30 1 20 1Z\"/><path fill=\"#009879\" d=\"M20 3C11 3 4 8 4 15Q4 21 15 31L12 23 8 18 11 19 8 13 13 8H27L32 13 29 19 32 18 28 23 25 31Q36 21 36 15C36 8 29 3 20 3ZM12 9H28L23 14 20 20 17 14Z\"/><path fill=\"#41ecc0\" d=\"M5 12Q9 3 20 3T35 12L27 6H13ZM16 9H24L20 13ZM15 26 20 28 25 26 20 32ZM17 32 20 34 23 32 20 38Z\"/><path fill=\"#eeffbd\" d=\"M11 12 18 16 14 16ZM29 12 22 16 26 16ZM13 18 17 19 16 25ZM27 18 23 19 24 25Z\"/>",
 "west:timber": "<g transform=\"translate(40 0) scale(-1 1)\"><path fill=\"#573226\" d=\"M3 34 30 3 35 8 8 39Z\"/><path fill=\"#b36b29\" d=\"M5 34 26 10 28 12 7 36Z\"/><path fill=\"#573226\" d=\"M21 8 27 1 39 11Q40 19 33 22Z\"/><path fill=\"#ffb72a\" d=\"M25 8 28 5 37 12Q37 16 33 18Z\"/></g><path fill=\"#573226\" d=\"M3 34 30 3 35 8 8 39Z\"/><path fill=\"#b36b29\" d=\"M5 34 26 10 28 12 7 36Z\"/><path fill=\"#573226\" d=\"M21 8 27 1 39 11Q40 19 33 22Z\"/><path fill=\"#ffb72a\" d=\"M25 8 28 5 37 12Q37 16 33 18Z\"/>",
 "west:vortex": "<g transform=\"rotate(0 20 20)\"><path fill=\"#036c78\" d=\"M2 24C-1 9 16 -3 29 5C14 2 9 18 16 24L7 30Z\"/><path fill=\"#0db9b0\" d=\"M2 24C2 11 16 1 29 5C13 3 7 14 7 30Z\"/></g><g transform=\"rotate(120 20 20)\"><path fill=\"#036c78\" d=\"M2 24C-1 9 16 -3 29 5C14 2 9 18 16 24L7 30Z\"/><path fill=\"#0db9b0\" d=\"M2 24C2 11 16 1 29 5C13 3 7 14 7 30Z\"/></g><g transform=\"rotate(240 20 20)\"><path fill=\"#036c78\" d=\"M2 24C-1 9 16 -3 29 5C14 2 9 18 16 24L7 30Z\"/><path fill=\"#0db9b0\" d=\"M2 24C2 11 16 1 29 5C13 3 7 14 7 30Z\"/></g>",
 "west:frost": "<g transform=\"rotate(0 20 20)\"><path fill=\"#247dbc\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 19 17 19 17 14 13 11 13 7 17 9 17 5Z\"/><path fill=\"#6ed4f4\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 18 20 16Z\"/></g><g transform=\"rotate(60 20 20)\"><path fill=\"#247dbc\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 19 17 19 17 14 13 11 13 7 17 9 17 5Z\"/><path fill=\"#6ed4f4\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 18 20 16Z\"/></g><g transform=\"rotate(120 20 20)\"><path fill=\"#247dbc\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 19 17 19 17 14 13 11 13 7 17 9 17 5Z\"/><path fill=\"#6ed4f4\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 18 20 16Z\"/></g><g transform=\"rotate(180 20 20)\"><path fill=\"#247dbc\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 19 17 19 17 14 13 11 13 7 17 9 17 5Z\"/><path fill=\"#6ed4f4\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 18 20 16Z\"/></g><g transform=\"rotate(240 20 20)\"><path fill=\"#247dbc\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 19 17 19 17 14 13 11 13 7 17 9 17 5Z\"/><path fill=\"#6ed4f4\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 18 20 16Z\"/></g><g transform=\"rotate(300 20 20)\"><path fill=\"#247dbc\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 19 17 19 17 14 13 11 13 7 17 9 17 5Z\"/><path fill=\"#6ed4f4\" d=\"M20 1 23 5 23 9 27 7 27 11 23 14 23 18 20 16Z\"/></g>",
 "west:skyscrapers": "<path fill=\"#17112e\" d=\"M2 34 4 33V16L13 12V32L15 31V8L18 7V4L20 1 22 4V7L25 8V31L27 32V16L36 20V33L38 34V37L20 33 2 37Z\"/><path fill=\"#f03318\" d=\"M4 16 9 14V31L4 33ZM20 6 25 8V31L20 29ZM31 18 36 20V33L31 31Z\"/><path fill=\"#ffe83a\" d=\"M4 16 9 14V18L4 20ZM20 6 25 8V13L20 11ZM31 18 36 20V24L31 22Z\"/>",
 "west:solstice": "<path fill=\"#ff961a\" d=\"M1 22 6 19 1 14 9 14 7 6 14 10 17 2 21 9 27 3 27 11 35 8 32 16 40 17 34 22Z\"/><path fill=\"#f35917\" d=\"M7 22A13 13 0 0 1 33 22ZM1 24H39L35 28H5ZM8 30H32L27 34H13Z\"/><path fill=\"#ffbc26\" d=\"M11 22A9 9 0 0 1 29 22Z\"/>",
 "west:breakers": "<path fill=\"#133f97\" d=\"M1 29C13 27 10 5 27 5Q36 5 39 15Q33 10 28 16Q24 23 38 27Q23 43 1 29Z\"/><path fill=\"#0b9ae4\" d=\"M1 29C13 27 10 5 27 5Q36 5 39 15C27 5 22 16 17 22Q11 30 1 29ZM9 32Q24 34 36 27Q30 34 25 35Z\"/><path fill=\"#74e1ff\" d=\"M1 29Q9 29 16 17Q24 4 34 10Q27 9 20 20Q14 30 1 29Z\"/>",
 "west:monarchs": "<path fill=\"#37263a\" d=\"M1 7 12 16 20 3 28 16 39 7 34 35H6Z\"/><path fill=\"#ffbf17\" d=\"M5 14 13 21 20 9 27 21 35 14 32 27H8ZM9 30H31V32H9Z\"/><path fill=\"#c57800\" d=\"M20 9 27 21 35 14 25 27H20Z\"/><path fill=\"#37263a\" d=\"M20 16 23 21 20 25 17 21Z\"/>",
 "west:redwoods": "<path fill=\"#7d203b\" d=\"M4 26 6 19 9 17 10 11 13 10 15 5 20 1 25 5 27 10 30 11 31 17 34 19 36 26 31 31 25 30 25 33 32 38H8L15 33 15 30 9 31Z\"/><path fill=\"#d64e43\" d=\"M20 1 25 5 27 10 30 11 31 17 34 19 36 26 31 31 25 30 24 23 31 19 23 21 20 8Z\"/><path fill=\"#fff\" d=\"M19 10 21 20 28 16 22 23 22 31 26 35H14L18 31 18 26 10 21 18 23Z\"/>",
 "west:sidewinders": "<path fill=\"#124937\" d=\"M1 5 14 9 20 6 26 9 39 5 34 19 28 23 26 34 20 30 14 34 12 23 6 19Z\"/><path fill=\"#39ac5c\" d=\"M1 5 17 16 20 25 23 16 39 5 26 9 20 6 14 9ZM1 5 8 18 15 23 12 23 6 19ZM39 5 32 18 25 23 28 23 34 19Z\"/><path fill=\"#e7ff9e\" d=\"M8 13 16 17 15 20 10 18ZM32 13 24 17 25 20 30 18ZM14 24 18 26 15 31ZM26 24 22 26 25 31Z\"/><path fill=\"#124937\" d=\"M19 28H21V34L24 39 20 36 16 39 19 34Z\"/>",
 "west:lightning": "<g transform=\"translate(2 2) scale(.9)\"><path fill=\"#092654\" d=\"M37 20A17 17 0 1 1 3 20A17 17 0 1 1 37 20Z\"/><path fill=\"#1686f2\" d=\"M34 20A14 14 0 1 1 6 20A14 14 0 1 1 34 20Z\"/><path fill=\"#0956bd\" d=\"M6 20Q22 26 33 15A14 14 0 0 1 6 20Z\"/><path fill=\"#76dcff\" d=\"M6 19A14 14 0 0 1 21 6Q11 8 6 19Z\"/><path d=\"M22 3H33L21 17H31L9 37L18 22H8Z\" stroke=\"#092654\" stroke-width=\"5\" stroke-linejoin=\"round\" fill=\"none\"/><path fill=\"#ffda27\" d=\"M22 3H33L21 17H31L9 37L18 22H8Z\"/><path fill=\"#fff498\" d=\"M22 3H26L12 20L18 22H8Z\"/></g>",
 "west:snakes": "<path fill=\"#400f42\" d=\"M1 28C9 33 23 32 23 28C23 24 4 24 4 13C4 6 13 1 23 3L28 2 39 9 36 15H34L32 19 30 15 24 14 21 11C12 10 13 14 19 16L27 18C40 22 36 38 21 38Q6 38 1 28Z\"/><path fill=\"#ef217d\" d=\"M6 12Q9 3 23 5L28 4 36 9 33 12 25 11 21 8C15 7 10 11 13 15L9 13Q12 17 23 19C33 21 36 29 26 34Q30 26 22 23C14 20 5 20 6 12ZM5 32Q18 36 25 29C25 37 13 38 5 32Z\"/><path fill=\"#ff87bb\" d=\"M8 9Q13 3 24 5L15 6ZM14 18Q26 20 29 25L22 21Z\"/><path fill=\"#400f42\" d=\"M21 6 32 9 26 11Z\"/><path fill=\"#fff\" d=\"M24 7 30 9 27 9.5Z\"/>",
 "east:beacons": "<path fill=\"#ffb522\" d=\"M1 6 14 10V13L1 16Z\"/><g transform=\"translate(40 0) scale(-1 1)\"><path fill=\"#ffb522\" d=\"M1 6 14 10V13L1 16Z\"/></g><path fill=\"#153854\" d=\"M20 1 28 7H26V14H29L27 18H26L29 31H11L14 18H13L11 14H14V7H12Z\"/><path fill=\"#ffd34a\" d=\"M17 8H23V14H17Z\"/><path fill=\"#f04e38\" d=\"M16 18H24L26 30H14Z\"/><path fill=\"#fff\" d=\"M15 23 24 19 25 24 14 28Z\"/><path fill=\"#153854\" d=\"M1 29C10 35 23 23 39 30Q24 28 15 34Q6 36 1 29Z\"/><path fill=\"#1087b7\" d=\"M8 36C18 38 25 29 37 33Q26 33 22 37Q15 40 8 36Z\"/>",
 "east:rebellion": "<path fill=\"#212655\" d=\"M4 5H30Q40 5 38 14L36 19Q35 23 29 24L35 35H24L16 21 11 35H2L10 13H3L7 10H1Z\"/><path fill=\"#d71642\" d=\"M4 5H30Q40 5 38 14L36 19Q35 23 29 24L26 18H28L30 12H9L3 13 7 10H1Z\"/><path fill=\"#a5133d\" d=\"M16 21 29 24 35 35H31Z\"/><g transform=\"translate(19 14) scale(0.8)\"><path fill=\"#fff\" d=\"M0 -10 2.6 -3.4 10 -3.1 4.3 1.6 6.2 9 0 4.9 -6.2 9 -4.3 1.6 -10 -3.1 -2.6 -3.4Z\"/></g>",
 "east:anchors": "<circle fill=\"#073b60\" cx=\"20\" cy=\"8\" r=\"6.5\"/><circle fill=\"#fff\" cx=\"20\" cy=\"8\" r=\"3\"/><path fill=\"#073b60\" d=\"M20 12H17V16H10L8 20H17V30Q12 29 9 25L13 24 1 20 4 32 6 29Q10 34 16 35L20 39Z\"/><path fill=\"#08b8c8\" d=\"M20 19V36L17 33Q10 32 6 26L4 28 3 23 8 24H7Q10 30 19 32V19Z\"/><g transform=\"translate(40 0) scale(-1 1)\"><path fill=\"#073b60\" d=\"M20 12H17V16H10L8 20H17V30Q12 29 9 25L13 24 1 20 4 32 6 29Q10 34 16 35L20 39Z\"/><path fill=\"#08b8c8\" d=\"M20 19V36L17 33Q10 32 6 26L4 28 3 23 8 24H7Q10 30 19 32V19Z\"/></g>",
 "east:stags": "<path fill=\"#124732\" d=\"M17 19Q15 11 10 5L11 13 7 11 5 2 3 9 1 7 4 16 13 20Z\"/><path fill=\"#bd863e\" d=\"M4 13 14 17 13 19 6 16Z\"/><path fill=\"#124732\" d=\"M20 15 14 19 3 18 8 25 12 26 15 35 20 39V15Z\"/><path fill=\"#22a574\" d=\"M20 16 15 21 20 33ZM3 18 11 21 12 24Z\"/><path fill=\"#fff\" d=\"M12 22 17 25 16 28 14 27Z\"/><g transform=\"translate(40 0) scale(-1 1)\"><path fill=\"#124732\" d=\"M17 19Q15 11 10 5L11 13 7 11 5 2 3 9 1 7 4 16 13 20Z\"/><path fill=\"#bd863e\" d=\"M4 13 14 17 13 19 6 16Z\"/><path fill=\"#124732\" d=\"M20 15 14 19 3 18 8 25 12 26 15 35 20 39V15Z\"/><path fill=\"#22a574\" d=\"M20 16 15 21 20 33ZM3 18 11 21 12 24Z\"/><path fill=\"#fff\" d=\"M12 22 17 25 16 28 14 27Z\"/></g><path fill=\"#efb566\" d=\"M17 32H23L20 36Z\"/>",
 "east:empire": "<path fill=\"#2c2062\" d=\"M2 9 9 14 13 6 17 12 20 1 23 12 27 6 31 14 38 9 34 19 20 16 6 19ZM6 21 20 18 34 21V25L20 22 12 24V26L20 24 31 26V30L20 28 12 30V31L20 33 34 30V35L20 39 6 35Z\"/><path fill=\"#9561eb\" d=\"M2 9 9 14 13 6 17 12 20 1V16L6 19ZM6 21 20 18V22L12 24V26L20 24V28L12 30V31L20 33V39L6 35Z\"/><path fill=\"#ffd24e\" d=\"M20 8 23 13 20 15 17 13Z\"/>",
 "east:falcons": "<path fill=\"#351826\" d=\"M1 5Q16 2 27 7L22 3Q31 4 34 14Q40 16 38 25Q33 19 27 23L10 38 15 26 3 31 12 19 2 17 10 14Z\"/><path fill=\"#e3263b\" d=\"M1 5Q14 3 25 8L31 13 16 10 19 13 10 14ZM4 17 15 15 22 20 8 27 14 18ZM15 31 19 24 29 20Z\"/><path fill=\"#fcac37\" d=\"M27 20Q35 12 37 22Q33 18 27 20Z\"/><path fill=\"#fff\" d=\"M18 13 30 15 24 18Z\"/>",
 "east:foundry": "<path fill=\"#262831\" d=\"M1 16H12V14H38V20H33Q21 26 32 31H35V36H7V31H10Q18 25 11 23Q5 23 1 16Z\"/><path fill=\"#646b7e\" d=\"M2 17H12L15 20H31L23 23 20 29 12 32Q20 23 12 22Q6 22 2 17Z\"/><path fill=\"#f05518\" d=\"M12 14H38V18H12ZM19 12 13 1 21 4 22 12ZM24 12 27 3 34 2 27 12ZM15 12 7 10 4 5 12 7Z\"/><path fill=\"#ffad24\" d=\"M12 14H38L31 16H12ZM13 1 21 4 22 12Z\"/>",
 "east:admirals": "<circle fill=\"#132b49\" cx=\"20\" cy=\"20\" r=\"15\"/><circle fill=\"#dfa53f\" cx=\"20\" cy=\"20\" r=\"12.5\"/><circle fill=\"#132b49\" cx=\"20\" cy=\"20\" r=\"10\"/><path fill=\"#132b49\" d=\"M20 0 27 14 40 20 26 27 20 40 14 27 0 20 14 14Z\"/><g transform=\"rotate(0 20 20)\"><path fill=\"#fff2c8\" d=\"M20 1 24 16 20 20 16 16Z\"/><path fill=\"#dfa53f\" d=\"M20 1 24 16 20 20Z\"/></g><g transform=\"rotate(90 20 20)\"><path fill=\"#fff2c8\" d=\"M20 1 24 16 20 20 16 16Z\"/><path fill=\"#dfa53f\" d=\"M20 1 24 16 20 20Z\"/></g><g transform=\"rotate(180 20 20)\"><path fill=\"#fff2c8\" d=\"M20 1 24 16 20 20 16 16Z\"/><path fill=\"#dfa53f\" d=\"M20 1 24 16 20 20Z\"/></g><g transform=\"rotate(270 20 20)\"><path fill=\"#fff2c8\" d=\"M20 1 24 16 20 20 16 16Z\"/><path fill=\"#dfa53f\" d=\"M20 1 24 16 20 20Z\"/></g><circle fill=\"#132b49\" cx=\"20\" cy=\"20\" r=\"3\"/>",
 "east:sentinels": "<path fill=\"#8e143b\" d=\"M2 15Q4 1 20 1T38 15L32 12Q20 4 8 12Z\"/><path fill=\"#d9294e\" d=\"M2 15Q4 1 20 1V8Q9 9 2 15Z\"/><path fill=\"#19335b\" d=\"M20 8Q5 10 6 23L8 33 16 38 15 26 10 24 10 20 17 23 20 34 23 23 30 20 30 24 25 26 24 38 32 33 34 23Q35 10 20 8Z\"/><path fill=\"#41628b\" d=\"M20 8Q5 10 6 23L8 33 16 38 12 32 9 19 17 23 20 34Z\"/><g transform=\"translate(20 15.5) scale(0.45999999999999996)\"><path fill=\"#fff\" d=\"M0 -10 2.6 -3.4 10 -3.1 4.3 1.6 6.2 9 0 4.9 -6.2 9 -4.3 1.6 -10 -3.1 -2.6 -3.4Z\"/></g>",
 "east:royals": "<path fill=\"#411765\" d=\"M1 7 12 15 20 1 28 15 39 7 34 30 20 35 6 30Z\"/><path fill=\"#a84fd4\" d=\"M20 1 28 15 39 7 34 30 20 35Z\"/><path fill=\"#f5b22e\" d=\"M3 12 13 20 20 8 27 20 37 12 31 25 20 29 9 25ZM7 32 20 37 33 32 31 36 20 39 9 36Z\"/><path fill=\"#411765\" d=\"M16 21 20 15 24 21 20 26Z\"/>",
 "east:copperheads": "<path fill=\"#4e211a\" d=\"M3 10 20 2 37 10 34 23 29 26 26 34 20 37 14 34 11 26 6 23Z\"/><path fill=\"#d55d1c\" d=\"M4 10 20 4V17L16 13ZM6 14 10 22 15 25 13 30 8 22ZM20 19 15 24 20 31Z\"/><path fill=\"#ffab53\" d=\"M4 10 20 4 13 11ZM20 19 17 23 20 25Z\"/><path fill=\"#ffe288\" d=\"M9 14 17 18 13 20 11 18Z\"/><path fill=\"#fff\" d=\"M13 24 17 26 16 32Z\"/><g transform=\"translate(40 0) scale(-1 1)\"><path fill=\"#d55d1c\" d=\"M4 10 20 4V17L16 13ZM6 14 10 22 15 25 13 30 8 22ZM20 19 15 24 20 31Z\"/><path fill=\"#ffab53\" d=\"M4 10 20 4 13 11ZM20 19 17 23 20 25Z\"/><path fill=\"#ffe288\" d=\"M9 14 17 18 13 20 11 18Z\"/><path fill=\"#fff\" d=\"M13 24 17 26 16 32Z\"/></g>",
 "east:herons": "<path fill=\"#113f58\" d=\"M2 34 10 25 1 26 12 19Q6 14 4 2L23 15Q20 5 30 5L39 10 30 10Q27 12 29 16Q33 27 19 28L11 33 14 28Z\"/><path fill=\"#3e9cb9\" d=\"M4 2 23 15 27 21 13 18 19 18 10 12 16 14 8 9ZM3 25 16 20 25 23Z\"/><path fill=\"#7de1de\" d=\"M4 2 23 15 24 17ZM29 7Q20 7 27 19L26 11Z\"/><path fill=\"#ef8a35\" d=\"M31 6 39 10 31 10Z\"/>",
 "east:phoenix": "<path fill=\"#991936\" d=\"M20 39 12 28 9 27 2 16 9 19Q4 14 1 1L16 11 15 14 20 18Z\"/><path fill=\"#f74917\" d=\"M1 1 16 11 15 14 5 7 14 17 10 16 20 25 20 36 11 23 8 22 4 18 15 22Z\"/><path fill=\"#ffb41c\" d=\"M1 1 16 11 15 14ZM10 16 20 25 20 29Z\"/><g transform=\"translate(40 0) scale(-1 1)\"><path fill=\"#991936\" d=\"M20 39 12 28 9 27 2 16 9 19Q4 14 1 1L16 11 15 14 20 18Z\"/><path fill=\"#f74917\" d=\"M1 1 16 11 15 14 5 7 14 17 10 16 20 25 20 36 11 23 8 22 4 18 15 22Z\"/><path fill=\"#ffb41c\" d=\"M1 1 16 11 15 14ZM10 16 20 25 20 29Z\"/></g><path fill=\"#991936\" d=\"M20 22 16 4 24 7 27 11 22 11Z\"/><path fill=\"#ffdc42\" d=\"M20 8 24 9 23 10Z\"/>",
 "east:gators": "<path fill=\"#143932\" d=\"M1 13 8 9 12 11 16 6 21 12 32 12 35 9 39 13 38 21 17 21 36 26 29 33 12 32 1 25 6 23 1 20 6 19Z\"/><path fill=\"#149647\" d=\"M1 13 9 11 13 14 16 7 21 14 32 14 35 11 37 14 37 18H14L7 21 10 17ZM5 25 16 28 32 27 27 31H14Z\"/><path fill=\"#9ada32\" d=\"M16 7 21 14 32 14 35 11 36 15 20 16ZM5 25 16 28 29 29 15 30Z\"/><path fill=\"#143932\" d=\"M13 12 19 15 15 16ZM21 20H26L23 24ZM30 20H35L32 24Z\"/><path fill=\"#fff\" d=\"M12 12 17 14 15 15Z\"/>",
 "east:stingrays": "<path fill=\"#073d75\" d=\"M1 4Q6 8 16 8Q20 4 24 8Q34 8 39 4L31 21 22 27Q22 34 34 37Q19 38 18 27L9 21Z\"/><path fill=\"#057fde\" d=\"M1 4Q6 8 16 8L11 12 17 19 7 14 11 19 19 24 10 20Z\"/><path fill=\"#51e3ef\" d=\"M1 4Q6 8 16 8L13 10 6 9Z\"/><path fill=\"#c7fc40\" d=\"M12 12 18 11 16 14Z\"/><g transform=\"translate(40 0) scale(-1 1)\"><path fill=\"#057fde\" d=\"M1 4Q6 8 16 8L11 12 17 19 7 14 11 19 19 24 10 20Z\"/><path fill=\"#51e3ef\" d=\"M1 4Q6 8 16 8L13 10 6 9Z\"/><path fill=\"#c7fc40\" d=\"M12 12 18 11 16 14Z\"/></g><path fill=\"#057fde\" d=\"M20 14 24 18 20 23 16 18Z\"/>",
 "east:vice": "<circle fill=\"#ff3889\" cx=\"20\" cy=\"17\" r=\"14\"/><path fill=\"#ffae40\" d=\"M6 16A14 14 0 0 1 34 16Z\"/><path fill=\"#fff\" d=\"M4 13H36V14H4ZM4 18H36V19H4ZM4 22H36V24H4Z\"/><path fill=\"#261957\" d=\"M1 10H11L20 26 29 10H39L23 38H17Z\"/><path fill=\"#00d9d0\" d=\"M1 10H11L18 22 9 14H7L17 38ZM39 10 23 38H20L35 10Z\"/><path fill=\"#ff3889\" d=\"M20 26 29 10H32L20 31Z\"/>"
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const stamp=n=>new Date(n).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})
const label=t=>leagues[t]||clubs.find(c=>c.side+':'+c.id===t)?.name||t.split(':').pop()
const mark=t=>Object.hasOwn(marks,t)?'<svg aria-hidden="true" viewBox="0 0 40 40" class="nw-mark">'+marks[t]+'</svg>':''
globalThis.ataTeamMark=mark
const chip=t=>'<span class="nw-chip">'+mark(t)+esc(label(t))+'</span>'
const btn=(action,name,id='',cls='compact')=>'<button type="button" class="'+cls+'" data-nw="'+action+'" data-id="'+esc(id)+'">'+esc(name)+'</button>'
const options=(items,value)=>Object.entries(items).map(([k,n])=>'<option value="'+esc(k)+'" '+(k===value?'selected':'')+'>'+esc(n)+'</option>').join('')
// Formatted text is parsed to a small allowlist. No article HTML or third-party
// image sources are interpreted as markup.
function formatLine(raw){
 let html='',start=0
 const tokens=/\*\*([^*\n]+)\*\*|\[([^\]\n]{1,150})\]\((https:\/\/[^\s)]+)\)/g
 for(const m of raw.matchAll(tokens)){
  html+=esc(raw.slice(start,m.index))
  if(m[1])html+='<b>'+esc(m[1])+'</b>'
  else{
   let link
   try{link=new URL(m[3])}catch{}
   html+=link?.protocol==='https:'&&link.host&&!link.username&&!link.password?
    '<a href="'+esc(link.href)+'" target="_blank" rel="noopener noreferrer nofollow">'+esc(m[2])+'</a>':esc(m[0])
  }
  start=m.index+m[0].length
 }
 return html+esc(raw.slice(start))
}
function articleText(text,photo){
 let used=false
 const body=text.split(/\r?\n/).map(line=>{
  if(line.trim()==='[photo]'&&!used&&photo){used=true;return photo}
  if(line.trim()==='[photo]')return ''
  if(line.startsWith('## '))return '<h3>'+formatLine(line.slice(3))+'</h3>'
  return line.trim()?'<p>'+formatLine(line)+'</p>':''
 }).join('')
 return body+(used?'':photo)
}
const safeImage=url=>typeof url==='string'&&url.startsWith('data:image/jpeg;base64,')?url:''
function image(post,slot){
 if(!post[slot])return ''
 const src=safeImage(post[slot])
 return '<img class="nw-'+slot+'" alt="" '+(src?'src="'+esc(src)+'"':'data-image="'+esc(slot)+'" data-id="'+esc(post.id)+'" data-ver="'+post.revision+'"')+'>'
}
function article(p){
 return '<article class="card nw-story">'+image(p,'banner')+
 '<div><div class="eyebrow">'+(p.pinned?'Pinned · ':'')+esc(p.category)+'</div><h2>'+esc(p.headline)+'</h2>'+
 (p.subtitle?'<p class="nw-deck">'+esc(p.subtitle)+'</p>':'')+
 '<div class="nw-credit">By '+esc(p.byline)+' · '+(p.published?stamp(p.published):'Unpublished')+'</div>'+
 '<div class="nw-tags">'+p.audience.map(chip).join('')+'</div>'+
 '<div class="nw-copy">'+articleText(p.contents,image(p,'photo'))+'</div></div></article>'
}
function history(p){
 return !p.history?.length?'':'<details class="card nw-history"><summary>Article history</summary>'+p.history.slice().reverse().map(log=>
 '<div class="item"><b>'+esc(events[log.action])+'</b> · '+esc(log.by)+'<small>'+stamp(log.at)+'</small>'+(log.note?'<p>'+esc(log.note)+'</p>':'')+'</div>').join('')+'</details>'
}
function resizePhoto(img,banner,offset){
 const width=img.naturalWidth,height=img.naturalHeight,ratio=banner?2.4:width/height
 const w=Math.min(width,height*ratio),h=w/ratio
 const canvas=document.createElement('canvas')
 let scale=Math.min(1,(banner?1440:1100)/w,(banner?600:960)/h)
 for(let i=0;i<5;i++){
  canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale))
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(img,(width-w)*offset,(height-h)*offset,w,h,0,0,canvas.width,canvas.height)
  const out=canvas.toDataURL('image/jpeg',.88)
  if(out.length<500000)return out
  scale*=.76
 }
 throw Error('Choose a smaller photo.')
}
async function photoFile(file){
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024)throw Error('Choose a JPEG, PNG or WebP file up to 10 MB.')
 const img=new Image(),url=URL.createObjectURL(file)
 try{img.src=url;await img.decode();return img}
 finally{URL.revokeObjectURL(url)}
}
function choices(selected){
 const box=id=>'<label><input type="checkbox" name="audience" value="'+esc(id)+'" '+(selected.includes(id)?'checked':'')+'>'+mark(id)+esc(label(id))+'</label>'
 return '<fieldset class="nw-audience"><legend>Audience</legend><div class="nw-checks">'+Object.keys(leagues).map(box).join('')+'</div>'+
 ['west','east'].map(side=>'<details '+(selected.some(t=>t.startsWith(side+':'))?'open':'')+'><summary>'+leagues[side]+' team followers</summary><div class="nw-checks">'+clubs.filter(c=>c.side===side).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>box(side+':'+c.id)).join('')+'</div></details>').join('')+
 '<small data-selected></small></fieldset>'
}
function upload(slot,caption,existing){
 return '<div class="nw-upload"><label>'+caption+'<input type="file" accept="image/jpeg,image/png,image/webp" data-file="'+slot+'"></label>'+
 '<div data-picture="'+slot+'" '+(!existing?'hidden':'')+'><img alt="'+caption+' preview" '+(existing?'src="'+esc(existing)+'"':'')+'>'+
 (slot==='banner'?'<label hidden data-focus>Crop position<input type="range" value="50" min="0" max="100" data-crop></label>':'')+
 btn('clear','Remove image',slot,'link')+'</div></div>'
}
globalThis.renderNews=async function(host,mode){
 const feed=mode==='feed',review=mode==='review',owner=me.role==='owner'
 const root=document.createElement('section')
 root.className='nw stack'
 root.innerHTML='<p role="status">Loading stories…</p>'
 host.replaceChildren(root)
 const find=s=>root.querySelector(s)
 let posts=[],people=[],more=false,publisher=false,current=null,filter='',busy=false
 let articleForm,editor,uploadData,bannerSource,original
 const context=()=>({mode,site,...(feed&&typeof preview!=='undefined'&&preview?{preview:preview.favorites||[]}:{} )})
 const error=msg=>{
   const line=editor?.open?editor.querySelector('[role=alert]'):find('[role=alert]')
   if(line){line.textContent=msg;line.scrollIntoView({block:'nearest'})}
   else notice(msg)
 }
 const checkImage=async (p,slot)=>safeImage((await api('news-image',{...context(),id:p.id,revision:p.revision,slot})).image)
 async function showImages(){
   for(const el of root.querySelectorAll('[data-image]')){
    if(!root.contains(el))break
    try{el.src=await checkImage({id:el.dataset.id,revision:Number(el.dataset.ver)},el.dataset.image)}
    catch{el.hidden=true}
   }
 }
 function staffPermissions(){
  return !owner||feed||review?'':'<details class="card nw-permissions"><summary>News publishers</summary><p>Publishers can post without review. Score and roster changes still require your approval.</p>'+
  (people.length?people.map(person=>'<div class="between item"><div><strong>'+esc(person.name)+'</strong><small>'+(person.allow?'News publisher':'Review required')+'</small></div>'+
  btn('permit',person.allow?'Require review':'Allow publishing',person.id)+'</div>').join(''):'<p>No staff accounts yet.</p>')+'</details>'
 }
 function list(){
  current=null
  const heading=feed?'Latest news':review?'News for review':'Newsroom'
  const description=feed?(site==='national'?'Championship news, team updates and ATA announcements.':'Team news and league announcements.'):review?'Read each article before publishing it to the selected audience.':publisher?'Publish updates directly or save them as drafts.':'Save a draft and submit your article for approval.'
  root.innerHTML='<div class="between"><div><h2>'+heading+'</h2><p>'+description+'</p></div><div class="row">'+
  (!feed&&!review?'<label><select aria-label="Article status" data-filter>'+options({'':'All articles',...statuses},filter)+'</select></label>':'')+
  btn('refresh','Refresh')+(!feed&&!review?btn('create','Create post','','primary'):'')+'</div></div><p role="alert"></p>'+
  (posts.length?'<div class="nw-posts">'+posts.map(p=>
   '<article class="card nw-item">'+(feed?image(p,'banner'):'')+'<div class="nw-blurb"><div class="eyebrow">'+
   (!feed?esc(statuses[p.status])+' · ':'')+(p.pinned?'Pinned · ':'')+esc(p.category)+'</div><h3>'+esc(p.headline)+'</h3>'+
   (p.subtitle?'<p>'+esc(p.subtitle)+'</p>':'')+
   '<div class="nw-credit">'+esc(p.byline)+' · '+stamp(feed?p.published:p.updated)+'</div><div class="nw-tags">'+
   p.audience.slice(0,6).map(chip).join('')+(p.audience.length>6?'<span>+'+(p.audience.length-6)+'</span>':'')+'</div></div>'+
   btn('read',feed?'Read article':review?'Review':'Open',p.id)+'</article>'
  ).join('')+'</div>':'<div class="card"><h3>'+(feed?'No updates yet':review?'No stories awaiting review':'No articles here yet')+'</h3><p>'+(feed?'New stories and announcements will appear here.':review?'Submitted news will appear here.':'Choose another status or create a post.')+'</p></div>')+
  (more?'<div>'+btn('more','Load more')+'</div>':'')+staffPermissions()
  void showImages()
 }
 async function load(append=false){
  const r=await api('news-list',{...context(),status:filter,offset:append?posts.length:0})
  posts=append?posts.concat(r.posts):r.posts
  people=r.people;more=r.more;publisher=r.publisher
  list()
 }
 function actions(p){
  if(feed||p.status==='removed')return ''
  const controls=[],pending=p.status==='pending',live=p.status==='published'
  if(owner||p.mine&&(['draft','returned'].includes(p.status)||publisher&&live))controls.push(btn('edit',live?'Edit article':'Edit'))
  if(owner&&pending)controls.push(btn('approve','Approve and publish','','primary'),btn('return','Request changes'),btn('reject','Decline'))
  if(owner&&live)controls.push(btn(p.pinned?'unpin':'pin',p.pinned?'Unpin':'Pin'))
  if(p.mine&&pending&&!owner)controls.push(btn('withdraw','Withdraw for editing'))
  if(owner||p.mine&&['draft','returned','rejected'].includes(p.status))controls.push(btn('remove','Remove','','compact bad'))
  return !controls.length?'':'<section class="card form"><h3>'+esc(statuses[p.status])+'</h3>'+
   (owner&&pending?'<label>Review note, required when requesting changes<textarea rows="2" maxlength="500" data-note></textarea></label>':'')+
   '<div class="row">'+controls.join('')+'</div></section>'
 }
 async function openArticle(id){
  const {post:p}=await api('news-read',{...context(),id})
  current=p
  root.innerHTML='<div>'+btn('back',feed?'Back to following':review?'Back to review':'Back to newsroom')+'</div><p role="alert"></p>'+
   (p.note?'<section class="card"><h3>Review note</h3><p>'+esc(p.note)+'</p></section>':'')+article(p)+actions(p)+history(p)
  root.scrollIntoView({block:'start'})
  void showImages()
 }
 function updateAudience(){
  const boxes=[...articleForm.querySelectorAll('[name=audience]')]
  const all=boxes.find(x=>x.value==='ata').checked
  for(const b of boxes)if(b.value!=='ata')b.disabled=all
  const selected=boxes.filter(b=>b.checked&&!b.disabled).map(b=>label(b.value))
  articleForm.querySelector('[data-selected]').textContent=selected.length?'Selected · '+selected.join(', '):'Select any combination of leagues and teams.'
 }
 async function compose(p){
  original=p||{}
  const prev={}
  for(const slot of ['banner','photo'])if(p?.[slot])prev[slot]=await checkImage(p,slot)
  uploadData={};bannerSource=null
  editor=document.createElement('dialog')
  editor.className='nw-editor'
  editor.setAttribute('aria-label','Article editor')
  const live=p?.status==='published'
  editor.innerHTML='<form class="form"><div class="between"><h2>'+(p?'Edit article':'Create post')+'</h2>'+btn('cancel','Close')+'</div>'+
   '<label>Title<input required maxlength="140" name="headline" value="'+esc(p?.headline)+'" placeholder="Write a headline"></label>'+
   '<label>Subtitle (optional)<input maxlength="260" name="subtitle" value="'+esc(p?.subtitle)+'"></label>'+
   '<label>Category<select name="category">'+options(Object.fromEntries(categories.map(c=>[c,c])),p?.category)+'</select></label>'+
   upload('banner','Banner image (optional)',prev.banner)+
   '<div class="nw-tools">'+btn('format','Bold','bold')+btn('format','Heading','heading')+btn('format','Link','link')+btn('format','Insert photo','photo')+'</div>'+
   '<label>Article<textarea name="contents" maxlength="20000" rows="9" placeholder="Write the story…">'+esc(p?.contents)+'</textarea></label>'+
   upload('photo','Article photo (optional)',prev.photo)+'<small>JPEG, PNG or WebP up to 10 MB. Use Insert photo to place the article photo in your text, or leave it at the end.</small>'+
   choices(p?.audience||[])+'<p role="alert"></p><div class="row">'+btn('preview','Preview')+
   (live?'':btn('draft','Save draft'))+
   (publisher?btn('publish',live?'Update article':'Publish','','primary'):'')+
   (!live&&!owner?btn('submit','Submit for review','',publisher?'compact':'primary'):'')+'</div></form><div data-proof hidden></div>'
  root.append(editor)
  articleForm=editor.querySelector('form')
  uploadData.previous=prev
  updateAudience()
  editor.addEventListener('close',ev=>ev.currentTarget.remove(),{once:true})
  editor.showModal()
 }
 function content(){
  const data=new FormData(articleForm)
  const post={headline:data.get('headline').trim(),subtitle:data.get('subtitle').trim(),category:data.get('category'),contents:data.get('contents').trim(),audience:data.getAll('audience')}
  if(original.id){post.id=original.id;post.revision=original.revision}
  for(const slot of ['photo','banner'])if(Object.hasOwn(uploadData,slot))post[slot]=uploadData[slot]
  return post
 }
 function proof(){
  const p={...original,byline:original.byline||me.name,...uploadData.previous,...content()}
  const out=editor.querySelector('[data-proof]')
  out.innerHTML='<div>'+btn('continue','Back to editor')+'</div>'+article({...p,headline:p.headline||'Untitled article'})
  out.hidden=false;articleForm.hidden=true;editor.scrollTop=0
 }
 function applyFormat(type){
  const area=articleForm.elements.contents,start=area.selectionStart,end=area.selectionEnd
  const text=area.value.slice(start,end)
  let chunk
  if(type==='bold')chunk='**'+(text||'Bold text')+'**'
  if(type==='heading')chunk='\n## '+(text||'Heading')+'\n'
  if(type==='link'){
   const href=prompt('Paste an HTTPS link','https://')
   if(href===null)return
   if(!/^https:\/\/[^\s)]+$/i.test(href.trim()))throw Error('Use an HTTPS URL without spaces.')
   chunk='['+(text||'Read more')+']('+href.trim()+')'
  }
  if(type==='photo')chunk='\n[photo]\n'
  if(chunk){area.setRangeText(chunk,start,end,'end');area.focus()}
 }
 function displayPhoto(slot,url){
  const group=articleForm.querySelector('[data-picture="'+slot+'"]')
  group.hidden=!url
  if(url)group.querySelector('img').src=url
  else{
   group.querySelector('img').removeAttribute('src')
   articleForm.querySelector('[data-file="'+slot+'"]').value=''
  }
  if(slot==='banner')group.querySelector('[data-focus]').hidden=!bannerSource
  uploadData[slot]=url
 }
 async function attach(input){
  const slot=input.dataset.file,file=input.files[0]
  if(!file)return
  const img=await photoFile(file)
  if(slot==='banner'){bannerSource=img;articleForm.querySelector('[data-crop]').value=50}
  displayPhoto(slot,resizePhoto(img,slot==='banner',.5))
 }
 async function changed(msg){
  window.dispatchEvent(new Event('ata-news-changed'))
  if(editor?.open)editor.close()
  notice(msg)
  await load()
 }
 async function act(action,id){
  if(action==='refresh'||action==='back')return load()
  if(action==='more')return load(true)
  if(action==='read')return openArticle(id)
  if(action==='create')return compose(null)
  if(action==='edit')return compose(current)
  if(action==='cancel'){editor.close();return}
  if(action==='format')return applyFormat(id)
  if(action==='clear'){if(id==='banner')bannerSource=null;displayPhoto(id,null);return}
  if(action==='preview')return proof()
  if(action==='continue'){articleForm.hidden=false;editor.querySelector('[data-proof]').hidden=true;return}
  if(action==='permit'){
   const person=people.find(x=>x.id===id)
   if(!confirm((person.allow?'Require review for ':'Allow direct publishing for ')+person.name+'?'))return
   await api('news-permission',{account:id,allow:!person.allow,revision:person.revision})
   return changed('Publisher permissions updated')
  }
  if(['publish','draft','submit'].includes(action)){
   if(!articleForm.reportValidity())return
   const p=content()
   if(action!=='draft'&&(!p.audience.length||!p.contents))throw Error('Write an article and choose an audience.')
   if(action==='publish'&&!confirm('Publish “'+p.headline+'” for '+p.audience.map(label).join(', ')+'?'))return
   await api('news-save',{action,...p})
   filter=''
   return changed(events[action])
  }
  if(!current)return
  const note=find('[data-note]')?.value.trim()||''
  if(action==='return'&&!note)throw Error('Tell the author what needs changing.')
  if(action==='approve'&&!confirm('Publish “'+current.headline+'” for '+current.audience.map(label).join(', ')+'?'))return
  if(['remove','reject'].includes(action)&&!confirm((action==='remove'?'Remove':'Decline')+' “'+current.headline+'”?'))return
  await api('news-action',{action,id:current.id,revision:current.revision,note})
  return changed(events[action])
 }
 async function run(fn){
  if(busy)return
  busy=true
  root.setAttribute('aria-busy','true')
  root.querySelectorAll('[role=alert]').forEach(el=>el.textContent='')
  try{await fn()}catch(err){error(err.message)}
  finally{busy=false;root.removeAttribute('aria-busy')}
 }
 root.addEventListener('click',ev=>{
  ev.stopPropagation()
  const b=ev.target.closest('button[data-nw]')
  if(b)void run(()=>act(b.dataset.nw,b.dataset.id))
 })
 root.addEventListener('change',ev=>{
  ev.stopPropagation()
  if(ev.target.matches('[name=audience]'))updateAudience()
  if(ev.target.matches('[data-file]'))void run(()=>attach(ev.target))
  if(ev.target.matches('[data-filter]')){filter=ev.target.value;void run(load)}
  if(ev.target.matches('[data-crop]')&&bannerSource)void run(()=>displayPhoto('banner',resizePhoto(bannerSource,true,Number(ev.target.value)/100)))
 })
 root.addEventListener('submit',ev=>{ev.preventDefault();ev.stopPropagation()})
 try{await load()}catch(err){
  root.innerHTML='<div class="card"><p role="alert">'+esc(err.message)+'</p>'+btn('refresh','Retry')+'</div>'
 }
}
})();

;
'use strict'
const q=s=>document.querySelector(s),app=q('#app'),dlg=q('#dialog')
const e=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const roles={viewer:'Viewer',driver:'Driver',coach:'Coach',staff:'ATA staff',owner:'Super admin'}
const tabs={driver:'Competitor',coach:'Coaches',staff:'Staff desk',owner:'Super admin'}
const names={west:'PaTL',east:'EaTL',national:'TaNC',ata:'ATA'}
const sites={ata:'https://amateur-trackmania-association.github.io/',west:'https://pacific-trackmania-league.github.io/',east:'https://eastern-trackmania-league.github.io/',national:'https://trackmania-national-championship.github.io/'}
const edits={west:'https://pacific-trackmania-league-sim.bluishbud128.chatgpt.site',east:'https://eastern-trackmania-league.bluishbud128.chatgpt.site'}
const param=new URLSearchParams(location.search).get('site')
const site=ataAccess.app||(Object.hasOwn(sites,param)?param:'ata')
const hq=site==='ata'||!ataAccess.app
document.body.dataset.site=site
const home=ataAccess.app?location.pathname:'/members?site='+site
q('.brand').href=sites[site]
const titles={west:'Pacific Amateur Trackmania League',east:'Eastern Amateur Trackmania League',national:'Trackmania Amateur National Championship',ata:'Amateur Trackmania Association'}
if(!hq){
 const headerName=({west:'PTL',east:'ETL'})[site]||names[site]
 const label=q('.brand')
 label.setAttribute('aria-label',titles[site]+' home')
 label.innerHTML="<img src=\"ptl.svg\" alt=\"\" width=\"42\" height=\"40\">\n<svg viewBox=\"0 0 92 30\" aria-label=\"PTL\" role=\"img\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M7 1H31Q37 1 35 8L33 15Q32 20 26 20H12L10 29H0ZM15 8L14 13H24L25 8ZM38 1H68L66 9H56L51 29H41L46 9H36ZM71 1H81L76 21H92L90 29H64Z\"/></svg>"
 document.querySelector('nav').innerHTML=`<a class="back-link" href="${sites[site]}">Back to ${headerName}</a>`
}
const option=(v,n,active)=>`<option value="${e(v)}" ${v===active?'selected':''}>${e(n)}</option>`
const select=(key,label,opts)=>`<label>${label}<select name="${key}" required>${opts}</select></label>`
const button=(key,text,css='',value='')=>`<button type="button" class="${css}" data-action="${key}" data-key="${e(value)}">${text}</button>`
const empty=text=>`<p class="placeholder">${text}</p>`
const errorLine='<p role="alert"></p>'
let me,clubs=[],accounts=[],page='',preview=null,target='',season='',generation=0,busy=false,timer,prevStats,chosenDriver=''
async function signedRosters(){
 const entries=await Promise.all(['west','east'].map(async side=>{
   try{
     const url=new URL('/ata-roster.json',edits[side])
     const res=await fetch(url,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(9000)})
     if(res.ok)return [side,await res.json()]
   }catch{}
   return [side,null]
 }))
 return Object.fromEntries(entries)
}
async function api(path,data){
 if(['coverage','directory','favorite','report'].includes(path)||(['request','join','assign'].includes(path)&&['driver','coach'].includes(data?.role))){
   data={...data,snapshots:await signedRosters()}
 }
 return ataAccess.call(path,data)
}
async function office(side,action,data={}){
 if(preview&&!(action==='lineups'&&preview.role==='coach'&&preview.side===side&&preview.team===data.team))throw Error('Exit preview to make changes.')
 const res=await api('office',{side,action,data})
 if(side==='national')return res
 const response=await fetch(new URL('/ata-office',edits[side]),{
  method:'POST',cache:'no-store',credentials:'omit',redirect:'error',
  headers:{'content-type':'application/json'},body:JSON.stringify({ticket:res.ticket,data})
 })
 const out=await response.json().catch(()=>({error:'Could not read the league response.'}))
 if(!response.ok||out.error)throw Error(out.error||'League operation failed.')
 return out
}
const counts={}
function showCounts(){
 const badge=q('#pending')
 if(!badge)return
 const total=Object.values(counts).reduce((a,n)=>a+n,0)
 badge.textContent=total||''
 badge.hidden=!total
 badge.setAttribute('aria-label',total+' items awaiting review')
}
window.opsChanged=(side,n)=>{counts[side]=n;showCounts()}
async function refreshCounts(){
 if(preview||me?.role!=='owner'||!hq)return
 await Promise.allSettled(['west','east','national'].map(async side=>{
  const state=await office(side,'state')
  window.opsChanged(side,state.proposals.filter(p=>p.status==='pending').length)
 }))
 await refreshNewsCount()
}
async function refreshNewsCount(){
 if(!preview&&hq&&me?.role==='owner'){
  try{window.opsChanged('news',(await api('news-count',{})).pending)}catch{}
 }
}
window.addEventListener('ata-news-changed',refreshNewsCount)
function notice(msg){
 const n=q('#notice');clearTimeout(timer);n.textContent=msg;n.hidden=false;timer=setTimeout(()=>n.hidden=true,4000)
}
const lookup=(s,id)=>clubs.find(c=>c.side===s&&c.id===id)
const accountTitle=r=>{
 if(!r?.team)return roles[r.role]
 const team=lookup(r.side,r.team),list=r.role==='driver'?team?.drivers:team?.coaches
 return [roles[r.role],names[r.side],team?.name||r.team,list?.find(p=>p.id===r.person)?.handle||r.person].join(' · ')
}
function rememberOption(signingIn=false){
 if(!ataAccess.app||!ataAccess.remembered)return ''
 const checked=signingIn?ataAccess.defaultRemember():ataAccess.remembered()
 return `<div class="remember"><label><input type="checkbox" id="remember" ${checked?'checked':''} aria-describedby="remember-note">Keep me signed in on this browser</label><small id="remember-note">${signingIn?'Only use this on a personal device.':'Applies to this site. Sign out or turn it off to stop automatic sign-in.'}</small></div>`
}
function startPage(){
 const href=sites[site]
 const text=hq?'Review results, manage rosters and publish news for <span id="club-count">teams</span> across both leagues.':'Follow <span id="club-count">teams</span>, read team news and see your season stats.'
 const cards=hq?[
 ['Staff desk','Submit scores, transfers, signings and departures for review.'],
 ['Newsroom','Create stories and choose which teams and leagues receive them.'],
 ['Review center','Check proposed changes before they reach the standings or rosters.'],
 ['Super admin','Manage member roles, publishing permissions and dashboard previews.']
 ]:[
 ['Following','Read updates from your favorite teams and find their latest results.'],
 ['Competitor','Compare your starts, map records and scoring margins by season.'],
 ['Coaches','Review your drivers, choose a captain and set match lineups.'],
 ['Profile','Set a profile picture, edit your name and request a roster role.']
 ]
 app.innerHTML=`<section class="login"><div class="hero"><div class="eyebrow">${titles[site]}</div><h1>${hq?'ATA headquarters':names[site]+' account'}</h1><p>${text}</p>${rememberOption(true)}${button('login','Sign in with ChatGPT','button')}</div>
 <div class="cols">${cards.map(([title,copy])=>`<div><h3>${title}</h3><p>${copy}</p></div>`).join('')}</div>
 <div class="foot"><p>${hq?'Staff and administrator access requires approval. Use your league site for player and coaching tools.':'Sign in to create a viewer profile. Driver, coach and staff roles require approval.'}</p>${hq?'':`<p><a href="${href}">Back to ${names[site]}</a></p>`}</div></section>`
 if(location.hash==='#cancelled')notice('Sign-in was not completed. Please try again.')
}
const signOut=button('logout','Sign out','button logout')
const nameInput=()=>`<label>Display name<input name="name" value="${e(me?.name)}" placeholder="Your gamertag" required minlength="2" maxlength="32" autocomplete="nickname"></label>`
const rolePicker=(a,includeViewer=true)=>`<div class="fields">${select('role','Account type',Object.entries(roles).filter(([r])=>r!=='owner'&&(includeViewer||r!=='viewer')).map(([r,n])=>option(r,n,a?.role)).join(''))}<div class="fields" data-roster></div></div>`
function picker(form,a={}){
 if(!form)return
 const r=form.elements.role.value,div=form.querySelector('[data-roster]')
 if(!['coach','driver'].includes(r)){div.innerHTML='';return}
 const teams=clubs.filter(t=>(!['join','request'].includes(form.id)||inLeague(t))&&t[r==='driver'?'drivers':'coaches'].length)
 const team=teams.find(t=>t.side===a.side&&t.id===a.team)||teams.find(t=>t.side===site&&t.id==='skyscrapers')||teams.find(t=>t.side===site)||teams.find(t=>t.id==='skyscrapers')||teams[0]
 if(!team){div.innerHTML='<p>Roster unavailable. Refresh and try again.</p>';return}
 const players=team[r==='driver'?'drivers':'coaches']
 div.innerHTML=select('club','Team',teams.map(t=>option(t.side+':'+t.id,names[t.side]+' · '+t.name,team.side+':'+team.id)).join(''))+select('person',roles[r],players.map(p=>option(p.id,p.handle+(p.slot==='assistant'?' (assistant)':''),a.person||(r==='driver'?'UrbanGamer':''))).join(''))
}
const desc='<p>Viewer access is immediate. Driver, coach and ATA staff requests go to the super admin for review.</p>'
function joinPage(){
 app.innerHTML=`<section class="card form" style="max-width:600px;margin:3vh auto"><div class="between"><h1>Create your account</h1>${signOut}</div>${desc}${rememberOption()}<form class="form" id="join">${nameInput()}${rolePicker({role:'viewer'})}${errorLine}<button class="primary">Create account</button></form></section>`
 picker(q('#join'))
}
function profile(){
 const request=me.request
 return `<div class="cols"><section class="card form"><h2>Profile</h2>
 <div class="row"><label class="button">Upload photo<input id="photo" type="file" accept="image/png,image/jpeg,image/webp" hidden></label>${me.avatar?button('removePhoto','Remove photo','link'):''}</div><small>JPEG, PNG or WebP up to 8 MB. Your picture is cropped to a square and visible in your account.</small>
 <form id="profile" class="form">${nameInput()}<div><button class="primary">Save name</button></div></form>${rememberOption()}</section>
 <section class="card form"><div><h2>Account access</h2><p>${e(accountTitle(me))}</p></div>
 ${me.role==='owner'?`<p>Manage roles, review requests and test each account view.</p><div><a class="button primary" href="${sites.ata}#super">Open Super admin</a></div>`:request?`<div class="item"><span class="badge">Pending approval</span><p>${e(accountTitle(request))}</p></div><div>${button('cancelRequest','Withdraw request')}</div>`:`<form class="form" id="request">${rolePicker({role:'driver'},false)}<p>Your existing access stays in place until the new role is approved.</p><div><button class="primary">Request access</button></div></form>`}</section></div>`
}
const regionalFeed=site==='west'||site==='east'
const inLeague=c=>!regionalFeed||c.side===site
const clubKey=c=>c.side+':'+c.id
const clubURL=c=>sites[c.side]+'#/spring-2027/teams/'+encodeURIComponent(c.id)
const clubLogo=c=>globalThis.ataTeamMark?.(clubKey(c))||''
const pendingFollows=new Map()
let followSave=null
const follows=key=>preview?preview.favorites.includes(key):(pendingFollows.get(key)??me.favorites.includes(key))
const followedClubs=()=>clubs.filter(c=>inLeague(c)&&follows(clubKey(c)))

function teamShelf(manage=false){
 const saved=followedClubs()
 const prompt=manage?'Follow a team below to save it here.':'Choose teams to keep their rosters and results one click away.'
 // In My teams, reserve a constant height even with no teams or a scrollbar.
 // Toggle individual chips without replacing any of the directory buttons.
 const items=manage?clubs.filter(inLeague):saved
 const chips=items.map(c=>{
   const key=clubKey(c)
   const remove=manage?`<button type="button" data-action="favorite" data-key="${e(key)}" aria-label="Unfollow ${e(c.name)}" title="Unfollow ${e(c.name)}">×</button>`:''
   return `<div class="team-chip" data-club="${e(key)}" ${follows(key)?'':'hidden'}><a href="${clubURL(c)}">${clubLogo(c)}${e(c.name)}</a>${remove}</div>`
 }).join('')
 return `<section class="card team-shelf"><div class="between"><h2>Following <span class="follow-count" aria-live="polite">${saved.length}</span></h2>
 ${manage?'':button('go',saved.length?'Manage teams':'Choose teams','compact','teams')}</div>
 <div class="team-strip"><p ${saved.length?'hidden':''}>${prompt}</p>${chips}</div></section>`
}
function viewer(){
 const row=c=>{
   const key=clubKey(c),saved=follows(key)
   const label=saved?'Unfollow':'Follow'
   return `<div class="team-option"><a href="${clubURL(c)}">${clubLogo(c)}<span>${e(c.name)}<small>${names[c.side]} · ${c.drivers.length} drivers</small></span></a>
    <button type="button" class="compact${saved?'':' primary'}" data-action="favorite" data-key="${e(key)}" data-name="${e(c.name)}" aria-label="${label} ${e(c.name)}" aria-busy="${pendingFollows.has(key)}">${label}</button></div>`
 }
 const leagues=regionalFeed?[site]:['west','east']
 const sections=leagues.map(s=>{
   const pool=clubs.filter(c=>c.side===s)
   return `<section class="card"><h2>${s==='west'?'Pacific':'Eastern'} teams</h2>
   ${pool.length?`<div class="team-grid ${regionalFeed?'regional-grid':''}">${pool.map(row).join('')}</div>`:empty('Teams are unavailable. Refresh to try again.')}</section>`
 }).join('')
 return teamShelf(true)+(regionalFeed?sections:`<div class="cols">${sections}</div>`)
}
function paintFollows(){
 if(!['teams','viewer'].includes(page))return
 const shelf=q('.team-shelf')
 if(!shelf)return
 if(page==='viewer'){shelf.outerHTML=teamShelf();return}
 const total=followedClubs().length
 shelf.querySelector('.follow-count').textContent=total
 shelf.querySelector('.team-strip p').hidden=!!total
 for(const chip of shelf.querySelectorAll('[data-club]'))chip.hidden=!follows(chip.dataset.club)
 for(const b of document.querySelectorAll('.team-option button')){
   const key=b.dataset.key,on=follows(key),label=on?'Unfollow':'Follow'
   if(b.textContent!==label)b.textContent=label
   b.classList.toggle('primary',!on)
   b.setAttribute('aria-label',label+' '+b.dataset.name)
   b.setAttribute('aria-busy',String(pendingFollows.has(key)))
 }
}
async function saveFollows(){
 // Serialize account revisions while allowing immediate clicks on other teams.
 // If a click changes direction during a save, persist the latest intent next.
 while(pendingFollows.size){
   const [key,following]=pendingFollows.entries().next().value
   const [side,team]=key.split(':')
   try{
     if(me.favorites.includes(key)!==following){
       const result=await api('favorite',{site,side,team,following,revision:me.revision})
       me=result.member
     }
     if(pendingFollows.get(key)===following)pendingFollows.delete(key)
   }catch(err){
     pendingFollows.delete(key)
     // A response can be lost after a successful save, or another site may
     // have advanced the shared profile revision. Reconcile before continuing.
     try{
       const {member}=await api('me')
       if(member&&member.id===me.id)me=member
     }catch{}
     if(me.favorites.includes(key)!==following)notice('Could not update '+(lookup(side,team)?.name||'team')+'. '+err.message)
   }
   paintFollows()
 }
}
function toggleFollow(btn){
 const key=btn.dataset.key
 if(page!=='teams'||!clubs.some(c=>inLeague(c)&&clubKey(c)===key))return
 const on=!follows(key)
 if(preview){
   preview.favorites=on?[...preview.favorites,key]:preview.favorites.filter(k=>k!==key)
 }else pendingFollows.set(key,on)
 if(!on&&btn.closest('.team-chip')&&btn===document.activeElement){
   const next=btn.closest('.team-chip').nextElementSibling
   const target=(next&&!next.hidden?next:btn.closest('.team-chip').parentElement.querySelector('.team-chip:not([hidden]):not(:focus-within)'))
   ;(target?.querySelector('button')||q('.tabs [aria-current]'))?.focus({preventScroll:true})
 }
 paintFollows()
 if(!preview&&!followSave)followSave=saveFollows().finally(()=>{followSave=null})
}
function adminPage(){
 return `<section class="card form"><div><h2>Preview a role</h2><p>Test a dashboard with published results. Changes to followed teams stay in this preview.</p></div>
 <form id="preview" class="form">${rolePicker({role:'driver'})}<div><button class="primary">Start preview</button></div></form></section>
 <section class="card"><div class="between"><h2>Member accounts</h2>${button('refresh','Refresh','compact')}</div>
 <div id="accounts"><p>Loading accounts…</p></div></section>
 <section class="card form"><h2>Competition management</h2><div class="links">${button('go','Manage competitions','primary','submit')}${button('go','Review submissions','','review')}${button('go','Newsroom','','newsroom')}</div></section>`
}
function listAccounts(){
 q('#accounts').innerHTML=accounts.length?`<div class="list">${accounts.map(a=>`<div class="item between"><div><strong>${e(a.name)}</strong><small>${e(a.email)}</small><p>${e(accountTitle(a))}</p>${a.request?`<p><span class="badge">Requested</span> ${e(accountTitle(a.request))}</p>`:''}</div><div class="row">${button('asUser','Preview','compact',a.id)}${button('manage',a.request?'Review request':'Edit role','primary compact',a.id)}</div></div>`).join('')}</div>`:empty('No other accounts yet. New requests will appear here.')
}
function manage(a){
 const next=a.request||a
 dlg.innerHTML=`<form id="assign" class="form"><div class="between"><h2>${e(a.name)}</h2>${button('close','Close','compact')}</div>
 <div><small>${e(a.email)}</small><p>Current access · ${e(accountTitle(a))}</p></div>${a.request?`<div><span class="badge">Requested</span><p>${e(accountTitle(a.request))}</p></div>`:''}
 <input name="account" type="hidden" value="${e(a.id)}">${rolePicker(next)}<small>Saving replaces this account’s current access and clears any pending request. Choose Viewer to remove privileged access.</small>${errorLine}
 <div class="row"><button class="primary">Save role</button>${a.request?button('deny','Decline request','',a.id):''}</div></form>`
 picker(q('#assign'),next)
 dlg.showModal()
}
function shell(){
 const who=preview||me
 const active=who.role
 const inOffice=hq&&!preview&&['staff','owner'].includes(active)
 const entries=[]
 if(inOffice){
   if(active==='owner')entries.push(['super','Super admin'],['review','Review center'])
   entries.push(['submit',active==='owner'?'League management':'Staff desk'],['newsroom','Newsroom'],['history','History'])
   if(active==='staff')entries.push(['stats','Reports'])
 }else if(['driver','coach'].includes(active)&&(preview||who.side===site||site==='national'||hq)||preview&&active==='staff'){
   entries.push(['stats',tabs[active]])
 }
 if(!inOffice)entries.push(['viewer','Following'],['teams','My teams'])
 if(!preview)entries.push(['profile','Profile'])
 if(!entries.some(([k])=>k===page))page=entries[0][0]
 const avatar=`<span class="avatar">${e((who.name||roles[active]).slice(0,2).toUpperCase())}</span>`
 const desk=!hq&&['owner','staff'].includes(active)?`<a class="button" href="${sites.ata}">ATA headquarters</a>`:''
 app.innerHTML=`${preview?`<aside class="preview"><b>Preview · ${e(accountTitle(preview))}</b>${button('end','Exit preview','compact')}</aside>`:''}<div class="between userbar"><div class="identity">${avatar}<div><h1>${e(who.name||roles[active])}</h1><span class="badge">${roles[active]}</span></div></div>${preview?'':`<div class="row">${desk}${signOut}</div>`}</div>
 <div class="tabs">${entries.map(([k,n])=>`<button data-action="go" data-key="${k}" ${page===k?'aria-current="page"':''}>${n}${k==='review'?'<span id="pending" hidden></span>':''}</button>`).join('')}</div>
 <p id="error" role="alert"></p><div class="stack" id="content"></div>`
 showCounts()
 if(!preview)history.replaceState(null,'',home+'#'+page)
 const tag=q('.identity .avatar')
 if(!preview&&me.avatar)ataAccess.photo().then(src=>{
   if(!tag?.isConnected){URL.revokeObjectURL(src);return}
   const img=new Image()
   img.className='avatar';img.alt=''
   img.onload=()=>URL.revokeObjectURL(src)
   img.src=src;tag.replaceWith(img)
 }).catch(()=>{})
 q('.tabs [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})
 document.title=entries.find(([k])=>k===page)[1]+' · '+({west:'PTL',east:'ETL'}[site]||names[site])
}
const rate=(a,b)=>a+b?Math.round(100*a/(a+b))+'%':'—'
const count=(a,b)=>`${a}–${b}`
const meter=(a,b)=>`<span class="meter"><i style="width:${a+b?100*a/(a+b):0}%"></i></span>${rate(a,b)}`
const metrics=items=>`<div class="stats">${items.map(([label,value])=>`<div><small>${label}</small><b>${value}</b></div>`).join('')}</div>`
const table=(head,rows)=>rows.length?`<div class="scroll"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:empty('No completed matches in this selection.')
function mapsTable(data){
 return table(['Map','Played','W–L','Win rate','Avg points for','Avg against','Diff'],data.maps.map(m=>{
   const n=m.wins+m.losses,d=m.pointsFor-m.pointsAgainst
   return [e(m.name),n,count(m.wins,m.losses),meter(m.wins,m.losses),(m.pointsFor/n).toFixed(1),(m.pointsAgainst/n).toFixed(1),`<b class="${d>=0?'good':'bad'}">${d>0?'+':''}${d}</b>`]
 }))
}
function lineup(rows,drivers){
 return table([drivers?'Driver':'Starting pair','Starts','W–L','Win rate','Maps W–L'],rows.map(p=>[
   drivers?button('inspect',e(p.name),'link',p.id)+(p.captain?' <span class="badge">Captain</span>':''):e(p.name),
   p.starts,count(p.wins,p.losses),meter(p.wins,p.losses),count(p.mapWins,p.mapLosses)
 ]))
}
// Filter every surface that names a driver, including the map picker and
// pair history. Team totals above the roster still cover the entire period.
function coachView(stats,roster,history,national){
 if(history)return {...stats,history:true}
 const active=new Set(roster.map(p=>p.id))
 const inTeam=g=>g.lineup?.every(id=>active.has(id))
 const byId=new Map(stats.drivers.map(d=>[d.id,d]))
 const drivers=roster.map(p=>({
   id:p.id,starts:0,wins:0,losses:0,mapWins:0,mapLosses:0,maps:[],...byId.get(p.id),
   name:p.handle||p.name||p.id,captain:p.captain
 }))
 return {...stats,drivers,pairs:stats.pairs.filter(inTeam),
   recent:(national?stats.recent:stats.activeRecent||stats.recent).filter(inTeam),history:false}
}
function rosterPanel(s){
 const change=!s.history && target!=='national' && s.drivers.length
 const selector=change?`
 <div class="row">
   ${select('captain','Team captain',s.drivers.map(p=>option(p.id,p.name,s.drivers.find(d=>d.captain)?.id)).join(''))}
   <button type="button" class="primary" id="set-captain" disabled>Set captain</button>
 </div>
 <p>${preview?'Captain changes are disabled in preview.':'Changes take effect immediately on the public roster.'}</p>`:''
 return `<section class="card">
 <div class="between">
   <h2>${s.history?'Roster history':'Current roster'}</h2>
   <button type="button" id="roster-toggle" class="compact">${s.history?'Current roster':'View roster history'}</button>
 </div>
 <p>${s.history?'Showing all drivers from the selected period.':'Showing current drivers and their starts for this team.'} Select a driver for their map breakdown.</p>
 ${lineup(s.drivers,true)}
 ${selector?`<div class="form" style="margin-top:30px">${selector}</div>`:''}
 </section>`
}
// A lineup belongs to the current league schedule, independent of the
// historical statistics filter. Load it only when a coach opens the panel.
function setupLineups(panel,who,ticket){
 const content=panel.querySelector('.lu-content'), team=who.team
 const zone=who.side==='west'?'America/Los_Angeles':'America/New_York'
 const stamp=(ms,full=false)=>new Date(ms).toLocaleString('en-US',{
   timeZone:zone,month:'short',day:'numeric',...(full?{hour:'numeric',minute:'2-digit',timeZoneName:'short'}:{weekday:'short'})
 })
 const locked=m=>m.played||m.locked||Date.now()>=m.lockAt
 const status=m=>m.played?'Played':locked(m)?'Locked':m.stale?'Needs update':m.starters.length===2?'Saved':'Open'
 const label=m=>[m.label,stamp(m.lockAt),'vs '+m.opponent,status(m)].filter(Boolean).join(' · ')
 const find=s=>content.querySelector(s)
 const valid=()=>ticket===generation
 let loaded=false,saving=false,lockTimer

 async function load(id){
   if(!valid()||saving)return
   clearTimeout(lockTimer)
   content.innerHTML='<p role="status">Loading matches…</p>'
   try{
     const data=await office(who.side,'lineups',{team})
     if(valid())draw(data,id)
   }catch(err){
     if(!valid())return
     content.innerHTML='<p role="alert">'+e(err.message)+'</p><button type="button" class="compact">Retry</button>'
     find('button').onclick=()=>load(id)
   }
 }
 panel.ontoggle=()=>{
   if(panel.open&&!loaded){loaded=true;load()}
 }

 function draw(data,id){
   clearTimeout(lockTimer)
   const {fixtures,drivers}=data
   const m=fixtures.find(f=>f.id===id)||fixtures.find(f=>!locked(f))||fixtures.at(-1)
   if(!m){
     content.innerHTML='<p>No matches are scheduled for this team.</p>'
     return
   }
   const closed=locked(m), readOnly=closed||!!preview
   const blocked=drivers.length<2
   const byId=new Map(drivers.map(d=>[d.id,d.handle]))
   const saved=m.starters.map(key=>byId.get(key)).filter(Boolean)
   const records=m.history||[]
   const previous=records.length?`<details class="lu-history"><summary>Submission history (${records.length})</summary>
     <div class="list">${records.map(r=>`<div class="item between"><strong>${e(r.starters.join(' + '))}</strong><small>${e(r.by)} · ${e(stamp(r.updated,true))}</small></div>`).join('')}</div>
   </details>`:''
   const choices=drivers.map(d=>`<label class="lu-driver">
     <input type="checkbox" value="${e(d.id)}" ${m.starters.includes(d.id)?'checked':''}>
     <span>${e(d.handle)}</span>
   </label>`).join('')
   content.innerHTML=`
    <div class="lu-picker">
      ${select('lineup-fixture',e(data.season)+' match',fixtures.map(f=>option(f.id,label(f),m.id)).join(''))}
      <small>${closed?'Locked':'Locks'} ${e(stamp(m.lockAt,true))}</small>
    </div>
    ${m.stale?`<p class="bad">${closed?'The roster changed after submission. See the submitted pair below.':'The roster changed. Choose a new starting pair.'}</p>`:''}
    ${readOnly?`<p>${saved.length===2?'Starting pair · '+e(saved.join(' + ')):m.stale?'No current pair.':'No lineup submitted.'}</p>
      ${preview?'<p>Lineups are read-only in preview.</p>':''}`:
      blocked?'<p>At least two active drivers are needed to set a lineup.</p>':`
      <fieldset class="lu-field"><legend>Choose two starters</legend>
       <div class="lu-grid">${choices}</div>
      </fieldset>
      <div class="between lu-actions">
       <p role="status"></p>
       <button type="button" class="primary" data-lu-save disabled>Save lineup</button>
      </div>
      <p role="alert"></p>
      <button type="button" class="compact" data-lu-reload hidden>Reload lineup</button>`}
    ${previous}`
   const picker=find('select')
   let dirty=false
   picker.onchange=()=>{
     if(saving||dirty&&!confirm('Discard your unsaved lineup changes?')){picker.value=m.id;return}
     draw(data,Number(picker.value))
     find('select')?.focus({preventScroll:true})
   }
   if(closed)return
   const checkDeadline=()=>{
     if(!valid())return
     if(locked(m)){if(!saving)draw(data,m.id);return}
     lockTimer=setTimeout(checkDeadline,Math.min(m.lockAt-Date.now()+50,60000))
   }
   checkDeadline()
   if(readOnly||blocked)return
   const save=find('[data-lu-save]'),reload=find('[data-lu-reload]'),field=find('fieldset')
   const inputs=Array.from(field.querySelectorAll('input'))
   const starters=()=>inputs.filter(el=>el.checked).map(el=>el.value)
   function updatePair(){
     const selected=starters()
     dirty=selected.length!==m.starters.length||selected.some(key=>!m.starters.includes(key))
     for(const input of inputs)input.disabled=selected.length>=2&&!input.checked
     save.disabled=saving||!dirty||selected.length!==2||locked(m)
     const reserves=drivers.filter(d=>!selected.includes(d.id)).map(d=>d.handle)
     find('[role=status]').textContent=selected.length<2?
       selected.length+' of 2 selected. The other drivers will be reserves.':
       (reserves.length?'Reserves · '+reserves.join(', ')+'. ':'')+'Uncheck a starter to swap drivers.'
   }
   field.onchange=updatePair
   updatePair()
   reload.onclick=()=>load(m.id)
   save.onclick=async()=>{
     if(saving||save.disabled||preview||!valid()||me.role!=='coach')return
     if(locked(m)){draw(data,m.id);return}
     const pair=starters()
     if(pair.length!==2)return
     saving=true
     picker.disabled=field.disabled=save.disabled=reload.disabled=true
     save.textContent='Saving…'
     find('[role=alert]').textContent=''
     try{
       const result=await office(who.side,'lineup',{team,fixture:m.id,opponentId:m.opponentId,version:m.version,starters:pair})
       if(!valid())return
       saving=false
       draw(result,m.id)
       notice('Lineup saved for the match against '+m.opponent+'.')
     }catch(err){
       if(!valid())return
       saving=false
       picker.disabled=field.disabled=reload.disabled=false
       save.textContent='Save lineup'
       find('[role=alert]').textContent=err.message
       reload.hidden=false
       updatePair()
     }
   }
 }
}

function statsCards(s,role,withLineups=false){
 if(role==='staff')return metrics([['Completed matches',s.games.length],['Maps played',s.maps.reduce((a,m)=>a+m.count,0)],['Sweeps',s.sweeps],['Deciding maps',s.full]])+
 `<section class="card"><h2>Map usage</h2>${table(['Map','Times played','10–9 finishes','Close finish rate'],s.maps.map(m=>[e(m.name),m.count,m.close,meter(m.close,m.count-m.close)]))}</section>
 <section class="card"><h2>Result log</h2><p>Published matches, most recent first.</p>${table(['Date','Match','Score','Maps'],s.games.map(g=>[e(g.date),g.teams.map(e).join(' vs '),e(g.score),g.maps]))}</section>`
 const coach=role==='coach'
 return metrics([[coach?'Team matches':'Starts',s.starts],['Match record',count(s.wins,s.losses)],['Map record',count(s.mapWins,s.mapLosses)],['Map win rate',rate(s.mapWins,s.mapLosses)]])+
 (withLineups?`<details class="card coach-lineups">
   <summary><div><h2>Match lineups</h2><p>Choose two starters for each upcoming match and review past submissions.</p></div>
   <span class="button compact"><span>${preview?'View':'Manage'} lineups</span><span>Close</span></span></summary>
   <div class="lu-content"></div>
 </details>`:'')+
 (coach?rosterPanel(s):'')+
 `<section class="card" id="map-card">${mapSection(s)}</section>`+
 (coach?`<section class="card"><h2>Starting pairs</h2>${s.pairs.length?lineup(s.pairs,false):empty('No starts together in this selection.')}</section>`:'')+
 `<section class="card"><h2>Recent ${coach?'matches':'starts'}</h2>${table(['Date','Team','Opponent','Starting pair','Result'],s.recent.map(g=>[`${e(g.date)}<small>${e(g.season)}</small>`,e(g.team),e(g.opponent),e(g.players),`<b class="${g.won?'good':'bad'}">${g.won?'W':'L'} ${e(g.score)}</b>`]))}</section>`
}
function mapSection(s){
 const d=s.drivers.find(d=>d.id===chosenDriver)
 return `<div class="between"><h2>Map breakdown</h2>${s.drivers.length?select('driver','Lineup',option('','Whole team',chosenDriver)+s.drivers.map(d=>option(d.id,d.name,chosenDriver)).join('')):''}</div>
 <p>${d?e(d.name)+' · ':''}Points are team scores per map. Diff is the total point difference.</p>${mapsTable(d||s)}`
}
async function report(ticket){
 const who=preview||me,staff=who.role==='staff'
 const choices=staff?['west','east','national']:[who.side,'national']
 if(!choices.includes(target))target=choices.includes(site)?site:choices[0]
 const host=q('#content')
 const opts=select('site','Competition',choices.map(s=>option(s,names[s],target)).join(''))
 host.innerHTML=`<div class="between"><h2>${tabs[who.role]}</h2>${opts}</div><p>Loading results…</p>`
 const params={site:target,season}
 if(preview){
   if(preview.id)params.account=preview.id
   else params.preview={role:who.role,side:who.side,person:who.person,team:who.team}
 }
 const result=await api('report',params)
 if(ticket!==generation)return
 const {stats:s,seasons,selection}=result
 season=selection
 const title=staff?'Competition report':s.name===(who.side+'-'+(who.role==='driver'?who.person:who.team))?accountTitle(who):s.name
 const header=`<div class="between"><div><h2>${e(title)}</h2><p>${staff?'Read-only results across all three competitions.':who.role==='coach'?'Team totals include every match in the selected period.':'Team results from recorded starting lineups.'}</p></div>
 <div class="row">${opts}${select('season',target==='national'?'Edition':'Season',(staff?'':option('','All seasons',season))+seasons.map(y=>option(y.slug,y.label,season)).join(''))}</div></div>`
 if(who.role!=='coach'){
   prevStats=s
   host.innerHTML=header+statsCards(s,who.role)
   return
 }
 const club=lookup(who.side,who.team),national=target==='national'
 const roster=s.roster?.some(p=>p.captain)?s.roster:(club?.drivers||[]).map(p=>national?{...p,id:who.side+'-'+p.id}:p)
 if(!national&&club)club.drivers=roster
 // A deliberately selected past season opens the corresponding roster.
 let history=!!selection&&(national||selection!==seasons[0].slug)
 const withLineups=!national&&site!=='national'&&(!selection||selection===seasons[0]?.slug)
 let panel
 function draw(){
   chosenDriver=''
   prevStats=coachView(s,roster,history,national)
   host.innerHTML=header+statsCards(prevStats,who.role,withLineups)
   const slot=host.querySelector('.coach-lineups')
   if(slot){
     if(panel)slot.replaceWith(panel)
     else{panel=slot;setupLineups(panel,who,ticket)}
   }
   const toggle=host.querySelector('#roster-toggle')
   toggle.onclick=()=>{history=!history;draw();host.querySelector('#roster-toggle').focus({preventScroll:true})}
   const captain=host.querySelector('select[name="captain"]')
   if(!captain)return
   if(preview){captain.disabled=true;return}
   const save=host.querySelector('#set-captain')
   const refresh=()=>{save.disabled=!roster.some(p=>p.id===captain.value&&!p.captain)}
   captain.onchange=refresh
   save.onclick=()=>run(async()=>{
     const driver=roster.find(p=>p.id===captain.value)
     if(!driver||driver.captain||preview||ticket!==generation||me.role!=='coach')return
     const name=driver.handle||driver.name||driver.id
     if(!confirm('Make '+name+' captain of '+s.name+'? This updates the public roster immediately.'))return
     captain.disabled=true
     toggle.disabled=true
     try{
       await office(who.side,'captain',{team:who.team,captain:driver.id})
       for(const p of roster)p.captain=p.id===driver.id
       if(ticket===generation){draw();notice(name+' is now team captain.')}
     }finally{captain.disabled=false;toggle.disabled=false}
   },save)
 }
 draw()
}
async function render(){
 const ticket=++generation
 shell()
 const host=q('#content')
 try{
   if(page==='profile'){host.innerHTML=profile();picker(q('#request'))}
   if(page==='teams')host.innerHTML=viewer()
   if(page==='viewer'){
     host.innerHTML=teamShelf()+'<div id="feed"></div>'
     if(followSave)await followSave
     if(ticket!==generation)return
     await renderNews(host.querySelector('#feed'),'feed')
   }
   if(page==='newsroom')await renderNews(host,'newsroom')
   if(page==='review'){
     host.innerHTML='<div class="stack" id="competition-review"></div><div class="stack" id="news-review"></div>'
     await Promise.all([renderOps(host.querySelector('#competition-review'),'review'),renderNews(host.querySelector('#news-review'),'review')])
   }
   if(page==='submit'||page==='history')await renderOps(host,page)
   if(page==='super'){
     host.innerHTML=adminPage()
     picker(q('#preview'))
     const res=await api('accounts')
     if(generation!==ticket)return
     accounts=res.accounts
     listAccounts()
   }
   if(page==='stats')await report(ticket)
 }catch(err){
   if(generation===ticket){
    if(page==='stats')host.innerHTML=`<div class="row">${button('refresh','Retry')}${button('reset','Reset filters')}</div>`
    if(page==='super')q('#accounts').innerHTML=''
    handleError(err)
   }
 }
}
function handleError(err){
 const alert=dlg.open?dlg.querySelector('[role=alert]'):q('#error')||app.querySelector('[role=alert]')
 if(alert)alert.textContent=err.message
 else notice(err.message)
}
async function start(){
 try{
  const session=await ataAccess.session({resume:true})
  if(session.redirecting)return
  if(!session.signedIn){
   startPage()
   if(session.cancelled)notice('Sign-in was not completed. Please try again.')
   try{
    const coverage=await api('coverage',{site})
    const count=regionalFeed?(coverage.bySide?.[site]??16):coverage.clubs
    if(q('#club-count'))q('#club-count').textContent=count+' teams'
   }catch{}
   return
  }
  me=session.member
  if(session.warning)notice(session.warning)
  try{clubs=(await api('directory')).clubs}
  catch{
   clubs=[]
  }
  if(!me){joinPage();if(!clubs.length)notice('Roster offline. Viewer and staff signup are available.');return}
  page=location.hash.slice(1)
  await render()
  refreshCounts()
  if(!clubs.length)notice('Unable to load rosters. Refresh for team and player options.')
 }catch(err){
  startPage();notice(err.message)
 }
}
async function update(path,data,msg){
 const result=await api(path,{...data,revision:me?.revision})
 me=result.member
 await render()
 notice(msg)
}
async function photo(file){
 if(!file)return
 if(file.size>8*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Choose a JPEG, PNG or WebP under 8 MB.')
 const img=await createImageBitmap(file)
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=256
 const ctx=canvas.getContext('2d'),edge=Math.min(img.width,img.height)
 ctx.fillStyle='#122139';ctx.fillRect(0,0,256,256)
 ctx.drawImage(img,(img.width-edge)/2,(img.height-edge)/2,edge,edge,0,0,256,256)
 img.close()
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.86))
 if(!blob)throw Error('Choose a different image.')
 me=(await api('avatar?revision='+me.revision,blob)).member
 await render()
 notice('Profile picture saved')
}
function roleData(f){
 const values=Object.fromEntries(new FormData(f))
 const [side,team]=(values.club||'').split(':')
 return {...values,side,team}
}
async function submit(f){
 const data=roleData(f)
 if(f.id==='preview'){
   const team=lookup(data.side,data.team)
   const entry=team?.[data.role==='coach'?'coaches':'drivers'].find(p=>p.id===data.person)
   return launchPreview({...data,name:entry?.handle||roles[data.role],favorites:[]})
 }
 if(f.id==='assign'){
   const account=accounts.find(a=>a.id===data.account)
   if(!confirm('Set '+account.name+' to '+accountTitle(data)+'?'))return
   await api('assign',{...data,revision:account.revision})
   dlg.close()
   await render()
   notice('Account access updated')
   return
 }
 if(f.id==='join')return update('join',data,data.role==='viewer'?'Account created':'Account created. Your role request is pending.')
 if(f.id==='profile')return update('profile',data,'Name saved')
 if(f.id==='request')return update('request',data,'Request submitted')
}
function launchPreview(a){
 preview={...a,favorites:[...a.favorites]}
 page='';target='';season='';chosenDriver=''
 window.scrollTo(0,0)
 return render()
}
async function act(btn){
 const {action,key}=btn.dataset
 const a=accounts.find(a=>a.id===key)
 if(action==='login')return ataAccess.login(false,!!q('#remember')?.checked)
 if(action==='logout')return ataAccess.logout()
 if(action==='close')return dlg.close()
 if(action==='go'){page=key;if(page==='review')refreshCounts();return render()}
 if(action==='refresh')return render()
 if(action==='reset'){target=(preview||me).side||site;season='';return render()}
 if(action==='removePhoto')return update('remove-avatar',{},'Photo removed')
 if(action==='cancelRequest')return update('request',{cancel:true},'Request withdrawn')
 if(action==='end'){preview=null;page='super';target='';season='';chosenDriver='';return render()}
 if(action==='asUser')return launchPreview(a)
 if(action==='manage')return manage(a)
 if(action==='deny'){
   await api('deny',{account:key,revision:a.revision})
   dlg.close()
   await render()
   return notice('Request declined')
 }
 if(action==='inspect'){
   chosenDriver=key
   q('#map-card').innerHTML=mapSection(prevStats)
   q('#map-card').scrollIntoView({behavior:'smooth',block:'start'})
 }
}
async function run(fn,btn){
 if(busy)return
 busy=true
 if(btn)btn.disabled=true
 try{if(followSave)await followSave;await fn()}catch(err){handleError(err)}
 finally{busy=false;if(btn)btn.disabled=false}
}
document.addEventListener('submit',ev=>{
 ev.preventDefault()
 run(()=>submit(ev.target),ev.submitter)
})
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('button[data-action]')
 if(btn?.dataset.action==='favorite'){
   if(!busy)toggleFollow(btn)
   return
 }
 if(btn)run(()=>act(btn),btn)
})
document.addEventListener('change',ev=>{
 const t=ev.target
 if(t.id==='remember'&&q('[data-action="login"]')===null){
   const enabled=t.checked
   if(busy){t.checked=ataAccess.remembered();return}
   return run(async()=>{
     try{
       await ataAccess.setRemember(enabled)
       notice(enabled?'This browser will keep you signed in.':'Automatic sign-in is off for this site.')
     }finally{t.checked=ataAccess.remembered()}
   },t)
 }
 if(t.id==='photo')return run(()=>photo(t.files[0]))
 if(t.name==='role'||t.name==='club')return picker(t.form,roleData(t.form))
 if(t.name==='site'||t.name==='season'){
  if(t.name==='site'){target=t.value;season=''}else season=t.value
  chosenDriver=''
  render()
 }
 if(t.name==='driver'){chosenDriver=t.value;q('#map-card').innerHTML=mapSection(prevStats)}
})
window.addEventListener('hashchange',()=>{if(me&&!preview){page=location.hash.slice(1);render()}})
window.addEventListener('pageshow',ev=>{if(ev.persisted)location.reload()})
start()
