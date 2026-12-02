/* Chapter 10 (3000 to 500 BCE): a riverside bazaar on the Euphrates, 560 BCE. Its memory has no keepsake:
   it leads to the finale, the first market at Uruk, and then the shop stays open in every era (endless mode). */
window.MC = window.MC || {};

MC.ERA10 = {ch:10, label:'3000 to 500 BCE', scene:'euphrates', mood:'euphrates', customers:11, eraPacks:true, crateGoal:0, finale:true,
  hats:['none','none','headband','headband','veil','veil','turban','headwrap'], goal:{unit:'century', v:-500, n:3},
  local:{year:-560, jobs:['reed cutter','date grower','boat builder','brewer','potter','weaver','scribe','fisher','baker','bead maker']},
  merchantLook:{hat:'turban', hatColor:'#7a3e48'},
  news:['This is the oldest window: some fragments are nearly 5,000 years old.'],
  archivist:'Hoo. The river. We have come all the way back to the river. My last memory for you sleeps in the 500s BCE, below a great blue gate. Bring me echoes from that century, one a day. Have you one now?',
  memory:{title:'The Blue Gate', date:'Babylon, the 570s BCE', souvenir:'a blue tile with a striding bull, from a potter beneath the gate',
   lines:[
    'Babylon, the 570s BCE. A great gate glazed deep blue, with bulls and dragons striding across its bricks, and a market spilling out on the road beneath it.',
    'Traders from every river and road are calling out their prices. In the shade, a scribe presses tallies into soft clay with the cut end of a reed.',
    'Marlowe is at the next stall, as always. He picks up a cracked old tablet from your counter, and you both go very still: your two marks, side by side. "Older than this gate," he whispers. "There\'s one more. And it\'s the first."'],
   next:'The owl is looking at you very strangely.'},
  arrive:['Hoo. Good morning. Listen: water.',
   "Overnight the street became a riverbank on the Euphrates: reed boats, mud-brick walls, date palms, and far off a tower of stepped terraces. It's 560 BCE, near Babylon, and the bazaar is already loud.",
   'This is the oldest window I have. Bring me three echoes from the 500s BCE, anything from 599 to 500 BCE. After that, I think, there is only one memory left.'],
  regulars:{
   pol:{name:'Belessunu Abernathy', role:'The Politician', from:"a scribe copying the king's laws onto clay, Babylon, 1754 BCE", deck:'L',
    look:{skin:'#c58d63', coat:'#2f5d62', hair:'#2b1d16', hairStyle:'bun', hat:'headband', hatColor:'#e8a93c', acc:'brooch'},
    steps:[
     {spec:{k:'deck', v:'L'}, ask:"The king has had his laws carved on a great stone, and I'm copying them onto clay for the towns. Have you a moment of leadership or revolution?", thanks:'Good. The stone says the strong must not wrong the weak; that is my favorite line. Next time, have you a famous law?'},
     {spec:{k:'tag', v:'law'}, ask:"Have you a famous law? I've copied two hundred and eighty-two of them, and I'd like to read someone else's.", thanks:"Every Abernathy after me will argue about laws; I can feel it in my writing hand. You look as if you've seen a market older than this city. Have you?", gift:true}]},
   sol:{name:'Amani Okafor', role:'The Soldier', from:'a peacemaker between boat crews on the Nile, Napata, 720 BCE', deck:'W',
    look:{skin:'#6e4630', coat:'#efe6d6', hair:'#2b1d16', hairStyle:'short', hat:'none', acc:'scarf', scarf:'#c0504a', prop:'stone'},
    steps:[
     {spec:{k:'deck', v:'W'}, ask:'Two boat crews both want the best landing on the river. Have you something about war or peace?', thanks:'Good. While they argued, I picked this stone out of the river; it is smooth, and it fits my hand. Next time, have you a moment of peace?'},
     {spec:{k:'tag', v:'peace'}, ask:'Have you a moment of peace? I want them to share the landing.', thanks:"They'll share it, one crew at dawn and one at dusk. I think I'll keep this stone; it helped, somehow. My children can have it after me, if they turn out to be the talking kind.", gift:true}]},
   inv:{name:'Sudha Raman', role:'The Inventor', from:'a trader from Meluhha whose ship has docked in Akkad, 2300 BCE', deck:'S',
    look:{skin:'#c58d63', coat:'#c8553d', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'scarf', scarf:'#efe6d6'},
    steps:[
     {spec:{k:'deck', v:'S'}, ask:'Our ships come all the way from Meluhha with carnelian beads and cotton. Have you a discovery or invention? I want to see what your people have made.', thanks:'Good. Back home every house has a drain, you know; I keep squinting at the walls here looking for theirs. Next time, have you a great discovery?'},
     {spec:{k:'tag', v:'discovery'}, ask:'Have you a great discovery? Our weights are all exactly the same size, and nobody here believes me.', thanks:'Wonderful. My grandmother said our family once crossed the mountains with blue stones to the oldest market of all. I think she was telling the truth.', gift:true}]},
   ath:{name:'Lu-Utu Moreno', role:'The Athlete', from:'a runner who carries messages for the king, Ur, 2090 BCE', deck:'P',
    look:{skin:'#c58d63', coat:'#efe6d6', hair:'#2b1d16', hairStyle:'short', hat:'headband', hatColor:'#c0504a', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'P'}, ask:'The king says he ran from Nippur to Ur and back in a single day, and now every runner in the city wants to try. Have you a sporting moment or pastime?', thanks:'Good. I wrap my feet in strips of cloth and run until the sun goes down. Next time, have you a record-breaking feat?'},
     {spec:{k:'tag', v:'record'}, ask:"Have you a record-breaking feat? Tomorrow I try the king's run myself.", thanks:"I made it back before dark! My feet will never forgive me. Someday, I think, people will make something better than cloth to run in.", gift:true}]},
   art:{name:'Tabni Bell', role:'The Artist', from:'a lyre player at the royal court, Ur, 2500 BCE', deck:'A',
    look:{skin:'#9a6644', coat:'#7a3e48', hair:'#2b1d16', hairStyle:'bun', hat:'headband', hatColor:'#e8a93c', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'A'}, ask:"Greetings. I play the great lyre with the golden bull's head, and I'm looking for a note nobody has played before. Have you an artistic moment?", thanks:"Good. I think I'll know the note when I hear it. Next time, something musical?"},
     {spec:{k:'tag', v:'music'}, ask:"Have you a musical moment? I'm sure the note is close.", thanks:"There it is: one note. I'll play it at the market by the river tomorrow, so somebody remembers. I have a feeling my family will be humming it for a very long time.", gift:true}]},
   exp:{name:'Nidinti Finch', role:'The Explorer', from:'a scribe drawing a map of the world on clay, Sippar, 500s BCE', deck:'E',
    look:{skin:'#c58d63', coat:'#2e4a6b', hair:'#2b1d16', hairStyle:'long', hat:'none', acc:'none', prop:'map'},
    steps:[
     {spec:{k:'deck', v:'E'}, ask:'I am drawing the whole world on a clay tablet: the river, the cities, and the bitter sea all around. Have you a moment of exploration or trade?', thanks:'Splendid. Babylon goes at the very middle, of course; everyone says so. Next time, a great voyage?'},
     {spec:{k:'tag', v:'voyage'}, ask:'Have you a great voyage? I need to know what lies beyond the bitter sea.', thanks:'There. I put a little market at the middle, beside Babylon, because my mother said the first one was on this river. Every map I ever make will have it, I think.', gift:true}]},
   sch:{name:'Ahum Reed', role:'The Scholar', from:'a student at the tablet house, Nippur, 1800 BCE', deck:'I',
    look:{skin:'#c58d63', coat:'#c9a15a', hair:'#2b1d16', hairStyle:'short', hat:'none', acc:'none', prop:'tablet'},
    steps:[
     {spec:{k:'deck', v:'I'}, ask:'Greetings. At the tablet house we copy proverbs all day, and the teacher scolds us for every wrong wedge. Have you a great idea or belief?', thanks:"Thank you. I have a question I'm too shy to ask the teacher: when a moment is over, where does it go? Next time, have you a great book?"},
     {spec:{k:'tag', v:'book'}, ask:'Have you a great book? Well, a great tablet. Anything with a lot of writing on it.', thanks:"No answer, of course. I've pressed the question into this little tablet so I won't forget it, and I've a feeling someone will be copying it out for a very long time.", gift:true}]}},
  merchant:['Marlowe. Mud brick, reeds and the river. I know this smell. My {o} for any one of yours?',
   "Upstream from here, I think. Not far. That's where we started. My {o} for one of yours?",
   "When the owl is done with you, there'll be one memory left. I'd like to be there when you see it. My {o} for one of yours?",
   'Whatever happens next, it was good doing business with you. Every time. My {o}, for one of yours?'],
  events:[
   {id:'gate', name:'The blue gate', color:'#2f6f8f', desc:'Everyone is talking about the great blue gate the king has built. Expect requests from the 500s BCE.', spec:{k:'century', v:-500}},
   {id:'decree', name:'A royal decree', color:'#c0504a', desc:'A herald is reading a royal decree by the river gate. Expect talk of leaders and revolutions.', spec:{k:'deck', v:'L'}},
   {id:'stars', name:'Star watchers', color:'#3f9482', desc:'Astronomers are recording the night sky from the temple tower. Expect questions about discoveries and inventions.', spec:{k:'deck', v:'S'}},
   {id:'lyres', name:'Harps and lyres', color:'#9b6bb5', desc:'Musicians are playing harps and lyres in the courtyard. Expect requests from the arts.', spec:{k:'deck', v:'A'}},
   {id:'gulf', name:'Boats from the Gulf', color:'#7d8b3a', desc:'Boats are in from the Gulf with copper and pearls. Expect requests about exploration and trade.', spec:{k:'deck', v:'E'}},
   {id:'gilgamesh', name:'The tale of Gilgamesh', color:'#8a5a44', desc:'A storyteller is reciting the tale of Gilgamesh to a rapt crowd. Expect requests for great ideas and beliefs.', spec:{k:'deck', v:'I'}},
   {id:'wrestling', name:'Wrestling on the bank', color:'#d0902e', desc:'Wrestlers are grappling on the riverbank while the crowd cheers. Expect sporting moments and pastimes.', spec:{k:'deck', v:'P'}},
   {id:'envoys', name:'Envoys at the gate', color:'#4d7fa3', desc:'Envoys have come to make peace with the king. Expect requests about war and peace.', spec:{k:'deck', v:'W'}},
   {id:'lawstone', name:'The law stone', color:'#6d4c7d', desc:'Scribes are copying the old laws from a great stone. Expect requests for famous laws.', spec:{k:'tag', v:'law'}},
   {id:'feats', name:'Feats of strength', color:'#b35aa0', desc:'Strong folk are lifting stones and racing along the bank. Expect requests for record-breaking feats.', spec:{k:'tag', v:'record'}},
   MC.FOOD],
  /* The first market: the last memory, after the owl's three echoes. */
  finaleMemory:{title:'The First Market', date:'Uruk, around 3200 BCE',
   lines:[
    'Uruk, on the Euphrates, around 3200 BCE. Mud-brick walls, reed boats on the river, a white temple high on its terrace, and the first market there ever was: a few stalls, and people trading what they have for what they need.',
    'Your first customer has walked for months from the mountains far to the east, carrying blue stones in a leather bag. Lapis lazuli. He squints at your stall, the same squint every Raman will have. "What do you sell?" he asks. You don\'t know yet.',
    'The trader at the next stall has made the same bargain as you, this same day: your own histories, every year of them, in exchange for a shop that will always be open to people who have lost something. He shakes your hand. "Marlowe," he says, trying out the name.',
    'A scribe presses the bargain into a clay tablet: two marks, an hourglass and his, and a tally of hours. It is the first ledger there ever was, and it is yours.']}
};

