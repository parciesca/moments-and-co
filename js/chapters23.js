/* Chapters 2 (1900 to 1945) and 3 (1815 to 1900), carried over from the 3-chapter prototype. */
window.MC = window.MC || {};
MC.ERA2 = {
 "ch": 2,
 "label": "1900 to 1945",
 "scene": "jazz",
 "mood": "jazz-age",
 "customers": 9,
 "hats": [
  "none",
  "cloche",
  "cloche",
  "fedora",
  "fedora",
  "boater",
  "cap",
  "bowler"
 ],
 "goal": {
  "decade": 1920,
  "n": 3
 },
 "local": {
  "year": 1927,
  "jobs": [
   "newspaper seller",
   "dance-hall regular",
   "jazz trumpeter",
   "telephone operator",
   "soda jerk",
   "streetcar conductor",
   "dressmaker",
   "bricklayer",
   "typist",
   "barber"
  ]
 },
 "archivist": "Hoo. Your next memory is older. It sleeps in the 1920s, right outside that window. Bring me echoes from that decade, one a day. Have you one now?",
 "memory": {
  "title": "The Lights at Le Bourget",
  "souvenir": "a little silver plane",
  "date": "May 21, 1927",
  "perk": "watch",
  "perkName": "Pocket Watch",
  "perkText": "Once a day, during the shop day, redraw one unsold ware. Tap a ware, then wind the watch.",
  "next": "Whenever you're ready, your window will open onto 1815 to 1900.",
  "lines": [
   "Night, and a hundred thousand people pouring across a Paris airfield. A single engine hums somewhere above.",
   "Strong hands lift you onto someone's shoulders so you can see. You are small.",
   "A little silver plane rolls out of the dark, and the whole field roars. You were a child here. But in 1969 you were the one holding a child up. How long have you been doing this?"
  ]
 },
 "arrive": [
  "Hoo. Good morning. Have a look outside.",
  "Overnight the street turned to brick and brass: streetcars, a brass band tuning up, hats everywhere. It's 1927 out there, give or take. Travelers still come from every century, but now your neighbors drop in too, and they think about history from where they stand.",
  "Your first memory was from 1969. The next one is older. Bring me three echoes from the 1920s."
 ],
 "regulars": {
  "inv": {
   "name": "Lakshmi Raman",
   "role": "The Inventor",
   "from": "an old radio tinkerer, Madras, 1925",
   "deck": "S",
   "look": {
    "skin": "#c58d63",
    "coat": "#7a3e48",
    "hair": "#d9d2c5",
    "hairStyle": "bun",
    "hat": "none",
    "acc": "glasses"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "S"
     },
     "ask": "Namaskaram! I'm building a wireless set from a mail-order kit, at my age. Have you a discovery or invention? I want to know what comes next.",
     "thanks": "I'm writing it in my notebook right now. See? Brand new. Next time I'd love something about flight. I dream about aeroplanes."
    },
    {
     "spec": {
      "k": "tag",
      "v": "flight"
     },
     "ask": "Have you anything about flight? I keep sketching wings in my notebook.",
     "thanks": "I'll keep this notebook forever, I think. Perhaps my great-granddaughters will fill the rest of it.",
     "gift": true
    }
   ]
  },
  "ath": {
   "name": "Tomás Moreno",
   "role": "The Athlete",
   "from": "a sprinter, Los Angeles, 1932",
   "deck": "P",
   "look": {
    "skin": "#e0b48f",
    "coat": "#2e4a6b",
    "hair": "#2b1d16",
    "hairStyle": "short",
    "hat": "cap",
    "hatColor": "#e3cfa9",
    "acc": "none"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "P"
     },
     "ask": "Buenos días! The Olympics are coming to my city. Have you a sporting moment? I need to get my head right.",
     "thanks": "Gracias. Look, new racing spikes. They cost me a month's wages, so they'll have to last. Next time, have you an Olympic moment?"
    },
    {
     "spec": {
      "k": "tag",
      "v": "olympics"
     },
     "ask": "The Games start soon. Have you an Olympic moment, for luck?",
     "thanks": "For luck. I'll take good care of these spikes. Maybe someday a grandkid of mine will run in them.",
     "gift": true
    }
   ]
  },
  "sol": {
   "name": "Emeka Okafor",
   "role": "The Soldier",
   "from": "the Nigeria Regiment, East Africa, 1918",
   "deck": "W",
   "look": {
    "skin": "#6e4630",
    "coat": "#8c7a4a",
    "hair": "#2b1d16",
    "hairStyle": "short",
    "hat": "cap",
    "hatColor": "#8c7a4a",
    "acc": "none",
    "prop": "disc"
   },
   "steps": [
    {
     "spec": {
      "k": "tag",
      "v": "peace"
     },
     "ask": "They say the war is over in Europe, but word travels slowly out here. Have you a moment of peace? I would like to believe it.",
     "thanks": "Then it is true. I am going home. See my identity disc? Brand new, and I hope I never need it again. Next time, perhaps a treaty, so I know the peace will hold."
    },
    {
     "spec": {
      "k": "tag",
      "v": "treaty"
     },
     "ask": "Have you a treaty? Something to show the peace will hold.",
     "thanks": "I will keep this disc for my children, and for theirs. Someone should remember.",
     "gift": true
    }
   ]
  },
  "pol": {
   "name": "Edith Abernathy",
   "role": "The Politician",
   "from": "a suffragist, 1920",
   "deck": "L",
   "look": {
    "skin": "#f3d2b3",
    "coat": "#efe6d6",
    "hair": "#8a5a2b",
    "hairStyle": "bun",
    "hat": "sunhat",
    "hatColor": "#3b2a2a",
    "acc": "scarf",
    "scarf": "#6d4c7d"
   },
   "steps": [
    {
     "spec": {
      "k": "tag",
      "v": "women"
     },
     "ask": "We've marched for years, and the vote is nearly ours. Have you a woman making history? I need it for a speech tonight.",
     "thanks": "Splendid. One day I'll have a granddaughter who argues with everyone at dinner. I can feel it. Next time, have you an election? I intend to vote in one."
    },
    {
     "spec": {
      "k": "tag",
      "v": "election"
     },
     "ask": "I shall vote this autumn! Have you anything about an election?",
     "thanks": "Framed above the mantel, next to my portrait. Ha! Someday that portrait will look terribly old-fashioned.",
     "gift": true
    }
   ]
  },
  "art": {
   "name": "Josephine \"Jo\" Bell",
   "role": "The Artist",
   "from": "a jazz pianist, Harlem, 1926",
   "deck": "A",
   "look": {
    "skin": "#9a6644",
    "coat": "#7a4a8a",
    "hair": "#2b1d16",
    "hairStyle": "bob",
    "hat": "cloche",
    "hatColor": "#2a1c24",
    "acc": "none"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "A"
     },
     "ask": "Evening, honey. I'm writing a song and I'm stuck on the bridge. Got something from the arts?",
     "thanks": "That's it. That's the bridge. I'm calling this tune 'Moments.' Next time, find me something musical, would you?"
    },
    {
     "spec": {
      "k": "tag",
      "v": "music"
     },
     "ask": "Got a musical moment? I'm still finishing that tune.",
     "thanks": "Still not finished. Maybe nobody in my family ever finishes it. Maybe that's the point.",
     "gift": true
    }
   ]
  }
 },
 "merchant": [
  "Marlowe, still. Different hat. My {o} for any one of yours?",
  "You looked younger the last time we stood on this street. My {o} for one of yours?",
  "I knew you before the shop, you know. Never mind. My {o}, for one of yours?",
  "Ask the owl who built this shop, sometime. My {o} for one of yours?"
 ],
 "events": [
  {
   "id": "twenties",
   "name": "Roaring Twenties night",
   "color": "#b35aa0",
   "desc": "The speakeasy around the corner is hardly a secret tonight. Expect requests from the 1920s.",
   "spec": {
    "k": "decade",
    "v": 1920
   }
  },
  {
   "id": "jazz",
   "name": "Jazz night",
   "color": "#7a4a8a",
   "desc": "A brass band is warming up on the corner. Expect requests from the arts.",
   "spec": {
    "k": "deck",
    "v": "A"
   }
  },
  {
   "id": "airshow",
   "name": "Air show",
   "color": "#4d7fa3",
   "desc": "Biplanes are looping over the rooftops. Expect questions about flight.",
   "spec": {
    "k": "tag",
    "v": "flight"
   }
  },
  {
   "id": "suffrage",
   "name": "Suffrage march",
   "color": "#6d4c7d",
   "desc": "Marchers in white sashes are heading for City Hall. Expect requests about women making history.",
   "spec": {
    "k": "tag",
    "v": "women"
   }
  },
  {
   "id": "armistice",
   "name": "Armistice parade",
   "color": "#8a3a3a",
   "desc": "Veterans are marching with poppies in their lapels. Expect requests for moments of peace.",
   "spec": {
    "k": "tag",
    "v": "peace"
   }
  },
  {
   "id": "expo",
   "name": "Inventors' expo",
   "color": "#3f9482",
   "desc": "The town hall is full of gadgets and gramophones. Expect questions about clever inventions.",
   "spec": {
    "k": "tag",
    "v": "invention"
   }
  },
  {
   "id": "ballgame",
   "name": "Ball game",
   "color": "#d0902e",
   "desc": "The ballpark is sold out and the street is full of fans. Expect sporting moments.",
   "spec": {
    "k": "deck",
    "v": "P"
   }
  },
  {
   "id": "pictures",
   "name": "Picture-show premiere",
   "color": "#a5573a",
   "desc": "Searchlights are sweeping the sky outside the picture palace. Expect requests from the movies.",
   "spec": {
    "k": "tag",
    "v": "film"
   }
  },
  {
   "id": "rally",
   "name": "Election rally",
   "color": "#c0504a",
   "desc": "A candidate is speaking from the back of a truck. Expect talk of leaders and revolutions.",
   "spec": {
    "k": "deck",
    "v": "L"
   }
  },
  {
   "id": "food",
   "name": "Food fair: {R}",
   "color": "#a5573a",
   "desc": "Food stalls from {R} line the street. Expect travelers asking for things from {R}.",
   "regions": [
    "Asia",
    "Europe",
    "North America",
    "Latin America",
    "Africa",
    "Oceania",
    "Middle East"
   ]
  }
 ],
 "merchantLook": {
  "hat": "fedora",
  "hatColor": "#3b2a2a",
  "band": "#e8a93c"
 }
};
MC.ERA3 = {
 "ch": 3,
 "label": "1815 to 1900",
 "scene": "gaslight",
 "mood": "gaslight",
 "customers": 10,
 "hats": [
  "top",
  "top",
  "bowler",
  "bowler",
  "bonnet",
  "bonnet",
  "cap",
  "none"
 ],
 "goal": {
  "decade": 1850,
  "n": 3
 },
 "local": {
  "year": 1872,
  "jobs": [
   "lamplighter",
   "chimney sweep",
   "flower seller",
   "telegraph messenger",
   "tutor",
   "cab driver",
   "bookbinder",
   "clerk",
   "milliner",
   "baker"
  ]
 },
 "archivist": "Hoo. This one is strange, even for me. Your next memory sleeps in the 1850s. Bring me echoes from that decade, one a day. Have you one now?",
 "memory": {
  "title": "The Crystal Palace",
  "souvenir": "a glass palace under a dome",
  "date": "May 1, 1851",
  "perk": "lamp",
  "perkName": "Gas Lamp",
  "perkText": "Once a day, during the shop day, light the gas lamp to make every ware that fits the current request glow.",
  "next": "Whenever you're ready, your window will open onto 1750 to 1815.",
  "lines": [
   "Sunlight pours through nearly three hundred thousand panes of glass. Fountains, organs, steam engines, and a crowd that never ends.",
   "And there you are, fully grown, behind a small wooden counter under a hand-painted sign: Moments & Co.",
   "A girl in a bonnet asks what you sell. \"Echoes,\" you say. You were here, with this same shop, seventy-six years before a stranger lifted you up at Le Bourget. That cannot be right. Can it?"
  ]
 },
 "arrive": [
  "Hoo. Good morning. You will want to see this.",
  "The street has gone to cobblestones and gaslight: chimney pots, a clock tower, coal smoke and fresh bread. It's 1872 out there. Your neighbors wear top hats and bonnets now.",
  "Your memories have been running backward, from 1969 to 1927. The next one is older still. Bring me three echoes from the 1850s."
 ],
 "regulars": {
  "pol": {
   "name": "Clara Abernathy",
   "role": "The Politician",
   "from": "an abolitionist, Boston, 1865",
   "deck": "L",
   "look": {
    "skin": "#f3d2b3",
    "coat": "#3b2a3a",
    "hair": "#5a3a22",
    "hairStyle": "bun",
    "hat": "bonnet",
    "hatColor": "#2a1c24",
    "acc": "brooch"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "L"
     },
     "ask": "The war is over, and the amendment is nearly ratified. Have you a moment of leadership or revolution? I'm writing to the newspapers tonight.",
     "thanks": "Splendid. I sit for my portrait on Saturday, of all the vain things. My family will laugh at this bonnet for generations. Next time, I would like a step forward for equal rights."
    },
    {
     "spec": {
      "k": "tag",
      "v": "rights"
     },
     "ask": "Have you a step forward for equal rights? I want to frame it beside my portrait.",
     "thanks": "Beside the portrait it goes. Someone in this family will always be arguing for something. Good.",
     "gift": true
    }
   ]
  },
  "sol": {
   "name": "Adaeze Okafor",
   "role": "The Soldier",
   "from": "a peacemaker between market towns, Onitsha, 1886",
   "deck": "W",
   "look": {
    "skin": "#6e4630",
    "coat": "#a5573a",
    "hair": "#2b1d16",
    "hairStyle": "bun",
    "hat": "none",
    "acc": "scarf",
    "scarf": "#e8a93c",
    "prop": "token"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "W"
     },
     "ask": "Two market towns upriver are quarrelling over a ferry. Have you something about war or peace? I need to show them how quarrels end.",
     "thanks": "Good. The elders gave me this brass token to show that I speak for peace. Next time, have you a treaty? I am drafting one."
    },
    {
     "spec": {
      "k": "tag",
      "v": "treaty"
     },
     "ask": "Have you a treaty? My agreement between the towns needs a model.",
     "thanks": "The towns have shaken hands. This token will go to my children, and they will keep the peace in their own way.",
     "gift": true
    }
   ]
  },
  "inv": {
   "name": "Venkat Raman",
   "role": "The Inventor",
   "from": "a telegraph clerk, Madras, 1870",
   "deck": "S",
   "look": {
    "skin": "#c58d63",
    "coat": "#e3cfa9",
    "hair": "#2b1d16",
    "hairStyle": "short",
    "hat": "none",
    "acc": "glasses"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "S"
     },
     "ask": "Vanakkam! I tap out telegrams all day and dream about how the wires work. Have you a discovery or invention?",
     "thanks": "Wonderful. My little daughter Lakshmi takes apart everything I bring home. She will love this. Next time, perhaps a clever invention?"
    },
    {
     "spec": {
      "k": "tag",
      "v": "invention"
     },
     "ask": "Have you a clever invention? Lakshmi has taken apart our clock again.",
     "thanks": "I'll tell her she can keep the pieces. Perhaps someday she'll write all her ideas down.",
     "gift": true
    }
   ]
  },
  "ath": {
   "name": "Rafael Moreno",
   "role": "The Athlete",
   "from": "a six-day race walker, New York, 1879",
   "deck": "P",
   "look": {
    "skin": "#e0b48f",
    "coat": "#7a3e48",
    "hair": "#2b1d16",
    "hairStyle": "short",
    "hat": "cap",
    "hatColor": "#3b2a2a",
    "acc": "none"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "P"
     },
     "ask": "Buenas! Six days of walking laps at Madison Square Garden starts Monday. Have you a sporting moment to keep me going?",
     "thanks": "Gracias. My feet hurt already. Next time, have you a record-breaking feat? I plan to break one."
    },
    {
     "spec": {
      "k": "tag",
      "v": "record"
     },
     "ask": "Have you a record-breaking feat? The race is tomorrow.",
     "thanks": "Someday a Moreno will run faster than I walk. Probably in better shoes.",
     "gift": true
    }
   ]
  },
  "art": {
   "name": "Hattie Bell",
   "role": "The Artist",
   "from": "a ragtime pianist, St. Louis, 1897",
   "deck": "A",
   "look": {
    "skin": "#9a6644",
    "coat": "#6d4c7d",
    "hair": "#2b1d16",
    "hairStyle": "bun",
    "hat": "bonnet",
    "hatColor": "#e3cfa9",
    "acc": "none"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "A"
     },
     "ask": "Afternoon, sugar. There's a melody stuck in my head I can't finish. Got an artistic moment?",
     "thanks": "That helps. I'll play the first half tonight. Maybe my grandbaby will finish it. Next time, something musical?"
    },
    {
     "spec": {
      "k": "tag",
      "v": "music"
     },
     "ask": "Got a musical moment? That melody is still half a tune.",
     "thanks": "Still half a tune. I'll pass it down and see what they do with it.",
     "gift": true
    }
   ]
  },
  "exp": {
   "name": "Isadora Finch",
   "role": "The Explorer",
   "from": "a mapmaker, London, 1872",
   "deck": "E",
   "look": {
    "skin": "#f3d2b3",
    "coat": "#2f5d62",
    "hair": "#c9a15a",
    "hairStyle": "bun",
    "hat": "bonnet",
    "hatColor": "#3d6b4f",
    "acc": "glasses"
   },
   "steps": [
    {
     "spec": {
      "k": "deck",
      "v": "E"
     },
     "ask": "Good day. I'm drawing a map of the whole world, and there are still so many blanks. Have you a moment of exploration or trade?",
     "thanks": "Splendid. I'll ink it in tonight. Every Finch after me will have to keep this map up to date, poor things. Next time, a great voyage?"
    },
    {
     "spec": {
      "k": "tag",
      "v": "voyage"
     },
     "ask": "Have you a great voyage? There's a blank corner of my map I can't bear.",
     "thanks": "There. One less blank. Someday someone in my family will finally finish this map. Or never. Either way.",
     "gift": true
    }
   ]
  }
 },
 "merchant": [
  "Marlowe. Top hats suit us both, I think. My {o} for any one of yours?",
  "Funny, seeing you behind a counter in this century. My {o} for one of yours?",
  "We came here together once, you and I. You don't remember. My {o} for one of yours?",
  "The owl knows more than it says. So do I. My {o} for one of yours?"
 ],
 "events": [
  {
   "id": "exhibition",
   "name": "Exhibition night",
   "color": "#3f6f8f",
   "desc": "Everyone is still talking about the Crystal Palace. Expect requests from the 1850s.",
   "spec": {
    "k": "decade",
    "v": 1850
   }
  },
  {
   "id": "railway",
   "name": "Railway opening",
   "color": "#7d8b3a",
   "desc": "A new railway line opens at the station today. Expect requests about exploration and trade.",
   "spec": {
    "k": "deck",
    "v": "E"
   }
  },
  {
   "id": "lecture",
   "name": "Science lecture",
   "color": "#3f9482",
   "desc": "A famous scientist is giving a public lecture. Expect questions about discoveries and inventions.",
   "spec": {
    "k": "deck",
    "v": "S"
   }
  },
  {
   "id": "musichall",
   "name": "Music hall night",
   "color": "#7a4a8a",
   "desc": "The music hall has a new show. Expect requests from the arts.",
   "spec": {
    "k": "deck",
    "v": "A"
   }
  },
  {
   "id": "cricket",
   "name": "Cricket match",
   "color": "#d0902e",
   "desc": "Half the street has gone to watch the cricket. Expect sporting moments.",
   "spec": {
    "k": "deck",
    "v": "P"
   }
  },
  {
   "id": "reform",
   "name": "Reform rally",
   "color": "#6d4c7d",
   "desc": "A rally for the vote is gathering in the square. Expect requests for steps forward in equal rights.",
   "spec": {
    "k": "tag",
    "v": "rights"
   }
  },
  {
   "id": "explorers",
   "name": "Explorers' club dinner",
   "color": "#2f5d62",
   "desc": "The explorers are back from abroad and telling tall tales. Expect requests for great voyages.",
   "spec": {
    "k": "tag",
    "v": "voyage"
   }
  },
  {
   "id": "procession",
   "name": "Royal procession",
   "color": "#c0504a",
   "desc": "A royal procession is passing through. Expect talk of leaders and revolutions.",
   "spec": {
    "k": "deck",
    "v": "L"
   }
  },
  {
   "id": "peacecongress",
   "name": "Peace congress",
   "color": "#4d7fa3",
   "desc": "Delegates from a peace congress fill the coffee houses. Expect requests for moments of peace.",
   "spec": {
    "k": "tag",
    "v": "peace"
   }
  },
  {
   "id": "food",
   "name": "Food fair: {R}",
   "color": "#a5573a",
   "desc": "Food stalls from {R} line the street. Expect travelers asking for things from {R}.",
   "regions": [
    "Asia",
    "Europe",
    "North America",
    "Latin America",
    "Africa",
    "Oceania",
    "Middle East"
   ]
  }
 ],
 "merchantLook": {
  "hat": "top",
  "hatColor": "#2a1c24"
 }
};
