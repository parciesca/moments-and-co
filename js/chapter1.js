/* Content for Chapter 1 (1945 to today): shelves, street events, regulars, the Archivist's memory. */
window.MC = window.MC || {};

MC.DECKS = [
  {id:'L', name:'Leaders & Revolutions', short:'Leaders', color:'#c0504a', ch:1},
  {id:'W', name:'War & Peace', short:'War & Peace', color:'#4d7fa3', ch:1},
  {id:'S', name:'Science & Invention', short:'Science', color:'#3f9482', ch:1},
  {id:'P', name:'Sport & Pastimes', short:'Sport', color:'#d0902e', ch:1},
  {id:'A', name:'Arts & Culture', short:'Arts', color:'#9b6bb5', ch:2},
  {id:'E', name:'Exploration & Trade', short:'Exploration', color:'#7d8b3a', ch:3}
];
MC.START = {L:['L01','L05','L09','L12','L15','L18'], W:['W01','W08','W10','W12','W15','W16'], S:['S02','S06','S10','S13','S17','S21'], P:['P01','P03','P07','P10','P13','P17'], A:[], E:[]};

MC.REGION_Q = {'North America':'from North America','Latin America':'from Latin America','Europe':'from Europe','Africa':'from Africa','Middle East':'from the Middle East','Asia':'from Asia','Oceania':'from Oceania','Polar':'from the polar regions','Global':'that touched the whole world','Space':'that happened in space'};
MC.REGION_NAME = {'North America':'North America','Latin America':'Latin America','Europe':'Europe','Africa':'Africa','Middle East':'the Middle East','Asia':'Asia','Oceania':'Oceania','Polar':'the polar regions'};
MC.TAG_NOUN = {first:'a historic first', space:'something about space', olympics:'an Olympic moment', record:'a record-breaking feat', president:'a presidential moment', peace:'a moment of peace', medicine:'a medical breakthrough', computer:'something about computers', women:'a woman making history', soccer:'a soccer moment', treaty:'a treaty', independence:"a nation's independence", election:'an election', rights:'a step forward for equal rights', revolution:'a revolution', invention:'a clever invention', discovery:'a great discovery', speech:'a famous speech', music:'a musical moment', film:'something from the movies', book:'a great book', building:'a famous building', painting:'a famous painting', flight:'something about flight', radio:'something about radio', voyage:'a great voyage', trade:'something about trade', railway:'something about railways'};
MC.DECK_NOUN = {L:'a moment of leadership or revolution', W:'something about war or peace', S:'a discovery or invention', P:'a sporting moment or pastime', A:'an artistic moment', E:'a moment of exploration or trade'};