/* Endless mode: once the finale is seen, the window cycles through every street, and the regulars drop in with short asks. */
MC.ENDLESS = {
  pol:{spec:{k:'deck', v:'L'}, ask:'Back again, and arguing as usual. Have you a moment of leadership or revolution?', thanks:'Splendid. Someone in this family will be quoting it by supper.'},
  sol:{spec:{k:'deck', v:'W'}, ask:'Somebody, somewhere, needs talking down. Have you something about war or peace?', thanks:'Good. The stone and I thank you.'},
  inv:{spec:{k:'deck', v:'S'}, ask:"I'm squinting at something new again. Have you a discovery or invention?", thanks:'Wonderful. Into the notebook it goes.'},
  ath:{spec:{k:'deck', v:'P'}, ask:"I'm just warming up. Have you a sporting moment or pastime?", thanks:'Perfect. Off I run!'},
  art:{spec:{k:'deck', v:'A'}, ask:'The tune wants one more note. Have you an artistic moment?', thanks:"That's it. Listen."},
  exp:{spec:{k:'deck', v:'E'}, ask:"There's still a blank corner on the map. Have you a moment of exploration or trade?", thanks:'One less blank. Thank you, old friend.'},
  sch:{spec:{k:'deck', v:'I'}, ask:"Still asking the same question. Have you a great idea or belief?", thanks:'No answer yet. But I think you know it.'}};
MC.ENDLESS_MERCHANT = {
  bought:['Marlowe. I remember everything now: a house by the river, my mother\'s bread. I still like the trade, though. My {o} for one of yours?',
   'Funny, having a past again. It makes the present taste better. My {o} for one of yours?'],
  kept:['Marlowe. Same as always, then, you and I. My {o} for any one of yours?',
   'Still open, still trading. I wouldn\'t have it any other way. My {o} for one of yours?',
   'Somebody lost something today, I expect. Good thing we\'re here. My {o}, for one of yours?']};
