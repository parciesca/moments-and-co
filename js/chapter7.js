/* Chapter 7 (1000 to 1450): a caravanserai on the Silk Road, 1272. New: requests with three properties; the Wax Seal. */
window.MC = window.MC || {};

MC.ERA7 = {ch:7, label:'1000 to 1450', scene:'caravanserai', mood:'caravanserai', customers:11, eraPacks:true, crateGoal:1, threeProps:true,
  hats:['turban','turban','felt','felt','headwrap','headwrap','none','veil'], goal:{decade:1270, n:3},
  local:{year:1272, jobs:['camel driver','carpet weaver','felt maker','spice seller','water carrier','silk dyer','baker','potter','saddle maker','money changer']},
  merchantLook:{hat:'turban', hatColor:'#2a1c24'},
  news:['Some shoppers now ask for three things at once, like a great voyage, from Asia, from the 1270s.'],
  archivist:'Hoo. Camels. I did not expect camels. Your next memory sleeps in the 1270s, on a road that runs from Venice to the far edge of the world. Bring me echoes from that decade, one a day. Have you one now?',
  memory:{title:'The Caravanserai', date:'1272', souvenir:'a caravan bell', perk:'seal', perkName:'The Wax Seal', perkShort:'Keep one ware back from browsers',
   perkText:"Reserve. During the shop day, tap a ware and press the seal: browsers will leave it alone, so it's still there when the right customer comes.",
   lines:[
    'Persia, 1272. A square courtyard of mud brick and blue tile, camels kneeling in the dust, and travelers from a dozen lands unloading silk, carpets and spices.',
    'By the well sits a Venetian boy of about seventeen with his father and uncle, asking everyone about the road east. He writes nothing down. He says he will remember it all.',
    'You seal a bill of sale with red wax and your own mark: a little hourglass. At the next stall Marlowe seals his with the very same mark. "I\'ve never known what it means," he says. "Only that we chose it together, a long way down this road."'],
   next:"Whenever you're ready, your window will open onto 500 to 1000."},
  arrive:['Hoo. Good morning. Shake the sand out of your shoes.',
   "Overnight the street became a caravanserai on the Silk Road: mud-brick walls, a gateway framed in blue tile, poplars, and mountains far off. It's 1272, somewhere in Persia, and someone is always arriving.",
   'Your memories keep running backward, and now they jump by centuries: 1684, 1492, and older still. Bring me three echoes from the 1270s.'],
  regulars:{
   pol:{name:'Matilda Abernathy', role:'The Politician', from:'a widow who has walked to Runnymede to hear the charter, 1215', deck:'L',
    look:{skin:'#f3d2b3', coat:'#6d4c7d', hair:'#8a5a2b', hairStyle:'bun', hat:'veil', acc:'brooch'},
    steps:[
     {spec:{k:'deck', v:'L'}, ask:'The barons have made the king seal a charter, and I want to know if it says anything for widows. Have you a moment of leadership or revolution?', thanks:"It does! No widow may be forced to marry again. I'll make sure my daughters hear it. Next time, have you a famous law?"},
     {spec:{k:'tag', v:'law'}, ask:"Have you a famous law? I've a mind to learn them all, and then argue.", thanks:'Every Abernathy after me will argue with somebody important; I am quite sure of it. An old pilgrim told me that you and the man in the turban struck a bargain at the very first market. What did you trade?', gift:true}]},
   sol:{name:'Obiageli Okafor', role:'The Soldier', from:'a peacemaker between fishing villages on the Niger, in the Mali Empire, 1330s', deck:'W',
    look:{skin:'#6e4630', coat:'#3d6b4f', hair:'#2b1d16', hairStyle:'bun', hat:'headwrap', hatColor:'#e8a93c', acc:'none', prop:'stone'},
    steps:[
     {spec:{k:'deck', v:'W'}, ask:'Two fishing villages both claim the same stretch of the river. Have you something about war or peace?', thanks:'Good. I hold this river stone while they shout; my grandmother had it from her grandmother, and nobody remembers who picked it up first. Next time, have you a moment of peace?'},
     {spec:{k:'tag', v:'peace'}, ask:'Have you a moment of peace? Tomorrow both villages fish side by side, or not at all.', thanks:'Side by side. The stone goes to whichever of my children is the most patient. My grandmother said you were here when that stone was first picked up; strange woman, my grandmother.', gift:true}]},
   inv:{name:'Arul Raman', role:'The Inventor', from:'a bronze caster for the great temple, Thanjavur, 1010', deck:'S',
    look:{skin:'#c58d63', coat:'#d9a441', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'S'}, ask:'Vanakkam. I cast bronze for the temple: a wax figure wrapped in clay, then fire, then metal. Have you a discovery or invention?', thanks:'Good. I squint at every wax model until my eyes ache; someday someone in my family will have better eyes than mine. Next time, have you a great discovery?'},
     {spec:{k:'tag', v:'discovery'}, ask:'Have you a great discovery? The figure of the dancing god must be perfect.', thanks:'Perfect, or near enough. A merchant from the coast swears your shop was old when this temple was young. I believe him.', gift:true}]},
   ath:{name:'Amaru Moreno', role:'The Athlete', from:'a chasqui runner on the royal road near Cusco, 1440s', deck:'P',
    look:{skin:'#c58d63', coat:'#c0504a', hair:'#2b1d16', hairStyle:'short', hat:'headband', hatColor:'#e7a33e', acc:'scarf', scarf:'#2f6f8f'},
    steps:[
     {spec:{k:'deck', v:'P'}, ask:'I am a chasqui: I run my stretch of the road and pass the message on, shouting it before I arrive. Have you a sporting moment or pastime?', thanks:'Good. These sandals are woven fiber, and I make a new pair every month. Next time, have you a record-breaking feat?'},
     {spec:{k:'tag', v:'record'}, ask:'Have you a record-breaking feat? They say we can carry fresh fish from the sea to the mountains in two days.', thanks:'Two days, and the fish still fresh! Someday a Moreno will run for nothing but the joy of it. A man in a dark turban says you two shook on something before there were any roads.', gift:true}]},
   art:{name:'Nani Bell', role:'The Artist', from:'a jeli who sings of Sundiata, Niani, 1255', deck:'A',
    look:{skin:'#6e4630', coat:'#2f5d62', hair:'#2b1d16', hairStyle:'bun', hat:'headwrap', hatColor:'#c0504a', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'A'}, ask:'Greetings. I sing the story of Sundiata, who founded this empire, and my family keeps a tune of just one note. Have you an artistic moment?', thanks:'Good. One note can carry a whole story, if you sing it right. Next time, something musical?'},
     {spec:{k:'tag', v:'music'}, ask:'Have you a musical moment? I think the note wants company.', thanks:'Two notes! My children will laugh, then sing it all day. My teacher says that first note is older than any empire, and that someone gave it to us at a market by a river.', gift:true}]},
   exp:{name:'Elena Finch', role:'The Explorer', from:"an apprentice in a chartmaker's workshop, Palma, Majorca, 1375", deck:'E',
    look:{skin:'#e0b48f', coat:'#2e4a6b', hair:'#c9a15a', hairStyle:'bun', hat:'veil', acc:'none', prop:'map'},
    steps:[
     {spec:{k:'deck', v:'E'}, ask:"Good day. My master is drawing the whole known world for a king, with Marco Polo's book for the far east. Have you a moment of exploration or trade?", thanks:"Splendid. On my own map I've copied an old market at the middle, because my mother's map had one. Next time, a great voyage?"},
     {spec:{k:'tag', v:'voyage'}, ask:"Have you a great voyage? Marco Polo's is the best, but I'll take any.", thanks:"There. My mother's mother drew that market, or her mother did; nobody knows. You're smiling. Do you know?", gift:true}]},
   sch:{name:'Yusuf Reed', role:'The Scholar', from:'a reader of Arabic books for a Latin translator, Toledo, 1160', deck:'I',
    look:{skin:'#c58d63', coat:'#5a4636', hair:'#2b1d16', hairStyle:'short', hat:'turban', hatColor:'#efe6d6', acc:'none', prop:'book'},
    steps:[
     {spec:{k:'deck', v:'I'}, ask:'Peace to you. I read the Arabic aloud in Castilian, and my partner writes it down in Latin. Have you a great idea or belief?', thanks:'Thank you. Here is the question every book circles and never lands on: where does a moment go when it is over? Next time, have you a great book?'},
     {spec:{k:'tag', v:'book'}, ask:"Have you a great book? We've hundreds to finish, and I'd like one just for me.", thanks:"No answer here either. My father wrote the question in the front of this little book in Arabic, and I've written it beneath in Castilian. One day someone will write it in a language I can't imagine.", gift:true}]}},
  merchant:['Marlowe. Every road in the world seems to pass through this courtyard. My {o} for any one of yours?',
   "I sealed a bargain once with a mark I still can't read. So did you. My {o} for one of yours?",
   'The older the street, the more I remember. Mud brick. A river. A scribe with clay on his hands. My {o} for one of yours?',
   "Three more windows, I think, and we'll be home. Whatever home was. My {o}, for one of yours?"],
  events:[
   {id:'venetians', name:'Travelers from Venice', color:'#3f6f8f', desc:'Three Venetians have stopped here on their way east, and everyone wants news. Expect requests from the 1270s.', spec:{k:'decade', v:1270}},
   {id:'caravan', name:'A caravan arrives', color:'#7d8b3a', desc:'A caravan of two hundred camels is unloading in the courtyard. Expect requests about exploration and trade.', spec:{k:'deck', v:'E'}},
   {id:'carpets', name:'Carpet weavers', color:'#9b6bb5', desc:'The carpet weavers have spread their best work across the courtyard. Expect requests from the arts.', spec:{k:'deck', v:'A'}},
   {id:'maragheh', name:'An astronomer from Maragheh', color:'#3f9482', desc:'An astronomer from the great observatory at Maragheh is staying the night. Expect questions about discoveries and inventions.', spec:{k:'deck', v:'S'}},
   {id:'stories', name:"Storytellers' night", color:'#8a5a44', desc:'Storytellers and poets are taking turns by the fire. Expect requests for great ideas and beliefs.', spec:{k:'deck', v:'I'}},
   {id:'envoy', name:'An envoy passes through', color:'#c0504a', desc:"An envoy from the Khan's court is changing horses here. Expect talk of leaders and revolutions.", spec:{k:'deck', v:'L'}},
   {id:'polo', name:'A polo match', color:'#d0902e', desc:'Riders are playing polo on the field outside the walls. Expect sporting moments and pastimes.', spec:{k:'deck', v:'P'}},
   {id:'guards', name:'Caravan guards', color:'#4d7fa3', desc:'The caravan guards are trading stories of old battles by the gate. Expect requests about war and peace.', spec:{k:'deck', v:'W'}},
   {id:'market', name:'Market day', color:'#a5573a', desc:'Silk, salt, paper and spices change hands all day long. Expect requests about trade.', spec:{k:'tag', v:'trade'}},
   {id:'pilgrims', name:'Pilgrims and wanderers', color:'#2f5d62', desc:'Pilgrims and wanderers from every direction fill the rooms. Expect requests for great voyages.', spec:{k:'tag', v:'voyage'}},
   MC.FOOD]
};