/* A shopper's wish: a bonus clue about themselves or their family. `since` keeps it true to the shopper's own time. */
MC.HINTS = [
 {wish:"Even better if it's about medicine. My mother was a nurse for forty years.", tag:'medicine', tip:"She'd have loved this one.",
  back:"I set it beside my mother's things. For a moment it felt like she was in the room."},
 {wish:"I'd love it if it had something to do with the stars. I keep a telescope on my balcony.", tag:'space', since:1600, tip:"I'll look at the sky differently tonight.",
  back:"I took it out to the balcony with my telescope that night. I'd swear the stars looked closer."},
 {wish:'If it comes from the Olympics, even better. My grandmother never missed one.', tag:'olympics', since:1900, orBefore:390, tip:'Gran will be thrilled.',
  back:'Gran held it in both hands and told me about every Games she has ever seen. It took all evening.'},
 {wish:"Best of all if a woman is at the heart of it. My daughter plays on a girls' team back home.", tag:'women', since:1900, tip:'Her whole team needs to hear about this.',
  back:'My daughter told her whole team about it before their match. They won, and now they call it their lucky echo.'},
 {wish:"Even better if it's about a country winning its independence. Mine just turned one hundred.", tag:'independence', since:1880, tip:'How fitting!',
  back:'We brought it to the centenary celebrations. People kept stopping to ask about it.'},
 {wish:"And if it's about computing machines, all the better. My son repairs calculating engines for a living.", tag:'computer', since:1860, tip:"Ha! Right up his alley.",
  back:'My son took one look and started sketching machines of his own. I may have started something.'},
 {wish:'A leader in it would be perfect. My family argues about politics at every dinner.', deck:'L', tip:"That'll liven up Sunday dinner.",
  back:'Dinner was louder than ever. Everyone took a side, and we talked long after the plates were cleared.'},
 {wish:'Extra special if somebody broke a record. I run every morning before work.', tag:'record', tip:"Now that's motivation.",
  back:"I've thought about it on every morning run since. My legs have never felt lighter."},
 {wish:"Even better if it's about making peace. My parents met at a peace rally.", tag:'peace', since:1840, tip:"They'll be so touched.",
  back:'My parents were so touched. They told me how they met all over again, holding hands the whole time.'},
 {wish:"Best of all if it's a historic first. I always want to be first in line.", tag:'first', tip:'First! I love it.',
  back:'Naturally, I was first home to tell everyone. Now they all want to be first to see it.'},
 {wish:"And if it's football, all the better. I never miss a match on the wireless.", tag:'soccer', since:1925, tip:'Wait till I tell the lads.',
  back:"I told the lads, and now it sits on the table for luck whenever there's a match on."},
 {wish:"I'd love it if there were a great speech in it. My daughter is captain of her debate team.", tag:'speech', since:1880, tip:"She'll be borrowing a line or two from this.",
  back:'My daughter borrowed a line or two, just as I said she would. Her team won the round.'},
 {wish:'If there is music in it, even better. My sister plays piano in a dance hall most nights.', tag:'music', since:1860, tip:"She'll be playing it by Friday.",
  back:'My sister wrote a little tune about it. She played it at the dance hall, and they asked for it twice.'},
 {wish:"Extra special if it's about the movies. I never miss a picture show.", tag:'film', since:1905, tip:'Better than the pictures!',
  back:"I've told everyone it's better than the pictures. Now my friends want to find your shop."},
 {wish:'A great building would be perfect. My father builds tall ones.', tag:'building', tip:"He'll want to frame this.",
  back:'My father framed it, just as I said. It hangs over his work table, and he looks up at it every morning.'},
 {wish:"Even better if it's a great voyage. My uncle builds ships in bottles.", tag:'voyage', since:1790, tip:"He'll want this one in a bottle.",
  back:"My uncle wanted it in a bottle, of course. He's building a tiny ship to sail beside it."},
 {wish:"And if it's about trade, all the better. My brother works down at the docks.", tag:'trade', tip:'The dockhands will love it.',
  back:'The dockhands loved it. My brother says they tell the story on every lunch break now.'}
];

MC.MERCHANT = {name:'Marlowe', role:'The Merchant', from:'a fellow trader, of every century', habit:'hat',
  look:{skin:'#f0c9a5', coat:'#2f5d4f', hair:'#3a2a3a', hairStyle:'short', hat:'top', hatColor:'#2a1c24', band:'#e8a93c', acc:'satchel', watch:true}};
MC.FOOD = {id:'food', name:'Food fair: {R}', color:'#a5573a', desc:'Food stalls from {R} line the street. Expect travelers asking for things from {R}.', regions:['Asia','Europe','North America','Latin America','Africa','Oceania','Middle East']};

/* Habits run in the family: every generation of a family shares one. */
MC.HABITS = {sol:'polish', inv:'eyewear', ath:'stretch', pol:'lapels', art:'drum', exp:'map', merchant:'hat'};

