/* Chapter 4 (1750 to 1815): a printers' row in the Age of Revolutions, 1789. */
window.MC = window.MC || {};
MC.HABITS.art = 'drum';
MC.HABITS.exp = 'map';

MC.ERA4 = {ch:4, label:'1750 to 1815', scene:'printers', mood:'printers-row', customers:11, eraPacks:true,
  hats:['tricorne','tricorne','mobcap','mobcap','bonnet','none','cap','sunhat'], goal:{decade:1780, n:3},
  local:{year:1789, jobs:["printer's apprentice",'pamphleteer','wigmaker','chimney sweep','bookseller','baker','coach driver','tailor','lamplighter','fishmonger']},
  merchantLook:{hat:'tricorne', hatColor:'#2a1c24'},
  archivist:'Hoo. The ink is barely dry on this street. Your next memory sleeps in the 1780s, and I suspect someone you know is in it. Bring me echoes from that decade, one a day. Have you one now?',
  memory:{title:'The Quill', date:'November 21, 1783', souvenir:'a little painted balloon', perk:'quill', perkName:'The Quill', perkText:'Once a day, while preparing your wares, choose one fragment from your shelves to put on the stall instead of drawing it.',
   lines:[
    'Paris, November 1783. In a crowded château garden, a great painted balloon strains at its ropes above a crackling fire.',
    'You stand at a little stall at the edge of the crowd, a quill in your hand, writing a sale into your ledger. At the next stall, a man in a tricorne hat is doing exactly the same.',
    "The ropes fall away, and two men rise over the rooftops of Paris. The man at the next stall tips his hat to you. \"Same as always,\" he says. You know that face. Marlowe. Even then."],
   next:"Whenever you're ready, your window will open onto 1600 to 1750."},
  arrive:['Hoo. Good morning. Mind the ink.',
   "Overnight the street turned to cobbles and printing presses: pamphlets pasted on every wall, lanterns on iron brackets, and a balloon drifting over the rooftops. It's 1789 out there, and everyone is arguing about something.",
   'Your memories keep running backward: 1969, 1927, 1851. The next one is older still. Bring me three echoes from the 1780s.'],
  regulars:{
   pol:{name:'Mercy Abernathy', role:'The Politician', from:"a printer's widow running the press, Philadelphia, 1787", deck:'L',
    look:{skin:'#f3d2b3', coat:'#6d2f3a', hair:'#8a5a2b', hairStyle:'bun', hat:'mobcap', hatColor:'#f7efe2', acc:'brooch'},
    steps:[
     {spec:{k:'deck', v:'L'}, ask:"The convention is meeting down the street, and I'm printing every word I can get my hands on. Have you a moment of leadership or revolution?", thanks:"Splendid. It goes to press tonight. My daughter says I argue with the whole city on paper. Next time, have you a nation's independence?"},
     {spec:{k:'tag', v:'independence'}, ask:"Have you a nation's independence? I'm setting a whole page of them.", thanks:'There. Someone in this family will always be arguing with somebody. Odd thing: an old woman once told me that shopkeepers like you paid for their counters with something dear. Did you?', gift:true}]},
   sol:{name:'Nkem Okafor', role:'The Soldier', from:'a go-between for the river towns on the Niger, 1795', deck:'W',
    look:{skin:'#6e4630', coat:'#a5573a', hair:'#2b1d16', hairStyle:'bun', hat:'none', acc:'scarf', scarf:'#e8a93c', prop:'stone'},
    steps:[
     {spec:{k:'deck', v:'W'}, ask:'The river towns are quarrelling again, and both sides want me to speak for them. Have you something about war or peace?', thanks:'Good. When I argue, I rub this river stone. My mother did the same. Next time, have you a treaty?'},
     {spec:{k:'tag', v:'treaty'}, ask:'Have you a treaty? The towns want it in writing, and none of us can agree on the words.', thanks:'They shook hands. One day someone in this family will carry a brass token for this work, I think. My grandmother said there is a shop for people who gave away what mattered most. Is this it?', gift:true}]},
   inv:{name:'Govind Raman', role:'The Inventor', from:"a lens grinder for a stargazer, Madras, 1792", deck:'S',
    look:{skin:'#c58d63', coat:'#e3cfa9', hair:'#2b1d16', hairStyle:'short', hat:'none', acc:'glasses'},
    steps:[
     {spec:{k:'deck', v:'S'}, ask:'Namaskaram. The man I work for wants better lenses for his telescope, and I want to know what the stars are. Have you a discovery or invention?', thanks:'My wife will pretend not to care, and then ask a hundred questions. Next time, have you a great discovery?'},
     {spec:{k:'tag', v:'discovery'}, ask:'Have you a great discovery? I want to show my wife the sky is bigger than we thought.', thanks:"She'll want to write all this down someday. Not me, I keep it in my head. A sailor told me every trader pays for their stall. What did you pay for yours?", gift:true}]},
   ath:{name:'Inés Moreno', role:'The Athlete', from:'a runner carrying letters between the missions, Alta California, 1791', deck:'P',
    look:{skin:'#e0b48f', coat:'#8c6a2f', hair:'#2b1d16', hairStyle:'pony', hat:'none', acc:'scarf', scarf:'#c0504a'},
    steps:[
     {spec:{k:'deck', v:'P'}, ask:'¡Buenos días! I carry letters between the missions on foot, and I race the horses for fun. Have you a sporting moment or pastime?', thanks:'Gracias. Barefoot, by the way. Shoes are for people who walk. Next time, have you a record-breaking feat? The padre says nobody can outrun his horse.'},
     {spec:{k:'tag', v:'record'}, ask:"Have you a record-breaking feat? I'm racing the padre's horse on Sunday.", thanks:"I won by a nose. Someday a Moreno will run in real shoes. A gentleman in a fine hat says you two go back a long way. Further than this street.", gift:true}]},
   art:{name:'Lucy Bell', role:'The Artist', from:'a fiddler for the dancing assemblies, Philadelphia, 1793', deck:'A',
    look:{skin:'#9a6644', coat:'#2f5d62', hair:'#2b1d16', hairStyle:'bun', hat:'mobcap', hatColor:'#f7efe2', acc:'none'},
    steps:[
     {spec:{k:'deck', v:'A'}, ask:"Evening. I fiddle for the dances, and I've got four notes I can't get out of my head. Have you an artistic moment?", thanks:"Four notes and a fifth. Better. I'll hum it to my children, and somebody can finish it. Next time, something musical?"},
     {spec:{k:'tag', v:'music'}, ask:'Have you a musical moment? Those notes are still going round.', thanks:'Five notes. That will do for one lifetime. My mother said music is the only thing you can sell and still keep. Like your echoes. I wonder what you sold to keep this place.', gift:true}]},
   exp:{name:'Thomas Finch', role:'The Explorer', from:"a chart maker's apprentice, London, 1788", deck:'E',
    look:{skin:'#f3d2b3', coat:'#2e4a6b', hair:'#c9a15a', hairStyle:'short', hat:'tricorne', hatColor:'#2a1c24', acc:'none', prop:'map'},
    steps:[
     {spec:{k:'deck', v:'E'}, ask:'Good day. My master says I may start a map of my own, so long as I do it in my own time. Have you a moment of exploration or trade?', thanks:"Splendid. A blank sheet and one coastline. That's how every map starts. Next time, a great voyage?"},
     {spec:{k:'tag', v:'voyage'}, ask:"Have you a great voyage? I've a whole ocean of blank paper.", thanks:"There. My first coastline. I suppose my children will have to keep it up to date. Strange thing: the oldest charts always have a market drawn at the very middle. No one knows where it is.", gift:true}]}},
  merchant:["Marlowe. You know the routine by now, even if you don't know why. My {o} for any one of yours?",
   'Tricornes. They never suited either of us. My {o} for one of yours?',
   'We shook on something once, you and I, a very long time ago. I only remember the handshake. My {o} for one of yours?',
   'Funny thing about our trade. We sell everyone else their past. My {o}, for one of yours?'],
  events:[
   {id:'balloon', name:'Balloon mania', color:'#3f6f8f', desc:'Everyone is talking about the balloons over Paris. Expect requests from the 1780s.', spec:{k:'decade', v:1780}},
   {id:'pamphlets', name:'Pamphlet day', color:'#c0504a', desc:'The print shops ran all night. Expect talk of leaders and revolutions.', spec:{k:'deck', v:'L'}},
   {id:'opera', name:'Opera night', color:'#9b6bb5', desc:'A new opera opens tonight. Expect requests from the arts.', spec:{k:'deck', v:'A'}},
   {id:'harbor', name:'Ships in harbor', color:'#7d8b3a', desc:'Tall ships are unloading at the docks. Expect requests about exploration and trade.', spec:{k:'deck', v:'E'}},
   {id:'sparks', name:'Electricity show', color:'#3f9482', desc:'A traveling lecturer is making sparks fly in the square. Expect questions about discoveries and inventions.', spec:{k:'deck', v:'S'}},
   {id:'green', name:'Fair on the green', color:'#d0902e', desc:'Races, wrestling and a puppet show on the green. Expect sporting moments and pastimes.', spec:{k:'deck', v:'P'}},
   {id:'liberty', name:'Liberty tree', color:'#a0333b', desc:'A crowd is gathering under the liberty tree. Expect requests for a revolution.', spec:{k:'tag', v:'revolution'}},
   {id:'envoys', name:'Envoys in town', color:'#4d7fa3', desc:'Envoys fill the coffee houses, talking terms. Expect requests for moments of peace.', spec:{k:'tag', v:'peace'}},
   {id:'pacific', name:'Back from the Pacific', color:'#2f5d62', desc:'A ship is back from the Pacific with tall tales. Expect requests for great voyages.', spec:{k:'tag', v:'voyage'}},
   MC.FOOD]
};
