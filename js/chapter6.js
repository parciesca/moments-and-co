/* Chapter 6 (1450 to 1600): a workshop street in Florence, 1495. New: sealed packs hold a landmark; the Compass. */
window.MC = window.MC || {};
MC.TAG_NOUN.law = 'a famous law';

MC.ERA6 = {ch:6, label:'1450 to 1600', scene:'florence', mood:'workshop-street', customers:11, eraPacks:true, crateGoal:1, landmarkPacks:true,
  hats:['chaperon','chaperon','beret','beret','veil','veil','none','cap'], goal:{decade:1490, n:3},
  local:{year:1495, jobs:['goldsmith',"painter's apprentice",'wool dyer','stonecutter','bookseller','baker','silk weaver','apothecary','notary','glassblower']},
  merchantLook:{hat:'chaperon', hatColor:'#7a3e48'},
  news:['Sealed packs now always hold a landmark: one of the most famous fragments, worth the most hours.'],
  archivist:'Hoo. Paint, sawdust and bells. Your next memory sleeps in the 1490s, on a street very like this one. Bring me echoes from that decade, one a day. Have you one now?',
  memory:{title:'The Workshop Street', date:'Spring 1492', souvenir:'a little gilded painting on an easel', perk:'compass', perkName:'The Compass', perkShort:'Marlowe offers two to choose from',
   perkText:'When Marlowe comes to trade, he brings two fragments instead of one, and you choose which one you want.',
   lines:[
    'Florence, spring 1492. A narrow street of open workshops: a goldsmith tapping at a ring, apprentices grinding colors for a painter, a printer hanging wet pages up to dry.',
    'At the corner a sailor, back from Spain, trades stories for his supper: a captain there wants to sail west across the ocean to reach the Indies. Half the street laughs. The other half leans closer.',
    'He buys a small brass compass from your stall. At the next stall Marlowe watches you wrap it. "You always did sell people the way home," he says. "Even before. Especially before."'],
   next:"Whenever you're ready, your window will open onto 1000 to 1450."},
  arrive:['Hoo. Good morning. Mind the sawdust.',
   "Overnight the street turned to stone and terracotta: workshops with their shutters folded back, a great red dome above the rooftops, riders clattering past. It's 1495 in Florence, and everyone is making something.",
   'Your memories keep running backward: 1969, 1927, 1851, 1783, 1684. The next one is older still. Bring me three echoes from the 1490s.'],
  regulars:{
   sch:{name:'Lorenzo Reed', role:'The Scholar', from:'a proofreader of Greek books at a printing house, Venice, 1499', deck:'I',
    look:{skin:'#e0b48f', coat:'#3b2a3a', hair:'#3a2a3a', hairStyle:'short', hat:'beret', hatColor:'#2a1c24', acc:'glasses', prop:'book'},
    steps:[
     {spec:{k:'deck', v:'I'}, ask:'Good day. I read Greek proofs all day, so that a thousand printed copies all say the same thing. Have you a great idea or belief?', thanks:'Thank you. Now, a question my family has asked for longer than we have owned this book: when a moment ends, where does it go? Next time, have you a great book?'},
     {spec:{k:'tag', v:'book'}, ask:"Have you a great book? We print Plato now, and even Plato doesn't answer my question.", thanks:"No answer, as usual. My grandfather wrote the question on the first page of this little book, and I've written it again in my own hand. I think you know the answer and won't say.", gift:true}]},
   pol:{name:'Robert Abernathy', role:'The Politician', from:'a councillor arguing for a town college, Edinburgh, 1583', deck:'L',
    look:{skin:'#f3d2b3', coat:'#2e4a6b', hair:'#8a5a2b', hairStyle:'short', hat:'beret', hatColor:'#2a1c24', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'L'}, ask:'The council wants a college for the town, and half of them want it cheap. Have you a moment of leadership or revolution?', thanks:"That'll do for tonight's argument. My wife says I'd debate the weather if it held still. Next time, have you a famous law?"},
     {spec:{k:'tag', v:'law'}, ask:"Have you a famous law? We're writing the college's rules, and I want them fair.", thanks:'The college opens this autumn, and I hope my grandchildren argue in its halls. They say the shopkeeper here sold something dear to keep this place. A hard bargain, but a lovely shop.', gift:true}]},
   sol:{name:'Ifeyinwa Okafor', role:'The Soldier', from:'a messenger between the river towns and the court of Benin, 1504', deck:'W',
    look:{skin:'#6e4630', coat:'#a5573a', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'scarf', scarf:'#e8a93c', prop:'stone'},
    steps:[
     {spec:{k:'deck', v:'W'}, ask:"The court and the river towns are arguing over tolls on the river, and I carry the words between them. Have you something about war or peace?", thanks:'Good. I keep this river stone in my hand when I speak for both sides; it reminds me to stay smooth. Next time, have you a treaty?'},
     {spec:{k:'tag', v:'treaty'}, ask:'Have you a treaty? They want the tolls written down by someone they both trust.', thanks:'Agreed, and no one had to fight for it. The stone will go to my daughter. My mother said this shop stood at the very first market there ever was; I believe her.', gift:true}]},
   inv:{name:'Sundar Raman', role:'The Inventor', from:'a builder of water channels, Vijayanagara, 1520', deck:'S',
    look:{skin:'#c58d63', coat:'#e3cfa9', hair:'#2b1d16', hairStyle:'short', hat:'none', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'S'}, ask:'Vanakkam. The king wants river water carried into the city, uphill if I can manage it. Have you a discovery or invention?', thanks:'Good. Water always finds the low road; I only have to show it where. Next time, have you a clever invention?'},
     {spec:{k:'tag', v:'invention'}, ask:'Have you a clever invention? The channel has to cross a valley, and I am out of ideas.', thanks:'A stone aqueduct, then. I keep every plan in my head, and my children laugh at me for it. A traveler told me your shop has seen every age there is. Have you seen mine before?', gift:true}]},
   ath:{name:'Cuauhtli Moreno', role:'The Athlete', from:'a player of the ballgame, Tenochtitlan, 1510', deck:'P',
    look:{skin:'#c58d63', coat:'#c0504a', hair:'#2b1d16', hairStyle:'long', hat:'headband', hatColor:'#3f9482', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'P'}, ask:'I play the ballgame: hips only, no hands, and the rubber ball is heavy. Have you a sporting moment or pastime?', thanks:'Good. My sandals are agave fiber, and I mend them myself after every game. Next time, have you a record-breaking feat?'},
     {spec:{k:'tag', v:'record'}, ask:"Have you a record-breaking feat? I'd like to send the ball through the stone ring, just once.", thanks:'Once! The whole court shouted. A man in a strange hat says you and he are old friends, older than this city. That cannot be right.', gift:true}]},
   art:{name:'Sira Bell', role:'The Artist', from:'a jeli who sings at weddings, Timbuktu, 1520s', deck:'A',
    look:{skin:'#6e4630', coat:'#9b6bb5', hair:'#2b1d16', hairStyle:'bun', hat:'headwrap', hatColor:'#e7a33e', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'A'}, ask:'Greetings. I sing at weddings, and my family keeps a tune of only two notes; nobody has dared to add a third. Have you an artistic moment?', thanks:'Good. This city is full of books, but our songs we keep by heart. Next time, something musical?'},
     {spec:{k:'tag', v:'music'}, ask:"Have you a musical moment? I think I'm ready to add that third note.", thanks:'Three notes. My grandmother cried when she heard it. Someone in this family will finish the tune someday, though I doubt it will be soon.', gift:true}]},
   exp:{name:'Beatriz Finch', role:'The Explorer', from:"a map copier for the king's pilots, Lisbon, 1497", deck:'E',
    look:{skin:'#e0b48f', coat:'#2f5d62', hair:'#c9a15a', hairStyle:'bun', hat:'veil', acc:'none', prop:'map'},
    steps:[
     {spec:{k:'deck', v:'E'}, ask:"Good day. Da Gama's ships sail for India this summer, and every pilot wants a fresh copy of the coast of Africa. Have you a moment of exploration or trade?", thanks:"Splendid. At night I work on my own map, copied from my mother's, with a little market drawn at the middle. Next time, a great voyage?"},
     {spec:{k:'tag', v:'voyage'}, ask:'Have you a great voyage? The pilots tell tall tales, and I need a true one.', thanks:'There. Every Finch redraws the family map and adds a coast or two, but the market in the middle never moves. I wonder who put it there.', gift:true}]}},
  merchant:['Marlowe. Painters, printers, goldsmiths: this town makes everything by hand. My {o} for any one of yours?',
   'Do you ever dream of a river, and a market of mud brick? I do. More often lately. My {o} for one of yours?',
   "Someone at the first market wrote our names down. I'd give a great deal to read that list. My {o} for one of yours?",
   'The owl knows where all this ends. I think it ends where it started. My {o}, for one of yours?'],
  events:[
   {id:'sailors', name:"Sailors' news", color:'#3f6f8f', desc:'Everyone is talking about the ships sailing west and south in the 1490s. Expect requests from the 1490s.', spec:{k:'decade', v:1490}},
   {id:'workshops', name:'Workshops open', color:'#9b6bb5', desc:'The painters and sculptors have thrown their shutters wide. Expect requests from the arts.', spec:{k:'deck', v:'A'}},
   {id:'preacher', name:'A preacher in the square', color:'#8a5a44', desc:'A famous preacher is drawing crowds outside the cathedral. Expect requests for great ideas and beliefs.', spec:{k:'deck', v:'I'}},
   {id:'engineer', name:"An engineer's sketches", color:'#3f9482', desc:'A traveling engineer is showing sketches of machines in the tavern. Expect questions about discoveries and inventions.', spec:{k:'deck', v:'S'}},
   {id:'council', name:'The council bell', color:'#c0504a', desc:'The great bell is calling the citizens to the town hall. Expect talk of leaders and revolutions.', spec:{k:'deck', v:'L'}},
   {id:'joust', name:'A joust in Santa Croce', color:'#d0902e', desc:'Riders in bright colors are jousting in the square of Santa Croce. Expect sporting moments and pastimes.', spec:{k:'deck', v:'P'}},
   {id:'bankers', name:"Bankers' letters", color:'#7d8b3a', desc:'Letters of credit are flying between the banks and the ports. Expect requests about exploration and trade.', spec:{k:'deck', v:'E'}},
   {id:'army', name:'An army outside the walls', color:'#4d7fa3', desc:'An army is passing outside the walls, and the whole town is uneasy. Expect requests about war and peace.', spec:{k:'deck', v:'W'}},
   {id:'altarpiece', name:'A new altarpiece', color:'#b35aa0', desc:'A new altarpiece is being carried to the church, and everyone has come to look. Expect requests for famous paintings.', spec:{k:'tag', v:'painting'}},
   {id:'dome', name:'Under the dome', color:'#c8643f', desc:'Visitors are craning their necks at the great dome. Expect requests for famous buildings.', spec:{k:'tag', v:'building'}},
   MC.FOOD]
};