MC.ERA1 = {ch:1, label:'1945 to today', scene:'main', mood:'main-street', customers:8, hats:['none','none','none','top','bowler','cap','beret','sunhat'], goal:{decade:1960, n:3}, local:null,
  archivist:'Hoo. Your first memory sleeps somewhere in the 1960s. Bring me echoes from that decade, one a day, and we shall wake it. Have you one now?',
  memory:{title:'Everyone Looked Up', date:'July 20, 1969', souvenir:'a little television, still showing the Moon', perk:'peek', perkName:'Peek', perkText:'Once a day, while preparing your wares, look at the next fragment waiting in any deck or in the window display.',
   lines:[
    'A wall of televisions glows in a shop window. Every screen shows the same grainy picture: someone stepping onto the Moon.',
    'A warm summer night. The whole sidewalk has stopped to watch, faces lit blue, and nobody says a word.',
    'A small girl sits on your shoulders, pointing at the screens. Someone presses a paper cup of lemonade into your hand. You were there. You remember.'],
   next:"Whenever you're ready, your window will open onto 1900 to 1945."},
  regulars:{
   inv:{name:'Priya Raman', role:'The Inventor', from:'a garage workshop, 1984', deck:'S',
    look:{skin:'#c58d63', coat:'#3d6b4f', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'goggles'},
    steps:[
     {spec:{k:'deck', v:'S'}, ask:"Hi! I'm building a computer in my garage out of spare parts. Have you got a discovery or invention? I want to see where all this goes.", thanks:"This is going on the wall above my workbench. I've wanted to build things ever since I watched the Moon landing from a stranger's shoulders. Next time, I could use a historic first. Long story."},
     {spec:{k:'tag', v:'first'}, ask:"Everyone keeps telling me my idea's been done before. Show me a historic first? I need to remember somebody always goes first.", thanks:"Somebody always goes first. Why not me? This notebook was my great-great-grandmother's, you know. She tinkered too. Maybe you'll meet her someday.", gift:true}]},
   ath:{name:'Dana "Dash" Moreno', role:'The Athlete', from:'a marathon training run, 2012', deck:'P',
    look:{skin:'#e0b48f', coat:'#c0504a', hair:'#5a3a22', hairStyle:'pony', hat:'headband', hatColor:'#f2c14e', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'P'}, ask:"Morning! I'm chasing a personal best and I need some inspiration. Got a sporting moment?", thanks:"That's going on my fridge. Next time I'll want a record-breaking feat. Go big!"},
     {spec:{k:'tag', v:'record'}, ask:"I made the Olympic trials! Have you got a record-breaking feat, for luck?", thanks:"For luck! These shoes, by the way? My great-grandfather's racing spikes, re-soled about nine times. Family tradition.", gift:true}]},
   sol:{name:'Walter Okafor', role:'The Soldier', from:'a retired peacekeeper, 2004', deck:'W',
    look:{skin:'#6e4630', coat:'#55603f', hair:'#d9d2c5', hairStyle:'short', hat:'beret', hatColor:'#4b8bd4', acc:'none', prop:'dogtag'},
    steps:[
     {spec:{k:'tag', v:'peace'}, ask:'I spent twenty years keeping the peace in places that badly needed it. Have you got a moment of peace?', thanks:"That's the good part of the story. Thank you. My grandson studies diplomacy. If you come across a treaty, I'd like one for him."},
     {spec:{k:'tag', v:'treaty'}, ask:'Did you find a treaty for my grandson? Something he can learn from.', thanks:"He'll love it. See this dog tag? It was my great-grandfather's. He served in 1918. I always wished I could ask him about it.", gift:true}]},
   pol:{name:'Ruth Abernathy', role:'The Politician', from:'a city council meeting, 2008', deck:'L',
    look:{skin:'#f3d2b3', coat:'#2e4a6b', hair:'#8a5a2b', hairStyle:'bob', hat:'none', acc:'brooch'},
    steps:[
     {spec:{k:'tag', v:'president'}, ask:"I'm giving a talk at the library about leadership. Do you have a presidential moment?", thanks:"Perfect. I'll open with this. Thank you, dear. Election night is coming. I may need courage."},
     {spec:{k:'tag', v:'election'}, ask:'Election night is nearly here. Have you anything about an election, for courage?', thanks:'For courage. My grandmother used to say our family has had a seat at every big argument in history. I am starting to believe her.', gift:true}]}
  },
  merchant:["Marlowe. Merchant. I trade in time, same as you. Don't look so surprised. I'll swap my {o} for any one of your wares. The original, mind, not an echo.",
   'Back again! Same game: my {o} for any one of yours.',
   'You used to drive a harder bargain, you know. Before. My {o} for one of yours?',
   'Funny. You still stand at the counter the way you always did. Never mind. My {o}, for one of yours?'],
  events:[
   {id:'sixties', name:'Sixties night', color:'#b35aa0', desc:'The diner is throwing a 1960s night, all jukeboxes and go-go boots. Expect requests from the 1960s.', spec:{k:'decade', v:1960}},
   {id:'parade', name:'Sports parade', color:'#d0902e', desc:'A sports parade is coming down Main Street. Expect fans asking for sporting moments.', spec:{k:'deck', v:'P'}},
   {id:'fair', name:'Science fair', color:'#3f9482', desc:'The library is hosting a science fair. Expect questions about discoveries and inventions.', spec:{k:'deck', v:'S'}},
   {id:'vote', name:'Election day', color:'#c0504a', desc:'The polling station across the street is busy. Expect talk of leaders and revolutions.', spec:{k:'deck', v:'L'}},
   {id:'peace', name:'Peace festival', color:'#4d7fa3', desc:'There is a peace festival in the square. Expect questions about war and peace.', spec:{k:'deck', v:'W'}},
   {id:'stars', name:'Star party', color:'#5b5f97', desc:'The observatory is open to the public tonight. Expect space fans.', spec:{k:'tag', v:'space'}},
   {id:'founders', name:"Founders' day", color:'#8c6a2f', desc:'The town is celebrating its founders. Expect requests for historic firsts.', spec:{k:'tag', v:'first'}},
   {id:'reunion', name:'Grand reunion', color:'#7a4e2e', desc:'A big family reunion has taken over the hotel. Expect requests for anything from before 1960.', spec:{k:'before', v:1960}},
   MC.FOOD]
};

