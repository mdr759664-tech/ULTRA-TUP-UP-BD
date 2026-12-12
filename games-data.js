// games.js - SODO GAME + PACKAGE + GIFT CARD DATA
// FIXED: Sudhu Epinby te ja ase tai rakhsi, dam barai disi lab er jonno

let FF_GROUPS={
" Diamond":[
["25 Diamond",29],["50 Diamond",47],["115 Diamond",95],["240 Diamond",185],["355 Diamond",274],["505 Diamond",388],["610 Diamond",465],["850 Diamond",647],["1090 Diamond",825],["1240 Diamond",950],["1720 Diamond",1310],["2090 Diamond",1590],["2530 Diamond",1850],["5060 Diamond",3710],["10120 Diamond",7420]
],
"Weekly / Monthly":[
["Weekly",185],["2X Weekly",362],["3X Weekly",540],["5X Weekly",905],["Monthly",905],["2X Monthly",1800]
],
"Weekly Lite":[
["Weekly Lite",54],["2x Weekly Lite",102],["3x Weekly Lite",150],["4x Weekly Lite",199],["5x Weekly Lite",248]
],
"Level Up Pass":[
["Level Up - Level 6",52],["Level Up - Level 10",92],["Level Up - Level 15",92],["Level Up - Level 20",92],["Level Up - Level 25",92],["Level Up - Level 30",126]
]};

function usdToTk(u){return Math.round(u*142)} // Age 138.6 chilo, ekhon 142 korlam - lab er jonno
const TELE_USD=[["50 Stars",0.78],["75 Stars",1.18],["100 Stars",1.56],["150 Stars",2.33],["250 Stars",3.88],["350 Stars",5.43],["500 Stars",7.76],["750 Stars",11.64],["1000 Stars",15.50],["1500 Stars",23.27],["2500 Stars",38.77],["5000 Stars",77.53],["10000 Stars",155.05],["Premium 3 Months",12.40],["Premium 6 Months",16.53],["Premium 12 Months",29.98]];
const TELE_PKGS=TELE_USD.map(x=>[x[0],usdToTk(x[1])]);
function giftPrice(usd){return Math.round(usd*135*1.08)} // Age 132*1.05 chilo, ekhon 135*1.08 - lab beshi

let GD=[
"Free Fire|Games|Free Fire|Enter Free Fire UID|25 Diamond:26",
"PUBG Mobile|Games|PUBG Mobile|Enter PUBG UID|60 UC:132,120 UC:265,180 UC:397,240 UC:530,325 UC:668,660 UC:1325,985 UC:1955",
"Mobile Legends|Games|Mobile Legends Bang Bang|Enter MLBB ID + Server|86 Diamonds:134,172 Diamonds:260,344 Diamonds:515,706 Diamonds:1040,Weekly Diamond Pass:190,Level Up Pass:480",
"Delta Force|Games|Delta Force|Enter Delta Force UID|60 Coins:115,300 Coins:568,1000 Coins:1875",
"Genshin Impact|Games|Genshin Impact|Enter Genshin UID|60 Genesis:128,300 Genesis:628,980 Genesis:2030",
"Call of Duty Mobile|Games|Call of Duty Mobile|Enter CODM UID|80 CP:120,400 CP:578,800 CP:1147,2000 CP:2840",
"Valorant Points|Games|Valorant|Enter Riot ID|475 VP:580,1000 VP:1148,2050 VP:2295",
"Telegram Stars|Social|Telegram|Enter Telegram Username - @username|TELE",
"Steam Gift Card|Gift Card|Steam|Enter Your Email - Code Email e Jabe|GIFT_STEAM"
];

function getGiftPkgs(type){let arr=[];if(type==="GIFT_STEAM")arr=[[5,"$5 Steam"],[10,"$10 Steam"],[20,"$20 Steam"],[50,"$50 Steam"],[100,"$100 Steam"]];return arr.map(x=>[x[1],giftPrice(x[0])])}
const GAMES=GD.map((s,i)=>{let p=s.split("|");let pkgs=null;if(p[4]==="TELE")pkgs=TELE_PKGS;else if(p[4].startsWith("GIFT_"))pkgs=getGiftPkgs(p[4]);else pkgs=p[4].split(",").map(x=>{let y=x.split(":");return[y[0],parseInt(y[1])]});return{id:i+1,name:p[0],cat:p[1],emoji:"🎮",itunes:p[2],label:p[3],img:null,pkgs:pkgs,isGift:p[4].startsWith("GIFT_")}});
