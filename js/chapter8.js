/* Chapter 8 (500 to 1000): the booksellers' market of Baghdad, 830. New: the owl asks by the century; bright echoes reach +4; the Astrolabe. */
window.MC = window.MC || {};

MC.ERA8 = {ch:8, label:'500 to 1000', scene:'baghdad', mood:'paper-market', customers:11, eraPacks:true, crateGoal:0, brightPlus:true,
  hats:['turban','turban','headwrap','headwrap','veil','none','felt','kufi'], goal:{unit:'century', v:800, n:3},
  local:{year:830, jobs:['paper seller','copyist','bookbinder','ink maker','porter','baker','date seller','boat builder','glassmaker','perfume seller']},
  merchantLook:{hat:'turban', hatColor:'#3d6b4f'},
  news:['The owl asks by the century now, not the decade: we are very far back.', 'Echoes you sell often can now grow as bright as +4.'],
  archivist:'Hoo. Paper everywhere, and arguments in every language. Your next memory sleeps in the 800s: a whole century this time, because we are very far back now. Bring me echoes from it, one a day. Have you one now?',
  memory:{title:'The Paper Sellers', date:'Baghdad, around 830', souvenir:'a bundle of Baghdad paper, tied with string', perk:'astrolabe', perkName:'The Astrolabe', perkShort:'One more at market, and a free refresh',
   perkText:'The evening market shows one extra fragment, and once a day you can turn the astrolabe to bring out a fresh set for free.',
   lines:[
    'Baghdad, around 830. A long covered market of paper sellers and copyists, where a new book can be copied in a day and argued over by nightfall.',
    'Scholars from the House of Wisdom drift between the stalls with Greek and Persian and Sanskrit books, looking for someone to put them into Arabic.',
    'A young scribe buys a stack of your paper and asks what you will write on yours. "Nothing," you say. "I keep other people\'s moments." Marlowe, at the next stall, doesn\'t laugh. "We wrote one thing down once," he says. "On clay. I\'d give anything to read it again."'],
   next:"Whenever you're ready, your window will open onto 500 BCE to 500 CE."},
  arrive:['Hoo. Good morning. Mind the ink.',
   "Overnight the street became a booksellers' market: arcades of paper sellers and copyists, domes and date palms, porters weaving between the donkeys. It's 830 in Baghdad, and everyone is reading.",
   "We're so far back now that I'll ask by the century. Bring me three echoes from the 800s."],
  regulars:{
   pol:{name:'Osric Abernathy', role:'The Politician', from:"a thegn advising King Alfred on his book of laws, Winchester, 890", deck:'L',
    look:{skin:'#f3d2b3', coat:'#3d6b4f', hair:'#8a5a2b', hairStyle:'long', hat:'none', acc:'brooch'},
    steps:[
     {spec:{k:'deck', v:'L'}, ask:"The king wants one book of laws for the whole kingdom, and he's asking the likes of me what's fair. Have you a moment of leadership or revolution?", thanks:"Good. He says a judgment should be the same for rich and poor alike; I've never heard a king say that. Next time, have you a famous law?"},
     {spec:{k:'tag', v:'law'}, ask:'Have you a famous law? The king reads every page himself.', thanks:'The book is finished, and my sons will argue over every line of it. A pilgrim told me you and the merchant in the green turban traded at the oldest market there is, and gave something up there. Is it true?', gift:true}]},
   sol:{name:'Chidi Okafor', role:'The Soldier', from:"a go-between for the bronze casters' town and its neighbors, Igbo-Ukwu, 900", deck:'W',
    look:{skin:'#6e4630', coat:'#a5573a', hair:'#2b1d16', hairStyle:'short', hat:'none', acc:'scarf', scarf:'#e8a93c', prop:'stone'},
    steps:[
     {spec:{k:'deck', v:'W'}, ask:'The bronze casters and the yam farmers next door are quarrelling over a stream. Have you something about war or peace?', thanks:'Good. I hold this river stone while I listen; it has been in my family longer than the bronzes have. Next time, have you a moment of peace?'},
     {spec:{k:'tag', v:'peace'}, ask:'Have you a moment of peace? We meet at the stream at sunrise.', thanks:'They will share the stream, mornings and evenings. When I am old, this stone goes to whoever listens best. The casters swear they have heard of your hourglass sign in a story older than their craft.', gift:true}]},
   inv:{name:'Kaveri Raman', role:'The Inventor', from:"a reckoner who studies the new rules for zero, Bhillamala, 650", deck:'S',
    look:{skin:'#c58d63', coat:'#d9a441', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'S'}, ask:'Namaste. My teacher has written rules for zero: what happens when you add it, take it away, or multiply by it. Have you a discovery or invention?', thanks:'Good. Nothing turns out to be something, if you write it down properly. Next time, have you a great discovery?'},
     {spec:{k:'tag', v:'discovery'}, ask:'Have you a great discovery? I want to show my teacher that I can find things too.', thanks:'He squinted at it for an hour, which means he was pleased. A trader from the west says your shop counts in hours, not coins. What a strange thing to count!', gift:true}]},
   ath:{name:'Balam Moreno', role:'The Athlete', from:'a ballplayer on the great court, Copán, 800', deck:'P',
    look:{skin:'#c58d63', coat:'#3f9482', hair:'#2b1d16', hairStyle:'long', hat:'headband', hatColor:'#c0504a', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'P'}, ask:'I play on the great ball court here, in front of the whole city. Have you a sporting moment or pastime?', thanks:'Good. I wrap my feet in cloth before every game; my mother wraps them tighter than anyone. Next time, have you a record-breaking feat?'},
     {spec:{k:'tag', v:'record'}, ask:'Have you a record-breaking feat? Tomorrow we play the best team in the valley.', thanks:'We won, and the whole city sang. Someday a Moreno will wear real shoes, I suppose. A man in a green turban says you and he once raced each other to a market by a river.', gift:true}]},
   art:{name:'Amina Bell', role:'The Artist', from:'an oud player who studied with Ziryab, Córdoba, 830', deck:'A',
    look:{skin:'#9a6644', coat:'#7a3e48', hair:'#2b1d16', hairStyle:'bun', hat:'headwrap', hatColor:'#e7a33e', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'A'}, ask:"Good evening. My teacher added a fifth string to the oud, but my family's tune still has just one note. Have you an artistic moment?", thanks:'Good. One note, played well, can fill a whole courtyard. Next time, something musical?'},
     {spec:{k:'tag', v:'music'}, ask:'Have you a musical moment? I keep playing that one note and waiting for the next.', thanks:"Still one note; it isn't time yet. My grandmother said it came from a lyre, long ago, at a market by a great river. Someday someone will find the second.", gift:true}]},
   exp:{name:'Layla Finch', role:'The Explorer', from:"a copyist on the caliph's map of the world, House of Wisdom, Baghdad, 830", deck:'E',
    look:{skin:'#e0b48f', coat:'#2e4a6b', hair:'#2b1d16', hairStyle:'bun', hat:'veil', acc:'none', prop:'map'},
    steps:[
     {spec:{k:'deck', v:'E'}, ask:'Good day. The caliph wants a map of the whole world, and I copy every coast the travelers bring us. Have you a moment of exploration or trade?', thanks:"Splendid. My grandmother's map, which I'm copying too, has a market drawn at the very middle. Next time, a great voyage?"},
     {spec:{k:'tag', v:'voyage'}, ask:'Have you a great voyage? A sailor from Basra swears he has been to China and back.', thanks:"There. Every Finch copies the last Finch's map, and the market stays at the middle, older than any of us. My grandmother said it marks the place where trading began.", gift:true}]},
   sch:{name:'Ishaq Reed', role:'The Scholar', from:'a translator of Greek books at the House of Wisdom, Baghdad, 850', deck:'I',
    look:{skin:'#c58d63', coat:'#5a4636', hair:'#2b1d16', hairStyle:'short', hat:'turban', hatColor:'#efe6d6', acc:'none', prop:'book'},
    steps:[
     {spec:{k:'deck', v:'I'}, ask:'Peace be upon you. I turn Greek into Arabic all day, and every philosopher I translate asks one more question. Have you a great idea or belief?', thanks:"Thank you. Here is my family's question, older than any of my books: where does a moment go when it's over? Next time, have you a great book?"},
     {spec:{k:'tag', v:'book'}, ask:"Have you a great book? I'd like one I don't have to translate.", thanks:"No answer, again. The question is written in the front of this little book, and every generation copies it in. I suspect you know the answer, and that it's a long story.", gift:true}]}},
  merchant:['Marlowe. Paper, ink and argument: my favorite kind of market. My {o} for any one of yours?',
   "I wrote something down once, on clay. I'd give a great deal to read it again. My {o} for one of yours?",
   'You and I came out of the same doorway, I think. A long way back. My {o} for one of yours?',
   'Two more windows. I can almost smell the river. My {o}, for one of yours?'],
  events:[
   {id:'wisdom', name:'The House of Wisdom', color:'#3f6f8f', desc:'Scholars from the House of Wisdom are out buying paper by the armful. Expect requests from the 800s.', spec:{k:'century', v:800}},
   {id:'debate', name:"Philosophers' debate", color:'#8a5a44', desc:'Two philosophers are arguing in the courtyard, and a crowd has gathered. Expect requests for great ideas and beliefs.', spec:{k:'deck', v:'I'}},
   {id:'stars', name:'Astronomers on the roof', color:'#3f9482', desc:"The caliph's astronomers are measuring the stars from the rooftops tonight. Expect questions about discoveries and inventions.", spec:{k:'deck', v:'S'}},
   {id:'calligraphy', name:"Calligraphers' contest", color:'#9b6bb5', desc:'Calligraphers are showing off their finest hands. Expect requests from the arts.', spec:{k:'deck', v:'A'}},
   {id:'china', name:'Ships from China', color:'#7d8b3a', desc:'Boats up from Basra are unloading porcelain and silk from China. Expect requests about exploration and trade.', spec:{k:'deck', v:'E'}},
   {id:'procession', name:"The caliph's procession", color:'#c0504a', desc:"The caliph's procession is passing on its way to the palace. Expect talk of leaders and revolutions.", spec:{k:'deck', v:'L'}},
   {id:'chess', name:'Chess in the courtyard', color:'#d0902e', desc:'Chess players have taken over every bench in the courtyard. Expect sporting moments and pastimes.', spec:{k:'deck', v:'P'}},
   {id:'envoys', name:'Envoys from Byzantium', color:'#4d7fa3', desc:'Envoys from Byzantium are in town to talk about a truce. Expect requests about war and peace.', spec:{k:'deck', v:'W'}},
   {id:'copies', name:'New copies', color:'#6d4c7d', desc:'The copyists finished a stack of new books overnight. Expect requests for great books.', spec:{k:'tag', v:'book'}},
   {id:'roundcity', name:'The Round City', color:'#a5573a', desc:'Visitors are walking the walls of the Round City. Expect requests for famous buildings.', spec:{k:'tag', v:'building'}},
   MC.FOOD]
};