MC.NAMES = ['Ada','Benedikt','Chioma','Dmitri','Esperanza','Fumiko','Gus','Hana','Ibrahim','Josephine','Kofi','Lucia','Mateo','Nell','Oskar','Imani','Wen','Rosalind','Tomas','Yara','Bertie','Amara','Lars','Mei','Soren','Delphine'];
MC.FROMS = ['a clockmaker from 1880s Geneva','a pilot from 1930s Chicago','a weaver from 1700s Kyoto','a schoolteacher from 1950s Lagos','a student from 2090s Seoul','a baker from 1920s Paris','a lighthouse keeper from 1890s Maine','a botanist from 1840s London','a sailor from 1600s Amsterdam','a scribe from 1200s Cairo','a drummer from 1920s New Orleans','a mapmaker from 1500s Lisbon','a robot repairer from 2150s Nairobi','a tea merchant from 1800s Canton','a quilter from 1930s Kansas','an astronomer from 1600s Prague','a potter from 300s BCE Athens','a librarian from 2040s Toronto','a spice seller from 1700s Zanzibar','a gold miner from 1850s California'];
/* Greetings follow the sky: the shop day runs from morning to dusk. */
MC.GREET = {any:['Hello!','Hello there.','Oh, what a lovely little shop.','Ah, you are open!'],
  morning:['Good morning!','Morning!','Good morning. Lovely day for it.'],
  afternoon:['Good afternoon!','Afternoon!'],
  evening:['Good evening!','Evening! Am I too late?','Good evening. I saw your light on.']};
MC.BROWSE = ['Just browsing... oh, this one!',"Ooh. I'll take this, please.",'I collect these. This one is perfect.','A gift for my brother. He will love it.',"I'm only looking. Well. Mostly looking."];
/* Rarer browsing lines (D-67): about one browser in seven says one, if it fits their time. */
MC.BROWSE_RARE = [{say:'Ope, sorry! Just gonna squeeze past ya... oh, this one!'},
 {say:'My husband wanted something about the Roman Empire. Again. ...Oh, this one will do.', since:500},
 {say:"Don't get me started on the Wars of the Roses. ...Oh, this one's lovely too.", since:1490}];
