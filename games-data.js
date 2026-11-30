// games.js - SODO GAME + PACKAGE + GIFT CARD DATA
let FF_GROUPS={"Diamond":[["25 Diamond",26],["50 Diamond",41],["115 Diamond",83],["240 Diamond",161],["355 Diamond",239],["505 Diamond",338],["610 Diamond",405],["850 Diamond",563],["1090 Diamond",717],["1240 Diamond",825],["1720 Diamond",1137],["2090 Diamond",1381],["2530 Diamond",1605],["5060 Diamond",3225],["10120 Diamond",6445]],"Weekly / Monthly":[["Weekly",160],["2X Weekly",315],["3X Weekly",470],["5X Weekly",785],["Monthly",785],["2X Monthly",1565]],"Weekly Lite":[["Weekly Lite",47],["2x Weekly Lite",89],["3x Weekly Lite",131],["4x Weekly Lite",173],["5x Weekly Lite",215]],"Level Up Pass":[["Level Up - Level 6",45],["Level Up - Level 10",80],["Level Up - Level 15",80],["Level Up - Level 20",80],["Level Up - Level 25",80],["Level Up - Level 30",110]]};
function usdToTk(u){return Math.round(u*138.6)}
const TELE_USD=[["50 Stars",0.78],["75 Stars",1.18],["100 Stars",1.56],["150 Stars",2.33],["250 Stars",3.88],["350 Stars",5.43],["500 Stars",7.76],["750 Stars",11.64],["1000 Stars",15.50],["1500 Stars",23.27],["2500 Stars",38.77],["5000 Stars",77.53],["10000 Stars",155.05],["Premium 3 Months",12.40],["Premium 6 Months",16.53],["Premium 12 Months",29.98]];
const TELE_PKGS=TELE_USD.map(x=>[x[0],usdToTk(x[1])]);
function giftPrice(usd){return Math.round(usd*132*1.05)}
let GD=[
"Free Fire|Games|Free Fire|Enter Free Fire UID|25 Diamond:21",
"PUBG Mobile|Games|PUBG Mobile|Enter PUBG UID|60 UC:115,120 UC:230,180 UC:345,240 UC:460,325 UC:580,660 UC:1150,985 UC:1700",
"Mobile Legends|Games|Mobile Legends Bang Bang|Enter MLBB ID + Server|86 Diamonds:116,172 Diamonds:226,344 Diamonds:447,706 Diamonds:903",
"Delta Force|Games|Delta Force|Enter Delta Force UID|60 Coins:100,300 Coins:494,1000 Coins:1628",
"Genshin Impact|Games|Genshin Impact|Enter Genshin UID|60 Genesis:111,300 Genesis:546,980 Genesis:1764",
"Bigo Live|Live|Bigo Live|Enter Bigo ID|40 Diamonds:53,210 Diamonds:272,420 Diamonds:541,1050 Diamonds:1344",
"Poppo Live|Live|Poppo Live|Enter Poppo UID|300 Coins:633,600 Coins:1263,980 Coins:2061,1980 Coins:4161,2980 Coins:6264,6000 Coins:12608,8000 Coins:16812,15980 Coins:33579,19800 Coins:41605,30000 Coins:63037,50000 Coins:105061,51800 Coins:108843,80000 Coins:168098,100000 Coins:210121,200000 Coins:420241",
"8 Ball Pool|Games|8 Ball Pool|Enter 8 Ball Pool UID|100 Coins:100,1000 Coins:945",
"Telegram Stars|Social|Telegram|Enter Telegram Username - @username|TELE",
"Patti Game|Games|Patti|Enter Patti UID|1 Cr Chips Pack:191,3.3 Cr Chips Pack:470,7.5 Cr Chips Pack:972,16 Cr Chips Pack:1896,51 Cr Chips Pack:5682,55 Cr Chips Pack:6924,125 Cr Chips Pack:8421,550 Gems Pack:541,1100 Gems Pack:804,2900 Gems Pack:1971,6200 Gems Pack:3341,13500 Gems Pack:5925,Gold Pass:711",
"TikTok Coins|Social|TikTok|Enter TikTok Username - @username|70 Coins:115,350 Coins:541,700 Coins:1038,1400 Coins:2048,3500 Coins:5093,7000 Coins:10133",
"IMO Diamonds|Social|imo|Enter IMO Number - 01XXXXXXXXX|100 Diamonds:116,500 Diamonds:578,1000 Diamonds:1145",
"Free Fire MAX|Games|Free Fire MAX|Enter Free Fire MAX UID|100 Diamonds:84,310 Diamonds:237,520 Diamonds:389,1060 Diamonds:788,2180 Diamonds:1596",
"Call of Duty Mobile|Games|Call of Duty Mobile|Enter CODM UID|80 CP:104,400 CP:503,800 CP:997,2000 CP:2468",
"Roblox Robux|Games|Roblox|Enter Roblox Username|80 Robux:104,400 Robux:503,800 Robux:997,1700 Robux:2099",
"Ludo King|Games|Ludo King|Enter Ludo King UID|100 Diamonds:100,500 Diamonds:483,1000 Diamonds:956",
"Clash of Clans|Games|Clash of Clans|Enter COC Player Tag - #XXXX|80 Gold Pass:998,500 Gems:651,1200 Gems:1554",
"Carrom Pool|Games|Carrom Pool|Enter Carrom Pool UID|100 Coins:100,1000 Coins:945",
"Valorant Points|Games|Valorant|Enter Riot ID|475 VP:504,1000 VP:998,2050 VP:1995",
"CapCut Premium|Entertainment|CapCut|Enter CapCut Gmail|7 Days:185,30 Days:466,1 Year:2205",
"NETFLIX|Entertainment|Netflix|Enter Netflix Gmail|1 Month:368,3 Month:1049",
"YouTube Premium|Entertainment|YouTube|Enter YouTube Gmail|1 Month:273,3 Month:788",
"Canva Pro|Entertainment|Canva|Enter Canva Gmail|1 Month:231,1 Year:1890",
"Crunchyroll Premium|Entertainment|Crunchyroll|Enter Crunchyroll Gmail|1 Month:330",
"Amazon Prime|Entertainment|Amazon Prime|Enter Amazon Gmail|1 Month:336",
"Spotify Premium|Entertainment|Spotify|Enter Spotify Gmail|1 Month:294,3 Month:840",
"Disney Plus|Entertainment|Disney Plus|Enter Disney Gmail|1 Month:399",
"HBO Max|Entertainment|HBO Max|Enter HBO Gmail|1 Month:399",
"Viu Premium|Entertainment|Viu|Enter Viu Gmail|1 Month:263",
"iTunes Gift Card|Gift Card|Apple|Enter Your Email - Code Email e Jabe|GIFT_ITUNES",
"Google Play Gift Card|Gift Card|Google Play|Enter Your Email - Code Email e Jabe|GIFT_PLAY",
"Steam Gift Card|Gift Card|Steam|Enter Your Email - Code Email e Jabe|GIFT_STEAM",
"Amazon Gift Card|Gift Card|Amazon|Enter Your Email - Code Email e Jabe|GIFT_AMAZON",
"PlayStation Gift Card|Gift Card|PlayStation|Enter Your Email - Code Email e Jabe|GIFT_PS",
"Facebook Stars|Social|Facebook|Enter Facebook Page Link / ID|100 Stars:137,500 Stars:651,1000 Stars:1292",
"Instagram Followers|Social|Instagram|Enter Instagram Username - @username|100 Followers:95,500 Followers:441,1000 Followers:861",
"YouTube Subscribers|Social|YouTube|Enter YouTube Channel Link|100 Subs:158,500 Subs:756,1000 Subs:1470",
"MICO Coins|Live|MICO|Enter MICO UID|100 Coins:121,500 Coins:599,1000 Coins:1187",
"Jaco Live|Live|Jaco Live|Enter Jaco UID|100 Coins:121,500 Coins:599",
"Migo Live|Live|Migo Live|Enter Migo UID|100 Coins:121,500 Coins:599",
"Likee Diamonds|Live|Likee|Enter Likee ID|100 Diamonds:121,500 Diamonds:599"
];
function getGiftPkgs(type){let arr=[];if(type==="GIFT_ITUNES")arr=[[5,"$5 iTunes"],[10,"$10 iTunes"],[15,"$15 iTunes"],[25,"$25 iTunes"],[50,"$50 iTunes"],[100,"$100 iTunes"]];if(type==="GIFT_PLAY")arr=[[5,"$5 Play"],[10,"$10 Play"],[25,"$25 Play"],[50,"$50 Play"],[100,"$100 Play"]];if(type==="GIFT_STEAM")arr=[[5,"$5 Steam"],[10,"$10 Steam"],[20,"$20 Steam"],[50,"$50 Steam"],[100,"$100 Steam"]];if(type==="GIFT_AMAZON")arr=[[5,"$5 Amazon"],[10,"$10 Amazon"],[25,"$25 Amazon"],[50,"$50 Amazon"],[100,"$100 Amazon"]];if(type==="GIFT_PS")arr=[[10,"$10 PS"],[20,"$20 PS"],[50,"$50 PS"],[100,"$100 PS"]];return arr.map(x=>[x[1],giftPrice(x[0])])}
const GAMES=GD.map((s,i)=>{let p=s.split("|");let pkgs=null;if(p[4]==="TELE")pkgs=TELE_PKGS;else if(p[4].startsWith("GIFT_"))pkgs=getGiftPkgs(p[4]);else pkgs=p[4].split(",").map(x=>{let y=x.split(":");return[y[0],parseInt(y[1])]});return{id:i+1,name:p[0],cat:p[1],emoji:"🎮",itunes:p[2],label:p[3],img:null,pkgs:pkgs,isGift:p[4].startsWith("GIFT_")}});
