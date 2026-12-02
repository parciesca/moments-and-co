/* Chapter 5 (1600 to 1750): an Amsterdam canal market, 1686. New: the Ideas & Beliefs shelf and the Scholar family. */
window.MC = window.MC || {};
MC.DECKS.push({id:'I', name:'Ideas & Beliefs', short:'Ideas', color:'#8a5a44', ch:5});
MC.START.I = [];
MC.DECK_NOUN.I = 'a great idea or belief';
MC.HABITS.sch = 'pages';
MC.HINTS.push(
 {wish:"Even better if it's about a big idea. My grandmother argues with philosophers in her sleep.", deck:'I', tip:'Gran will have plenty to say about this.',
  back:'Gran had plenty to say, just as I promised. We talked it over every evening that week.'},
 {wish:"Best of all if there's a great book in it. I read every night before I sleep.", tag:'book', tip:"That's my next few nights spoken for.",
  back:"It kept me company for three nights running, just as I said. I've read everything I can find about it since."});
/* Two more wishes (D-67), kept last so wishes already in saves keep their place. Each comes true only with the
   echoes named here, so they turn up once the shop holds them. */
MC.HINTS.push(
 {wish:'My husband thinks about the fall of the Roman Empire at least once a day.', since:500, ids:['L903','W908','W909','W910','P901','A906','E903','L912','W912','W913','L914','W601'],
  tip:"Oh, he'll be thinking about this one twice a day now.",
  back:"He's up to three times a day now. I regret nothing."},
 {wish:"I'm a little obsessed with the Wars of the Roses.", since:1490, ids:['W603','L602'],
  tip:"Lancaster or York, I'm not picky. Well, a little picky.",
  back:"I've told everyone which side I'm on now. It's York. Probably."});