/* Now and then a happy shopper leaves a history pun on the way out. Each only from someone who'd get it. */
MC.PUNS = [
 {say:'Before I go: why were the Romans so good at algebra? X was always ten.', since:1650},
 {say:'Before I go: how did the Vikings send secret messages? Norse code.', since:1850},
 {say:'Before I go: why were the Middle Ages so dark? Too many knights.', since:1700},
 {say:'Before I go: what was Camelot famous for? Its knight life.', since:1900},
 {say:'Before I go: why did the mummy take a holiday? It needed to unwind.', since:1850},
 {say:"I'd tell you a joke about the Iron Age, but it's a bit rusty.", since:1850},
 {say:"I'd tell you a joke about the Stone Age, but it's a little dated.", since:1850},
 {say:'Before I go: what did Ben Franklin say when he discovered electricity? Nothing. He was too shocked.', since:1760},
 {say:'Before I go: where did Napoleon keep his armies? Up his sleevies.', since:1830},
 {say:"History's my favorite subject. It's all in the past, so no spoilers."}];
/* A few quiet extras (D-67): two days in the year, and two neighbors who each visit once. */
MC.SECRETS = {
 days:{'1-27':{month:'JAN', day:'27', thing:'cake', hello:'Happy birthday! A little bird told me.'}, '5-4':{month:'MAY', day:'4', thing:'flowers'}},
 guests:{
  kayla:{name:'Kayla', job:'florist', wish:"My best friend is getting married in June, and I'm her maid of honor. This one's for the bride.",
   thanks:"Oh, she's going to cry. The good kind!", back:'The bride cried, just like I said she would. The good kind.'},
  davy:{name:'Davy', job:'bookbinder', wish:'My best friend says my jokes are terrible. She laughs every time, though.',
   thanks:"Thanks! Hey, what did the Stone Age shopkeeper put on the sign? Rock-bottom prices! I'm saving that one for her.",
   back:'I told my best friend the Stone Age joke. She groaned, which means she loved it.'}}};
MC.THANKS = ['Wonderful, that is exactly it!','Oh, perfect.','Yes! Just what I hoped for.','Lovely. Thank you kindly.'];
MC.LEAVE = ["Never mind. I'll pop back another century. Thank you!",'Ah well. Thank you for trying!'];
MC.DECLINE = ['No trouble at all. Maybe next time!','Quite all right. Good day to you!'];
/* Shoppers who come back: a day or so after a sale, someone pops in to say what the echo meant (D-65).
   A shopper whose wish came true says the wish's own return line; anyone else says one of these.
   They come from every era and may have bought hard history, so these stay true for any echo. */
MC.BACK = {
 hello:{1:'Hello again! You found me this echo yesterday.', n:'Hello again! You found me this echo the other day.'},
 any:["I've told the story to everyone who would listen. Even my grumpy uncle asked to hear it twice.",
  'I keep thinking about the people in it. History feels much closer than it used to.',
  'My neighbors came over just to hear about it. We talked late into the night.',
  "My family passed it from hand to hand all evening. Everyone had questions I couldn't answer, so I may be back.",
  "It's the first thing visitors ask about now. I tell them a little shop outside time found it for me, and they think I'm joking.",
  "I didn't expect it to stay with me like this. It comes back to me at odd moments, and I'm glad it does."],
 bye:["I won't keep you. Thank you again!", "That's all, really. I just wanted you to know.", "Well, I'd best be off. Keep a light on for me!"]};
MC.SKIN = ['#f3d2b3','#e0b48f','#c58d63','#9a6644','#6e4630','#f0c9a5'];
MC.COATS = ['#2f5d62','#7a3e48','#5b5f97','#8c6a2f','#3d6b4f','#6d4c7d','#a5573a','#2e4a6b'];
MC.HAIR = ['#2b1d16','#5a3a22','#8a5a2b','#c9a15a','#d9d2c5','#3a2a3a'];
MC.HATCOL = ['#3b2a2a','#6b3f2a','#2e4a6b','#7a3e48','#e3cfa9','#3d6b4f'];
