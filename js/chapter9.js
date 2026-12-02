/* Chapter 9 (500 BCE to 500 CE): a Roman forum, 150 BCE. New: years before the common era; the Bronze Coin. */
window.MC = window.MC || {};

MC.ERA9 = {ch:9, label:'500 BCE to 500 CE', scene:'forum', mood:'forum', customers:11, eraPacks:true, crateGoal:0,
  hats:['none','none','none','veil','veil','petasos','wreath','felt'], goal:{unit:'century', v:-200, n:3},
  local:{year:-150, jobs:['baker','fuller','scribe','potter','oil seller','sandal maker','mosaic maker','fishmonger','lamp maker','wine seller']},
  merchantLook:{hat:'petasos', hatColor:'#8c6a2f'},
  news:['Years before the common era show as BCE, and they count down: 300 BCE is older than 200 BCE.'],
  archivist:'Hoo. Marble, and everyone in sandals. Your next memory sleeps in the 200s BCE, across the sea from here. Bring me echoes from that century, one a day. Have you one now?',
  memory:{title:'The Lighthouse', date:'Alexandria, around 240 BCE', souvenir:'a model of the great lighthouse', perk:'bronze', perkName:'The Bronze Coin', perkShort:'Once a day, one sale pays double',
   perkText:'Haggle. Once a day, flip the coin before a sale, and that customer pays double.',
   lines:[
    'Alexandria, around 240 BCE. A harbor crowded with ships from every shore of the sea, and above it a lighthouse taller than anything you have ever seen.',
    'Scholars from the great library come down to the quay to meet every ship, hoping for books to copy. A thin man is measuring the shadow of a stick and muttering about the size of the Earth.',
    'You give a customer a bronze coin in change, and notice a tiny hourglass stamped on its back. Marlowe picks up its twin from his own counter. "Same mark as the wax," he says. "Older than coins, that mark. Older than this city. I\'m starting to remember the river."'],
   next:"Whenever you're ready, your window will open onto 3000 to 500 BCE."},
  arrive:['Hoo. Good morning. Mind the steps.',
   "Overnight the street became a forum: temples with tall columns, a speakers' platform, statues and umbrella pines. It's 150 BCE in Rome. The years count down as we go back now, so 200 BCE is older than 150 BCE.",
   'Bring me three echoes from the 200s BCE: anything from 299 to 200 BCE.'],
  regulars:{
   pol:{name:'Demetrios Abernathy', role:'The Politician', from:'a potter who speaks in the assembly, Athens, 431 BCE', deck:'L',
    look:{skin:'#e0b48f', coat:'#efe6d6', hair:'#3a2a3a', hairStyle:'short', hat:'none', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'L'}, ask:"Every citizen may speak in the assembly, even a potter; not my sister, though, which I think is wrong. Have you a moment of leadership or revolution?", thanks:"Good. Pericles spoke today, and I'll admit he was better than me. Next time, have you a famous speech?"},
     {spec:{k:'tag', v:'speech'}, ask:"Have you a famous speech? I'm speaking tomorrow, and my knees are already shaking.", thanks:'I spoke, and nobody threw anything. Someday an Abernathy will speak for everyone, my sister included. An old sailor told me you and the man in the traveler\'s hat made a bargain before there were any cities. Is that so?', gift:true}]},
   sol:{name:'Nneka Okafor', role:'The Soldier', from:'a peacemaker between farming villages in the land of the Nok, 300s BCE', deck:'W',
    look:{skin:'#6e4630', coat:'#c98f5c', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'scarf', scarf:'#3d6b4f', prop:'stone'},
    steps:[
     {spec:{k:'deck', v:'W'}, ask:'Our village and the next both want the iron smith to work for them alone. Have you something about war or peace?', thanks:"Good. I hold this river stone while they argue; it was old when my grandmother's grandmother found it. Next time, have you a moment of peace?"},
     {spec:{k:'tag', v:'peace'}, ask:'Have you a moment of peace? The smith has agreed to listen, if they will.', thanks:'The smith will work for both villages, a moon each. The potters are making a clay figure of me holding this stone, looking very serious. My grandmother says the stone came from a river far to the east.', gift:true}]},
   inv:{name:'Meena Raman', role:'The Inventor', from:'a maker of glass beads for the Roman ships, Arikamedu, 50 CE', deck:'S',
    look:{skin:'#c58d63', coat:'#c8553d', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'S'}, ask:'Vanakkam. Ships from Rome come every summer for our pepper and beads, and I want to know how their glass is made. Have you a discovery or invention?', thanks:'Good. I squint at every bead against the sun; one day my family will have lenses for this. Next time, have you a clever invention?'},
     {spec:{k:'tag', v:'invention'}, ask:'Have you a clever invention? A Roman sailor showed me a glass cup so clear I could see my hand through it.', thanks:'I will try it in the furnace tonight. My grandmother says traders like you have been coming to our coast forever. "Forever is a long time," I told her. She said, "Exactly."', gift:true}]},
   ath:{name:'Kallisto Moreno', role:'The Athlete', from:"a runner in the women's races at Olympia, 300s BCE", deck:'P',
    look:{skin:'#e0b48f', coat:'#f2ebe0', hair:'#5a3a22', hairStyle:'pony', hat:'none', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'P'}, ask:'Every four years the girls of Elis run at Olympia too, in the races for Hera. Have you a sporting moment or pastime?', thanks:'Good. We run barefoot on the same track as the men, only a little shorter. Next time, have you an Olympic moment?'},
     {spec:{k:'tag', v:'olympics'}, ask:"Have you an Olympic moment? I want to know how the men's games began.", thanks:'I won an olive crown! Someday a Moreno will race in something besides bare feet, I am sure of it. A traveler in a wide hat says you two have been trading since before there were any games.', gift:true}]},
   art:{name:'Tertia Bell', role:'The Artist', from:'a lyre player for the new amphitheater, Rome, 80 CE', deck:'A',
    look:{skin:'#9a6644', coat:'#6d4c7d', hair:'#2b1d16', hairStyle:'bun', hat:'veil', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'A'}, ask:'Good evening. I play for the crowds at the new amphitheater, and my family keeps a tune of one single note. Have you an artistic moment?', thanks:'Good. The whole arena goes quiet when I play that note, you know. Next time, something musical?'},
     {spec:{k:'tag', v:'music'}, ask:'Have you a musical moment? Fifty thousand people, and not one of them has heard a second note.', thanks:'Still one note. My mother says it came from a lyre older than Rome, played beside a river in the east. I will keep it safe.', gift:true}]},
   exp:{name:'Thea Finch', role:'The Explorer', from:'a student of Eratosthenes, Alexandria, 230 BCE', deck:'E',
    look:{skin:'#e0b48f', coat:'#2f5d62', hair:'#c9a15a', hairStyle:'bun', hat:'none', acc:'none', prop:'map'},
    steps:[
     {spec:{k:'deck', v:'E'}, ask:'Good day. My teacher measured the whole Earth with a stick and a shadow, and now he wants a map with lines across it. Have you a moment of exploration or trade?', thanks:"Splendid. On my own map I've copied the oldest thing my family owns: a market drawn at the very middle. Next time, a great voyage?"},
     {spec:{k:'tag', v:'voyage'}, ask:'Have you a great voyage? I need a coast that nobody in the library has drawn yet.', thanks:'There. My teacher says the market at the middle of our family map looks Babylonian. Older than that, I think. Much older.', gift:true}]},
   sch:{name:'Nikandros Reed', role:'The Scholar', from:'a copyist at the great library, Alexandria, 240 BCE', deck:'I',
    look:{skin:'#e0b48f', coat:'#efe6d6', hair:'#3a2a3a', hairStyle:'short', hat:'none', acc:'none', prop:'scroll'},
    steps:[
     {spec:{k:'deck', v:'I'}, ask:"Greetings. The library copies every book that comes off every ship in the harbor, and I'm one of the copyists. Have you a great idea or belief?", thanks:"Thank you. My family has a question the whole library can't answer: where does a moment go when it's over? Next time, have you a great book?"},
     {spec:{k:'tag', v:'book'}, ask:"Have you a great book? Something we don't have yet, if such a thing exists.", thanks:"Still no answer. My mother wrote the question at the start of this scroll, and long before her someone pressed it into clay. I'm beginning to think the answer is somewhere I can't go.", gift:true}]}},
  merchant:["Marlowe. Every road leads here, they say. I've walked most of them. My {o} for any one of yours?",
   'A scribe pressed our bargain into clay, you know. I can see his hands, if not his face. My {o} for one of yours?',
   'I remember the smell of that river now: reeds, mud, and bread baking somewhere. My {o} for one of yours?',
   'One more window, then the last. Will you be glad to know, do you think? My {o}, for one of yours?'],
  events:[
   {id:'plautus', name:'Plays by Plautus', color:'#3f6f8f', desc:'A troupe is putting on the old comedies of Plautus, written in the 200s BCE. Expect requests from the 200s BCE.', spec:{k:'century', v:-200}},
   {id:'senate', name:'The Senate meets', color:'#c0504a', desc:'Senators in white togas are filing into the senate house. Expect talk of leaders and revolutions.', spec:{k:'deck', v:'L'}},
   {id:'athenians', name:'Philosophers from Athens', color:'#8a5a44', desc:"Philosophers from Athens are lecturing in the forum, and Rome can't decide whether to be shocked. Expect requests for great ideas and beliefs.", spec:{k:'deck', v:'I'}},
   {id:'aqueduct', name:'A new aqueduct', color:'#3f9482', desc:'Engineers are planning a new aqueduct to bring water down from the hills. Expect questions about discoveries and inventions.', spec:{k:'deck', v:'S'}},
   {id:'sculptors', name:'Sculptors from Greece', color:'#9b6bb5', desc:'Greek sculptors have opened a workshop beside the forum. Expect requests from the arts.', spec:{k:'deck', v:'A'}},
   {id:'circus', name:'Races at the Circus', color:'#d0902e', desc:'The chariot races at the Circus Maximus have the whole city shouting. Expect sporting moments and pastimes.', spec:{k:'deck', v:'P'}},
   {id:'ostia', name:'Ships at Ostia', color:'#7d8b3a', desc:'Grain ships are in at Ostia, and their sailors have come up the river. Expect requests about exploration and trade.', spec:{k:'deck', v:'E'}},
   {id:'legions', name:'Soldiers home', color:'#4d7fa3', desc:'A legion is home from abroad, and the forum is full of their stories. Expect requests about war and peace.', spec:{k:'deck', v:'W'}},
   {id:'temple', name:'A new temple', color:'#a5573a', desc:'Builders are raising the columns of a new temple. Expect requests for famous buildings.', spec:{k:'tag', v:'building'}},
   {id:'games', name:'Games day', color:'#b35aa0', desc:'Athletes are competing at the public games. Expect requests for record-breaking feats.', spec:{k:'tag', v:'record'}},
   MC.FOOD]
};