MC.ERA5 = {ch:5, label:'1600 to 1750', scene:'canal', mood:'canal-market', customers:11, eraPacks:true, crateGoal:2,
  hats:['capotain','capotain','plumed','plumed','coif','coif','none','cap'], goal:{decade:1680, n:3},
  local:{year:1686, jobs:['barge skipper','cheese weigher','lens grinder','bookseller','printer','baker','herring seller','tile painter','sailmaker','map colorist']},
  merchantLook:{hat:'plumed', hatColor:'#2a1c24'},
  news:['A new family of regulars: the Reeds, who collect ideas and keep asking the same question.'],
  archivist:'Hoo. Boats where the carts should be. Your next memory is a cold one; it sleeps in the 1680s, and I can almost hear the ice. Bring me echoes from that decade, one a day. Have you one now?',
  memory:{title:'The Frost Fair', date:'January 1684', souvenir:"the printer's card with your shop's name on it", perk:'spyglass', perkName:'The Spyglass', perkShort:'See the first two requests early',
   perkText:'Foresight. While you set your stall, look through the Spyglass to see what the first two shoppers of the day will ask for.',
   lines:[
    'London, January 1684. The Thames has frozen so hard that a street of booths and tents runs right across the river, and half the city is out on the ice.',
    'Skaters, sledges, puppet shows, a coach racing on the ice. A printer has set up his press out here and sells little cards printed with your name and the date, proof that you were here.',
    "The printer asks your name, and nothing comes. \"Moments & Co.,\" says Marlowe from the next stall, and that is what the printer sets in type. \"Don't fret,\" he says. \"I lost something too, long ago. I think we lost it on the same day.\""],
   next:"Whenever you're ready, your window will open onto 1450 to 1600."},
  arrive:['Hoo. Good morning. Mind the water.',
   "Overnight the street became a canal: tall gabled houses leaning over the water, barges loaded with cheese and cloth, a market along the quay. It's 1686 in Amsterdam, and half the world's goods seem to pass this window.",
   'Your memories keep running backward: 1969, 1927, 1851, 1783. The next one is older still. Bring me three echoes from the 1680s.'],
  regulars:{
   sch:{name:'Judith Reed', role:'The Scholar', from:'a copyist for a great historical dictionary, Rotterdam, 1697', deck:'I',
    look:{skin:'#f0c9a5', coat:'#4a4a6a', hair:'#5a3a22', hairStyle:'short', hat:'coif', hatColor:'#f7efe2', acc:'glasses', prop:'book'},
    steps:[
     {spec:{k:'deck', v:'I'}, ask:'Good day. I copy out entries for a great dictionary, and every entry argues with the one before it. Have you a great idea or belief?', thanks:"Thank you. Now here's a question no dictionary answers: where does a moment go when it's over? Think on it. Next time, have you a great book?"},
     {spec:{k:'tag', v:'book'}, ask:"Have you a great book? I'd like to see how someone else asked their big question.", thanks:"Still no answer. My mother wrote the same question in the front of this little book, and I've written it again under hers. Somehow I feel you, of all people, ought to know.", gift:true}]},
   pol:{name:'Will Abernathy', role:'The Politician', from:'a soldier speaking for his regiment at the Putney Debates, 1647', deck:'L',
    look:{skin:'#f3d2b3', coat:'#a0333b', hair:'#8a5a2b', hairStyle:'long', hat:'capotain', hatColor:'#3b2a2a', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'L'}, ask:"We're debating in a church at Putney, soldiers and generals both, about who gets a say in England. Have you a moment of leadership or revolution?", thanks:'Good. Colonel Rainsborough said today that the poorest he in England has a life to live, as the greatest he. Next time, have you a step forward for equal rights?'},
     {spec:{k:'tag', v:'rights'}, ask:"Have you a step forward for equal rights? The generals say we've talked long enough.", thanks:"The generals have ended the talking, for now. My children will argue it again, and theirs after them; it's what this family does. Folk say you've kept this counter longer than anyone remembers. Is that so?", gift:true}]},
   sol:{name:'Nnamdi Okafor', role:'The Soldier', from:'a go-between for the river towns on the lower Niger, 1668', deck:'W',
    look:{skin:'#6e4630', coat:'#3d6b4f', hair:'#2b1d16', hairStyle:'short', hat:'none', acc:'scarf', scarf:'#e8a93c', prop:'stone'},
    steps:[
     {spec:{k:'deck', v:'W'}, ask:'Two river towns are quarrelling over whose market day comes first. Have you something about war or peace? I would rather they talked.', thanks:'Good. I carry this river stone when I go between them; water wears down anything, given time. Next time, have you a moment of peace?'},
     {spec:{k:'tag', v:'peace'}, ask:'Have you a moment of peace? Tomorrow both towns meet on the riverbank.', thanks:'They will share the market, one day each. This stone goes to my children after me. My grandmother said the shopkeeper here traded something precious for this little shop; I hope it was worth it.', gift:true}]},
   inv:{name:'Kamala Raman', role:'The Inventor', from:'a painter of cotton cloth who mixes her own dyes, Madraspatnam, 1644', deck:'S',
    look:{skin:'#c58d63', coat:'#d9a441', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'none', prop:'lens'},
    steps:[
     {spec:{k:'deck', v:'S'}, ask:'Vanakkam. The English are building a fort by the sea, and they pay well for our painted cloth. Have you a discovery or invention? I want to know why madder dyes red and indigo dyes blue.', thanks:"I'll try it on a scrap of cloth tonight. A sailor traded me this little glass for a length of chintz; it makes a thread look like a rope. Next time, have you a great discovery?"},
     {spec:{k:'tag', v:'discovery'}, ask:"Have you a great discovery? I've been looking at everything through my little glass.", thanks:'Someday someone in this family will write all this down; I just look. My aunt says your shop was here before the fort and before the town. How can that be?', gift:true}]},
   ath:{name:'Martín Moreno', role:'The Athlete', from:'a pelota player who plays against the church wall, Navarre, 1631', deck:'P',
    look:{skin:'#e0b48f', coat:'#efe6d6', hair:'#2b1d16', hairStyle:'short', hat:'beret', hatColor:'#a0333b', acc:'scarf', scarf:'#c0504a'},
    steps:[
     {spec:{k:'deck', v:'P'}, ask:'¡Buenos días! I play pelota against the church wall every evening, and the priest pretends not to mind. Have you a sporting moment or pastime?', thanks:'Gracias. Look, rope-soled sandals; I sew new soles on them myself. Next time, have you a historic first?'},
     {spec:{k:'tag', v:'first'}, ask:"Have you a historic first? Tomorrow we play the next village, and they've never lost.", thanks:'We won, the first time ever. These soles will need sewing again, and someday a Moreno will want proper shoes. A gentleman in a feathered hat says you two go back further than this whole valley.', gift:true}]},
   art:{name:'Lamin Bell', role:'The Artist', from:'a jeli who keeps the old songs, on the Gambia River, 1680s', deck:'A',
    look:{skin:'#6e4630', coat:'#2f5d62', hair:'#2b1d16', hairStyle:'short', hat:'kufi', hatColor:'#efe6d6', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'A'}, ask:'Greetings. I am a jeli: I keep the history of families in song, and my teacher left me a tune of only three notes. Have you an artistic moment?', thanks:'Good. A jeli is the memory of the people, my teacher said, so the song must travel wherever we go. Next time, something musical?'},
     {spec:{k:'tag', v:'music'}, ask:'Have you a musical moment? Those three notes want a fourth.', thanks:'Four notes. My children will learn them, and their children, wherever life carries them. Strange: when I hum them here, it feels as if you have heard them before.', gift:true}]},
   exp:{name:'Cornelis Finch', role:'The Explorer', from:"a chart copier in a mapmaker's shop, Amsterdam, 1686", deck:'E',
    look:{skin:'#f3d2b3', coat:'#2e4a6b', hair:'#c9a15a', hairStyle:'long', hat:'plumed', hatColor:'#3b2a2a', acc:'none', prop:'map'},
    steps:[
     {spec:{k:'deck', v:'E'}, ask:'Good day. I copy sea charts for the ships all day, and at night I draw a map of my own. Have you a moment of exploration or trade?', thanks:"Splendid. My grandfather's old chart has a market drawn right at the middle, so I've put one on mine too. Next time, a great voyage?"},
     {spec:{k:'tag', v:'voyage'}, ask:'Have you a great voyage? There is a coast on my map that nobody has finished.', thanks:"There, one more coastline. Every Finch copies the last Finch's map, and nobody knows who drew the first one. I'd wager you do.", gift:true}]}},
  merchant:['Marlowe. This town trades in everything: spices, tulips, maps of places nobody has seen. My {o} for any one of yours?',
   'I dreamed of a market last night. Mud brick, a wide river, and you at the next stall. Odd. My {o} for one of yours?',
   "We both paid for our stalls with something. I can't recall what. Can you? My {o} for one of yours?",
   'Whatever we gave up, I think we gave it up together. My {o}, for one of yours?'],
  events:[
   {id:'skating', name:'Winter tales', color:'#5d8fb0', desc:"Everyone's swapping stories of the great frosts of the 1680s, when the canals froze and the whole town went skating. Expect requests from the 1680s.", spec:{k:'decade', v:1680}},
   {id:'fleet', name:'The fleet is in', color:'#7d8b3a', desc:'Ships are back from the far side of the world, and the quays are piled with spices and cloth. Expect requests about exploration and trade.', spec:{k:'deck', v:'E'}},
   {id:'books', name:'New books on the quay', color:'#8a5a44', desc:'The booksellers have their new titles out, printed here and read everywhere. Expect requests for great ideas and beliefs.', spec:{k:'deck', v:'I'}},
   {id:'lens', name:'Under the microscope', color:'#3f9482', desc:'A lens grinder is showing drops of canal water under a microscope. Expect questions about discoveries and inventions.', spec:{k:'deck', v:'S'}},
   {id:'painters', name:"Painters' guild show", color:'#9b6bb5', desc:"The painters' guild is showing its pictures in the hall. Expect requests from the arts.", spec:{k:'deck', v:'A'}},
   {id:'kolf', name:'Kolf on the quay', color:'#d0902e', desc:'Kolf players are knocking their balls down the quay with long curved clubs. Expect sporting moments and pastimes.', spec:{k:'deck', v:'P'}},
   {id:'townhall', name:'Proclamation day', color:'#c0504a', desc:'Criers are reading proclamations on the steps of the town hall. Expect talk of leaders and revolutions.', spec:{k:'deck', v:'L'}},
   {id:'bells', name:'Peace bells', color:'#4d7fa3', desc:'Every church bell in town is ringing for a new peace treaty. Expect requests for moments of peace.', spec:{k:'tag', v:'peace'}},
   {id:'globe', name:'A new globe', color:'#2f5d62', desc:"The mapmakers have put a new globe in the window, with coasts nobody had drawn before. Expect requests for great voyages.", spec:{k:'tag', v:'voyage'}},
   {id:'pamphlets', name:'Argument in the bookshops', color:'#6d4c7d', desc:'Everyone is arguing about a new book on the rights of ordinary people. Expect requests for steps forward in equal rights.', spec:{k:'tag', v:'rights'}},
   MC.FOOD]
};
