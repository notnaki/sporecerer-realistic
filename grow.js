var c0={glow:["#0c2e44","#00396d","#0069aa","#0098dc","#00cdf9","#0cf1ff","#bbfeff","#fdd2ed"],ember:["#2e0f26","#5a1a30","#9c2f2e","#d9572b","#ff8a2b","#ffb938","#fff0b8","#ffd9e8"],violet:["#1d1040","#34186b","#5a27a8","#8a3fe0","#c05cff","#e98bff","#ffdcff","#8ffcff"],ice:["#141b4c","#222f86","#3c54c4","#6f90f4","#58a6ff","#94ceff","#e2f3ff","#c9b8ff"],frost:["#16233f","#2a3f66","#4a6a94","#7fa3c4","#9ad4f0","#cdf2fb","#ffffff","#8fb0ff"],rot:["#1c0a1c","#3d0c2b","#6e1136","#a81a3c","#e0263f","#ff5a52","#ffd0c0","#c8ff3d"],lime:["#0c2e34","#134c4c","#1e6f50","#33984b","#5ac54f","#b6f04a","#f4ffc4","#ffffff"],gold:["#3a1f1a","#6e3a18","#b4701c","#e8a92c","#ffc935","#ffe66b","#fffbd2","#ffffff"],fly:["#54425f","#8a7490","#cdbcc6","#f4ead8","#c91f37","#f0384a","#ff9d8c","#fff6e0"],brown:["#23140f","#4a2b1a","#7a4b2c","#b07a48","#8f5530","#c08048","#f0c088","#fbe4bc"],bone:["#3b3a4f","#6a6780","#a7a3b0","#e2dcd6","#e4d4b4","#fff1d0","#ffffff","#ffb35c"],ink:["#0a0a18","#1a1a34","#30305c","#50508c","#36367a","#6a62c8","#c8c0ff","#ff4fa0"],pink:["#38142e","#6b2150","#a83a74","#e0669c","#ff7fb4","#ffaad0","#ffe8f4","#fff3a0"],death:["#141a18","#28342c","#4c5c48","#889878","#a8c068","#dcea9c","#fbffe4","#5a2a6a"],moss:["#0c2e44","#134c4c","#1e6f50","#33984b","#33984b","#5ac54f","#b6f04a","#fdd2ed"],amanita:["#4a2430","#8a5c50","#c49a7c","#ecd2ac","#b01c1c","#e23a22","#ff7a52","#fff0d8"],leaf:["#0c2430","#0f3a3c","#17604a","#2f8c4c","#2f8c4c","#5ac54f","#b6f04a","#fdd2ed"],autumn:["#2a1420","#5a2422","#94401f","#c8682a","#c8682a","#f09a34","#ffd47a","#fff0b8"],shade:["#120c26","#20164a","#2f3a7c","#3a70a8","#3a70a8","#4cc0c8","#b4fff0","#ffdcff"],dread:["#0a0c14","#141c26","#26343e","#445864","#161d26","#26322f","#5c7444","#e4f59c"],bark0:["#0a1426","#0e2340","#123a5e","#1c5a82","#00cdf9","#0cf1ff","#bbfeff","#fdd2ed"],bark1:["#180e14","#2e1820","#4c2a28","#744030","#ff8a2b","#ffb938","#fff0b8","#ffd9e8"],bark2:["#120c26","#20163e","#342460","#50388c","#c05cff","#e98bff","#ffdcff","#8ffcff"],bark3:["#0f1430","#18224e","#263674","#3e58a4","#58a6ff","#94ceff","#e2f3ff","#c9b8ff"],bark4:["#140a12","#28101e","#44182a","#6a2838","#e0263f","#ff5a52","#ffd0c0","#c8ff3d"],fur:["#4a1410","#8a2c12","#c44c18","#ec7420","#ff9430","#ffb450","#ffd890","#fff0b8"],skin:["#123040","#1f5468","#33829a","#56aec4","#7cd0dc","#a4e8ee","#d8ffff","#c05cff"],cape:["#0c2820","#14442a","#2a7030","#4f9c34","#6cb83c","#94d84a","#ccf480","#ffc935"],mask:["#4a4a64","#8c8ca4","#c4c6d4","#f0f0ee","#ffffff","#ffffff","#ffffff","#d06cff"],flesh:["#5a4058","#8a6a78","#c49c98","#ecccb4","#ecccb4","#fbe8d0","#fff8ec","#e87a80"],beard:["#3c4668","#6a7a9c","#a4b8cc","#e0ecf4","#c8dcec","#eefaff","#ffffff","#fdd2ed"],robe:["#17102e","#2a1a4e","#432a78","#6240a4","#5a3a98","#7e5cc8","#b49cf0","#ffc935"],robe2:["#0e1c20","#16343a","#1f5558","#2f7c74","#2f7c74","#49a890","#9ce8c4","#ffc935"],robe3:["#24090f","#4a1020","#7c1c2c","#b0323a","#b0323a","#d85a4c","#ffb09c","#ffc935"],wood:["#1a1018","#3a2028","#5e3834","#8a5a48","#8a5a48","#b48462","#e4bc90","#5ac54f"],stone:["#10142a","#1e2744","#344266","#56688c","#56688c","#8296b4","#c4d8e8","#0cf1ff"],face:["#0c0c18","#0c0c18","#0c0c18","#0c0c18","#ffffff","#ffffff","#ffffff","#ff3850"],spore:["#a83a74","#e0669c","#ffaad0","#fdd2ed","#ffaad0","#fdd2ed","#ffffff","#ffffff"]},p6=Object.keys(c0),m0=Object.fromEntries(p6.map((J,Q)=>[J,Q])),aJ=(J)=>{let Q=parseInt(J.slice(1),16);return[(Q>>16)/255,(Q>>8&255)/255,(Q&255)/255]};var U9=(J,Q,$=1,Z=1,W=0,H=0,Y=0,X=1)=>({dmg:J,cd:Q,count:$,area:Z,speed:W,dur:H,pierce:Y,kb:X}),z$={staff:{name:"Staff Blast",desc:"Your own attack: aim it, hold the button. Every fourth blast is a strong one.",evo:"The Last Word",evoDesc:"Every blast is a strong one.",tome:"knees",row:"ember",base:U9(14,0.36,1,2.1,32,0.8,0,2.5),grow:{dmg:0.2,cd:0.07,count:0.25,area:0.14,pierce:0.6}},bolt:{name:"Spore Bolt",desc:"Homing spores seek the nearest nuisance.",evo:"Spore Barrage",evoDesc:"Every bolt bursts into three more on impact.",tome:"hurry",row:"glow",base:U9(13,0.85,1,0.4,17,2.4,0,1.2),grow:{dmg:0.3,cd:0.08,count:0.5,speed:0.15,pierce:0.5}},puff:{name:"Puffball Mortar",desc:"Lobs a puffball that pops over a wide area.",evo:"Puffpocalypse",evoDesc:"Explosions scatter a ring of smaller puffballs.",tome:"spread",row:"bone",base:U9(26,1.9,1,2.5,11,0,0,3),grow:{dmg:0.2,cd:0.08,count:0.5,area:0.12}},bonk:{name:"Staff Bonk",desc:"Swing the staff. Violence, but folksy.",evo:"Gigabonk",evoDesc:"Hits all around. One in six bonks is a GIGABONK: ten times the damage.",tome:"spite",row:"gold",base:U9(31,1.1,1,2.9,0,0,0,5),grow:{dmg:0.22,cd:0.08,area:0.1,kb:1}},star:{name:"Shiitake Shuriken",desc:"Throws spinning caps wherever you are facing.",evo:"Shiitake Happens",evoDesc:"Throws in every direction at once.",tome:"many",row:"brown",base:U9(14,0.7,2,0.45,24,0.9,1,1),grow:{dmg:0.2,cd:0.07,count:0.5,pierce:1,speed:0.12}},web:{name:"Mycelium Web",desc:"Threads around your feet sting and slow.",evo:"Wood Wide Web",evoDesc:"Kills inside the web heal you, and XP nearby comes to you.",tome:"nap",row:"moss",base:U9(7.5,0.45,1,3.1,0,0,0,0),grow:{dmg:0.2,cd:0.07,area:0.1}},ring:{name:"Fairy Ring",desc:"Toadstools orbit you, clobbering whoever steps in.",evo:"Ring of Regret",evoDesc:"A second ring, wider, spinning the other way. It never stops.",tome:"linger",row:"fly",base:U9(28,4.2,3,2.6,2.6,3,0,3),grow:{dmg:0.2,cd:0.06,count:0.6,area:0.08,dur:0.14,speed:0.1}},cap:{name:"Cap Toss",desc:"Your cap goes out. Your cap comes back.",evo:"Frisbeelzebub",evoDesc:"Huge caps that hit harder on the way home and drag monsters along.",tome:"fling",row:"glow",base:U9(19,1.6,1,0.95,15,1.1,99,1),grow:{dmg:0.2,cd:0.08,count:0.5,area:0.12,speed:0.1}},stink:{name:"Stinkhorn Cloud",desc:"Leaves clouds of something. Do not ask.",evo:"Eau de Stinkhorn",evoDesc:"Clouds chase monsters and blow up when they fade.",tome:"worse",row:"lime",base:U9(6,2.1,1,1.9,0,3.6,0,0),grow:{dmg:0.2,cd:0.08,count:0.4,area:0.1,dur:0.14}},zap:{name:"Enoki Lightning",desc:"Lightning hops from monster to monster.",evo:"Enokinetic Storm",evoDesc:"Hops twice as far, forks, and always crits.",tome:"remark",row:"frost",base:U9(19,1.35,1,5.5,0,0,3,0.5),grow:{dmg:0.2,cd:0.08,count:0.4,pierce:1,area:0.08}},grumble:{name:"Grumble",desc:"A shockwave of pure disapproval.",evo:"HARRUMPH",evoDesc:"Three waves in a row. Stuns everyone who hears it.",tome:"stem",row:"violet",base:U9(28,2.9,1,4.6,14,0,0,8),grow:{dmg:0.22,cd:0.08,area:0.1,kb:1.5}},mine:{name:"Truffle Mines",desc:"Buries truffles that object to being stepped on.",evo:"Trouble Truffles",evoDesc:"Mines hop towards monsters and blow up twice.",tome:"clover",row:"brown",base:U9(36,2.2,1,2.3,0,12,0,4),grow:{dmg:0.22,cd:0.08,count:0.5,area:0.1}},minion:{name:"Sporelings",desc:"Raises small mushrooms who adore you. Embarrassing.",evo:"Sporeling Union",evoDesc:"They organise: twice the workforce, and every hit goes off with a bang.",tome:"study",row:"glow",base:U9(11,0.75,2,0.7,7,0,0,2),grow:{dmg:0.22,cd:0.07,count:0.6,speed:0.08}},beam:{name:"Inkcap Ray",desc:"A sweeping beam of concentrated ink.",evo:"Inkredible Ray",evoDesc:"Two beams, always on, always turning.",tome:"nag",row:"ink",base:U9(10.5,4,1,8,1.6,1.7,99,0.4),grow:{dmg:0.2,cd:0.07,area:0.1,dur:0.14,speed:0.05}},drop:{name:"Toadstool Drop",desc:"Drops very heavy mushrooms from a great height.",evo:"Toadfall",evoDesc:"They bounce, landing twice more on somebody else.",tome:"greed",row:"fly",base:U9(28,2.4,2,2.1,26,0,0,2),grow:{dmg:0.22,cd:0.08,count:0.6,area:0.1}},sentry:{name:"Sprout Sentry",desc:"Plants a mushroom with opinions and good aim.",evo:"Sentry Grove",evoDesc:"Sentries fire triple shots and sprout in threes.",tome:"hoard",row:"pink",base:U9(7.5,5.5,1,11,20,9,0,1),grow:{dmg:0.2,cd:0.07,count:0.35,dur:0.12,area:0.06}},spike:{name:"Sudden Shrooms",desc:"Mushrooms erupt in a line, uninvited.",evo:"Mushrupture",evoDesc:"Erupts in a five-way star and pins monsters in place.",tome:"skin",row:"violet",base:U9(26,1.8,1,1.25,18,9,99,4),grow:{dmg:0.2,cd:0.08,count:0.4,area:0.1,dur:0.1}}},nY=Object.keys(z$);var BJ={spite:{name:"Tome of Spite",stat:"dmg",amt:0.1,note:"It is mostly underlined passages.",color:"fly"},hurry:{name:"Tome of Hurry Up",stat:"rate",amt:0.08,note:"Written in one sitting.",color:"glow"},spread:{name:"Tome of Spread",stat:"area",amt:0.1,note:"The centrefold is a map of a stain.",color:"violet"},many:{name:"Tome of Too Many",stat:"count",amt:0.4,note:"There are eleven copies of it.",color:"pink"},knees:{name:"Tome of Good Knees",stat:"speed",amt:0.06,note:"Fiction.",color:"lime"},stem:{name:"Tome of Thick Stems",stat:"maxHp",amt:18,note:"A stout volume.",color:"moss"},nap:{name:"Tome of Napping",stat:"regen",amt:0.5,note:"Most pages are blank. Restful.",color:"frost"},skin:{name:"Tome of Thick Skin",stat:"armor",amt:7,note:"Bound in something leathery.",color:"brown"},remark:{name:"Tome of Sharp Remarks",stat:"crit",amt:0.06,note:"Paper cuts guaranteed.",color:"bone"},nag:{name:"Tome of Nagging",stat:"critDmg",amt:0.2,note:"It gets worse every chapter.",color:"ink",extra:["crit",0.02]},clover:{name:"Tome of Four Gills",stat:"luck",amt:0.12,note:"Found it on the ground. Lucky.",color:"lime"},study:{name:"Tome of Studying",stat:"xp",amt:0.08,note:"Reads you back.",color:"glow"},hoard:{name:"Tome of Hoarding",stat:"pickup",amt:0.25,note:"Everything near it is now his.",color:"gold"},linger:{name:"Tome of Lingering",stat:"dur",amt:0.12,note:"The smell never quite leaves.",color:"violet"},fling:{name:"Tome of Flinging",stat:"pspeed",amt:0.13,note:"Dented on one corner.",color:"ember",extra:["pierce",0.25]},prickle:{name:"Tome of Prickles",stat:"thorns",amt:9,note:"Hold with gloves.",color:"rot"},greed:{name:"Tome of Greed",stat:"gold",amt:0.14,note:"Not for lending.",color:"gold"},worse:{name:"Tome of Making It Worse",stat:"curse",amt:0.09,note:"More monsters, more spores, more complaints.",color:"death",extra:["xp",0.05]}},sY=Object.keys(BJ),k$={badge:{name:"Button Button",rar:0,desc:"A button shaped like a button mushroom.",stats:{dmg:0.08}},socks:{name:"Damp Socks",rar:0,desc:"You move faster to get away from the feeling.",stats:{speed:0.06}},poultice:{name:"Moss Poultice",rar:0,desc:"Smells like a wall.",stats:{regen:0.6}},stem:{name:"Chewy Stem",rar:0,desc:"Chewing it takes the whole run.",stats:{maxHp:20}},lint:{name:"Pocket Lint",rar:0,desc:"Things stick to it.",stats:{pickup:0.25}},monocle:{name:"Scratched Monocle",rar:0,desc:"For looking down on people accurately.",stats:{crit:0.06}},comb:{name:"Gill Comb",rar:0,desc:"Well-kept gills cast quicker.",stats:{rate:0.07}},umbrella:{name:"Bent Parasol",rar:0,desc:"A mushroom under a mushroom.",stats:{armor:7}},boots:{name:"Springy Boots",rar:0,desc:"Landing from a height sends out a small shockwave.",stats:{jump:0.15}},dung:{name:"Good Dung",rar:0,desc:"The very best dung.",stats:{xp:0.07}},invoice:{name:"Unpaid Invoice",rar:0,desc:"Somebody owes you truffles.",stats:{gold:0.18}},sleeves:{name:"Puffed Sleeves",rar:0,desc:"Take up more room.",stats:{area:0.08}},letter:{name:"Angry Letter",rar:0,desc:"When hurt, shove everyone nearby away and hurt them back."},match:{name:"Wet Match",rar:0,desc:"8% chance on hit to set a monster on fire."},spare:{name:"Spare Cap",rar:1,desc:"Flap it for an extra jump.",stats:{jumps:1}},vest:{name:"Sporeproof Vest",rar:1,desc:"A shield that grows back when nobody is hitting you.",stats:{shield:18}},toupee:{name:"Explosive Toupee",rar:1,desc:"Foes have a 12% chance to explode when they die."},beads:{name:"Worry Beads",rar:1,desc:"You saw it coming. You always see it coming.",stats:{dodge:0.07}},kombucha:{name:"Old Kombucha",rar:1,desc:"Every 30 kills, cast 40% faster for 5 seconds."},pill:{name:"Bitter Pill",rar:1,desc:"You are hard to swallow.",stats:{thorns:16,armor:3}},cauldron:{name:"Leaky Cauldron",rar:1,desc:"Drip poison behind you as you walk."},hook:{name:"Fishing Hook",rar:1,desc:"Every 20 seconds, pull in all the XP on the map."},snack:{name:"Compost Snack",rar:1,desc:"Heal 3 health every 15 kills."},grudge:{name:"Book of Grudges",rar:1,desc:"You remember the big ones.",stats:{elite:0.25}},twig:{name:"Snappy Twig",rar:1,desc:"Shots go through one more monster.",stats:{pierce:1,pspeed:0.08}},flask:{name:"Frostcap Flask",rar:2,desc:"6% chance on hit to freeze a monster solid for a moment."},brunch:{name:"Second Breakfast",rar:2,desc:"Soup heals twice as much.",stats:{maxHp:45}},violin:{name:"Tiny Violin",rar:2,desc:"The more hurt you are, the harder you hit. Up to +70%."},slippers:{name:"Static Slippers",rar:2,desc:"Shuffling builds a charge. Lightning strikes every 14 metres."},echo:{name:"Echo Shell",rar:2,desc:"12% chance to cast a spell twice."},hog:{name:"Truffle Hog",rar:2,desc:"Logs cost 15% less, and he finds more truffles.",stats:{gold:0.25}},mirror:{name:"Mirror Cap",rar:2,desc:"Ignore one hit every 9 seconds."},knife:{name:"Paring Knife",rar:2,desc:"Ordinary monsters below 14% health are peeled."},brows:{name:"Overgrown Eyebrows",rar:2,desc:"Majestic. Slightly in the way.",stats:{area:0.18,crit:0.08}},leech:{name:"Clingy Leech",rar:2,desc:"It means well.",stats:{leech:0.05}},straw:{name:"The Last Straw",rar:3,desc:"When you would die, you refuse, once.",stats:{revive:1}},liqueur:{name:"Death Cap Liqueur",rar:3,desc:"One sip. Hits like a door.",stats:{dmg:0.6,maxHp:-25}},scroll:{name:"Endless Scroll",rar:3,desc:"One more shot from every spell. And one more. And one more.",stats:{count:1}},cloud:{name:"Mushroom Cloud",rar:3,desc:"Every 25 seconds, a huge explosion hits a monster near you."},sign:{name:"Do Not Disturb Sign",rar:3,desc:"Foes within 8 metres are 30% slower, out of respect."},compost:{name:"Philosopher's Compost",rar:3,desc:"+3.6% damage for every level you have."},clock:{name:"Stopped Cuckoo Clock",rar:3,desc:"Every 30 seconds, all monsters freeze for 3 seconds."}},iY=Object.keys(k$),w$={button:{name:"Button",hp:14,dmg:8,speed:3,r:0.45,scale:1,xp:1,ai:"walk",row:"fly",model:{cap:"dome",style:1,capR:0.48},note:"Small, round, and somehow in the way of everything."},enoki:{name:"Enoki Mob",hp:8,dmg:6,speed:4.7,r:0.34,scale:0.95,xp:1,ai:"walk",row:"bone",model:{cap:"enoki",capR:0.3,body:0.42,bodyR:0.19,eyes:"dot"},note:"Travels in bunches. Thinks in bunches."},puff:{name:"Puffer",hp:24,dmg:16,speed:3.4,r:0.52,scale:1.05,xp:2,ai:"bomb",row:"pink",model:{cap:"none",body:0.75,bodyR:0.42,eyes:"angry"},note:"Holds its breath until it is a problem for someone else."},bruiser:{name:"Portobello Bruiser",hp:95,dmg:16,speed:2.2,r:0.85,scale:1.75,xp:6,ai:"walk",row:"brown",kbRes:0.6,model:{cap:"broad",capR:0.62,dome:0.32,bodyR:0.3,arms:!0},note:"Lifts logs. Will tell you about it."},spitter:{name:"Inkspitter",hp:26,dmg:10,speed:2.7,r:0.45,scale:1.1,xp:3,ai:"shoot",row:"ink",model:{cap:"bell",style:4,capR:0.36,dome:0.66,eyes:"glow",bodyR:0.2},note:"Poor manners, excellent range."},stinker:{name:"Stinkhorn",hp:42,dmg:9,speed:2.5,r:0.45,scale:1.15,xp:3,ai:"walk",row:"lime",model:{cap:"morel",capR:0.26,dome:0.26,body:0.8,bodyR:0.18,eyes:"dot",bodyRow:m0.moss},note:"You will smell it before you see it. You will smell it after, too."},knight:{name:"Morel Knight",hp:75,dmg:18,speed:2.6,r:0.55,scale:1.3,xp:5,ai:"charge",row:"gold",kbRes:0.4,model:{cap:"morel",capR:0.4,dome:0.4,arms:!0,extra:"shield"},note:"Has a code of honour. It is mostly running at people."},veil:{name:"Veiled Lady",hp:32,dmg:10,speed:3.7,r:0.5,scale:1.1,xp:3,ai:"fly",row:"frost",model:{cap:"bell",capR:0.34,dome:0.5,feet:!1,body:0.7,bodyR:0.14,eyes:"glow",extra:"skirt"},note:"Floats. Judges."},truffle:{name:"Burrower",hp:50,dmg:17,speed:3.6,r:0.6,scale:1.05,xp:4,ai:"burrow",row:"brown",model:{cap:"none",body:0.5,bodyR:0.4,eyes:"one",mouth:!0},note:"Expensive, underground, and very angry about being found."},twin:{name:"Twincap",hp:46,dmg:11,speed:3,r:0.6,scale:1.25,xp:2,ai:"walk",row:"violet",model:{cap:"dome",style:2,capR:0.55,eyes:"many"},note:"Pop one, get two. The economy of the forest."},husk:{name:"Cordyceps Husk",hp:62,dmg:15,speed:3.5,r:0.5,scale:1.2,xp:4,ai:"walk",row:"ember",model:{cap:"none",body:0.85,bodyR:0.22,eyes:"glow",arms:!0,extra:"vines"},note:"Falls over. Gets up. Does not discuss it."},bard:{name:"Chanterelle Bard",hp:55,dmg:7,speed:2.8,r:0.5,scale:1.15,xp:7,ai:"bard",row:"gold",model:{cap:"trumpet",capR:0.5,dome:0.55,eyes:"dot",mouth:!0},note:"The music makes them faster. It makes you furious."},shelf:{name:"Bracket Brute",hp:150,dmg:16,speed:2,r:0.85,scale:1.7,xp:8,ai:"walk",row:"rot",kbRes:0.8,model:{cap:"flat",capR:0.55,dome:0.14,body:0.8,bodyR:0.34,arms:!0,extra:"shield"},note:"A shelf. A shelf that hates you. Shrugs off small hits."},frost:{name:"Snow Ear",hp:38,dmg:11,speed:3.3,r:0.48,scale:1.1,xp:3,ai:"walk",row:"frost",model:{cap:"trumpet",capR:0.44,dome:0.3,body:0.4},note:"Its touch is chilly. So is its personality."},golden:{name:"Golden Button",hp:90,dmg:0,speed:7.2,r:0.45,scale:1.05,xp:10,ai:"flee",row:"gold",model:{cap:"dome",capR:0.5,eyes:"dot"},note:"Full of truffles. Knows it."},reaper:{name:"Death Cap",hp:700,dmg:34,speed:5,r:0.6,scale:1.6,xp:14,ai:"walk",row:"dread",kbRes:0.9,model:{cap:"broad",style:1,capR:0.55,dome:0.4,body:0.8,eyes:"glow",extra:"skirt"},note:"Comes for anyone who overstays."},beetle:{name:"Stag Beetle",hp:85,dmg:17,speed:2.7,r:0.65,scale:1.25,xp:5,ai:"charge",row:"shade",kbRes:0.5,model:{beast:"beetle"},note:"Lowers its head and stops listening. We have that in common."},snail:{name:"Garden Snail",hp:120,dmg:13,speed:1.7,r:0.7,scale:1.35,xp:6,ai:"walk",row:"autumn",kbRes:0.7,model:{beast:"snail"},note:"Slow. Armoured. Leaves a trail and no apology."},toad:{name:"Bog Toad",hp:44,dmg:10,speed:6.4,r:0.55,scale:1.1,xp:3,ai:"hop",row:"leaf",model:{beast:"toad"},note:"Do not let them sit down. They always want to sit down."},moth:{name:"Lamp Moth",hp:20,dmg:9,speed:5,r:0.45,scale:0.72,xp:2,ai:"fly",row:"ember",model:{beast:"moth"},note:"Thinks the staff is a lamp. Thinks everything is a lamp."},spider:{name:"Wolf Spider",hp:30,dmg:12,speed:5.2,r:0.5,scale:1,xp:3,ai:"walk",row:"robe",model:{beast:"spider"},note:"Eight legs, zero boundaries."},hedgehog:{name:"Hedgehog",hp:58,dmg:16,speed:3,r:0.5,scale:1.1,xp:4,ai:"roll",row:"brown",kbRes:0.3,model:{beast:"hedgehog"},note:"Adorable at a distance of four metres or more."},gnome:{name:"Garden Gnome",hp:34,dmg:11,speed:3.3,r:0.42,scale:1.05,xp:3,ai:"shoot",row:"fly",model:{beast:"gnome"},note:"They moved in next door. They have a shovel and a petition."},slug:{name:"Leopard Slug",hp:70,dmg:10,speed:1.9,r:0.6,scale:1.25,xp:4,ai:"walk",row:"violet",kbRes:0.4,model:{beast:"slug"},note:"Eats mushrooms. Makes eye contact while doing it."},cage:{name:"Cage",hp:120,dmg:0,speed:0,r:0.8,scale:1.5,xp:0,ai:"still",row:"brown",kbRes:1,prop:!0,model:{beast:"cage"},note:""},cauldron:{name:"Soup Pot",hp:260,dmg:15,speed:0,r:0.9,scale:1.6,xp:0,ai:"lob",row:"lime",kbRes:1,prop:!0,model:{beast:"pot"},note:""},thief:{name:"Thief",hp:120,dmg:0,speed:7.5,r:0.45,scale:1.2,xp:12,ai:"flee",row:"pink",model:{cap:"bell",capR:0.4,dome:0.55,eyes:"dot",extra:"pack"},note:"Was told to run. Has not stopped since."},baron:{name:"Baron Portobello",hp:3200,dmg:22,speed:3,r:3.2,scale:7.4,xp:60,ai:"boss",row:"brown",kbRes:1,model:{cap:"broad",capR:0.68,dome:0.34,bodyR:0.32,arms:!0,extra:"stache monocle crown"},note:"Owns the hollow on paper. Has the paper."},judge:{name:"Judge Croaker",hp:3600,dmg:24,speed:3.3,r:3.1,scale:6.6,xp:70,ai:"boss",row:"leaf",kbRes:1,model:{beast:"toad",body:0.98,extra:"wig gavel"},note:"Presides over the fen. Sat on your cousin. That is what the stool is for."},choir:{name:"The Chanterelle Choir",hp:1700,dmg:22,speed:3,r:2.1,scale:5.4,xp:40,ai:"boss",row:"violet",kbRes:1,model:{cap:"trumpet",capR:0.55,dome:0.6,arms:!0,mouth:!0,eyes:"sleepy",extra:"robe"},note:"Three voices. One note. The wrong one."},empress:{name:"Her Grace the Moon Moth",hp:5200,dmg:26,speed:4,r:2.7,scale:7,xp:90,ai:"boss",row:"frost",kbRes:1,model:{beast:"moth",body:0.88,extra:"crown"},note:"Has eaten every jumper in the kingdom. Is still cold."},deathcap:{name:"Mortimer, the Old Death Cap",hp:7200,dmg:30,speed:3.6,r:2.9,scale:7.6,xp:120,ai:"boss",row:"death",kbRes:1,model:{cap:"broad",capR:0.66,dome:0.5,arms:!0,eyes:"glow",extra:"robe scythe stache horn"},note:"Shared a house with you for two years. Never did the dishes. Says he can explain."},quiet:{name:"The Quiet",hp:26000,dmg:46,speed:4.1,r:1.7,scale:3.1,xp:150,ai:"boss",row:"bone",kbRes:1,model:{look:{cap:"tall",row:"bone",style:0,cape:"beard",fur:"beard",dome:1.3}},note:"Looks just like you. Better manners. Never says a word."},gran:{name:"Gran",hp:14,dmg:0,speed:0,r:0.45,scale:1,xp:0,ai:"still",row:"bone",prop:!0,model:{cap:"dome",style:1,capR:0.48,eyes:"sleepy"},note:""}},oY=Object.keys(w$);var z8={hollow:{name:"Glowcap Hollow",tag:"Home. Everyone else thinks so too.",hp:1,dmg:1,boss:"baron",minis:["snail","bruiser"],swarm:"enoki",world:{env:"hollow",main:"glow",accent:"violet",bloom:"pink",leaf:"leaf",bark:"bark0",regions:["grove","woods","meadow","crags","marsh","ruins"],hill:5,mesa:4.2,rise:0},phases:[{at:0,mix:{button:3,enoki:1}},{at:1,mix:{button:4,enoki:3,moth:1}},{at:2.5,mix:{button:3,gnome:2,puff:2,enoki:2}},{at:4,mix:{button:3,bruiser:1,gnome:2,snail:1,moth:2}},{at:6,mix:{hedgehog:2,bruiser:1.4,spitter:2,twin:2,enoki:3}},{at:8,mix:{twin:3,beetle:2,bruiser:2,knight:1.6,gnome:2,spider:2}}],outro:'The Baron has surrendered the deed. It says "forest, haunted, as is". The noise is coming from further in.'},fen:{name:"Rustgill Fen",tag:"Damp. Itchy. Smells like a foot.",hp:1.1,dmg:1,boss:"judge",minis:["toad","shelf"],swarm:"toad",world:{env:"fen",main:"ember",accent:"gold",bloom:"gold",leaf:"autumn",bark:"bark1",regions:["marsh","woods","marsh","meadow","bones","grove"],hill:4.5,mesa:2.6,rise:-0.7},phases:[{at:0,mix:{toad:2,enoki:3}},{at:1,mix:{toad:3,stinker:1.4,button:2}},{at:2.5,mix:{slug:2,puff:2,toad:3}},{at:4,mix:{truffle:2,stinker:2,snail:1.5,moth:3}},{at:6,mix:{shelf:1,toad:3,puff:2.5,spider:2,slug:2}},{at:8,mix:{shelf:1.6,stinker:2,truffle:2,beetle:2,toad:4}}],outro:"Case dismissed. Under the bench there is a hole, and somebody in it is singing."},under:{name:"Violet Undercroft",tag:"Something down here hums. Off-key.",hp:1.6,dmg:1.15,boss:"choir",bossN:3,minis:["spider","beetle"],swarm:"spider",world:{env:"under",main:"violet",accent:"glow",bloom:"glow",leaf:"shade",bark:"bark2",regions:["grove","crags","ruins","crags","meadow","woods"],hill:7,mesa:5.5,rise:9,swap:{flat:"coral",button:"enoki"}},phases:[{at:0,mix:{spider:2,enoki:3}},{at:1,mix:{veil:1.5,spider:3,button:2}},{at:2.5,mix:{veil:2,twin:2,spitter:1.5,beetle:1}},{at:4,mix:{bard:0.6,twin:3,veil:2,spider:3}},{at:6,mix:{bard:0.8,beetle:2,veil:2.5,husk:2,slug:1.5}},{at:8,mix:{bard:1,husk:3,knight:2,veil:3,spider:4}}],outro:"Silence at last. Lovely. It lasted four seconds, and then it started to snow."},reach:{name:"Frostcap Reach",tag:"Cold enough to preserve a grudge.",hp:2.4,dmg:1.4,boss:"empress",minis:["hedgehog","husk"],swarm:"moth",ice:!0,world:{env:"reach",main:"ice",accent:"glow",bloom:"violet",leaf:"ice",bark:"bark3",regions:["woods","crags","grove","marsh","ruins","meadow"],hill:8,mesa:5,rise:24,swap:{tree:"pine",broad:"bell",dome:"enoki"}},phases:[{at:0,mix:{frost:2,enoki:3}},{at:1,mix:{frost:3,moth:3,hedgehog:1}},{at:2.5,mix:{frost:2,gnome:3,hedgehog:2}},{at:4,mix:{husk:2,frost:3,moth:4,snail:1}},{at:6,mix:{husk:2,shelf:1.2,hedgehog:3,gnome:3}},{at:8,mix:{shelf:2,husk:3,bard:0.8,moth:4,beetle:2}}],outro:"Her Grace flutters off toward the moon. Beneath the ice the roots all run one way, and they are all rotten."},heart:{name:"The Rotheart",tag:"Where it all went off.",hp:3.2,dmg:1.6,boss:"deathcap",minis:["shelf","reaper"],swarm:"husk",world:{env:"heart",main:"rot",accent:"death",bloom:"lime",leaf:"death",bark:"bark4",regions:["bones","woods","grove","ruins","crags","marsh"],hill:6.5,mesa:5,rise:7,swap:{button:"morel",pine:"tree"}},phases:[{at:0,mix:{husk:1,spider:2,button:2}},{at:1,mix:{husk:2,twin:2,spider:3}},{at:2.5,mix:{stinker:2,husk:2,beetle:2}},{at:4,mix:{shelf:1.5,truffle:2,veil:3,slug:2}},{at:6,mix:{shelf:2,knight:3,bard:1,husk:3,hedgehog:2}},{at:8,mix:{shelf:2,reaper:0.35,beetle:3,husk:3,spider:4,bard:0.8}}],outro:"Mortimer has put the spoon down. It is quiet at last. It is a bit too quiet."}},e8=Object.keys(z8);var m6={hollow:{lair:"The Manor Stump",look:[["Big Brenda","She has never apologised for the shade."],["Old Tall Morris","Still growing. Will not stop telling people."],["The Widow's Umbrella","Third husband was also a parasol."]],camp:[["Shovel Camp","Foreman Trowel"],["The Petition Office","Clerk Bindweed"],["The Lawn Committee","Chairman Mow"],["The Potting Shed","Uncle Terracotta"]],mark:[["The Arguing Twins","They have not spoken since the rain."],["The Standing Stones","Nobody knows who put them here. It was me. I was bored."],["The Long Lunch","Whatever it was, it did not get up afterwards."],["The Fallen Giant","It fell. It made a sound. I complained."],["The Humming Spire","B flat. Forever."],["Gnome Squat","No permits. Not one."],["The Gate to Nowhere","I have been. It is overrated."],["The Good Flowers","Do NOT step on the good flowers."]]},fen:{lair:"The Wet Courtroom",look:[["The Leaning Damp","It leans. It drips. It has opinions."],["Soggy Nigel","Waterproof in theory."],["Heron's Regret","The heron does not want to talk about it."]],camp:[["Toad Rank","Sergeant Flob"],["The Wet Bench","Usher Squelch"],["The Slug and Lettuce","Landlady Slime"],["Stool Pigeons","Big Croak"]],mark:[["Mildred and Not Mildred","One of them is Mildred. They both deny it."],["The Queue","I joined it once. Four years. It was not for anything."],["Somebody's Boat","Or whatever ate it."],["The Plank","Walk it. No, the other way."],["The Wet Candle","Never been lit. Never stopped trying."],["Lower Dampton","Population: damp."],["The Tradesmen's Entrance","Deliveries only. Nobody has ever delivered."],["The Bog Standard","First prize, nine years running. One entrant."]]},under:{lair:"The Rehearsal Pit",look:[["The Low Ceiling","Mind your cap. Too late."],["Echo Post","Say something rude. It will say it back."],["Cousin Violet","We do not visit. We should not have visited."]],camp:[["The Web Site","Admin Eightlegs"],["Second Altos","Madame Flat"],["The Spinning Room","Auntie Bobbin"],["The Basement Flat","Mister Damp"]],mark:[["The Quiet Neighbours","Too quiet. They are listening. Good evening."],["The Choir Stalls","Everybody stands. Nobody is in tune."],["The Cloakroom","Coat hooks, I assume. I hope."],["The Draught Excluder","It does not."],["The Tuning Fork","Somebody hit it in the old days. We are still waiting."],["Sublet Row","Gnomes above me. Gnomes below me. Rent due."],["The Fire Exit","It leads further in. I have written to someone."],["The Night Shift","They only open when nobody is looking. Look away."]]},reach:{lair:"Her Grace's Wardrobe",look:[["The Cold Shoulder","Best view in the Reach. Not that it asked you."],["The Blue Nose","So was mine, by the top."],["Long Icicle","Points up. Everyone else points down."]],camp:[["The Moth Hole","Lady Cashmere"],["The Jumper Depot","Colonel Purl"],["The Ice Box","Old Chilblain"],["The Cold Larder","Cook Hoarfrost"]],mark:[["The Cold War","Separate beds. Separate hills, if they could manage it."],["The Ice Committee","Adjourned some ages ago. Minutes to follow."],["The Toast Rack","The toast is gone. So is whoever wanted toast."],["The Rolled Carpet","Somebody was moving house. They stopped."],["The Frozen Argument","When it thaws we will all hear the end of it."],["Upper Shivering","They have a fire. They did not offer."],["The Draughty Door","Were you born in a barn? Shut it."],["The Hardy Perennials","Hardy is one word for it. Smug is another."]]},heart:{lair:"Mortimer's Kitchen",look:[["The Last Stem","After this one, it is all kitchen."],["Rotten Row","Structurally, a suggestion."],["Mother's Finger","It is pointing at you. It knows what you did."]],camp:[["The Washing Up","Greasy Pan"],["Husk Row","The Late Mister Twitch"],["Compost Corner","Peelings"],["The Overdue","Bailiff Mould"]],mark:[["The Last Two at the Party","Go home. Both of you."],["The Dinner Table","Set for nine. Nobody got up."],["The Leftovers","He never finishes anything."],["The Rolling Pin","You do not want to see the pastry."],["The Skewer","Pointed. Like most remarks around here."],["Bin Lane","Collected on Thursdays. It is never Thursday."],["The Larder Door","Shut it. Shut it. SHUT IT."],["The Window Box","Somebody still waters them. That is the frightening part."]]}};var S$={fly:{name:"Old Fly Agaric",look:{cap:"tall",row:"amanita",style:0,cape:"cape",fur:"fur"},spell:"bolt",desc:"His own head. Warts and all. Gets angrier with experience.",stats:{},perLevel:["dmg",0.024]},puff:{name:"Short Fuse",look:{cap:"button",row:"pink",style:1,cape:"robe3",fur:"robe",r:0.66,dome:0.6},spell:"puff",desc:"Round. Explosive. A bit much for daytime.",stats:{area:0.15},perLevel:["area",0.014]},morel:{name:"High Horse",look:{cap:"morel",row:"brown",style:3,cape:"robe2",fur:"autumn",r:0.72},spell:"bonk",desc:"The morel high ground. Sturdy and slow.",stats:{armor:12,maxHp:30,speed:-0.08},perLevel:["maxHp",3.6]},enoki:{name:"Bad Hair Day",look:{cap:"broad",row:"frost",style:2,cape:"shade",fur:"beard",r:0.62,dome:0.4},spell:"zap",desc:"Conducts electricity. And himself, very quickly.",stats:{speed:0.12,maxHp:-20},perLevel:["rate",0.014]},glow:{name:"Night Light",look:{cap:"tall",row:"glow",style:0,cape:"robe",fur:"shade",warts:!1,curl:0.8},spell:"web",desc:"Glows in the dark. Cannot sleep because of it.",stats:{regen:0.5,pickup:0.2},perLevel:["regen",0.07]},ink:{name:"The Drip",look:{cap:"bell",row:"ink",style:4,cape:"robe",fur:"shade",r:0.58,dome:1,curl:0.2},spell:"beam",desc:"Ruins every carpet he owns.",stats:{crit:0.05},perLevel:["crit",0.014]},gold:{name:"Sunday Best",look:{cap:"flat",row:"gold",style:0,cape:"robe3",fur:"brown",r:0.82,dome:0.3},spell:"mine",desc:"For funerals and debt collection.",stats:{gold:0.25},perLevel:["luck",0.02]},frost:{name:"Winter Growth",look:{cap:"button",row:"bone",style:0,cape:"shade",fur:"beard",r:0.6,dome:0.7},spell:"star",desc:"Dormant until provoked. Slips out of trouble.",stats:{dodge:0.1},perLevel:["pspeed",0.024]},stink:{name:"Unwashed",look:{cap:"tall",row:"lime",style:4,cape:"autumn",fur:"leaf",warts:!1,curl:1.2,dome:1.1},spell:"stink",desc:"He has his own weather.",stats:{dur:0.2,thorns:8},perLevel:["dur",0.02]},pink:{name:"Pretty in Spite",look:{cap:"broad",row:"pink",style:1,cape:"robe",fur:"ember",r:0.9,dome:0.42},spell:"ring",desc:"He did not choose the colour. Do not mention the colour.",stats:{jumps:1,pickup:0.3},perLevel:["speed",0.01]},brood:{name:"Reluctant Father",look:{cap:"dome",row:"glow",style:1,cape:"cape",fur:"autumn",r:0.7,dome:0.55},spell:"minion",desc:"Things keep growing on him. They call him Dad.",stats:{xp:0.1},perLevel:["xp",0.01]},boom:{name:"Loud Cap",look:{cap:"bounce",row:"violet",style:2,cape:"robe3",fur:"robe",r:0.84,dome:0.4},spell:"grumble",desc:"Not a volume problem. A people problem.",stats:{kb:0.3,maxHp:15},perLevel:["kb",0.05]},garden:{name:"Green Thumb",look:{cap:"flat",row:"moss",style:1,cape:"leaf",fur:"brown",r:0.86,dome:0.34},spell:"sentry",desc:"He grew it himself. He talks to it. It answers.",stats:{regen:1,dur:0.1},perLevel:["area",0.012]},death:{name:"Mortimer's Cap",look:{cap:"tall",row:"death",style:0,cape:"robe3",fur:"ink",curl:1.1,dome:1.45},spell:"drop",desc:"Still warm. Half the health, half again the harm.",stats:{maxHp:-50,dmg:0.5,curse:0.15},perLevel:["critDmg",0.05]}},aY=Object.keys(S$),b7={spite:{name:"Old Spite",stat:"dmg",amt:0.05,ranks:10,cost:60,grow:1.5},bark:{name:"Bark",stat:"maxHp",amt:10,ranks:10,cost:50,grow:1.45},moss:{name:"Moss",stat:"regen",amt:0.2,ranks:5,cost:80,grow:1.7},hide:{name:"Tough Hide",stat:"armor",amt:3,ranks:6,cost:90,grow:1.65},quick:{name:"Quick Gills",stat:"rate",amt:0.03,ranks:8,cost:100,grow:1.6},legs:{name:"Spare Knees",stat:"speed",amt:0.03,ranks:5,cost:70,grow:1.7},wide:{name:"Personal Space",stat:"area",amt:0.04,ranks:6,cost:90,grow:1.6},eye:{name:"Withering Stare",stat:"crit",amt:0.02,ranks:6,cost:80,grow:1.6},luck:{name:"Four-Gilled Clover",stat:"luck",amt:0.06,ranks:6,cost:90,grow:1.65},brain:{name:"Ripe Mind",stat:"xp",amt:0.04,ranks:6,cost:80,grow:1.6},purse:{name:"Deep Pockets",stat:"gold",amt:0.08,ranks:5,cost:60,grow:1.6},reach:{name:"Grabby Roots",stat:"pickup",amt:0.12,ranks:5,cost:50,grow:1.6},reroll:{name:"Second Opinion",amt:1,ranks:5,cost:100,grow:1.8,desc:"Rerolls"},banish:{name:"Blocked List",amt:1,ranks:5,cost:100,grow:1.8,desc:"Banishes"},shelf:{name:"Longer Shelf",amt:1,ranks:2,cost:700,grow:4,desc:"Tome slots"},sleeve:{name:"Another Sleeve",amt:1,ranks:2,cost:900,grow:4,desc:"Spell slots"},wind:{name:"Second Wind",stat:"revive",amt:1,ranks:1,cost:2500,grow:1},many:{name:"Budding",stat:"count",amt:1,ranks:1,cost:4000,grow:1}},rY=Object.keys(b7);var j$={rain:{name:"Rain",when:"in the rain",tag:"You heal faster",note:"Mushrooms love rain. He will not admit it.",add:{regen:1.5}},gale:{name:"Wind",when:"in strong wind",tag:"You run faster and jump higher",note:"Hold on to your cap. It is your head.",add:{speed:0.12,jump:0.3}},mist:{name:"Mist",when:"in the mist",tag:"More hits miss you",note:"If you cannot see them, they cannot see you.",add:{dodge:0.15}},spores:{name:"Spore fall",when:"during a spore fall",tag:"You earn more XP",note:"Every mushroom has let go at once. Do not breathe in.",add:{xp:0.4}},moon:{name:"Big moon",when:"under a big moon",tag:"Twice the truffles, tougher monsters",note:"It does this now and then. Nobody sleeps.",add:{gold:1,curse:0.35}}},tY=Object.keys(j$);var w0=24,_J="#0c0c18",e0=Math.PI*2,{abs:W0,cos:N8,max:h9,min:M8,round:o0,sin:y9}=Math,j0=(J,Q)=>Math.sqrt(J*J+Q*Q),O8=[],l6=()=>Array(w0*w0).fill(""),u6=(J,Q)=>J>=0&&Q>=0&&J<w0&&Q<w0?O8[Q*w0+J]:"",$8=(J,Q,$)=>{if(J>=0&&Q>=0&&J<w0&&Q<w0)O8[Q*w0+J]=$},V8=(J)=>{for(let Q=0;Q<w0;Q++)for(let $=0;$<w0;$++)J($,Q)},f$=(J)=>J==="k"?_J:c0[J.slice(0,-1)][+J.slice(-1)],q=(J,...Q)=>{for(let $=0;$<Q.length;$+=2)$8(Math.floor(Q[$]),Math.floor(Q[$+1]),f$(J))},v$=new Set(["glow","ember","violet","frost","rot","lime","gold","pink","death","cape","fur","skin"]),J7=(J)=>{let[Q,$]=J.split(":"),Z=c0[Q];if(!$&&(Q==="fly"||Q==="amanita"))return[Z[6],Z[5],Z[4],c0.robe3[2],c0.robe3[1]];return[...$??(v$.has(Q)?"65432":"65321")].map((W)=>Z[+W])},x7=[0,1,0,-1,1,0,-1,0,1,-1,0,1,1,0,-1,0],Q0=(J,Q,$=!1)=>{let Z=J7(Q),W=w0+2,H=new Uint8Array(W*W),Y=w0,X=w0,U=0,F=0;for(let G=-1;G<=w0;G++)for(let O=-1;O<=w0;O++)if(J(O,G))H[(G+1)*W+O+1]=1,Y=M8(Y,O),X=M8(X,G),U=h9(U,O),F=h9(F,G);let K=U-Y+1,D=F-X+1;V8((G,O)=>{let N=(O+1)*W+G+1;if(!H[N])return;let M=!H[N-W],E=!H[N+W],V=!H[N-1],L=!H[N+1],C=D>5?x7[G*5+X&15]*0.8:0,I=$?j0((G-Y)/K-0.32,(O-X+C*0.6)/D-0.3)*1.25:(G-Y)/K*0.3+(O-X+C)/D*0.8;$8(G,O,Z[M?E?1:0:E?V?3:4:V?L?1:0:L?3:I<0.36?1:I<0.68?2:3])})},CJ=(J,Q)=>{let $=W0(Q-o0(Q)),Z=h9(0,Math.floor(J-$))+$;return j0(Z,0.3*Z+0.72)},g=(J,Q,$,Z,W)=>{let H=CJ($,J),Y=CJ(Z,Q);Q0((X,U)=>((X-J)/H)**2+((U-Q)/Y)**2<=1,W,!0)},f=(J,Q,$,Z,W,H=0)=>Q0((Y,X)=>{let U=M8(Y-J,J+$-1-Y),F=M8(X-Q,Q+Z-1-X);return U>=0&&F>=0&&U+F>=H},W),c6=0,p7=(J,Q,$,Z,W,H)=>{let Y=W-$,X=H-Z,U=h9(0,M8(1,((J-$)*Y+(Q-Z)*X)/(Y*Y+X*X||1)));return c6=U,j0(J-$-Y*U,Q-Z-X*U)},b$=(J)=>(Q,$)=>{let Z=!1;for(let W=0,H=J.length-2;W<J.length;H=W,W+=2){if(p7(Q,$,J[H],J[H+1],J[W],J[W+1])<0.36)return!0;if(J[W+1]>$!==J[H+1]>$&&Q<(J[H]-J[W])*($-J[W+1])/(J[H+1]-J[W+1])+J[W])Z=!Z}return Z},r=(J,Q)=>Q0(b$(J),Q),o=(J,Q,$,Z=Q)=>Q0((W,H)=>{let Y=J.length/2-1;for(let X=0;X<Y;X++)if(p7(W,H,J[X*2],J[X*2+1],J[X*2+2],J[X*2+3])<=Q+(Z-Q)*(X+c6)/Y)return!0;return!1},$),B=(J,...Q)=>{for(let $=0;$+3<Q.length;$+=2){let Z=h9(W0(Q[$+2]-Q[$]),W0(Q[$+3]-Q[$+1]),1);for(let W=0;W<=Z;W++)q(J,o0(Q[$]+(Q[$+2]-Q[$])*W/Z),o0(Q[$+1]+(Q[$+3]-Q[$+1])*W/Z))}},i0=(J,Q,$,Z,W,H=0,Y=1)=>Q0((X,U)=>W0(j0(X-J,U-Q)-$)<=Z/2&&((Math.atan2(U-Q,X-J)/e0-H)%1+1)%1<=Y-H,W),T9=(J,Q,$=!1)=>Q0((Z,W)=>{for(let H=0;H<J.length;H+=3)if(j0(Z-J[H],W-J[H+1])<=J[H+2])return!0;return!1},Q,$),l=(J,Q,$,Z,W=Z,H=Z)=>$.trim().split(/\s*[/\n]\s*/).forEach((Y,X)=>[...Y].forEach((U,F)=>{if(U===".")return;let K=U.charCodeAt(0);$8(J+F,Q+X,U==="#"?_J:K<58?c0[Z][K-48]:K>96?c0[W][K-97]:c0[H][K-65])})),n6=()=>{let J=[...O8],Q=($,Z)=>$>=0&&Z>=0&&$<w0&&Z<w0&&!!J[Z*w0+$]&&J[Z*w0+$]!==_J;V8(($,Z)=>{if(!J[Z*w0+$]&&(Q($-1,Z)||Q($+1,Z)||Q($,Z-1)||Q($,Z+1)))$8($,Z,_J)})},R=(J)=>{let Q=O8;O8=l6(),J(),n6(),O8=O8.map(($,Z)=>$||Q[Z])},QJ=(J)=>V8((Q,$)=>{if(J(Q,$))$8(Q,$,"")}),O0=(J,Q,$,Z,W,{a:H=0,g:Y=2.4,p:X=2,spots:U=[]}={})=>{let F=N8(H),K=y9(H),D=W.split(":")[0],G=(M,E)=>(M-J)*F+(E-Q)*K,O=(M,E)=>(E-Q)*F-(M-J)*K;V8((M,E)=>{let V=G(M,E),L=O(M,E);if(L>0&&(V/($-0.7))**2+(L/Y)**2<=1)$8(M,E,c0[D][o0(W0(V)*1.2-L)&1?1:2])});let N=(M,E)=>{let V=O(M,E);return V<=0.5&&(W0(G(M,E))/$)**X+(h9(0,-V)/Z)**X<=1};Q0(N,W),V8((M,E)=>{if(!N(M,E))return;let V=G(M,E),L=O(M,E);if(L>-0.5)return $8(M,E,J7(W)[0]);for(let C=0;C<U.length;C+=3)if(((V-U[C])/U[C+2])**2+((L-U[C+1])/(U[C+2]*0.8))**2<=1)$8(M,E,c0[D][7])})},tJ=(J,Q,$,Z,W)=>{Q0((H,Y)=>Y>=Q&&Y<=$&&W0(H-J)<=Z/2+(Y>$-2?0.8:0),W),V8((H,Y)=>{if(Y===Q&&W0(H-J)<=Z/2)$8(H,Y,J7(W)[4])})},h$=[-0.45,-0.45,0.2,0.15,-0.65,0.16,0.55,-0.35,0.16,0,-0.25,0.12],z9=(J,Q)=>h$.map(($,Z)=>Z%3===1?$*Q:$*J),Q8=(J,Q,$,Z,W,H,Y,X,U)=>R(()=>{tJ(J,Q,W,H,X),O0(J,Q,$,Z,Y,U)}),E8=(J,Q,$,Z="bone")=>R(()=>l(J,Q,"..666../.65554./6575474/6666666/..cb.../..db.../..db...",$,Z)),q9=(J,Q,$,Z="bone")=>R(()=>l(J,Q,".665./65754/66666/..c../..b..",$,Z)),b0=(J,Q,$,Z=1)=>{B(`${$}5`,J-Z,Q,J+Z,Q),B(`${$}5`,J,Q-Z,J,Q+Z),q(`${$}6`,J,Q)},M9=(J,Q,$,Z,W,H,Y=0)=>r(Array.from({length:W*2},(X,U)=>{let F=(U/W/2+Y)*e0,K=U%2?$:Z;return[J+N8(F)*K,Q+y9(F)*K]}).flat(),H),JJ=(J,Q,$,Z,W,H)=>R(()=>{o([J-Z,Q+Z,J-1,Q+1],0.4,W,$*0.8),R(()=>g(J,Q,$,$,H))}),b9=()=>{Q0((J,Q)=>Q>17&&Q<23&&((J-11.5)/10.4)**2+((Q-23)/5.2)**2<=1,"brown:32110"),q("brown3",6,20,15,21,18,20),q("moss5",4,19,19,19),q("moss4",3,20,20,20,8,18)},y7=(J,Q,$,Z)=>Q0((W,H)=>{let Y=W0(W-J),X=H-Q;return j0(Y-$*0.94,X)<=$||X>0&&X<=$*0.7&&Y<=$||X>$*0.7&&Y+X<=$*2.35},Z),Z9=(J,Q,$,Z=!0)=>{let W=(H,Y)=>{for(let X=1+H;X<=18+H;X++)for(let U=2+H;U<=17+H;U++)q(Y,U,X)};if(W(4,$),W(3,"bone1"),W(2,"bone3"),W(1,"bone5"),q($,3,19,4,20,5,21,18,2,19,3,20,4),f(2,1,16,18,J),B($,4,2,4,17),q(`${Q}5`,2,4,3,4,2,14,3,14),q(`${Q}3`,4,4,4,14),Z)q(`${Q}5`,15,1,16,1,17,1,17,2,17,3),q(`${Q}4`,17,16,17,17,15,18,16,18),q(`${Q}3`,16,2,16,17,17,18)},eJ={staff:[()=>{R(()=>{o([2.5,21.5,9,15],1.2,"wood"),q("wood6",4,19,6,17)}),R(()=>O0(10,14,4.6,4.4,"glow",{a:0.78,g:1.4,spots:[-1.5,-2,1]})),JJ(18,5.5,3.6,5,"ember:54322","ember"),q("gold6",13,3,21,11,15,15,9,8),q("gold7",17,4,18,4,17,5)},()=>{M9(16.5,7,5,9.5,9,"ember:65432",0.02),R(()=>{o([2.5,21.5,9,15],1.6,"wood"),q("gold5",4,19,6,17)}),R(()=>O0(10,14,5.2,5,"gold",{a:0.78,g:1.6,spots:[-1.5,-2.4,1.2]})),JJ(17,6.5,4.6,4,"gold:65432","gold"),q("gold7",15,5,16,5,15,6),q("rot4",3,5,21,18),q("ember5",6,3,20,15)}],bolt:[()=>{B("glow3",2,14,7,9),B("glow3",10,21,15,16),B("glow2",4,16,6,14),JJ(15.5,7.5,5.6,13,"glow:43322","glow"),q("glow6",13,5,14,5,13,6,14,6),q("spore2",4,9,5,9,4,10,5,10,14,20,15,20,14,21,15,21),q("spore3",9,4,20,16)},()=>{JJ(6.5,6,3.2,5,"ember:54322","glow"),JJ(17.5,17,3.2,8,"ember:54322","glow"),JJ(15.5,7.5,5.2,12,"ember:65432","glow"),b0(20,2,"gold"),b0(10,2,"gold"),q("gold6",21,13,3,12,9,21),q("spore2",21,12,12,21)}],puff:[()=>{f(9,19,6,3,"bone:32110",1),g(11.5,15,9,7,"bone"),q("bone2",7,13,11,16,16,15,15,12,8,17,18,12,5,16),q("bone1",13,18,17,17,6,11),R(()=>g(11.5,8.5,3,1.5,"bone:32221")),B("k",10,8,13,8),R(()=>l(5,1,"....6666...../.6666555.665./665555545554./6555544455443/.55444.44443./....4444....","ember")),q("ember5",3,5,20,6,2,2,21,1),q("ember4",4,8,19,9)},()=>{M9(11.5,11.5,6.5,11,8,"ember:54432",0.0625),R(()=>g(11.5,11.5,5.7,5.5,"bone")),l(8,9,"##....##/.##..##./.#g##g#./......../..####../.#....#.","ember","ember"),q("ember5",7,13,16,13),q("ember4",7,14,16,14);for(let J=0;J<8;J++)R(()=>g(o0(11.5+9*N8(J/8*e0)+0.5)-0.5,o0(11.5+9*y9(J/8*e0)+0.5)-0.5,1.6,1.6,"bone"))}],bonk:[()=>{M9(14.5,9,5.6,9.6,10,"gold:65443",0.02),R(()=>{o([2.5,21.5,13,11],1.3,"wood"),q("wood6",5,18,8,15)}),R(()=>O0(13.5,10,6,5.8,"glow",{a:0.78,g:1.8,spots:[-2.5,-2.5,1.2,2,-2.5,1]})),q("gold6",3,8,6,3,19,20,22,15)},()=>{M9(14,10,6.5,12.5,9,"ember:54332",0.02),M9(14,10,4,9,9,"gold:66554",0.02),R(()=>{o([2.5,21.5,12,12],1.7,"wood"),q("gold5",5,18,6,19,8,15,9,16)}),R(()=>O0(13,11,8.6,8,"gold",{a:0.78,spots:[-3,-3,1.7,3,-4,1.4,0.5,-1.5,1]})),q("rot4",3,3,21,21,3,11),q("ember5",2,7,18,21)}],star:[()=>{Q0((J,Q)=>{let $=J-11.5,Z=Q-11.5,W=j0($,Z),H=((Math.atan2(Z,$)/e0*4+W*0.045)%1+1)%1;return W<=4.4+7*(1-H)**1.5},"brown"),R(()=>g(11.5,11.5,4.2,4.2,"brown:65421")),l(9,9,"7....7/.7..7./..77../..77../.7..7./7....7","brown")},()=>{Q0((J,Q)=>{let $=J-11.5,Z=Q-11.5,W=j0($,Z),H=((Math.atan2(Z,$)/e0*8+W*0.05)%1+1)%1;return W<=6+5.8*(1-H)**1.2},"gold"),R(()=>g(11.5,11.5,5.4,5.4,"ember:54322")),l(8,8,"7..77..7/.7.77.7./..7777../77777777/77777777/..7777../.7.77.7./7..77..7","gold")}],web:[()=>{let J=(Q,$)=>[o0(11+N8(Q/8*e0)*$),o0(11+y9(Q/8*e0)*$)];for(let Q=0;Q<8;Q++)B("moss3",11,11,...J(Q,Q%2?14:11));for(let[Q,$]of[[10,"moss6"],[6.6,"moss5"],[3.4,"moss6"]])for(let Z=0;Z<8;Z++)B($,...J(Z,Q),...J(Z+0.5,Q*0.82),...J(Z+1,Q));for(let Q=0;Q<8;Q++)q("glow6",...J(Q,10));R(()=>l(13,13,".66../65554/44444/.33..","glow")),q("glow7",5,7,14,5)},()=>{g(11.5,11.5,10.8,10.8,"leaf:43211");for(let J of[0,5.4])for(let Q=2;Q<22;Q++)for(let $ of[-1,1])q("moss6",o0(11.5+$*J*Math.sqrt(h9(0,1-((Q-11.5)/10.5)**2))),Q);for(let J of[6,11,12,17])B("moss6",J===6||J===17?3:1,J,J===6||J===17?20:22,J);i0(11.5,11.5,10.6,1.2,"moss:66555");for(let[J,Q]of[[11,1],[11,22],[6,6],[16,6],[6,17],[16,17],[1,11],[21,11]])q("gold5",J,Q,J+1,Q),q("gold6",J,Q);R(()=>l(7,8,".66..66./65544554/65444443/.544443./..5443../...43...","rot"))}],ring:[()=>{Q0((J,Q)=>{let $=j0(J-11.5,(Q-13)*1.35);return $<=9.5&&$>=6.5},"moss:54321"),q("moss6",6,9,17,9,11,19,4,14);for(let[J,Q]of[[8,1],[1,5],[16,5],[3,14],[14,14]])E8(J,Q,"fly")},()=>{i0(11.5,12,6.2,2,"ember:65432");for(let[J,Q]of[[9,0],[2,4],[16,4],[1,12],[17,12],[6,18],[13,18]])q9(J,Q,"fly");E8(8,8,"gold")}],cap:[()=>{B("glow3",2,17,5,20,10,22,14,22),B("glow2",3,14,4,16),B("glow3",17,21,20,19),q("spore2",21,17,3,20),O0(11.5,11.5,10.5,8,"glow",{a:-0.3,g:4,spots:[-4.5,-3,1.8,2,-4.6,1.7,6,-2,1.3]})},()=>{o([1.5,21.5,9,14],0.4,"ember:54322",3),o([11,22,15,16],0.4,"ember:54322",2),q("ember5",6,22,18,20,21,17),R(()=>{o([7,9,3.4,6.5,3,2],2,"bone:65321",0.4),o([15,6,19.4,4.4,20,0.6],2,"bone:65321",0.4),O0(12,13,10.5,9,"rot",{a:-0.2,g:4})}),q("gold6",6,9,7,10,8,10,7,11,8,11,9,11,16,7,15,8,14,9,15,9,16,8,13,10),q("k",9,10,8,9,7,9,13,9,14,8,15,7),q("rot1",8,11,15,9)}],stink:[()=>{R(()=>{o([12,12,13,6],1.7,"bone:65321"),O0(13,5.5,3.6,4.6,"leaf",{p:1.5,g:0.6})}),R(()=>T9([5,15,3.8,9.5,12.5,4.2,15,13,4.4,19,16,3.4,8,18.5,3.4,13.5,18.5,3.6],"lime")),l(6,12,"##.....##/.##...##./#.......#/........./..##.##../.#..#..#.","ink"),B("lime4",5,8,4,6,6,4,5,2),B("lime4",20,9,21,7,19,5,20,3),q("lime5",2,20,20,21,1,10),q("beard6",1,4,3,4),q("beard2",2,5)},()=>{R(()=>T9([4.5,5,3.4,8.5,3.6,2.6,4,10,2.4],"lime")),q("lime6",3,15,8,9,1,14),q("lime4",9,8,4,17),R(()=>{g(13.5,16,7.4,6.4,"lime:65321"),f(9,21,10,2,"gold:54321")}),l(11,13,"..66../.6556./655556/.6446./..66..","pink"),R(()=>{f(11,6,6,4,"gold"),f(9,5,3,2,"gold:55443"),B("gold3",17,7,18,7)}),R(()=>g(19.5,4.5,2.6,2.6,"rot"))}],zap:[()=>{R(()=>{for(let J of[[4.5,8,6,11,11.5,13],[18.5,8,17,11,11.5,13],[11.5,4,11.5,13]])o(J,0.9,"bone:65443");r([8,11,15,11,12,15,17,15,8,23,10,18,6,18],"frost"),O0(4.5,8.5,3.4,3.6,"bone",{g:0.4}),O0(18.5,8.5,3.4,3.6,"bone",{g:0.4}),O0(11.5,4.5,3.8,4,"bone",{g:0.4})}),q("frost6",3,14,20,14,19,20),q("frost7",2,15,21,15,4,13,18,21,4,20,3,21)},()=>{for(let J of[-1,1])R(()=>{let Q=11.5+J*7.5;o([Q,8,Q+J*2,13,Q-J,14,Q+J*2,22],1.4,"ember:65432",0.5),O0(Q,9,3.6,4,"bone",{g:0.4})});R(()=>{r([8,5,15,5,13,11,18,11,8,23,11,15,6,15],"gold"),O0(11.5,6,5.6,5.4,"bone",{g:0.8})}),q("gold6",4,2,19,2,6,20,15,21),q("frost7",3,1,20,1)}],grumble:[()=>{R(()=>{f(3,10,10,12,"violet:54332",2),O0(8,10.5,7.4,8.8,"violet",{g:1.4,spots:z9(7,8.8)}),l(4,13,"##....##/.##..##./..#..#../......../..####../.#....#.","ink")});for(let[J,Q]of[[9.8,"violet:66554"],[13.4,"violet:55443"]])i0(7,14,J,1.9,Q,-0.13,0.13)},()=>{for(let J of[0,0.5])for(let[Q,$]of[[8.2,"gold:65443"],[11,"ember:54332"]])i0(11.5,14,Q,1.8,$,J-0.1,J+0.1);R(()=>{g(11.5,15,6.4,7,"violet:54332"),O0(11.5,8.5,9.5,7.4,"violet",{g:1.4,spots:z9(9.5,7.4)}),l(6,10,"###....###/.6##..##6./..6#..#6..","gold")}),R(()=>g(11.5,17.5,4.2,4.4,"rot:21100")),l(9,14,"666666/.6..6./....../.3443./344443","fly")}],mine:[()=>{R(()=>{T9([6.5,14,4.8,11.5,11.8,4.6,16.8,13.6,4.7,8.5,17,4,15,17,4],"brown:54210",!0),q("brown0",7,14,10,17,15,15,13,11,18,12,5,16,12,14,17,17),q("brown3",8,11,12,13,5,14,15,12)}),R(()=>{f(9,6,5,2,"stone"),g(11.5,3.5,2.5,2.5,"rot")}),q("rot5",6,2,17,2,7,5,16,5),q("rot6",11,2),Q0((J,Q)=>Q>19&&Q<23&&W0(J-11.5)<10.5-(22-Q)*1.5&&(Q>20||!!(J%3)),"moss:32110")},()=>{B("ember3",3,22,6,22),B("ember3",16,22,20,22),R(()=>{f(5,19,5,2,"rot:43211"),f(14,18,5,2,"rot:43211")}),R(()=>{T9([6.5,11.5,5,11.5,9.5,5,16.8,11.5,5,8.5,15.5,4.4,15,15.5,4.4],"brown:54210",!0),q("gold4",5,16,12,18,18,14,4,12,15,7),l(6,10,"55......55/.655..556./..6#..#6../..55..55..","gold"),B("k",9,16,10,15,13,15,14,16)}),M9(11.5,3.5,2.4,4.6,7,"ember:65543",0.1),q("rot4",11,3,12,3,11,4,12,4),b0(2,5,"gold"),b0(21,6,"gold")}],minion:[()=>{R(()=>{o([8,17,4.5,19],1,"skin:65432"),o([15,17,19,14.5],1,"skin:65432"),f(7,11,10,11,"skin:65432",2),O0(11.5,11.5,9.2,8.6,"glow",{g:1.4,spots:z9(9.2,8.6)})}),q("k",9,15,9,16,14,15,14,16,11,18,12,18,10,17,13,17),q("pink4",8,17,15,17),q("glow6",9,14,14,14),l(19,1,"6.6/656/.5.","pink"),l(1,4,"6.6/.5.","pink")},()=>{R(()=>f(11,8,2,5,"wood")),R(()=>{f(3,1,18,8,"bone"),l(5,2,"4..4..44..44/44.4.4..4.44/4.44.4..4.44/4..4.4..4.../4..4..44..44","rot")});for(let[J,Q]of[[1,"glow"],[16,"glow"],[8,"gold"]])R(()=>{let $=Q==="gold";l(J,$?11:13,$?"..6666../.665555./66555544/65554444/66666666":"..666../.66555./6655544/6666666",Q),l(J+1,$?16:17,$?"655544/6#55#4/6#55#4/65##54/655544/43..43":"65554/6#5#4/6#5#4/65554/43.43","skin")})}],beam:[()=>{o([11,12,23,0],2.6,"ink:75543"),o([11,12,23,0],1,"ink:66667"),q("ink7",17,12,13,3,20,9),R(()=>{o([2,21,8,15],1.7,"ink:63321"),O0(8.5,14.5,6,7.6,"ink:65321",{a:0.78,g:1.8})}),q("ink6",8,11,9,12,7,13),q("ink3",14,20,14,21,17,18),q("ink5",18,17)},()=>{for(let J of[-1,1])R(()=>{o([11.5-J*12,0,11.5+J*12,23],2.3,"pink:54321"),o([11.5-J*12,0,11.5+J*12,23],0.8,"gold:66655")});R(()=>{tJ(11.5,14,21,3,"ink:63321"),O0(11.5,15.5,6.4,13,"ink:65321",{p:1.8,g:1}),B("ink1",9,8,7,14),B("ink1",13,6,14,14),B("ink6",11,4,10,13),q("ink4",6,16,6,17,9,17,14,17,17,16,17,17,17,18)}),l(8,10,"77..77/.7..7.","ink"),q("ink7",1,11,21,12),q("gold5",11,0,3,14,20,9)}],drop:[()=>{B("fly3",4,2,4,6),B("fly2",7,0,7,3),B("fly3",11,1,11,3),B("fly2",16,0,16,3),B("fly3",19,2,19,6),Q8(11.5,13.5,8.8,8.2,20,5,"fly","fly:33210",{spots:z9(8.8,8.2)}),R(()=>g(4,20.5,2.6,1.6,"brown:53210")),R(()=>g(19,20.5,2.6,1.6,"brown:53210")),B("brown3",7,22,16,22),q("brown5",1,17,22,17,7,19)},()=>{M9(11.5,18,6,11.6,11,"ember:65432",0.02),QJ((J,Q)=>Q>22),Q0((J,Q)=>{let $=[7,9,4,1,5,2,0,3,6,2,4,8][(J-6)%12];return J>5&&J<18&&Q>=$&&Q<13},"gold:65443"),Q8(11.5,14.5,7.8,6.8,21,5,"fly","fly:33210",{spots:z9(7.8,6.8)}),q9(1,3,"fly"),q9(18,1,"fly"),B("ember5",2,1,2,1),B("ember4",21,7,21,8),B("ember4",3,9,3,10)}],sentry:[()=>{b9(),R(()=>{o([10,20,8.5,13],2,"pink:32110")}),R(()=>{f(11,7,8,4,"pink:43211"),f(18,5,3,8,"pink")}),R(()=>O0(8.5,11.5,7.4,8.6,"pink",{spots:[-3.5,-3,1.6,-0.5,-6,1.2]})),R(()=>{g(11.5,8.5,2.4,2.4,"mask:43210"),q("k",12,8,13,8,12,9,13,9)}),q("gold5",22,3,22,8,22,13),q("gold6",23,8)},()=>{b9();for(let J of[-1,1]){let Q=11.5+J*5.5;R(()=>o([Q-J,20,Q,15],1.2,"pink:32110")),R(()=>{f(J<0?1:17,11,6,3,"pink:43211"),f(J<0?1:21,10,2,5,"pink")}),R(()=>O0(Q,14.5,4.2,5,"pink",{g:1}))}R(()=>{f(9,9,6,11,"pink:65432",1),O0(11.5,9.5,7,8,"gold",{g:1,spots:[-3,-3,1.4,2.5,-4,1.3]})}),q("mask3",10,13,13,13),q("k",10,12,13,12,11,13,12,13,11,16,12,16);for(let J of[1,21])q("ember5",J,7,J+1,8),q("ember6",J+1,7),q("ember4",J,17,J+1,17);q("ember5",4,3,19,3),q("ember4",4,4,19,4)}],spike:[()=>{for(let[J,Q,$,Z]of[[17,14,4.6,12.5],[9.5,16,3.6,8.6],[4,18,2.4,4.6]])Q8(J,Q,$,Z,21,$*0.8,"violet","violet:32110",{p:1.25,g:1.4});Q0((J,Q)=>Q>19&&Q<23&&(J*7+Q*3)%5!==0&&J>0&&J<23,"brown:32110"),q("violet6",12,18,7,11,22,17)},()=>{M9(11.5,12.5,3,10.5,10,"ember:65432",0.03);for(let J=0;J<5;J++){let Q=J/5*e0,$=y9(Q),Z=-N8(Q);R(()=>{o([11.5,12.5,11.5+$*5,12.5+Z*5],1,"violet:32110"),O0(11.5+$*4.8,12.5+Z*4.8,3.1,6.6,"violet",{a:Q,p:1.3,g:1})})}R(()=>g(11.5,12.5,2.5,2.5,"gold"))}]},g7={spite:(J)=>{Z9(J,"gold","robe31"),l(6,4,"6........6/66......66/.666..666./..66..66../..6#..#6../........../.33333333./#3#33#33#3/.33333333./..#33#33..","fly","bone")},hurry:(J)=>{Z9(`${J}:43221`,"frost","glow1"),R(()=>g(11.5,10,4.6,4.6,"bone")),B("rot3",11,10,11,7),B("rot3",11,10,13,11),q("k",11,10),B("glow6",5,5,8,5),B("glow6",5,14,9,14),B("glow5",5,7,6,7),B("glow5",5,12,6,12),q("gold5",11,4,12,4)},spread:(J)=>{Z9(`${J}:43221`,"gold","violet0"),l(6,4,"666....666/66......66/6.6....6.6/...6..6.../....77..../....77..../...6..6.../6.6....6.6/66......66/666....666","violet")},many:(J)=>{Z9(`${J}:43221`,"gold","pink1",!1),q9(6,3,"gold"),q9(12,3,"glow"),q9(6,10,"glow"),q9(12,10,"gold")},knees:(J)=>{Z9(`${J}:43221`,"gold","lime0"),R(()=>{o([7,5,13,8,9.5,13],2,"flesh:65321",1.5),f(8,13,7,3,"rot"),B("fly3",8,12,10,12)}),R(()=>f(11,6,5,5,"bone",1)),q("rot4",13,7,13,8,13,9,12,8,14,8)},stem:(J)=>{Z9(`${J}:43221`,"wood","moss0"),R(()=>f(7,9,8,7,"bone",1)),R(()=>O0(10.5,8.5,5,4.4,"lime",{g:1})),l(9,11,"4.4/444/.4.","rot")},nap:(J)=>{Z9(`${J}:43221`,"bone","frost0"),Q0((Q,$)=>j0(Q-10,$-10)<=5&&j0(Q-12.6,$-8.6)>4.4,"gold:65443"),l(12,5,"666/.6./666","frost"),l(14,9,"55/.5/55","frost")},skin:(J)=>{Z9(`${J}:53221`,"brown","brown0",!1);for(let Q=6;Q<17;Q+=2)q("brown7",Q,2,Q,17);for(let Q=4;Q<17;Q+=2)q("brown7",16,Q);R(()=>l(7,5,"66666655/65555443/65555443/65555443/65554432/.655443./..5443../...43...","stone")),q("stone7",10,7,11,7,10,8,11,8)},remark:(J)=>{Z9(`${J}:63322`,"rot","bone0"),R(()=>{o([15,3,9,11],0.8,"frost:65432",1.8)}),B("frost2",14,4,8,13),q("ink1",7,14,7,15),q("rot4",10,15,11,15,12,14,13,15,6,15,14,15)},nag:(J)=>{Z9(`${J}:54321`,"pink","ink0"),R(()=>l(6,6,"..555.555../.556656655./55#######55/5#ggggggg#4/5##bbbbb##4/.4##ccc##4./..4444444..","rot","bone","pink")),B("ink7",5,4,7,5),B("ink7",16,4,14,5),q("ink7",11,3,11,4),B("ink7",7,15,6,16),B("ink7",14,15,15,16)},clover:(J)=>{Z9(`${J}:32110`,"gold","lime0"),B("lime4",11,10,12,14,14,16);for(let[Q,$]of[[8.5,6.5],[13.5,6.5],[8.5,11],[13.5,11]])g(Q,$,2.7,2.4,"lime");q("lime1",10,8,12,8,10,9,12,9,11,9),q("lime6",11,8,8,5,13,5)},study:(J)=>{Z9(`${J}:32110`,"gold","glow0"),R(()=>Q0((Q,$)=>W0($-9.5)<=4.6*(1-((Q-10.5)/6.6)**2),"bone")),R(()=>g(10.5,9.5,2.7,2.7,"glow")),f(10,8,2,4,"ink:00000"),q("glow6",9,8);for(let Q of[6,10,14])q("glow5",Q,Q===10?3:4);B("glow4",7,15,14,15)},hoard:(J)=>{Z9(`${J}:43221`,"fly","gold1"),R(()=>l(6,5,"ggg....ddd/ggg....ddd/655....443/655....443/655....443/6555..4443/.655554443/.65555443./..555443../...4433...","rot","bone")),q("glow5",10,7,11,7),q("glow6",10,6,11,6),q("spore2",10,3,12,4,9,3)},linger:(J)=>{Z9(`${J}:32110`,"violet","violet0"),R(()=>{f(6,3,10,2,"gold"),f(6,14,10,2,"gold:54321"),Q0((Q,$)=>$>4&&$<14&&W0(Q-10.5)<=0.6+W0($-9.5)*0.75,"frost:65433")}),l(8,6,".5555./..55.","ember"),q("ember5",10,10,11,11),B("ember5",9,13,12,13),q("ember5",10,12,11,12)},fling:(J)=>{Z9(`${J}:43221`,"gold","ember0",!1),R(()=>r([16,4,15,11,13,9,9,13,7,11,11,7,9,5],"gold")),B("ember6",6,7,8,5),B("ember6",10,16,13,13),B("ember5",5,15,7,13),QJ((Q,$)=>Q+$>38||Q>14&&$<3&&Q-$>14),q("ember1",15,1,16,2,17,3)},prickle:(J)=>{Z9(`${J}:43211`,"lime","rot0",!1),M9(10.5,9.5,3.4,6.6,9,"bone:65433",0.02),R(()=>g(10.5,9.5,2.9,2.9,"lime")),q("lime1",11,10,10,11,12,9);for(let[Q,$]of[[6,2],[15,2],[6,16],[15,16]])q("bone5",Q,$,Q+1,$,Q,$+1),q("bone1",Q+1,$+1)},greed:(J)=>{Z9(`${J}:43221`,"gold","gold0",!1);for(let Q=0;Q<16;Q++)q(Q%3?"stone5":"stone2",2+Q,o0(3+Q*0.85)),q(Q%3?"stone5":"stone2",17-Q,o0(3+Q*0.85));R(()=>{i0(9.5,8,2.7,1.6,"stone",0.5,1),f(6,8,8,7,"stone:65432",1)}),q("k",9,10,10,10,9,11,10,11,9,12)},worse:(J)=>{Z9(`${J}:43211`,"robe3","death0"),R(()=>l(6,4,"..66666../.6666665./666666655/6##666##5/6##666##5/66665665./.666#665../..66666../..6#6#5..","bone")),q("rot5",7,7,12,7),q("rot4",8,16,11,15,11,16)}},s6={badge:()=>{R(()=>{f(7,11,10,11,"bone",2),O0(11.5,12.5,10.4,10.4,"brown",{g:2})});for(let[J,Q]of[[8,5],[14,5],[8,9],[14,9]])q("brown0",J,Q,J+1,Q,J,Q+1),q("brown6",J+1,Q+1);B("rot4",10,6,13,9),B("rot4",10,9,13,6),q("rot5",11,7,12,8),B("rot3",9,5,9,5)},socks:()=>{let J=(Q,$,Z)=>R(()=>{r([Q,$,Q+6,$,Q+6,$+9,Q+11,$+12,Q+11,$+15,Q+9,$+16,Q+3,$+15,Q,$+11],Z)});J(9,2,"frost:43221"),J(3,2,"frost");for(let Q of[5,8])B("rot4",3,Q,9,Q),B("rot3",3,Q+1,9,Q+1);B("rot2",11,5,15,5),B("rot2",11,8,15,8),q("glow5",5,19,5,20,12,20,12,21,18,20),B("glow3",3,22,14,22),q("glow6",7,22,12,19)},poultice:()=>{R(()=>{g(11.5,12,9.6,8.8,"moss"),q("moss6",7,6,12,5,5,11,16,8),q("moss1",14,17,8,18,18,14,15,11)}),R(()=>{r([2,14,5,18,21,9,18,5],"bone"),B("bone2",5,15,18,8)}),R(()=>{g(12,11.5,3,2.6,"bone"),o([13,13,16,18],1.2,"bone")}),q("rot4",11,11,12,11,12,12,13,11,12,10),b0(19,3,"lime")},stem:()=>{R(()=>{o([7,17.5,16,5],3.7,"bone",3.3),g(6.5,17.5,5.4,4.4,"bone"),QJ((J,Q)=>j0(J-14,Q-0.5)<2.7||j0(J-18.6,Q-3)<2.8||j0(J-21,Q-7.5)<2.7);for(let J of[0,2.4,-2.2])B("bone2",7+J,16+J*0.7,12.5+J,8+J*0.7);q("bone1",9,19,5,20,7,21)}),q("brown4",2,20,3,21,4,22),q("brown3",10,21,1,18,6,22),q("bone5",20,1,21,4,17,1),q("bone3",22,10,18,12,22,2),l(15,16,".6./654/.4.","glow")},lint:()=>{R(()=>{Q0((J,Q)=>{let $=Math.atan2(Q-12,J-11.5);return j0(J-11.5,Q-12)<=8+y9($*11)*1.3+y9($*5)*0.8},"beard:54321",!0),B("beard1",6,12,9,9,13,10,14,13,11,15),B("beard5",8,15,10,17,14,17)}),B("fur3",15,7,19,4,21,5),R(()=>f(5,7,3,3,"spore:32211")),R(()=>g(16,15,2,2,"gold")),R(()=>l(9,18,".55/554/44.","lime"))},monocle:()=>{R(()=>g(10,10,8.4,8.4,"gold:65432")),g(10,10,6,6,"frost:43322"),B("frost6",6,9,9,6),B("frost6",6,11,11,6),B("frost5",12,14,14,10),B("frost5",11,13,14,13);for(let[J,Q]of[[18,13],[19,15],[20,17],[19,19],[17,21],[14,21]])q("gold5",J,Q,J+1,Q),q("gold3",J,Q+1)},comb:()=>{R(()=>{for(let J=4;J<20;J+=2)B(J%4?"autumn5":"autumn4",J,9,J,J===14?13:20);Q0((J,Q)=>J>0&&J<23&&Q>=3+((J-11.5)/7.5)**2&&Q<(J<3||J>20?21:11),"autumn")}),B("autumn6",5,7,17,7),B("glow5",5,13,8,15,11,14,14,17,18,16,20,18),B("glow3",5,18,9,17,12,19)},umbrella:()=>{R(()=>{i0(12.5,19.5,2.6,1.8,"wood",0,0.5),o([11.5,11,11.5,13.5,14.8,16,15,19],0.9,"wood:65332"),O0(11.5,11.5,10.4,9,"fly",{g:0.1,spots:z9(10.4,9)});for(let J of[1,5,6,11,12,17,18,22])q("fly6",J,12);B("robe32",7,10,9,4),B("robe32",16,10,14,4),q("gold5",11,1,12,1,11,2,12,2)})},boots:()=>{R(()=>{f(6,17,11,1,"stone:55555");for(let J of[18,20,22])B("stone6",6,J,16,J);q("stone4",16,19,15,19,6,21,7,21)}),R(()=>{r([5,3,13,3,13,9,19,11,20,14,5,14],"fur:65321"),f(4,14,18,2,"brown:53210"),f(4,2,11,3,"bone"),q("gold5",12,7,13,7,13,9,14,9,15,10)}),B("stone5",2,18,2,21),B("stone5",20,18,20,21)},dung:()=>{R(()=>{g(11.5,18.5,9.8,4,"brown:53210")}),R(()=>g(11,13,7,3.8,"brown:53210")),R(()=>{g(11.5,8.5,4.4,3.2,"brown:53210"),o([12,7,13,4,11,3],1.4,"brown:53210",0.4)}),R(()=>r([14,17,13,22,16,20,18,20,21,22,20,17],"glow:43211")),R(()=>{M9(17,14,3.4,5.2,9,"glow"),g(17,14,2,2,"bone"),B("rot4",17,13,17,15),q("rot4",16,13)}),q("k",4,6,5,6,19,5),q("beard6",3,5,6,5,18,4,20,4)},invoice:()=>{R(()=>{Q0((J,Q)=>J>3&&J<20&&Q>0&&Q<(J%4<2?23:21),"bone:65433")}),B("ink3",6,4,11,4);for(let J of[8,11,14])B("bone1",6,J,11,J),B("ink3",15,J,17,J);R(()=>g(16,4,2.3,2,"gold")),B("k",6,17,17,17),i0(13,15,4.6,1.5,"rot:44444"),l(10,13,"4.4.4.4/.4.4.4./4.4.4.4","rot")},sleeves:()=>{R(()=>r([8,5,15,5,16,21,7,21],"violet:65432"));for(let J of[-1,1])R(()=>{g(11.5+J*6.6,9.5,4.8,6.2,"violet:65443");let Q=11.5+J*6.6;B("violet3",Q-2,6,Q-2,13),B("violet3",Q+1,5,Q+1,14),R(()=>f(o0(Q-2.6),15,5,3,"gold"))});R(()=>{g(11.5,5,4.4,2.4,"bone")}),q("ink2",10,5,11,5,12,5,13,5),q("gold5",11,10,11,13,11,16),B("violet6",8,20,15,20)},letter:()=>{R(()=>{f(2,7,20,14,"bone"),B("bone1",3,8,11,14,12,14,20,8),B("bone2",3,19,8,14),B("bone2",20,19,15,14)}),l(6,9,"##......##/.###..###./..##..##..","rot"),q("rot4",8,12,9,12,14,12,15,12),R(()=>g(11.5,16,3,2.8,"rot")),q("rot6",11,15,12,16),B("rot5",5,5,4,3,6,1),B("rot5",11,5,10,3,12,1),B("rot5",17,5,16,3,18,1)},match:()=>{R(()=>o([4,21,14,9],1.4,"brown:75332")),R(()=>{g(16,7,3.8,4.6,"rot")}),q("rot6",14,5,15,4),R(()=>l(18,12,".6./.5./654/554/.4.","glow")),R(()=>l(10,16,".6./654/554/.4.","glow")),B("glow4",7,21,12,21),B("beard2",14,2,12,1),B("beard2",17,1,19,2,20,1),q("glow5",19,8,11,12)},spare:()=>{for(let J of[0,1])R(()=>{l(J?17:1,7,J?"....66/..6665/666655/66554./.554../..4...":"66..../5666../556666/.45566/..455./...4..","beard")});R(()=>O0(11.5,12,7.4,9.5,"violet",{g:3,p:1.7,spots:z9(7.4,9.5)})),B("violet5",8,18,8,20),B("violet5",11,18,11,22),B("violet5",15,18,15,20)},vest:()=>{R(()=>{Q0((J,Q)=>{let $=W0(J-11.5);return Q>1&&Q<22&&$<9&&(Q>9||$<7.6)&&!(Q<7&&$<3.4-(Q-2)*0.5)&&!(Q>4&&Q<11&&$>6.6)},"moss");for(let J of[9,13,17])B("moss1",4,J,19,J),B("moss5",4,J+1,10,J+1)}),B("gold4",11,7,11,21),B("gold2",12,7,12,21),R(()=>g(16,12,2.4,2.4,"glow")),q("glow7",16,11),l(5,14,"444/4.4","gold")},toupee:()=>{R(()=>{Q0((J,Q)=>{let $=(J-10.5)/9.6,Z=(Q-15)/8;return Q<17+[3,1,4,2,5,3,1,4,2,0,3,5][(J+1)%12]&&$*$+(Q<15?Z*Z:0)<=1},"fur:65321"),B("fur1",13,8,8,11,5,16),B("fur1",14,9,11,13,10,18),B("fur1",15,9,15,14,16,18),B("fur1",17,11,19,15),B("fur6",12,9,8,10,5,13)}),B("bone4",13,7,14,5,17,4),R(()=>M9(19,4,1.8,4.2,6,"ember:65543")),q("ember6",19,4,18,4,19,3)},beads:()=>{R(()=>{B("wood3",11,17,11,22),B("gold4",10,19,10,22),B("gold4",12,19,12,22),B("gold5",11,19,11,22)});for(let J=0;J<9;J++){let Q=(J/9+0.25)*e0;R(()=>g(11.5+N8(Q)*7.6,9.5+y9(Q)*6.8,J?2.4:3,J?2.4:3,J?J%3?"robe:65321":"glow":"gold"))}},kombucha:()=>{R(()=>{f(4,7,16,15,"frost:65432",2),f(5,9,14,12,"autumn:65432",1)}),g(11.5,10.5,6,1.7,"flesh:65432"),B("frost6",5,12,5,18),q("ember6",7,14,16,15,17,19,7,20,14,13),R(()=>{f(8,15,8,5,"bone"),l(9,16,".444../444444/..55..","rot")}),R(()=>{Q0((J,Q)=>Q>1&&Q<7&&W0(J-11.5)<(Q<5?6.6:8.6)-(Q===2?1:0),"rot"),B("gold4",5,5,18,5)}),q("rot6",8,3,11,3,14,3,17,3)},pill:()=>{R(()=>{let J=(Q,$)=>p7(Q,$,7,16,16,7)<=5.6;Q0(J,"bone"),Q0((Q,$)=>J(Q,$)&&Q-$>1,"lime:54321");for(let Q=6;Q<18;Q++)if(J(Q,Q-1))q("k",Q,Q-1)}),q("lime6",15,4,16,4,14,5),l(4,13,"##...##/.##.##./.#...#./......./..###../.#...#.","ink"),B("lime4",2,4,5,7),B("lime4",7,2,8,5),B("lime4",18,17,21,20),B("lime4",16,20,17,22)},cauldron:()=>{R(()=>{f(5,19,3,3,"ink:32110"),f(15,19,3,3,"ink:32110"),g(11.5,14.5,9.4,6.8,"ink:53211")}),R(()=>g(11.5,8.5,9.6,2.8,"ink:65321")),g(11.5,8.4,7.4,1.6,"lime:65443"),R(()=>g(8,6,2.2,2.2,"lime")),R(()=>g(14.5,4,1.8,1.8,"lime")),q("lime5",11,3,18,6,10,1),B("lime5",17,13,16,15,18,17),B("lime4",18,17,18,21),B("lime5",16,22,21,22),q("lime6",18,19)},hook:()=>{R(()=>{i0(15,4,2.1,1.5,"beard:65321"),f(14,6,3,10,"beard:65321"),i0(10,15.5,5.5,2.8,"beard:65321",0,0.5),r([3,15,3,8,9,14,6,14,6,15],"beard:65321")}),B("bone4",15,0,15,1),R(()=>f(9,8,3,3,"spore:32211")),q("glow5",20,8,21,8,20,9,21,9,6,3,7,3,6,4,7,4),q("spore2",19,15,20,15,19,16,20,16,2,20,3,20,2,21,3,21),q("spore3",10,3,18,20,21,12,2,5)},snack:()=>{R(()=>{g(11.5,7,7,4,"rot"),g(11.5,19,6,3.4,"rot:54321"),Q0((J,Q)=>Q>6&&Q<20&&W0(J-11.5)<=2.6+((Q-13)/5)**2*2.4,"flesh:65432")}),q("k",11,12,12,13,11,14),B("wood4",12,4,13,1),R(()=>l(14,1,".555/5554/444.","lime")),R(()=>{o([14,13,17,12,19,14,21,12],1,"cape:65432")}),q("k",20,11)},grudge:()=>{R(()=>{r([1,5,11,7,12,7,22,5,22,19,12,22,11,22,1,19],"robe3:53211")}),R(()=>r([3,3,7,3,11,5,11,19,7,17,3,17],"bone:65433")),R(()=>r([12,5,16,3,20,3,20,17,16,17,12,19],"bone:55433"));for(let J of[6,9,12])B("ink2",5,J,9,J+1),B("ink2",14,J+1,18,J);B("rot4",4,7,10,6),B("rot4",4,10,10,9),B("rot4",13,6,19,7),l(13,12,"#...#/.#.#./.4.4./...../.###./#...#","rot"),q("rot4",5,14,6,15,7,14)},twig:()=>{R(()=>o([2,20,10,13],1.7,"wood",1.5)),R(()=>{o([14,11,21,5],1.6,"wood",0.8),o([16,9,15,3],1,"wood",0.6)}),q("brown7",10,11,11,12,12,13,11,14,13,10,13,12,14,13),R(()=>l(16,1,".5554/55544/5444.","lime")),R(()=>l(3,13,"65./.55/..4","lime")),B("gold5",9,6,10,8),B("gold5",15,15,17,17),B("gold5",12,5,12,7)},flask:()=>{R(()=>{Q0((J,Q)=>{let $=W0(J-11.5);return Q>5&&Q<22&&$<=(Q<11?2.6:M8(9.6,2.6+(Q-10)*0.85))-(Q===21?1:0)},"beard:65432"),Q0((J,Q)=>Q>12&&Q<21&&W0(J-11.5)<=M8(8.6,1.4+(Q-10)*0.85),"glow:65432"),O0(11.5,5.5,5.4,4.8,"frost",{g:1.4})}),l(8,13,"...6.../.6.6.6./..666../6666666/..666../.6.6.6./...6...","frost"),q("frost6",3,9,19,8,20,11),q("glow5",4,13)},brunch:()=>{R(()=>o([6,10,1.5,6.5],1.5,"wood")),R(()=>g(13,13.5,9.4,7.6,"ink:65321")),g(13,13,7.4,5.5,"ink:11110"),T9([9.5,12,3,11.5,13.5,2],"mask:43321"),T9([16.5,14,3,14.5,12.5,1.6],"mask:43321"),g(9.5,11.5,1.5,1.5,"gold"),g(16.5,13.5,1.5,1.5,"gold"),l(14,9,"4545/3434","robe3"),l(8,16,"45454/34343","robe3"),B("beard4",9,4,10,3,9,1),B("beard4",14,4,15,3,14,1),B("beard4",19,5,20,3,19,2)},violin:()=>{R(()=>{o([12,11.5,20,3.5],1,"wood:54321"),o([19.5,2,21.5,4],0.9,"wood:65432")}),R(()=>T9([7,16.5,5,10,13.5,3,13,10.5,3.6],"fur:65321")),B("bone5",6,18,18,5),q("k",5,13,6,14,11,17,12,18,10,18),B("wood1",7,15,9,17),q("brown0",4,19,4,20,5,20),R(()=>B("wood5",14,22,22,12)),B("bone6",13,21,21,11)},slippers:()=>{for(let[J,Q]of[[5.5,12.5],[17.5,11.5]])R(()=>{g(J,Q,4.5,9.5,"bone:65432");let $=CJ(4.5,J),Z=CJ(9.5,Q);Q0((W,H)=>H<Q+1&&((W-J)/$)**2+((H-Q)/Z)**2<=1,"pink"),B("pink2",J-3,Q+1,J+3,Q+1),B("bone2",J-2,Q+3,J+2,Q+3),R(()=>g(J,Q-4,2.4,2.4,"bone"))});R(()=>r([12,8,14,8,12,12,14,12,9,20,11,14,9,14],"gold")),q("gold5",11,3,12,4,11,5,12,21,11,22),q("gold6",1,2,22,21,21,22,1,22)},echo:()=>{R(()=>g(17.5,4,1.8,1.8,"pink")),R(()=>g(15.5,6.5,3,3,"flesh:65321")),R(()=>g(12.5,9.5,4.5,4.4,"pink")),R(()=>{g(8.5,14.5,7,6.6,"flesh:65321");for(let J of[-0.3,0,0.3])B("pink3",9+J*5,9,11+J*14,15-J*6)}),R(()=>g(6.5,16.5,3.6,3.6,"pink:32110"));for(let J of[9.5,12.8])i0(8.5,15.5,J,1.9,"glow:65443",-0.05,0.13)},hog:()=>{R(()=>{r([3,2,9,5,4,10],"pink:54321"),r([20,2,14,5,19,10],"pink:54321"),g(11.5,12,9,7.8,"pink")}),l(6,8,"#6....6#../##....##..","face"),q("k",6,8,7,8,6,9,7,9,16,8,17,8,16,9,17,9),q("face4",6,8,16,8),q("pink4",8,8,8,9,9,8,10,8,11,8,12,8,13,8,9,9,12,9,13,9),R(()=>g(11.5,14,4.8,3.4,"pink:65433")),q("pink1",9,13,9,14,14,13,14,14),R(()=>{T9([9,20,2,12,19.6,2.4,14.5,20.2,1.8],"brown:53210")}),q("gold5",11,19,14,20)},mirror:()=>{R(()=>o([14,14,20,21],1.7,"gold:65421")),R(()=>g(9.5,9,8.4,8,"gold:65421")),g(9.5,9,6.2,5.8,"beard:54321"),R(()=>l(6,6,"..666../.65554./6575474/6666666/..cb../..db..","glow","glow")),B("beard6",4,9,7,4),B("beard6",13,13,15,9),b0(19,4,"gold",2)},knife:()=>{R(()=>{r([20,2,21,6,12,15,9,12],"beard:65432")}),B("beard6",19,4,12,12),R(()=>{o([10,14,4,20],1.9,"wood"),q("gold5",8,16,5,19)}),R(()=>{i0(16,17,4,2,"fly:65544",0.6,1.35),o([13,21,10,22],0.8,"fly:65544")}),q("bone5",18,14,19,16,19,18)},brows:()=>{R(()=>{g(11.5,14.5,8.5,7.6,"skin")});for(let J of[-1,1]){let Q=11.5+J*4;R(()=>g(Q,14.5,2,2,"mask:43210")),q("k",Q-J*0.5,14,Q-J*0.5,15,Q-J*1.5,15,Q-J*1.5,14)}R(()=>g(11.5,17,1.6,2,"flesh")),B("skin1",9,20,14,20);for(let J of[-1,1])R(()=>Q0((Q,$)=>{let Z=J*(Q-11.5),W=10.5-Z*0.62+h9(0,Z-7)*1.5;return Z>0&&Z<11&&$>=W-2.6-(Q%2?1.4:0)&&$<=W+1.4-h9(0,Z-7)*0.5+(Q%3?0:1)},"beard:65432"))},leech:()=>{R(()=>{o([19,20,13,21,8,18,9,12,13,8],2.2,"rot:54321",4.4)}),R(()=>g(15,6.5,4.4,4,"rot:65432")),R(()=>g(16.5,7.5,2.4,2.2,"rot:11110")),q("bone6",15,6,18,6,15,9,18,9),q("face4",11,4,12,4,11,5,14,2,15,2),q("k",12,5,15,3,14,3),B("rot1",6,16,9,17),B("rot1",7,13,10,14),l(3,5,"6.6/656/.5.","pink"),q("rot5",11,18,14,19)},straw:()=>{R(()=>{f(4,10,13,12,"frost:65432",1)}),f(6,11,9,9,"frost:22222"),R(()=>o([9,20,12,6,20,3],1.5,"bone"));for(let[J,Q]of[[9,18],[10,14],[11,9],[15,5],[19,3]])q("rot4",J,Q,J+1,Q,J,Q-1,J+1,Q-1,J+2,Q-1);B("ember4",6,20,14,20),B("ember5",6,19,8,19),B("frost6",5,12,5,19),b0(19,9,"gold"),q("gold5",5,5,20,14,3,7)},liqueur:()=>{R(()=>{g(11.5,15.5,8.6,6.8,"death"),f(9,5,6,5,"death"),O0(11.5,5.5,6,4.8,"lime:65433",{g:1.2})}),B("death6",5,13,5,17),R(()=>l(8,12,".666666./66666666/6##66##6/6##66##6/.666666./.6#66#6.","bone")),q("rot5",10,14,14,14),q("death7",3,6,20,8,21,7,2,9)},scroll:()=>{R(()=>r([4,17,17,17,20,22,7,22],"flesh:65443")),R(()=>r([5,14,19,14,17,17,3,17],"flesh:32221")),R(()=>{f(5,4,14,11,"flesh:65443"),f(2,1,20,4,"flesh:65321",1),q("rot4",1,2,1,3,22,2,22,3)}),l(7,7,".44...44./4..4.4..4/4...4...4/4..4.4..4/.44...44.","violet"),B("flesh1",8,19,15,19),B("flesh1",9,21,16,21)},cloud:()=>{R(()=>T9([4,20,2.6,8,20.5,2.6,15,20.5,2.6,19,20,2.6],"bone:54321")),R(()=>{Q0((J,Q)=>Q>9&&Q<21&&W0(J-11.5)<=2.4+h9(0,Q-16)*0.6+(Q<13?1.2:0),"ember:65443"),T9([5,8.5,3.7,9,5,4,14,5,4,18,8.5,3.7,11.5,9,4],"ember")}),B("ember2",6,10,8,9),B("ember2",12,7,15,8),Q0((J,Q)=>W0(j0((J-11.5)/2.2,Q-15)-3)<0.45&&Q>15,"bone:66655")},sign:()=>{R(()=>{f(5,1,14,21,"rot:65432",2)}),QJ((J,Q)=>j0(J-11.5,Q-6)<=3||J>4&&J<10&&Q-J>=-1&&Q-J<1&&Q<8),l(7,11,"66666..../...6...../..6..555./.6.....5./66666.5../......555","bone"),B("rot6",7,19,16,19)},compost:()=>{R(()=>{Q0((J,Q)=>Q>10&&Q<23&&W0(J-11.5)<=3+(Q-10)*0.75+x7[Q&15]*0.7,"brown:53210"),q("gold5",6,19,14,15,17,20,10,20,9,14),q("moss5",12,18,5,21,16,17),q("fly5",8,17,19,21),q("bone4",14,21,13,21)}),R(()=>{Q0((J,Q)=>{let $=W0(J-11.5),Z=Q-6.5;return $<=4.6&&W0(Z)<=5&&$+W0(Z)*0.8<=5.6},"rot"),B("rot6",9,5,11,7,13,5),B("rot3",11,7,11,10)}),b0(4,5,"gold",2),b0(20,8,"gold",1),b0(18,2,"gold")},clock:()=>{R(()=>{B("gold4",11,16,11,20),B("gold2",6,17,6,19),B("gold2",17,17,17,19),g(11.5,20.5,2,1.8,"gold"),f(5,19,3,4,"wood:54321",1),f(16,19,3,4,"wood:54321",1)}),R(()=>f(4,7,16,10,"fur:43211")),R(()=>{r([11,1,12,1,22,8,20,10,12,4,11,4,3,10,1,8],"moss")}),R(()=>g(11.5,12.5,3.8,3.8,"bone")),B("k",11,12,11,10),B("k",11,12,13,13),R(()=>{g(11.5,6.5,1.9,1.7,"glow")}),q("k",12,6),q("gold4",14,7,15,7)}},y$={spite:()=>{b9(),R(()=>{o([11.5,20,11.5,13],1.1,"moss:54321"),q("moss5",9,17,14,15,8,16,15,14),Q0((J,Q)=>{let $=W0(J-11.5);return Q<14.5&&(($/7)**2+((Q-9)/5.6)**2<=1||Q<8&&Q>0&&$<=1+Q%3||Q<7&&Q>2&&W0($-4.5)<(Q-1)*0.4)},"rot")}),l(7,7,"##......##/.6##..##6./..6#..#6../........../..######../..6#6#6#..","bone")},bark:()=>{b9(),R(()=>{f(5,9,14,11,"wood");for(let J of[8,11,15])B("wood1",J,13,J,18);B("wood5",6,13,6,17),r([2,21,5,17,6,21],"wood"),r([21,21,18,17,17,21],"wood:43211")}),R(()=>g(11.5,9,7.4,3.2,"brown:76532")),Q0((J,Q)=>W0(j0((J-11.5)/1.9,Q-9)-1.8)<0.4,"brown:33322"),q("brown2",11,9,12,9),R(()=>{o([16,7,17,3],0.6,"lime:54433"),l(14,1,"55.66/.5565/..5..","lime")})},moss:()=>{b9(),R(()=>g(11.5,15,9,6,"stone")),R(()=>{Q0((J,Q)=>((J-11.5)/9.4)**2+((Q-14)/8)**2<=1&&Q<13+x7[J&15]*2+(J%5?0:2),"moss"),q("moss6",8,8,13,9,16,11,5,12),q("moss1",10,11,14,12)}),B("moss5",9,6,9,3),B("moss5",14,6,14,4),q("glow6",9,2,14,3),R(()=>l(17,2,".6./.5./654/554/.4.","glow"))},hide:()=>{R(()=>{r([4,1,7,4,16,4,19,1,22,4,18,8,18,14,22,19,19,22,15,18,13,22,10,22,8,18,4,22,1,19,5,14,5,8,1,4],"brown")});for(let[J,Q]of[[7,7],[16,7],[7,15],[16,15]])q("brown7",J,Q);B("brown1",11,5,11,18);for(let J of[7,10,13,16])B("brown7",10,J,13,J);q("brown1",14,10,8,12,15,13,8,9),q("stone6",3,3,20,3,3,20,20,20)},quick:()=>{g(12.5,11.5,9.6,9.6,"glow:65432"),V8((J,Q)=>{let $=J-12.5,Z=Q-11.5,W=j0($,Z);if(W<8&&W>2.6)q(o0(Math.atan2(Z,$)/e0*22+W*0.25)&1?"glow1":W>5.5?"glow3":"glow2",J,Q)}),R(()=>g(12.5,11.5,2.4,2.4,"glow")),B("glow4",1,5,4,2),B("glow3",1,9,1,14),B("glow4",2,18,5,21)},legs:()=>{for(let J of[-1,1])R(()=>{let Q=11.5+J*4.5;o([Q,19,Q+J*1.5,14,Q,6],2,"flesh:65321"),q("flesh7",Q+J*1.5,13,Q+J*1.5,14,Q+J*0.5,13,Q+J*0.5,14,Q+J*2.5,13),f(Q-2,7,5,1,"lime:55555"),f(Q-2,5,5,2,"bone"),r(J<0?[2,1,9,1,9,4,3,4]:[21,1,14,1,14,4,20,4],"rot"),B("robe31",J<0?2:14,1,J<0?9:21,1)});b9()},wide:()=>{for(let J=0;J<16;J++){let Q=(J+0.5)/16*e0,$=o0(11.5+N8(Q)*9),Z=o0(11.5+y9(Q)*9);if(J%4!==3&&J%4!==0)q("violet5",$,Z,$,Z+1,$+1,Z)}for(let J=0;J<3;J++)B("violet6",11-J,1+J,12+J,1+J),B("violet6",11-J,22-J,12+J,22-J),B("violet6",1+J,11-J,1+J,12+J),B("violet6",22-J,11-J,22-J,12+J);Q8(11.5,11.5,5.4,4.8,17,5,"violet","bone:63321",{g:0.4,spots:z9(5.4,4.8)}),q("k",10,14,13,14,11,16,12,16)},eye:()=>{b9(),R(()=>{o([10,20,9,16,12,13],1.2,"moss:54321"),l(3,15,".44../44333/..33.","autumn")}),R(()=>g(12,8.5,8,7,"mask:43210")),R(()=>g(12.5,9.5,3.4,3.4,"autumn:65432")),q("k",12,9,13,9,12,10,13,10,12,11,13,11),B("rot5",5,10,8,11),B("rot5",19,11,17,12),B("rot5",6,13,9,13),R(()=>Q0((J,Q)=>((J-12)/8.6)**2+((Q-8.5)/7.6)**2<=1&&Q<=6.5+(J-12)*0.12,"autumn:65321"))},luck:()=>{b9(),R(()=>o([12,20,11,15,11.5,10],0.9,"lime:54321"));for(let[J,Q,$]of[[11.5,7,0],[8,10.5,-e0/4],[15,10.5,e0/4],[11.5,14,e0/2]])R(()=>O0(J,Q,4.2,5,"lime",{a:$,g:1.4,spots:[-1.5,-2,0.8,1.8,-2.4,0.8]}));R(()=>g(11.5,10.5,1.5,1.5,"gold"))},brain:()=>{b9(),R(()=>tJ(11.5,13,20,4,"pink:33210")),R(()=>{T9([6,9,4.4,9,5.6,4,14,5.6,4,17,9,4.4,11.5,10,4],"pink"),B("pink2",11,2,12,5,11,8,12,12),B("pink2",4,8,7,7,8,9,6,11),B("pink2",19,8,16,7,15,9,17,11),B("pink2",8,4,9,6),B("pink2",15,3,14,5)}),b0(3,3,"gold"),b0(20,3,"gold")},purse:()=>{R(()=>{g(11.5,15.5,9,6.8,"fur:54321"),Q0((J,Q)=>Q>2&&Q<10&&W0(J-11.5)<=2.8+W0(Q-8)*0.85-(Q===3?J%3:0),"fur:65321"),f(7,8,10,2,"gold"),o([16,9,19,12],0.7,"gold")}),R(()=>g(11.5,16,3.8,3.8,"gold")),l(10,14,".21./2112/.12.","gold"),R(()=>g(4.5,20.5,2.5,2,"gold")),R(()=>g(18.5,20.5,2.5,2,"gold"))},reach:()=>{b9(),R(()=>{for(let J of[[11,20,11,14,6,10,4,4],[11,20,11,13,10,9,10,3],[12,20,12,14,16,10,16,4],[12,20,13,16,18,14,21,9]])o(J,1.7,"wood",0.7)}),R(()=>g(12.5,7,3.2,3.2,"glow")),q("glow7",12,6,2,9,20,4),B("wood1",11,15,12,19),R(()=>{o([15,12,14,8],0.8,"wood")})},reroll:()=>{b9(),R(()=>{r([11,4,20,8,20,17,11,21,3,17,3,8],"bone:33321"),r([11,4,20,8,12,12,3,8],"bone:65554"),r([12,12,20,8,20,17,12,21],"bone:22221")});for(let[J,Q]of[[11,8]])q("pink3",J,Q,J+1,Q,J,Q-1,J+1,Q-1);q("pink2",5,11,5,12,9,17,9,18,7,14,7,15),q("pink1",14,13,14,14,18,15,18,16,14,18,18,11),R(()=>{B("lime4",11,5,11,4),l(7,1,"555..666/45555655/...55...","lime")})},banish:()=>{R(()=>{f(3,3,17,20,"wood",1)}),R(()=>{f(5,6,13,15,"bone:65433")}),R(()=>f(8,1,7,4,"stone",1));for(let J of[9,12,15,18])B("ink3",7,J,J===15?13:15,J);B("rot4",6,10,16,8),B("rot4",6,13,16,11),R(()=>{o([13,13,20,20],1.3,"rot"),o([20,13,13,20],1.3,"rot")})},shelf:()=>{let J=(Q,$,Z,W,H)=>R(()=>{f(Q,$,Z,W,H),B("gold5",Q+1,$+2,Q+Z-2,$+2)});J(3,5,4,12,"rot:54321"),J(8,7,3,10,"glow"),J(12,4,4,13,"violet"),R(()=>{o([18,15.5,21,7],1.5,"lime")}),R(()=>{f(1,17,22,3,"wood"),r([4,20,8,20,4,23],"wood:43211"),r([19,20,15,20,19,23],"wood:43211")}),q9(8,1,"fly")},sleeve:()=>{R(()=>{r([1,22,1,14,5,9,11,5,17,9,21,19,19,21,14,17,9,22],"robe"),B("robe2",5,13,4,20),B("robe2",9,10,12,16),B("robe5",7,10,7,16),o([11,5,17,9.5,20.5,20],1.2,"gold")}),R(()=>{g(16,5.5,2.8,2.8,"skin");for(let J of[[14,4,12,1],[16,4,16,0],[18,4,20,1],[18,6,21,6]])o(J,0.9,"skin",0.6)}),q("violet6",22,3,10,2,21,10),q("violet5",6,5,3,9,22,13)},wind:()=>{R(()=>{o([1,18,15,18,20,16.5,20,13,17,12,15,14],1.1,"beard",0.7),o([3,21.5,17,21.5],0.8,"beard")}),R(()=>{f(7,8,7,9,"glow:66554",1),O0(10.5,9,6.6,5.4,"beard",{g:0.6}),q("k",9,11,9,12,12,11,12,12)}),Q0((J,Q)=>W0(j0((J-10.5)/2.4,Q-2.4)-1.4)<0.42,"gold:65443"),q("glow5",3,13,20,8,18,6,3,6),B("beard4",1,15,4,15)},many:()=>{b9(),R(()=>{tJ(11.5,12,20,6,"bone:63210"),f(11,3,2,4,"bone:33221"),O0(12,3.5,3.2,3,"gold",{g:0.8}),O0(11.5,12.5,7.6,7,"pink",{spots:[-4,-2.5,1.4,4,-2.4,1.3]})}),E8(0,14,"pink"),E8(16,13,"pink")}},h7=(J,Q)=>R(()=>r([11,J,12,J,19,J+7,19,J+10,12,J+4,11,J+4,4,J+10,4,J+7],Q)),i6={maxHp:()=>{y7(11.5,8.5,5.4,"rot"),Q0((J,Q)=>{let $=W0(J-11.5),Z=W0(Q-11.5);return h9($,Z)<5&&M8($,Z)<2},"bone:66655")},regen:()=>{Q0((J,Q)=>{let $=W0(J-10.5),Z=W0(Q-12.5);return h9($,Z)<9&&M8($,Z)<4&&$+Z<12},"lime"),R(()=>l(14,1,"....666./..65555/.655554/655454./65544../.443...","moss"))},armor:()=>{R(()=>Q0((J,Q)=>{let $=W0(J-11.5);return Q>2&&Q<21&&$<=(Q<9?8.6:6.6-(Q>16?(Q-16)*0.8:0))&&!(Q<6&&$<3.2-(Q-3)*0.6)&&!(Q>8&&$>6.6)},"stone")),B("stone1",11,7,11,18),B("stone6",12,7,12,15),B("stone2",6,13,17,13),q("gold5",5,6,18,6,8,16,15,16)},dodge:()=>{for(let[J,Q]of[[17,"shade:22222"],[12.5,"shade:33333"]])R(()=>{f(J-2.5,11,6,9,Q,1),O0(J,11.5,5,7,Q,{g:0.1})});R(()=>{f(3,11,7,10,"skin:65432",1),O0(6.5,11.5,5.6,7.4,"glow",{g:1})}),q("k",4,14,4,15,7,14,7,15),B("k",5,17,6,17)},shield:()=>{g(11.5,11.5,10,10,"glow:65321"),g(11.5,11.5,7.8,7.8,"glow:21110"),i0(11.5,11.5,6.6,1.4,"glow:66655",0.52,0.72),q("glow6",16,16,17,15),E8(8,9,"glow")},dmg:()=>{R(()=>r([20,2,21,3,20,7,10,16,7,13,16,3],"beard")),B("beard2",19,4,9,14),R(()=>{o([5,11,12,18],1.1,"gold")}),R(()=>{o([7,16,3,20],1.1,"wood"),g(3.5,20,1.8,1.8,"rot")})},rate:()=>{R(()=>r([14,1,4,13,10,13,8,22,19,9,13,9,17,1],"gold"))},area:()=>{f(9,9,6,6,"violet",1);for(let J=0;J<4;J++){let Q=J%2?1:-1,$=J<2?-1:1;Q0((Z,W)=>{let H=(Z-11.5)*Q,Y=(W-11.5)*$;return H<10&&Y<10&&(H>8&&Y>4||Y>8&&H>4||H>5&&Y>5&&W0(H-Y)<1.5)},"violet:66554")}},pspeed:()=>{R(()=>r([12,5,21,11,21,12,12,18,12,14,6,14,6,9,12,9],"ember")),B("ember5",1,8,4,8),B("ember4",1,11,3,11),B("ember5",1,15,4,15),B("ember4",5,5,9,5),B("ember4",5,18,9,18)},dur:()=>{R(()=>{Q0((J,Q)=>Q>3&&Q<20&&W0(J-11.5)<=0.9+W0(Q-11.5)*0.72,"frost:65322"),Q0((J,Q)=>Q>6&&Q<11&&W0(J-11.5)<=W0(Q-11.5)*0.72-0.4,"gold:55544"),Q0((J,Q)=>Q>14&&Q<19&&W0(J-11.5)<=(Q-13)*1.1,"gold:65443"),q("gold5",11,11,11,13,12,12),f(4,2,16,3,"wood",1),f(4,19,16,3,"wood",1)})},count:()=>{for(let[J,Q,$]of[[6,16,4],[17,16,4],[11.5,7,4.8]])R(()=>{g(J,Q,$,$,"glow"),q("glow6",o0(J-1),o0(Q-1))})},pierce:()=>{for(let J of[5,12])R(()=>{f(J,2,4,20,"stone:65432",1),B("stone1",J+1,7,J+2,9),B("stone1",J+2,14,J+1,17)});R(()=>{f(1,11,17,2,"bone"),r([17,7,22,11,22,12,17,16],"rot")});for(let J of[3,10])q("gold5",J,8,J,15,J-1,7,J-1,16)},crit:()=>{i0(11.5,11.5,7.6,2.2,"rot");for(let[J,Q,$,Z]of[[11,1,2,6],[11,17,2,6],[1,11,6,2],[17,11,6,2]])R(()=>f(J,Q,$,Z,"bone:65544"));f(10,10,4,4,"gold",1)},critDmg:()=>{M9(11.5,11.5,6.4,11.6,9,"rot",0.03),M9(11.5,11.5,5.4,8.8,9,"gold:65544",0.03),f(10,5,4,7,"ink:11110"),f(10,14,4,3,"ink:11110")},kb:()=>{R(()=>{f(2,9,8,7,"flesh:65321",1),f(1,9,3,7,"robe3"),f(8,7,7,11,"flesh",2)});for(let J of[9,12,15])B("flesh1",11,J,14,J);B("gold5",17,6,19,4),B("gold5",17,18,19,20),i0(9,12.5,9.6,1.6,"gold:65443",-0.09,0.09),i0(9,12.5,12.6,1.5,"gold:44332",-0.08,0.08)},speed:()=>{R(()=>{r([10,4,16,4,16,11,21,14,21,18,8,18,9,11],"fur:65321"),f(8,17,14,3,"brown:43210")}),R(()=>f(9,3,8,3,"gold")),R(()=>l(1,5,"6666..../56666.../.5666666/..566655/...5565./....55..","beard")),B("beard3",2,15,5,15),B("beard3",1,18,5,18)},jump:()=>{R(()=>r([11,1,12,1,20,9,20,10,15,10,15,15,8,15,8,10,3,10,3,9],"lime"));for(let[J,Q]of[[17,"stone6"],[19,"stone5"],[21,"stone6"]])B(Q,7,J,16,J);q("stone4",16,18,7,20)},jumps:()=>{h7(12,"lime:54321"),h7(6,"lime"),h7(0,"lime:66555"),QJ((J,Q)=>Q<1)},luck:()=>{R(()=>o([12,13,13,18,16,21],0.9,"moss:54321"));for(let[J,Q]of[[7.5,6.5],[15.5,6.5],[7.5,14],[15.5,14]])g(J,Q,4.4,4,"moss");B("moss1",11,10,8,7),B("moss1",12,10,15,7),B("moss1",11,11,8,14),B("moss1",12,11,15,14)},xp:()=>{R(()=>{r([11,1,12,1,18,8,18,14,12,22,11,22,5,14,5,8],"glow")}),B("glow6",11,2,9,9,9,14,11,21),B("glow3",9,9,17,9),B("glow6",6,8,9,9),B("glow3",14,10,14,15,12,20)},gold:()=>{for(let[J,Q]of[[6.5,16.5],[16.5,16.5],[11.5,8.5]])R(()=>{g(J,Q,5,4.4,"gold"),q("gold2",J+1,Q+1,J-3,Q+1,J+3,Q-1,J,Q-2),q("gold1",J-1,Q+3,J+2,Q+3),q("gold6",J-2,Q-2)});b0(20,5,"gold"),q("gold6",3,8)},pickup:()=>{R(()=>{i0(11.5,13,6.4,5,"rot",0,0.5),f(3,7,5,7,"rot"),f(16,7,5,7,"rot:54432")}),f(3,5,5,4,"mask:43210"),f(16,5,5,4,"mask:43210"),R(()=>g(11.5,8,1.8,1.8,"glow")),q("gold5",5,2,18,2,11,2,4,3,6,1,17,1,19,3)},thorns:()=>{R(()=>{for(let J of[[4,16,1,11,7,14],[9,14,6,8,11,12],[14,11,11,4,16,9],[7,17,11,21,10,14],[12,14,17,18,15,11],[17,9,22,13,18,6]])r(J,"bone:65433");o([2,21,6,15,13,12,17,8,20,1],1.7,"moss",1.2)}),R(()=>l(17,16,".6./.5./654/554/.4.","rot"))},leech:()=>{R(()=>Q0((J,Q)=>{let $=W0(J-11.5);return Q>1&&(Q<13?$<=(Q-1)*0.62:j0($,Q-13.5)<=7.4)},"rot")),q("rot6",8,12,8,13,9,11,8,14),l(8,13,"66..66./66..66./6...6../","bone"),q("k",8,12,9,12,12,12,13,12)},curse:()=>{R(()=>T9([5,17,3.4,11.5,18.5,3.6,18,17,3.4],"death:54321")),R(()=>l(5,2,"...666666..../..66666665.../.6666666655../.6666666655../.6##666##55../.###66###55../.###66###5.../.6666#66655../..666##6655../...666665..../...6#6#6#..../...6#6#6#....","death")),q("rot5",8,7,13,7),q("death6",3,9,20,7,19,12)},elite:()=>{R(()=>{r([2,6,7,11,11,3,12,3,16,11,21,6,19,19,4,19],"gold"),f(4,17,16,3,"gold:54321")}),q("rot5",11,13,12,13,11,14,12,14),q("rot4",11,15,12,15),q("glow5",6,15,7,15,16,15,17,15);for(let[J,Q]of[[2,5],[11,2],[21,5]])R(()=>g(J+(J===11?0.5:0),Q,1.5,1.5,"rot"))},revive:()=>{i0(11.5,13,8.4,2.8,"gold",0.02,0.74),R(()=>r([11,0,18,5,11,10],"gold")),R(()=>y7(11.5,12.5,2.7,"rot"))}},m7={xp:()=>{Q8(11.5,13,8.8,9.6,21,4,"glow","glow:43210",{spots:[-3.5,-4,1.5,3,-5.5,1.3,5,-2,1]}),b0(3,4,"glow"),b0(20,18,"glow"),q("glow6",20,3,3,19)},gold:()=>{R(()=>{T9([7,12,4.6,12,10,5,16.5,13,4.6,9,16.5,4.6,14,17,4.6],"gold",!0),B("gold2",8,16,11,14,13,16),B("gold2",14,10,17,12),q("gold1",12,18,16,16,6,13),q("gold6",8,10,9,9,9,10)}),b0(19,4,"gold",2),b0(3,5,"gold")},spore:()=>{R(()=>{f(7,8,9,9,"pink"),f(8,9,3,3,"spore:66666")}),R(()=>f(16,3,5,5,"pink")),R(()=>f(2,16,5,5,"pink")),f(3,3,3,3,"spore:32211"),f(18,16,3,3,"spore:32211"),q("spore3",11,3,12,20,20,12)},kills:()=>{R(()=>{f(6,10,12,12,"bone:63321",2),O0(11.5,11.5,9.8,9,"fly",{a:0.12,g:1.4,spots:z9(9.8,9)})}),l(8,14,"#.#..#.#/.#....#./#.#..#.#/......../..####../...55...","rot"),B("k",14,2,12,5,14,7,13,9)},time:()=>{R(()=>{f(10,1,4,3,"gold"),o([18,5,19,4],0.9,"gold")}),R(()=>g(11.5,13,9.2,9,"gold")),R(()=>g(11.5,13,6.6,6.4,"bone")),B("k",11,13,11,9),B("k",12,13,14,15),q("bone1",11,7,12,7,11,19,12,19,5,13,18,13),q("rot4",11,13,12,13)},heart:()=>{y7(11.5,8.5,5.4,"rot"),q("rot6",5,7,6,6,5,8,6,7)},shield:()=>{R(()=>r([3,3,11,1,12,1,20,3,20,12,17,18,12,22,11,22,6,18,3,12],"glow:65321")),r([5,5,11,3,11,20,8,17,5,12],"glow:43322"),r([12,3,18,5,18,12,15,17,12,20],"glow:22211"),E8(8,8,"gold")},lock:()=>{R(()=>{i0(11.5,9,5.8,3,"stone",0.5,1),f(4,9,4,4,"stone"),f(15,9,4,4,"stone")}),R(()=>f(3,11,18,11,"gold",1)),l(10,14,"####/####/.##./.##.","ink")},check:()=>R(()=>r([2,12,5,9,9,13,18,3,21,6,9,20],"lime")),star:()=>{M9(11.5,12.5,4.9,11.2,5,"gold",-0.25),q("gold6",10,8,9,10,10,9)},skull:()=>R(()=>l(4,4,"....6666666...../..66666666655.../.6666666666555../.66666666666552../6666666666665552/6666666666665552/66####666####552/66####666####552/66####666####552/666##66#66##5552/.666666##666552./..6666666665522./...66666665522../...6#66#66#52.../...6#66#66#52.../....6.66.65.....","bone")),map:()=>{R(()=>{r([2,5,8,2,8,18,2,21],"flesh:65433"),r([8,2,15,5,15,21,8,18],"flesh:43322"),r([15,5,21,2,21,18,15,21],"flesh:65433")});for(let[J,Q]of[[4,16],[6,13],[9,12],[11,14],[13,12]])q("k",J,Q);l(16,6,"4..4/.44./.44./4..4","rot"),q("moss4",4,8,5,7,4,7,11,7,12,7,12,8),B("glow3",10,17,14,19)},reroll:()=>{for(let J of[0,0.5])i0(11.5,11.5,8,3.2,"lime:65543",J+0.06,J+0.4);R(()=>r([13,6,22,6,18,11,17,11],"lime")),R(()=>r([1,17,10,17,6,12,5,12],"lime"))},banish:()=>{Q8(11.5,12,5.8,5.4,17,4,"brown","bone:33210",{g:1});let J=CJ(10.5,11.5);R(()=>Q0((Q,$)=>{let Z=j0(Q-11.5,$-11.5);return Z<=J&&(Z>=7.9||W0(Q-$)<1.8)},"rot"))},skip:()=>{R(()=>r([3,4,11,11,11,12,3,19],"ember")),R(()=>r([11,4,19,11,19,12,11,19],"ember")),R(()=>f(19,4,3,16,"ember"))},chest:()=>{R(()=>{f(4,10,17,11,"wood",1);for(let J of[13,16,18])B("wood1",9,J,19,J);f(12,9,3,13,"gold")}),R(()=>g(5,15.5,3.4,5.6,"brown:65421")),g(5,15.5,2,3.7,"gold:65544"),E8(7,3,"glow","glow"),q9(15,5,"fly"),b0(3,5,"gold")},shrine:()=>{R(()=>{r([5,22,7,18,16,18,18,22],"stone")}),Q8(11.5,12.5,6.6,11,18,3,"violet","violet:33210",{p:1.7,spots:z9(6.6,11)}),q9(0,16,"gold"),q9(19,16,"gold"),b0(3,6,"violet"),b0(20,7,"violet"),q("stone7",11,20,12,20)},totem:()=>{for(let[J,Q]of[[16,16],[11,14],[6,12]])R(()=>{f(o0(12-Q/2),J,Q,6,"stone:65432",1),q("ember5",8,J+2,9,J+2,9,J+3,14,J+2,15,J+2,14,J+3),q("k",8,J+1,9,J+1,14,J+1,15,J+1,10,J+2,13,J+2),B("k",10,J+4,13,J+4)});R(()=>O0(11.5,6,9.6,5.4,"fly",{g:1.2,spots:z9(9.6,5.4)}))},merchant:()=>{R(()=>{f(4,10,2,12,"wood"),f(18,10,2,12,"wood")}),f(6,10,12,6,"ink:11100"),R(()=>f(2,16,20,6,"wood")),B("wood1",3,19,20,19),Q0((J,Q)=>{let $=Q-1;return Q>1&&Q<10+(J%4<2?1:0)&&W0(J-11.5)<=6+$*0.6&&W0(J-11.5)<11},"bone"),V8((J,Q)=>{if(Q>1&&Q<11&&u6(J,Q)&&(J+1>>2)%2&&u6(J,Q)!==_J)$8(J,Q,J7("fly")[Q<3?0:Q<6?1:Q<9?2:3])}),q9(6,12,"glow"),R(()=>g(15,14,2.2,2,"gold"))},portal:()=>{V8((J,Q)=>{let $=(J-11.5)/8.4,Z=(Q-11)/10,W=j0($,Z);if(W<=1)q(["violet6","violet5","violet4","violet3","violet2","violet1"][Math.floor(((Math.atan2(Z,$)/e0*2+W*2.4)%1+1)%1*6)],J,Q)}),Q0((J,Q)=>{let $=j0((J-11.5)/9.4,(Q-11.5)/11);return $<=1&&$>0.8},"glow"),g(11.5,11,1.6,2,"mask:44444"),q9(1,17,"pink"),q9(18,17,"pink")},statue:()=>{R(()=>f(5,18,14,4,"stone")),Q8(11.5,11,9,8.6,17,5,"stone:65432","stone:54321"),q("stone1",8,6,9,7,9,8,15,5,16,6),q("moss5",5,18,6,18,7,19,17,9,18,10,16,8),q("moss4",6,19,17,10,5,19),B("gold4",9,20,14,20)},landmark:()=>{R(()=>f(3,8,5,14,"stone")),R(()=>f(16,8,5,14,"stone")),R(()=>f(1,3,22,5,"stone",1)),q("stone7",5,12,5,13,5,15,18,12,18,14,18,15),q("moss5",3,3,4,3,5,3,4,4,17,7,18,7,18,8,19,7),q("moss6",5,2,4,2),B("moss3",1,22,22,22),q("moss5",9,22,14,22,2,21,21,21),b0(11,14,"glow",2)},boss:()=>{R(()=>{f(5,13,14,9,"ink:32110",2),O0(11.5,14,10.4,7.4,"rot",{g:1})}),l(6,16,"5#......#5/655#..#556/.65#..#56./........../.b#bb#bb../..........","gold","bone"),l(7,20,"6.66.66.6/5..5..5.5","bone"),R(()=>{r([5,2,8,5,11,1,12,1,15,5,18,2,17,9,6,9],"gold")}),q("rot5",11,6,12,6,11,7,12,7),q("glow5",8,7,15,7)},arrow:()=>R(()=>r([11,3,21,11,21,12,11,20,11,15,2,15,2,8,11,8],"glow")),settings:()=>R(()=>Q0((J,Q)=>{let $=J-11.5,Z=Q-11.5,W=j0($,Z);if(W<3.3)return!1;for(let H=0;H<4;H++){let Y=N8(H/8*e0),X=y9(H/8*e0);if(W0($*Y+Z*X)<=10.6&&W0(Z*Y-$*X)<=1.9)return!0}return W<=7.9},"stone:65432")),book:()=>{R(()=>r([1,6,11,8,12,8,22,6,22,20,12,22,11,22,1,20],"glow:43211")),R(()=>r([3,4,7,4,11,6,11,20,7,18,3,18],"bone")),R(()=>r([12,6,16,4,20,4,20,18,16,18,12,20],"bone:55433")),E8(4,7,"fly","brown");for(let J of[8,11,14])B("bone1",14,J,18,J-1);R(()=>f(16,2,2,7,"rot"))},cap:()=>{R(()=>{O0(11.5,18,10.6,5,"amanita",{g:3}),Q0((J,Q)=>{let $=(18-Q)/16,Z=11.5+y9($*2.6)*1.5+($>0.7?($-0.7)*14:0);return Q>1&&Q<18&&W0(J-Z)<=7*(1-$)**0.8+0.6},"amanita")});for(let[J,Q]of[[8,13],[13,10],[15,15],[5,16],[11,6]])q("amanita7",J,Q,J+1,Q,J,Q+1)},quest:()=>{R(()=>{f(5,4,14,16,"flesh:65443"),f(3,2,18,4,"flesh:65321",1),f(3,18,18,4,"flesh:65321",1)}),R(()=>{f(10,7,4,6,"rot"),f(10,14,4,3,"rot")})},play:()=>R(()=>r([5,2,20,11,20,12,5,21],"lime")),quit:()=>{R(()=>f(2,2,13,20,"wood")),f(4,4,9,18,"ink:11110"),R(()=>r([4,4,10,7,10,22,4,22],"brown")),q("gold5",8,14,8,15),R(()=>r([16,7,22,12,16,17,16,14,11,14,11,10,16,10],"rot"))},sound:()=>{R(()=>{f(2,8,5,8,"gold"),r([6,8,12,2,13,2,13,21,12,21,6,15],"gold")}),B("gold2",8,9,11,6),B("gold2",8,14,11,17);for(let J of[6,10])i0(12,11.5,J,1.8,"glow:65443",-0.13,0.13)}},o6={hollow:()=>{for(let J of[3,7,16,20])B(J%2?"ember5":"gold6",J,1,J,J===3||J===20?8:4);Q8(11.5,13,10,8.4,20,6,"fly","bone",{spots:z9(10,8.4)}),B("gold6",1,22,5,19),B("gold6",22,22,18,19),B("ember5",2,18,5,18),B("ember5",21,18,18,18)},fen:()=>{R(()=>o([5,18,23,2],4.2,"lime:54322")),o([5,18,23,2],1.6,"lime:77666"),R(()=>g(5.5,17.5,4.6,4.6,"lime")),q("lime7",4,16,5,16,4,17),b0(3,6,"lime"),b0(17,20,"lime")},under:()=>{R(()=>g(11.5,11.5,10.2,10.2,"violet")),g(11.5,11.5,7.4,7.4,"bone:55433"),q("gold4",11,5,12,5,11,18,12,18,5,11,5,12,18,11,18,12),B("violet1",11,11,11,7),B("violet1",12,11,12,7),B("rot4",12,12,16,14),q("violet0",11,11,12,11,11,12,12,12)},reach:()=>{for(let J=0;J<6;J++){let Q=J/6*e0+0.52;E8(o0(8.5+N8(Q)*7.4),o0(8.5+y9(Q)*7.4),J%2?"frost":"fly")}b0(11,11,"glow",2)},heart:()=>{M9(11.5,12,8.4,11.4,11,"gold:65432",0.02),m7.cap()}},Q7=Object.entries({spell:eJ,evo:eJ,tome:g7,item:s6,stat:i6,ui:m7,big:o6}).flatMap(([J,Q])=>Object.keys(Q).map(($)=>[J,$])),G8=()=>Q8(11.5,13,9.4,10,21,5,"brown","brown:63321",{spots:z9(9.4,10)}),g$=(J,Q)=>{let $=(Z)=>Object.hasOwn(Z,Q)?Z[Q]:void 0;switch(J){case"spell":return $(eJ)?.[0]??G8;case"evo":return $(eJ)?.[1]??G8;case"tome":return $(g7)?()=>g7[Q](BJ[Q].color):G8;case"item":return $(s6)??G8;case"plot":return $(y$)??G8;case"stat":return $(i6)??G8;case"ui":return $(m7)??G8;case"big":return $(o6)??G8;default:return G8}},d6=new Map,rJ;function a6(J,Q){let $=J+":"+Q,Z=d6.get($);if(Z)return Z;O8=l6(),g$(J,Q)(),QJ((Y,X)=>!Y||!X||Y===w0-1||X===w0-1),n6(),rJ??=Object.assign(document.createElement("canvas"),{width:w0,height:w0}).getContext("2d",{willReadFrequently:!0});let W=rJ.createImageData(w0,w0);O8.forEach((Y,X)=>{if(Y){let U=parseInt(Y.slice(1),16);W.data.set([U>>16,U>>8&255,U&255,255],X*4)}}),rJ.putImageData(W,0,0);let H=rJ.canvas.toDataURL();return d6.set($,H),H}var a=Math.PI*2,J9=(J,Q=0,$=1)=>J<Q?Q:J>$?$:J,B9=(J,Q,$)=>J+(Q-J)*$,g0=(J,Q,$)=>{let Z=J9(($-J)/(Q-J));return Z*Z*(3-2*Z)};class l9{s;constructor(J){this.s=J}next(){let J=this.s=this.s+1831565813|0;return J=Math.imul(J^J>>>15,J|1),J^=J+Math.imul(J^J>>>7,J|61),((J^J>>>14)>>>0)/4294967296}range(J,Q){return J+(Q-J)*this.next()}int(J){return this.next()*J|0}chance(J){return this.next()<J}pick(J){return J[this.int(J.length)]}weighted(J,Q){let $=0;for(let W of J)$+=Q(W);let Z=this.next()*$;for(let W of J)if((Z-=Q(W))<=0)return W;return J[J.length-1]}}function k8(J,Q,$=0){let Z=Math.imul(J|0,374761393)^Math.imul(Q|0,668265263)^Math.imul($|0,1274126177);return Z=Math.imul(Z^Z>>>13,1274126177),((Z^Z>>>16)>>>0)/4294967296}function Z8(J,Q,$=0){let Z=Math.floor(J),W=Math.floor(Q),H=g0(0,1,J-Z),Y=g0(0,1,Q-W);return B9(B9(k8(Z,W,$),k8(Z+1,W,$),H),B9(k8(Z,W+1,$),k8(Z+1,W+1,$),H),Y)}var u7=(J,Q,$,Z=4)=>{let W=0.5,H=0,Y=0;for(let X=0;X<Z;X++)H+=W*Z8(J,Q,$+X*17),Y+=W,J*=2.03,Q*=2.03,W*=0.5;return H/Y};var DQ=1;var GQ=3;var OQ=0,NQ=1,EQ=2;var $6=1,Z6=2,W6=3,H6=4,Y6=5,X6=6,U6=7;var MQ=302;var F6=1000;var K6=1006;var D6=1008;function x$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var p$={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")p$.Float16Array=Float16Array;function m$(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function Q6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}var r6={},G7=null;function VQ(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function W9(...J){J=VQ(J);let Q="THREE."+J.shift();if(G7)G7("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function f0(...J){J=VQ(J);let Q="THREE."+J.shift();if(G7)G7("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function f8(...J){let Q=J.join(" ");if(Q in r6)return;r6[Q]=!0,W9(...J)}class GJ{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let W=Z.indexOf(Q);if(W!==-1)Z.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let W=0,H=Z.length;W<H;W++)Z[W].call(this,J);J.target=null}}}var G9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var WX=Math.PI/180,u$=180/Math.PI;function O7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(G9[J&255]+G9[J>>8&255]+G9[J>>16&255]+G9[J>>24&255]+"-"+G9[Q&255]+G9[Q>>8&255]+"-"+G9[Q>>16&15|64]+G9[Q>>24&255]+"-"+G9[$&63|128]+G9[$>>8&255]+"-"+G9[$>>16&255]+G9[$>>24&255]+G9[Z&255]+G9[Z>>8&255]+G9[Z>>16&255]+G9[Z>>24&255]).toLowerCase()}function M0(J,Q,$){return Math.max(Q,Math.min($,J))}function d$(J,Q){return(J%Q+Q)%Q}function d7(J,Q,$){return(1-$)*J+$*Q}function G6(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function l$(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=G6(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function c$(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=G6(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class _9{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=M0(this.x,J.x,Q.x),this.y=M0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=M0(this.x,J,Q),this.y=M0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(M0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(M0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=this.x-J.x,H=this.y-J.y;return this.x=W*$-H*Z+J.x,this.y=W*Z+H*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class c8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,W,H,Y){let X=$[Z+0],U=$[Z+1],F=$[Z+2],K=$[Z+3],D=W[H+0],G=W[H+1],O=W[H+2],N=W[H+3];if(K!==N||X!==D||U!==G||F!==O){let M=X*D+U*G+F*O+K*N;if(M<0)D=-D,G=-G,O=-O,N=-N,M=-M;let E=1-Y;if(M<0.9995){let V=Math.acos(M),L=Math.sin(V);E=Math.sin(E*V)/L,Y=Math.sin(Y*V)/L,X=X*E+D*Y,U=U*E+G*Y,F=F*E+O*Y,K=K*E+N*Y}else{X=X*E+D*Y,U=U*E+G*Y,F=F*E+O*Y,K=K*E+N*Y;let V=1/Math.sqrt(X*X+U*U+F*F+K*K);X*=V,U*=V,F*=V,K*=V}}J[Q]=X,J[Q+1]=U,J[Q+2]=F,J[Q+3]=K}static multiplyQuaternionsFlat(J,Q,$,Z,W,H){let Y=$[Z],X=$[Z+1],U=$[Z+2],F=$[Z+3],K=W[H],D=W[H+1],G=W[H+2],O=W[H+3];return J[Q]=Y*O+F*K+X*G-U*D,J[Q+1]=X*O+F*D+U*K-Y*G,J[Q+2]=U*O+F*G+Y*D-X*K,J[Q+3]=F*O-Y*K-X*D-U*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:W,_order:H}=J,Y=Math.cos,X=Math.sin,U=Y($/2),F=Y(Z/2),K=Y(W/2),D=X($/2),G=X(Z/2),O=X(W/2);switch(H){case"XYZ":this._x=D*F*K+U*G*O,this._y=U*G*K-D*F*O,this._z=U*F*O+D*G*K,this._w=U*F*K-D*G*O;break;case"YXZ":this._x=D*F*K+U*G*O,this._y=U*G*K-D*F*O,this._z=U*F*O-D*G*K,this._w=U*F*K+D*G*O;break;case"ZXY":this._x=D*F*K-U*G*O,this._y=U*G*K+D*F*O,this._z=U*F*O+D*G*K,this._w=U*F*K-D*G*O;break;case"ZYX":this._x=D*F*K-U*G*O,this._y=U*G*K+D*F*O,this._z=U*F*O-D*G*K,this._w=U*F*K+D*G*O;break;case"YZX":this._x=D*F*K+U*G*O,this._y=U*G*K+D*F*O,this._z=U*F*O-D*G*K,this._w=U*F*K-D*G*O;break;case"XZY":this._x=D*F*K-U*G*O,this._y=U*G*K-D*F*O,this._z=U*F*O+D*G*K,this._w=U*F*K+D*G*O;break;default:W9("Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],W=Q[8],H=Q[1],Y=Q[5],X=Q[9],U=Q[2],F=Q[6],K=Q[10],D=$+Y+K;if(D>0){let G=0.5/Math.sqrt(D+1);this._w=0.25/G,this._x=(F-X)*G,this._y=(W-U)*G,this._z=(H-Z)*G}else if($>Y&&$>K){let G=2*Math.sqrt(1+$-Y-K);this._w=(F-X)/G,this._x=0.25*G,this._y=(Z+H)/G,this._z=(W+U)/G}else if(Y>K){let G=2*Math.sqrt(1+Y-$-K);this._w=(W-U)/G,this._x=(Z+H)/G,this._y=0.25*G,this._z=(X+F)/G}else{let G=2*Math.sqrt(1+K-$-Y);this._w=(H-Z)/G,this._x=(W+U)/G,this._y=(X+F)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(M0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:W,_w:H}=J,Y=Q._x,X=Q._y,U=Q._z,F=Q._w;return this._x=$*F+H*Y+Z*U-W*X,this._y=Z*F+H*X+W*Y-$*U,this._z=W*F+H*U+$*X-Z*Y,this._w=H*F-$*Y-Z*X-W*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:W,_w:H}=J,Y=this.dot(J);if(Y<0)$=-$,Z=-Z,W=-W,H=-H,Y=-Y;let X=1-Q;if(Y<0.9995){let U=Math.acos(Y),F=Math.sin(U);X=Math.sin(X*U)/F,Q=Math.sin(Q*U)/F,this._x=this._x*X+$*Q,this._y=this._y*X+Z*Q,this._z=this._z*X+W*Q,this._w=this._w*X+H*Q,this._onChangeCallback()}else this._x=this._x*X+$*Q,this._y=this._y*X+Z*Q,this._z=this._z*X+W*Q,this._w=this._w*X+H*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),W=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class m{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(t6.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(t6.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6]*Z,this.y=W[1]*Q+W[4]*$+W[7]*Z,this.z=W[2]*Q+W[5]*$+W[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements,H=1/(W[3]*Q+W[7]*$+W[11]*Z+W[15]);return this.x=(W[0]*Q+W[4]*$+W[8]*Z+W[12])*H,this.y=(W[1]*Q+W[5]*$+W[9]*Z+W[13])*H,this.z=(W[2]*Q+W[6]*$+W[10]*Z+W[14])*H,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,W=J.x,H=J.y,Y=J.z,X=J.w,U=2*(H*Z-Y*$),F=2*(Y*Q-W*Z),K=2*(W*$-H*Q);return this.x=Q+X*U+H*K-Y*F,this.y=$+X*F+Y*U-W*K,this.z=Z+X*K+W*F-H*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z,this.y=W[1]*Q+W[5]*$+W[9]*Z,this.z=W[2]*Q+W[6]*$+W[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=M0(this.x,J.x,Q.x),this.y=M0(this.y,J.y,Q.y),this.z=M0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=M0(this.x,J,Q),this.y=M0(this.y,J,Q),this.z=M0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(M0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:W}=J,H=Q.x,Y=Q.y,X=Q.z;return this.x=Z*X-W*Y,this.y=W*H-$*X,this.z=$*Y-Z*H,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return l7.copy(this).projectOnVector(J),this.sub(l7)}reflect(J){return this.sub(l7.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(M0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var l7=new m,t6=new c8;class F0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,W,H,Y,X,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,H,Y,X,U)}set(J,Q,$,Z,W,H,Y,X,U){let F=this.elements;return F[0]=J,F[1]=Z,F[2]=Y,F[3]=Q,F[4]=W,F[5]=X,F[6]=$,F[7]=H,F[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,H=$[0],Y=$[3],X=$[6],U=$[1],F=$[4],K=$[7],D=$[2],G=$[5],O=$[8],N=Z[0],M=Z[3],E=Z[6],V=Z[1],L=Z[4],C=Z[7],I=Z[2],A=Z[5],z=Z[8];return W[0]=H*N+Y*V+X*I,W[3]=H*M+Y*L+X*A,W[6]=H*E+Y*C+X*z,W[1]=U*N+F*V+K*I,W[4]=U*M+F*L+K*A,W[7]=U*E+F*C+K*z,W[2]=D*N+G*V+O*I,W[5]=D*M+G*L+O*A,W[8]=D*E+G*C+O*z,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],H=J[4],Y=J[5],X=J[6],U=J[7],F=J[8];return Q*H*F-Q*Y*U-$*W*F+$*Y*X+Z*W*U-Z*H*X}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],H=J[4],Y=J[5],X=J[6],U=J[7],F=J[8],K=F*H-Y*U,D=Y*X-F*W,G=U*W-H*X,O=Q*K+$*D+Z*G;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let N=1/O;return J[0]=K*N,J[1]=(Z*U-F*$)*N,J[2]=(Y*$-Z*H)*N,J[3]=D*N,J[4]=(F*Q-Z*X)*N,J[5]=(Z*W-Y*Q)*N,J[6]=G*N,J[7]=($*X-U*Q)*N,J[8]=(H*Q-$*W)*N,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,W,H,Y){let X=Math.cos(W),U=Math.sin(W);return this.set($*X,$*U,-$*(X*H+U*Y)+H+J,-Z*U,Z*X,-Z*(-U*H+X*Y)+Y+Q,0,0,1),this}scale(J,Q){return f8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(c7.makeScale(J,Q)),this}rotate(J){return f8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(c7.makeRotation(-J)),this}translate(J,Q){return f8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(c7.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var c7=new F0,e6=new F0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),JQ=new F0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function n$(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,H,Y){if(this.enabled===!1||H===Y||!H||!Y)return W;if(this.spaces[H].transfer==="srgb")W.r=q8(W.r),W.g=q8(W.g),W.b=q8(W.b);if(this.spaces[H].primaries!==this.spaces[Y].primaries)W.applyMatrix3(this.spaces[H].toXYZ),W.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")W.r=DJ(W.r),W.g=DJ(W.g),W.b=DJ(W.b);return W},workingToColorSpace:function(W,H){return this.convert(W,this.workingColorSpace,H)},colorSpaceToWorking:function(W,H){return this.convert(W,H,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,H=this.workingColorSpace){return W.fromArray(this.spaces[H].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,H,Y){return W.copy(this.spaces[Y].fromXYZ).multiply(this.spaces[H].toXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:e6,fromXYZ:JQ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:e6,fromXYZ:JQ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var x9=n$();function q8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function DJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var $J;class RQ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if($J===void 0)$J=Q6("canvas");$J.width=J.width,$J.height=J.height;let Z=$J.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=$J}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=Q6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),W=Z.data;for(let H=0;H<W.length;H++)W[H]=q8(W[H]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(q8(Q[$]/255)*255);else Q[$]=q8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return W9("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var s$=0;class LQ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s$++}),this.uuid=O7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let W;if(Array.isArray(Z)){W=[];for(let H=0,Y=Z.length;H<Y;H++)if(Z[H].isDataTexture)W.push(n7(Z[H].image));else W.push(n7(Z[H]))}else W=n7(Z);$.url=W}if(!Q)J.images[this.uuid]=$;return $}}function n7(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return RQ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return W9("Texture: Unable to serialize Texture."),{}}var i$=0,s7=new m;class B8 extends GJ{constructor(J=B8.DEFAULT_IMAGE,Q=B8.DEFAULT_MAPPING,$=1001,Z=1001,W=1006,H=1008,Y=1023,X=1009,U=B8.DEFAULT_ANISOTROPY,F=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:i$++}),this.uuid=O7(),this.name="",this.source=new LQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=W,this.minFilter=H,this.anisotropy=U,this.format=Y,this.internalFormat=null,this.type=X,this.offset=new _9(0,0),this.repeat=new _9(1,1),this.center=new _9(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new F0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=F,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(s7).x}get height(){return this.source.getSize(s7).y}get depth(){return this.source.getSize(s7).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){W9(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){W9(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}B8.DEFAULT_IMAGE=null;B8.DEFAULT_MAPPING=300;B8.DEFAULT_ANISOTROPY=1;class qQ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=this.w,H=J.elements;return this.x=H[0]*Q+H[4]*$+H[8]*Z+H[12]*W,this.y=H[1]*Q+H[5]*$+H[9]*Z+H[13]*W,this.z=H[2]*Q+H[6]*$+H[10]*Z+H[14]*W,this.w=H[3]*Q+H[7]*$+H[11]*Z+H[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=M0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,W,H=0.01,Y=0.1,X=J.elements,U=X[0],F=X[4],K=X[8],D=X[1],G=X[5],O=X[9],N=X[2],M=X[6],E=X[10];if(Math.abs(F-D)<0.01&&Math.abs(K-N)<0.01&&Math.abs(O-M)<0.01){if(Math.abs(F+D)<0.1&&Math.abs(K+N)<0.1&&Math.abs(O+M)<0.1&&Math.abs(U+G+E-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(U+1)/2,C=(G+1)/2,I=(E+1)/2,A=(F+D)/4,z=(K+N)/4,v=(O+M)/4;if(L>C&&L>I)if(L<0.01)$=0,Z=0.707106781,W=0.707106781;else $=Math.sqrt(L),Z=A/$,W=z/$;else if(C>I)if(C<0.01)$=0.707106781,Z=0,W=0.707106781;else Z=Math.sqrt(C),$=A/Z,W=v/Z;else if(I<0.01)$=0.707106781,Z=0.707106781,W=0;else W=Math.sqrt(I),$=z/W,Z=v/W;return this.set($,Z,W,Q),this}let V=Math.sqrt((M-O)*(M-O)+(K-N)*(K-N)+(D-F)*(D-F));if(Math.abs(V)<0.001)V=1;return this.x=(M-O)/V,this.y=(K-N)/V,this.z=(D-F)/V,this.w=Math.acos((U+G+E-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=M0(this.x,J.x,Q.x),this.y=M0(this.y,J.y,Q.y),this.z=M0(this.z,J.z,Q.z),this.w=M0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=M0(this.x,J,Q),this.y=M0(this.y,J,Q),this.z=M0(this.z,J,Q),this.w=M0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(M0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i9{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,W,H,Y,X,U,F,K,D,G,O,N,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,H,Y,X,U,F,K,D,G,O,N,M)}set(J,Q,$,Z,W,H,Y,X,U,F,K,D,G,O,N,M){let E=this.elements;return E[0]=J,E[4]=Q,E[8]=$,E[12]=Z,E[1]=W,E[5]=H,E[9]=Y,E[13]=X,E[2]=U,E[6]=F,E[10]=K,E[14]=D,E[3]=G,E[7]=O,E[11]=N,E[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i9().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/ZJ.setFromMatrixColumn(J,0).length(),W=1/ZJ.setFromMatrixColumn(J,1).length(),H=1/ZJ.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*W,Q[5]=$[5]*W,Q[6]=$[6]*W,Q[7]=0,Q[8]=$[8]*H,Q[9]=$[9]*H,Q[10]=$[10]*H,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z,H=Math.cos($),Y=Math.sin($),X=Math.cos(Z),U=Math.sin(Z),F=Math.cos(W),K=Math.sin(W);if(J.order==="XYZ"){let D=H*F,G=H*K,O=Y*F,N=Y*K;Q[0]=X*F,Q[4]=-X*K,Q[8]=U,Q[1]=G+O*U,Q[5]=D-N*U,Q[9]=-Y*X,Q[2]=N-D*U,Q[6]=O+G*U,Q[10]=H*X}else if(J.order==="YXZ"){let D=X*F,G=X*K,O=U*F,N=U*K;Q[0]=D+N*Y,Q[4]=O*Y-G,Q[8]=H*U,Q[1]=H*K,Q[5]=H*F,Q[9]=-Y,Q[2]=G*Y-O,Q[6]=N+D*Y,Q[10]=H*X}else if(J.order==="ZXY"){let D=X*F,G=X*K,O=U*F,N=U*K;Q[0]=D-N*Y,Q[4]=-H*K,Q[8]=O+G*Y,Q[1]=G+O*Y,Q[5]=H*F,Q[9]=N-D*Y,Q[2]=-H*U,Q[6]=Y,Q[10]=H*X}else if(J.order==="ZYX"){let D=H*F,G=H*K,O=Y*F,N=Y*K;Q[0]=X*F,Q[4]=O*U-G,Q[8]=D*U+N,Q[1]=X*K,Q[5]=N*U+D,Q[9]=G*U-O,Q[2]=-U,Q[6]=Y*X,Q[10]=H*X}else if(J.order==="YZX"){let D=H*X,G=H*U,O=Y*X,N=Y*U;Q[0]=X*F,Q[4]=N-D*K,Q[8]=O*K+G,Q[1]=K,Q[5]=H*F,Q[9]=-Y*F,Q[2]=-U*F,Q[6]=G*K+O,Q[10]=D-N*K}else if(J.order==="XZY"){let D=H*X,G=H*U,O=Y*X,N=Y*U;Q[0]=X*F,Q[4]=-K,Q[8]=U*F,Q[1]=D*K+N,Q[5]=H*F,Q[9]=G*K-O,Q[2]=O*K-G,Q[6]=Y*F,Q[10]=N*K+D}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(o$,J,a$)}lookAt(J,Q,$){let Z=this.elements;if(k9.subVectors(J,Q),k9.lengthSq()===0)k9.z=1;if(k9.normalize(),w8.crossVectors($,k9),w8.lengthSq()===0){if(Math.abs($.z)===1)k9.x+=0.0001;else k9.z+=0.0001;k9.normalize(),w8.crossVectors($,k9)}return w8.normalize(),$7.crossVectors(k9,w8),Z[0]=w8.x,Z[4]=$7.x,Z[8]=k9.x,Z[1]=w8.y,Z[5]=$7.y,Z[9]=k9.y,Z[2]=w8.z,Z[6]=$7.z,Z[10]=k9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,H=$[0],Y=$[4],X=$[8],U=$[12],F=$[1],K=$[5],D=$[9],G=$[13],O=$[2],N=$[6],M=$[10],E=$[14],V=$[3],L=$[7],C=$[11],I=$[15],A=Z[0],z=Z[4],v=Z[8],P=Z[12],S=Z[1],p=Z[5],w=Z[9],x=Z[13],s=Z[2],t=Z[6],q0=Z[10],N0=Z[14],$9=Z[3],A0=Z[7],s0=Z[11],H9=Z[15];return W[0]=H*A+Y*S+X*s+U*$9,W[4]=H*z+Y*p+X*t+U*A0,W[8]=H*v+Y*w+X*q0+U*s0,W[12]=H*P+Y*x+X*N0+U*H9,W[1]=F*A+K*S+D*s+G*$9,W[5]=F*z+K*p+D*t+G*A0,W[9]=F*v+K*w+D*q0+G*s0,W[13]=F*P+K*x+D*N0+G*H9,W[2]=O*A+N*S+M*s+E*$9,W[6]=O*z+N*p+M*t+E*A0,W[10]=O*v+N*w+M*q0+E*s0,W[14]=O*P+N*x+M*N0+E*H9,W[3]=V*A+L*S+C*s+I*$9,W[7]=V*z+L*p+C*t+I*A0,W[11]=V*v+L*w+C*q0+I*s0,W[15]=V*P+L*x+C*N0+I*H9,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[12],H=J[1],Y=J[5],X=J[9],U=J[13],F=J[2],K=J[6],D=J[10],G=J[14],O=J[3],N=J[7],M=J[11],E=J[15],V=X*G-U*D,L=Y*G-U*K,C=Y*D-X*K,I=H*G-U*F,A=H*D-X*F,z=H*K-Y*F;return Q*(N*V-M*L+E*C)-$*(O*V-M*I+E*A)+Z*(O*L-N*I+E*z)-W*(O*C-N*A+M*z)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[1],H=J[5],Y=J[9],X=J[2],U=J[6],F=J[10];return Q*(H*F-Y*U)-$*(W*F-Y*X)+Z*(W*U-H*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],H=J[4],Y=J[5],X=J[6],U=J[7],F=J[8],K=J[9],D=J[10],G=J[11],O=J[12],N=J[13],M=J[14],E=J[15],V=Q*Y-$*H,L=Q*X-Z*H,C=Q*U-W*H,I=$*X-Z*Y,A=$*U-W*Y,z=Z*U-W*X,v=F*N-K*O,P=F*M-D*O,S=F*E-G*O,p=K*M-D*N,w=K*E-G*N,x=D*E-G*M,s=V*x-L*w+C*p+I*S-A*P+z*v;if(s===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let t=1/s;return J[0]=(Y*x-X*w+U*p)*t,J[1]=(Z*w-$*x-W*p)*t,J[2]=(N*z-M*A+E*I)*t,J[3]=(D*A-K*z-G*I)*t,J[4]=(X*S-H*x-U*P)*t,J[5]=(Q*x-Z*S+W*P)*t,J[6]=(M*C-O*z-E*L)*t,J[7]=(F*z-D*C+G*L)*t,J[8]=(H*w-Y*S+U*v)*t,J[9]=($*S-Q*w-W*v)*t,J[10]=(O*A-N*C+E*V)*t,J[11]=(K*C-F*A-G*V)*t,J[12]=(Y*P-H*p-X*v)*t,J[13]=(Q*p-$*P+Z*v)*t,J[14]=(N*L-O*I-M*V)*t,J[15]=(F*I-K*L+D*V)*t,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=W,Q[1]*=$,Q[5]*=Z,Q[9]*=W,Q[2]*=$,Q[6]*=Z,Q[10]*=W,Q[3]*=$,Q[7]*=Z,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=1-$,H=J.x,Y=J.y,X=J.z,U=W*H,F=W*Y;return this.set(U*H+$,U*Y-Z*X,U*X+Z*Y,0,U*Y+Z*X,F*Y+$,F*X-Z*H,0,U*X-Z*Y,F*X+Z*H,W*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,W,H){return this.set(1,$,W,0,J,1,H,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,W=Q._x,H=Q._y,Y=Q._z,X=Q._w,U=W+W,F=H+H,K=Y+Y,D=W*U,G=W*F,O=W*K,N=H*F,M=H*K,E=Y*K,V=X*U,L=X*F,C=X*K,I=$.x,A=$.y,z=$.z;return Z[0]=(1-(N+E))*I,Z[1]=(G+C)*I,Z[2]=(O-L)*I,Z[3]=0,Z[4]=(G-C)*A,Z[5]=(1-(D+E))*A,Z[6]=(M+V)*A,Z[7]=0,Z[8]=(O+L)*z,Z[9]=(M-V)*z,Z[10]=(1-(D+N))*z,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let W=this.determinantAffine();if(W===0)return $.set(1,1,1),Q.identity(),this;let H=ZJ.set(Z[0],Z[1],Z[2]).length(),Y=ZJ.set(Z[4],Z[5],Z[6]).length(),X=ZJ.set(Z[8],Z[9],Z[10]).length();if(W<0)H=-H;c9.copy(this);let U=1/H,F=1/Y,K=1/X;return c9.elements[0]*=U,c9.elements[1]*=U,c9.elements[2]*=U,c9.elements[4]*=F,c9.elements[5]*=F,c9.elements[6]*=F,c9.elements[8]*=K,c9.elements[9]*=K,c9.elements[10]*=K,Q.setFromRotationMatrix(c9),$.x=H,$.y=Y,$.z=X,this}makePerspective(J,Q,$,Z,W,H,Y=2000,X=!1){let U=this.elements,F=2*W/(Q-J),K=2*W/($-Z),D=(Q+J)/(Q-J),G=($+Z)/($-Z),O,N;if(X)O=W/(H-W),N=H*W/(H-W);else if(Y===2000)O=-(H+W)/(H-W),N=-2*H*W/(H-W);else if(Y===2001)O=-H/(H-W),N=-H*W/(H-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return U[0]=F,U[4]=0,U[8]=D,U[12]=0,U[1]=0,U[5]=K,U[9]=G,U[13]=0,U[2]=0,U[6]=0,U[10]=O,U[14]=N,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,Z,W,H,Y=2000,X=!1){let U=this.elements,F=2/(Q-J),K=2/($-Z),D=-(Q+J)/(Q-J),G=-($+Z)/($-Z),O,N;if(X)O=1/(H-W),N=H/(H-W);else if(Y===2000)O=-2/(H-W),N=-(H+W)/(H-W);else if(Y===2001)O=-1/(H-W),N=-W/(H-W);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return U[0]=F,U[4]=0,U[8]=0,U[12]=D,U[1]=0,U[5]=K,U[9]=0,U[13]=G,U[2]=0,U[6]=0,U[10]=O,U[14]=N,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var ZJ=new m,c9=new i9,o$=new m(0,0,0),a$=new m(1,1,1),w8=new m,$7=new m,k9=new m,QQ=new i9,$Q=new c8;class zJ{constructor(J=0,Q=0,$=0,Z=zJ.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,W=Z[0],H=Z[4],Y=Z[8],X=Z[1],U=Z[5],F=Z[9],K=Z[2],D=Z[6],G=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(M0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-F,G),this._z=Math.atan2(-H,W);else this._x=Math.atan2(D,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-M0(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(Y,G),this._z=Math.atan2(X,U);else this._y=Math.atan2(-K,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(M0(D,-1,1)),Math.abs(D)<0.9999999)this._y=Math.atan2(-K,G),this._z=Math.atan2(-H,U);else this._y=0,this._z=Math.atan2(X,W);break;case"ZYX":if(this._y=Math.asin(-M0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(D,G),this._z=Math.atan2(X,W);else this._x=0,this._z=Math.atan2(-H,U);break;case"YZX":if(this._z=Math.asin(M0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-F,U),this._y=Math.atan2(-K,W);else this._x=0,this._y=Math.atan2(Y,G);break;case"XZY":if(this._z=Math.asin(-M0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(D,U),this._y=Math.atan2(Y,W);else this._x=Math.atan2(-F,G),this._y=0;break;default:W9("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return QQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(QQ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return $Q.setFromEuler(this),this.setFromQuaternion($Q,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zJ.DEFAULT_ORDER="XYZ";class O6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var r$=0,ZQ=new m,WJ=new c8,R8=new i9,Z7=new m,IJ=new m,t$=new m,e$=new c8,WQ=new m(1,0,0),HQ=new m(0,1,0),YQ=new m(0,0,1),XQ={type:"added"},JZ={type:"removed"},HJ={type:"childadded",child:null},i7={type:"childremoved",child:null},o7=!0,a7=!0;class N7 extends GJ{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:r$++}),this.uuid=O7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=N7.DEFAULT_UP.clone();let J=new m,Q=new zJ,$=new c8,Z=new m(1,1,1);function W(){$.setFromEuler(Q,!1)}function H(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(W),$._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new i9},normalMatrix:{value:new F0}}),this.matrix=new i9,this.matrixWorld=new i9,this.matrixAutoUpdate=o7,this.matrixWorldAutoUpdate=a7,this.matrixWorldNeedsUpdate=!1,this.layers=new O6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return WJ.setFromAxisAngle(J,Q),this.quaternion.multiply(WJ),this}rotateOnWorldAxis(J,Q){return WJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(WJ),this}rotateX(J){return this.rotateOnAxis(WQ,J)}rotateY(J){return this.rotateOnAxis(HQ,J)}rotateZ(J){return this.rotateOnAxis(YQ,J)}translateOnAxis(J,Q){return ZQ.copy(J).applyQuaternion(this.quaternion),this.position.add(ZQ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(WQ,J)}translateY(J){return this.translateOnAxis(HQ,J)}translateZ(J){return this.translateOnAxis(YQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(R8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)Z7.copy(J);else Z7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),IJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)R8.lookAt(IJ,Z7,this.up);else R8.lookAt(Z7,IJ,this.up);if(this.quaternion.setFromRotationMatrix(R8),Z)R8.extractRotation(Z.matrixWorld),WJ.setFromRotationMatrix(R8),this.quaternion.premultiply(WJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return f0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(XQ),HJ.child=J,this.dispatchEvent(HJ),HJ.child=null;else f0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(JZ),i7.child=J,this.dispatchEvent(i7),i7.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),R8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),R8.multiply(J.parent.matrixWorld);return J.applyMatrix4(R8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(XQ),HJ.child=J,this.dispatchEvent(HJ),HJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let H=this.children[$].getObjectByProperty(J,Q);if(H!==void 0)return H}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let W=0,H=Z.length;W<H;W++)Z[W].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(IJ,J,t$),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(IJ,e$,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*$-W[8]*Z,W[13]+=$-W[1]*Q-W[5]*$-W[9]*Z,W[14]+=Z-W[2]*Q-W[6]*$-W[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let W=this.children;for(let H=0,Y=W.length;H<Y;H++)W[H].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function W(Y,X){if(Y[X.uuid]===void 0)Y[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=W(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let X=Y.shapes;if(Array.isArray(X))for(let U=0,F=X.length;U<F;U++){let K=X[U];W(J.shapes,K)}else W(J.shapes,X)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let X=0,U=this.material.length;X<U;X++)Y.push(W(J.materials,this.material[X]));Z.material=Y}else Z.material=W(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let X=this.animations[Y];Z.animations.push(W(J.animations,X))}}if(Q){let Y=H(J.geometries),X=H(J.materials),U=H(J.textures),F=H(J.images),K=H(J.shapes),D=H(J.skeletons),G=H(J.animations),O=H(J.nodes);if(Y.length>0)$.geometries=Y;if(X.length>0)$.materials=X;if(U.length>0)$.textures=U;if(F.length>0)$.images=F;if(K.length>0)$.shapes=K;if(D.length>0)$.skeletons=D;if(G.length>0)$.animations=G;if(O.length>0)$.nodes=O}return $.object=Z,$;function H(Y){let X=[];for(let U in Y){let F=Y[U];delete F.metadata,X.push(F)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return f8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),o7}static set DEFAULT_MATRIX_AUTO_UPDATE(J){f8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),o7=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return f8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),a7}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){f8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),a7=J}}N7.DEFAULT_UP=new m(0,1,0);var BQ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},n9={h:0,s:0,l:0},u8={h:0,s:0,l:0};function r7(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class F9{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,x9.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=x9.workingColorSpace){return this.r=J,this.g=Q,this.b=$,x9.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=x9.workingColorSpace){if(J=d$(J,1),Q=M0(Q,0,1),$=M0($,0,1),Q===0)this.r=this.g=this.b=$;else{let W=$<=0.5?$*(1+Q):$+Q-$*Q,H=2*$-W;this.r=r7(H,W,J+0.3333333333333333),this.g=r7(H,W,J),this.b=r7(H,W,J-0.3333333333333333)}return x9.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(W){if(W===void 0)return;if(parseFloat(W)<1)W9("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,H=Z[1],Y=Z[2];switch(H){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(W[4]),this.setRGB(Math.min(100,parseFloat(W[1]))/100,Math.min(100,parseFloat(W[2]))/100,Math.min(100,parseFloat(W[3]))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:W9("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=Z[1],H=W.length;if(H===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(H===6)return this.setHex(parseInt(W,16),Q);else W9("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=BQ[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else W9("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=q8(J.r),this.g=q8(J.g),this.b=q8(J.b),this}copyLinearToSRGB(J){return this.r=DJ(J.r),this.g=DJ(J.g),this.b=DJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return x9.workingToColorSpace(O9.copy(this),J),Math.round(M0(O9.r*255,0,255))*65536+Math.round(M0(O9.g*255,0,255))*256+Math.round(M0(O9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=x9.workingColorSpace){x9.workingToColorSpace(O9.copy(this),Q);let{r:$,g:Z,b:W}=O9,H=Math.max($,Z,W),Y=Math.min($,Z,W),X,U,F=(Y+H)/2;if(Y===H)X=0,U=0;else{let K=H-Y;switch(U=F<=0.5?K/(H+Y):K/(2-H-Y),H){case $:X=(Z-W)/K+(Z<W?6:0);break;case Z:X=(W-$)/K+2;break;case W:X=($-Z)/K+4;break}X/=6}return J.h=X,J.s=U,J.l=F,J}getRGB(J,Q=x9.workingColorSpace){return x9.workingToColorSpace(O9.copy(this),Q),J.r=O9.r,J.g=O9.g,J.b=O9.b,J}getStyle(J="srgb"){x9.workingToColorSpace(O9.copy(this),J);let{r:Q,g:$,b:Z}=O9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(n9),this.setHSL(n9.h+J,n9.s+Q,n9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(n9),J.getHSL(u8),n9.s===0)n9.h=u8.h;if(u8.s===0)u8.h=n9.h;let $=d7(n9.h,u8.h,Q),Z=d7(n9.s,u8.s,Q),W=d7(n9.l,u8.l,Q);return this.setHSL($,Z,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*$+W[6]*Z,this.g=W[1]*Q+W[4]*$+W[7]*Z,this.b=W[2]*Q+W[5]*$+W[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var O9=new F9;F9.NAMES=BQ;class OJ{constructor(J=new m(1/0,1/0,1/0),Q=new m(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(s9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(s9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=s9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let W=$.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let H=0,Y=W.count;H<Y;H++){if(J.isMesh===!0)J.getVertexPosition(H,s9);else s9.fromBufferAttribute(W,H);s9.applyMatrix4(J.matrixWorld),this.expandByPoint(s9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();W7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();W7.copy($.boundingBox)}W7.applyMatrix4(J.matrixWorld),this.union(W7)}}let Z=J.children;for(let W=0,H=Z.length;W<H;W++)this.expandByObject(Z[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,s9),s9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(AJ),H7.subVectors(this.max,AJ),YJ.subVectors(J.a,AJ),XJ.subVectors(J.b,AJ),UJ.subVectors(J.c,AJ),!t7(QZ,YJ,XJ,UJ,H7))return!1;S8.subVectors(XJ,YJ),j8.subVectors(UJ,XJ),d8.subVectors(YJ,UJ);let Q=[0,-S8.z,S8.y,0,-j8.z,j8.y,0,-d8.z,d8.y,S8.z,0,-S8.x,j8.z,0,-j8.x,d8.z,0,-d8.x,-S8.y,S8.x,0,-j8.y,j8.x,0,-d8.y,d8.x,0];if(!t7(Q,YJ,XJ,UJ,H7))return!1;return Y7.crossVectors(S8,j8),Q=[Y7.x,Y7.y,Y7.z],t7(Q,YJ,XJ,UJ,H7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,s9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(s9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return L8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),L8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),L8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),L8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),L8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),L8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),L8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),L8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(L8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var L8=[new m,new m,new m,new m,new m,new m,new m,new m],s9=new m,W7=new OJ,YJ=new m,XJ=new m,UJ=new m,S8=new m,j8=new m,d8=new m,AJ=new m,H7=new m,Y7=new m,l8=new m,QZ=[1,0,0,0,1,0,0,0,1];function t7(J,Q,$,Z,W){for(let H=0,Y=J.length-3;H<=Y;H+=3){l8.fromArray(J,H);let X=W.x*Math.abs(l8.x)+W.y*Math.abs(l8.y)+W.z*Math.abs(l8.z),U=Q.dot(l8),F=$.dot(l8),K=Z.dot(l8);if(Math.max(-Math.max(U,F,K),Math.min(U,F,K))>X)return!1}return!0}var a0=new m,X7=new _9,$Z=0;class Q9 extends GJ{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$Z++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?G6(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,W=this.itemSize;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)X7.fromBufferAttribute(this,Q),X7.applyMatrix3(J),this.setXY(Q,X7.x,X7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)a0.fromBufferAttribute(this,Q),a0.applyMatrix3(J),this.setXYZ(Q,a0.x,a0.y,a0.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)a0.fromBufferAttribute(this,Q),a0.applyMatrix4(J),this.setXYZ(Q,a0.x,a0.y,a0.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)a0.fromBufferAttribute(this,Q),a0.applyNormalMatrix(J),this.setXYZ(Q,a0.x,a0.y,a0.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)a0.fromBufferAttribute(this,Q),a0.transformDirection(J),this.setXYZ(Q,a0.x,a0.y,a0.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):l$(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):c$(J,this.array)}}class N6 extends Q9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class E6 extends Q9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class M6 extends Q9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var ZZ=new OJ,PJ=new m,e7=new m;class _Q{constructor(J=new m,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else ZZ.setFromPoints(J).getCenter($);let Z=0;for(let W=0,H=J.length;W<H;W++)Z=Math.max(Z,$.distanceToSquared(J[W]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;PJ.subVectors(J,this.center);let Q=PJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(PJ,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else e7.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(PJ.copy(J.center).add(e7)),this.expandByPoint(PJ.copy(J.center).sub(e7));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var WZ=0,g9=new i9,J6=new N7,FJ=new m,w9=new OJ,TJ=new OJ,W8=new m,U7=new m,F7=new m;class v8 extends GJ{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WZ++}),this.uuid=O7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((x$(J))?E6:N6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let W=new F0().getNormalMatrix(J);$.applyNormalMatrix(W),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return g9.makeRotationFromQuaternion(J),this.applyMatrix4(g9),this}rotateX(J){return g9.makeRotationX(J),this.applyMatrix4(g9),this}rotateY(J){return g9.makeRotationY(J),this.applyMatrix4(g9),this}rotateZ(J){return g9.makeRotationZ(J),this.applyMatrix4(g9),this}translate(J,Q,$){return g9.makeTranslation(J,Q,$),this.applyMatrix4(g9),this}scale(J,Q,$){return g9.makeScale(J,Q,$),this.applyMatrix4(g9),this}lookAt(J){return J6.lookAt(J),J6.updateMatrix(),this.applyMatrix4(J6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(FJ).negate(),this.translate(FJ.x,FJ.y,FJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,W=J.length;Z<W;Z++){let H=J[Z];$.push(H.x,H.y,H.z||0)}this.setAttribute("position",new M6($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let W=J[Z];Q.setXYZ(Z,W.x,W.y,W.z||0)}if(J.length>Q.count)W9("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new OJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){f0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new m(-1/0,-1/0,-1/0),new m(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];if(w9.setFromBufferAttribute(W),this.morphTargetsRelative)U7.addVectors(this.boundingBox.min,w9.min),F7.addVectors(this.boundingBox.max,w9.max),this.boundingBox.expandByPoint(U7),this.boundingBox.expandByPoint(F7);else this.boundingBox.expandByPoint(w9.min),this.boundingBox.expandByPoint(w9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))f0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new _Q;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){f0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new m,1/0);return}if(J){let $=this.boundingSphere.center;if(w9.setFromBufferAttribute(J),Q)for(let W=0,H=Q.length;W<H;W++){let Y=Q[W];if(TJ.setFromBufferAttribute(Y),this.morphTargetsRelative)U7.addVectors(w9.min,TJ.min),F7.addVectors(w9.max,TJ.max),w9.expandByPoint(U7),w9.expandByPoint(F7);else w9.expandByPoint(TJ.min),w9.expandByPoint(TJ.max)}w9.getCenter($);let Z=0;for(let W=0,H=J.count;W<H;W++)W8.fromBufferAttribute(J,W),Z=Math.max(Z,$.distanceToSquared(W8));if(Q)for(let W=0,H=Q.length;W<H;W++){let Y=Q[W],X=this.morphTargetsRelative;for(let U=0,F=Y.count;U<F;U++){if(W8.fromBufferAttribute(Y,U),X)FJ.fromBufferAttribute(J,U),W8.add(FJ);Z=Math.max(Z,$.distanceToSquared(W8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))f0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){f0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:W}=Q,H=this.getAttribute("tangent");if(H===void 0||H.count!==$.count)H=new Q9(new Float32Array(4*$.count),4),this.setAttribute("tangent",H);let Y=[],X=[],U=new Uint8Array($.count);for(let P=0;P<$.count;P++)Y[P]=new m,X[P]=new m;let F=new m,K=new m,D=new m,G=new _9,O=new _9,N=new _9,M=new m,E=new m;function V(P,S,p){U[P]=U[S]=U[p]=1,F.fromBufferAttribute($,P),K.fromBufferAttribute($,S),D.fromBufferAttribute($,p),G.fromBufferAttribute(W,P),O.fromBufferAttribute(W,S),N.fromBufferAttribute(W,p),K.sub(F),D.sub(F),O.sub(G),N.sub(G);let w=1/(O.x*N.y-N.x*O.y);if(!isFinite(w))return;M.copy(K).multiplyScalar(N.y).addScaledVector(D,-O.y).multiplyScalar(w),E.copy(D).multiplyScalar(O.x).addScaledVector(K,-N.x).multiplyScalar(w),Y[P].add(M),Y[S].add(M),Y[p].add(M),X[P].add(E),X[S].add(E),X[p].add(E)}let L=this.groups;if(L.length===0)L=[{start:0,count:J.count}];for(let P=0,S=L.length;P<S;++P){let p=L[P],w=p.start,x=p.count;for(let s=w,t=Math.min(J.count,w+x);s<t;s+=3)V(J.getX(s+0),J.getX(s+1),J.getX(s+2))}let C=new m,I=new m,A=new m,z=new m;function v(P){A.fromBufferAttribute(Z,P),z.copy(A);let S=Y[P];if(C.copy(S),C.sub(A.multiplyScalar(A.dot(S))).normalize(),C.lengthSq()===0){if(Math.abs(z.x)<0.9)C.set(1,0,0);else C.set(0,1,0);C.crossVectors(z,C).normalize()}I.crossVectors(z,S);let w=I.dot(X[P])<0?-1:1;H.setXYZW(P,C.x,C.y,C.z,w)}for(let P=0,S=$.count;P<S;++P)if(U[P])v(P);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new Q9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let D=0,G=$.count;D<G;D++)$.setXYZ(D,0,0,0);let Z=new m,W=new m,H=new m,Y=new m,X=new m,U=new m,F=new m,K=new m;if(J)for(let D=0,G=J.count;D<G;D+=3){let O=J.getX(D+0),N=J.getX(D+1),M=J.getX(D+2);Z.fromBufferAttribute(Q,O),W.fromBufferAttribute(Q,N),H.fromBufferAttribute(Q,M),F.subVectors(H,W),K.subVectors(Z,W),F.cross(K),Y.fromBufferAttribute($,O),X.fromBufferAttribute($,N),U.fromBufferAttribute($,M),Y.add(F),X.add(F),U.add(F),$.setXYZ(O,Y.x,Y.y,Y.z),$.setXYZ(N,X.x,X.y,X.z),$.setXYZ(M,U.x,U.y,U.z)}else for(let D=0,G=Q.count;D<G;D+=3)Z.fromBufferAttribute(Q,D+0),W.fromBufferAttribute(Q,D+1),H.fromBufferAttribute(Q,D+2),F.subVectors(H,W),K.subVectors(Z,W),F.cross(K),$.setXYZ(D+0,F.x,F.y,F.z),$.setXYZ(D+1,F.x,F.y,F.z),$.setXYZ(D+2,F.x,F.y,F.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)W8.fromBufferAttribute(J,Q),W8.normalize(),J.setXYZ(Q,W8.x,W8.y,W8.z)}toNonIndexed(){function J(Y,X){let{array:U,itemSize:F,normalized:K}=Y,D=new U.constructor(X.length*F),G=0,O=0;for(let N=0,M=X.length;N<M;N++){if(Y.isInterleavedBufferAttribute)G=X[N]*Y.data.stride+Y.offset;else G=X[N]*F;for(let E=0;E<F;E++)D[O++]=U[G++]}return new Q9(D,F,K)}if(this.index===null)return W9("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new v8,$=this.index.array,Z=this.attributes;for(let Y in Z){let X=Z[Y],U=J(X,$);Q.setAttribute(Y,U)}let W=this.morphAttributes;for(let Y in W){let X=[],U=W[Y];for(let F=0,K=U.length;F<K;F++){let D=U[F],G=J(D,$);X.push(G)}Q.morphAttributes[Y]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let Y=0,X=H.length;Y<X;Y++){let U=H[Y];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let U in X)if(X[U]!==void 0)J[U]=X[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let U=$[X];J.data.attributes[X]=U.toJSON(J.data)}let Z={},W=!1;for(let X in this.morphAttributes){let U=this.morphAttributes[X],F=[];for(let K=0,D=U.length;K<D;K++){let G=U[K];F.push(G.toJSON(J.data))}if(F.length>0)Z[X]=F,W=!0}if(W)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)J.data.groups=JSON.parse(JSON.stringify(H));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let U in Z){let F=Z[U];this.setAttribute(U,F.clone(Q))}let W=J.morphAttributes;for(let U in W){let F=[],K=W[U];for(let D=0,G=K.length;D<G;D++)F.push(K[D].clone(Q));this.morphAttributes[U]=F}this.morphTargetsRelative=J.morphTargetsRelative;let H=J.groups;for(let U=0,F=H.length;U<F;U++){let K=H[U];this.addGroup(K.start,K.count,K.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class E7 extends B8{constructor(J=null,Q=1,$=1,Z,W,H,Y,X,U=1003,F=1003,K,D){super(null,H,Y,X,U,F,Z,W,K,D);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}function CQ(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let W=J[$][Z];if(UQ(W))if(W.isRenderTargetTexture)W9("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=W.clone();else if(Array.isArray(W))if(UQ(W[0])){let H=[];for(let Y=0,X=W.length;Y<X;Y++)H[Y]=W[Y].clone();Q[$][Z]=H}else Q[$][Z]=W.slice();else Q[$][Z]=W}}return Q}function V9(J){let Q={};for(let $=0;$<J.length;$++){let Z=CQ(J[$]);for(let W in Z)Q[W]=Z[W]}return Q}function UQ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function KJ(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function K7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class NJ{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],W=Q[$-1];$:{J:{let H;Q:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<W)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(W=Z,Z=Q[++$],J<Z)break J}H=Q.length;break Q}if(!(J>=W)){let Y=Q[1];if(J<Y)$=2,W=Y;for(let X=$-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(Z=W,W=Q[--$-1],J>=W)break J}H=$,$=0;break Q}break $}while($<H){let Y=$+H>>>1;if(J<Q[Y])H=Y;else $=Y+1}if(Z=Q[$],W=Q[$-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,W,Z)}return this.interpolate_($,W,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,W=J*Z;for(let H=0;H!==Z;++H)Q[H]=$[W+H];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class IQ extends NJ{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,W=J-2,H=J+1,Y=Z[W],X=Z[H];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,Y=2*Q-$;break;case 2402:W=Z.length-2,Y=Q+Z[W]-Z[W+1];break;default:W=J,Y=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:H=J,X=2*$-Q;break;case 2402:H=1,X=$+Z[1]-Z[0];break;default:H=J-1,X=Q}let U=($-Q)*0.5,F=this.valueSize;this._weightPrev=U/(Q-Y),this._weightNext=U/(X-$),this._offsetPrev=W*F,this._offsetNext=H*F}interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,X=J*Y,U=X-Y,F=this._offsetPrev,K=this._offsetNext,D=this._weightPrev,G=this._weightNext,O=($-Q)/(Z-Q),N=O*O,M=N*O,E=-D*M+2*D*N-D*O,V=(1+D)*M+(-1.5-2*D)*N+(-0.5+D)*O+1,L=(-1-G)*M+(1.5+G)*N+0.5*O,C=G*M-G*N;for(let I=0;I!==Y;++I)W[I]=E*H[F+I]+V*H[U+I]+L*H[X+I]+C*H[K+I];return W}}class AQ extends NJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,X=J*Y,U=X-Y,F=($-Q)/(Z-Q),K=1-F;for(let D=0;D!==Y;++D)W[D]=H[U+D]*K+H[X+D]*F;return W}}class PQ extends NJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class TQ extends NJ{interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,X=J*Y,U=X-Y,F=this.inTangents,K=this.outTangents;if(!F||!K){let O=($-Q)/(Z-Q),N=1-O;for(let M=0;M!==Y;++M)W[M]=H[U+M]*N+H[X+M]*O;return W}let D=Y*2,G=J-1;for(let O=0;O!==Y;++O){let N=H[U+O],M=H[X+O],E=G*D+O*2,V=K[E],L=K[E+1],C=J*D+O*2,I=F[C],A=F[C+1],z=YZ($,Q,V,I,Z);W[O]=zQ(z,N,L,A,M)}return W}}function zQ(J,Q,$,Z,W){let H=1-J;return H*H*H*Q+3*H*H*J*$+3*H*J*J*Z+J*J*J*W}function HZ(J,Q,$,Z,W){let H=1-J;return 3*H*H*($-Q)+6*H*J*(Z-$)+3*J*J*(W-Z)}function YZ(J,Q,$,Z,W){let H=(J-Q)/(W-Q);for(let Y=0;Y<8;Y++){let X=zQ(H,Q,$,Z,W)-J;if(Math.abs(X)<0.0000000001)break;let U=HZ(H,Q,$,Z,W);if(Math.abs(U)<0.0000000001)break;H=Math.max(0,Math.min(1,H-X/U))}return H}class o9{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=KJ(Q,this.TimeBufferType),this.values=KJ($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:KJ(J.times,Array),values:KJ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(K7(J.settings))$.settings={inTangents:KJ(J.settings.inTangents,Array),outTangents:KJ(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new PQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new AQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new IQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new TQ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return W9("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(K7(this.settings))FQ(this.settings.inTangents,J),FQ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(K7(this.settings))KQ(this.settings.inTangents,J),KQ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,W=0,H=Z-1;while(W!==Z&&$[W]<J)++W;while(H!==-1&&$[H]>Q)--H;if(++H,W!==0||H!==Z){if(W>=H)H=Math.max(H,1),W=H-1;let Y=this.getValueSize();this.times=$.slice(W,H),this.values=this.values.slice(W*Y,H*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)f0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,W=$.length;if(W===0)f0("KeyframeTrack: Track is empty.",this),J=!1;let H=null;for(let Y=0;Y!==W;Y++){let X=$[Y];if(typeof X==="number"&&isNaN(X)){f0("KeyframeTrack: Time is not a valid number.",this,Y,X),J=!1;break}if(H!==null&&H>X){f0("KeyframeTrack: Out of order keys.",this,Y,X,H),J=!1;break}H=X}if(Z!==void 0){if(m$(Z))for(let Y=0,X=Z.length;Y!==X;++Y){let U=Z[Y];if(isNaN(U)){f0("KeyframeTrack: Value is not a valid number.",this,Y,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,W=J.length-1,H=1;for(let Y=1;Y<W;++Y){let X=!1,U=J[Y],F=J[Y+1];if(U!==F&&(Y!==1||U!==J[0]))if(!Z){let K=Y*$,D=K-$,G=K+$;for(let O=0;O!==$;++O){let N=Q[K+O];if(N!==Q[D+O]||N!==Q[G+O]){X=!0;break}}}else X=!0;if(X){if(Y!==H){J[H]=J[Y];let K=Y*$,D=H*$;for(let G=0;G!==$;++G)Q[D+G]=Q[K+G]}++H}}if(W>0){J[H]=J[W];for(let Y=W*$,X=H*$,U=0;U!==$;++U)Q[X+U]=Q[Y+U];++H}if(H!==J.length)this.times=J.slice(0,H),this.values=Q.slice(0,H*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,K7(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function FQ(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function KQ(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}o9.prototype.ValueTypeName="";o9.prototype.TimeBufferType=Float32Array;o9.prototype.ValueBufferType=Float32Array;o9.prototype.DefaultInterpolation=2301;class EJ extends o9{constructor(J,Q,$){super(J,Q,$)}}EJ.prototype.ValueTypeName="bool";EJ.prototype.ValueBufferType=Array;EJ.prototype.DefaultInterpolation=2300;EJ.prototype.InterpolantFactoryMethodLinear=void 0;EJ.prototype.InterpolantFactoryMethodSmooth=void 0;class kQ extends o9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}kQ.prototype.ValueTypeName="color";class wQ extends o9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}wQ.prototype.ValueTypeName="number";class SQ extends NJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,X=($-Q)/(Z-Q),U=J*Y;for(let F=U+Y;U!==F;U+=4)c8.slerpFlat(W,0,H,U-Y,H,U,X);return W}}class V6 extends o9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new SQ(this.times,this.values,this.getValueSize(),J)}}V6.prototype.ValueTypeName="quaternion";V6.prototype.InterpolantFactoryMethodSmooth=void 0;class MJ extends o9{constructor(J,Q,$){super(J,Q,$)}}MJ.prototype.ValueTypeName="string";MJ.prototype.ValueBufferType=Array;MJ.prototype.DefaultInterpolation=2300;MJ.prototype.InterpolantFactoryMethodLinear=void 0;MJ.prototype.InterpolantFactoryMethodSmooth=void 0;class jQ extends o9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}jQ.prototype.ValueTypeName="vector";class fQ{constructor(J,Q,$){let Z=this,W=!1,H=0,Y=0,X=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(F){if(Y++,W===!1){if(Z.onStart!==void 0)Z.onStart(F,H,Y)}W=!0},this.itemEnd=function(F){if(H++,Z.onProgress!==void 0)Z.onProgress(F,H,Y);if(H===Y){if(W=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(F){if(Z.onError!==void 0)Z.onError(F)},this.resolveURL=function(F){if(F=F.normalize("NFC"),X)return X(F);return F},this.setURLModifier=function(F){return X=F,this},this.addHandler=function(F,K){return U.push(F,K),this},this.removeHandler=function(F){let K=U.indexOf(F);if(K!==-1)U.splice(K,2);return this},this.getHandler=function(F){for(let K=0,D=U.length;K<D;K+=2){let G=U[K],O=U[K+1];if(G.global)G.lastIndex=0;if(G.test(F))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var XZ=new fQ;class vQ{constructor(J){if(this.manager=J!==void 0?J:XZ,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,W){$.load(J,Z,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}vQ.DEFAULT_MATERIAL_NAME="__DEFAULT";var R6="\\[\\]\\.:\\/",UZ=new RegExp("["+R6+"]","g"),L6="[^"+R6+"]",FZ="[^"+R6.replace("\\.","")+"]",KZ=/((?:WC+[\/:])*)/.source.replace("WC",L6),DZ=/(WCOD+)?/.source.replace("WCOD",FZ),GZ=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",L6),OZ=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",L6),NZ=new RegExp("^"+KZ+DZ+GZ+OZ+"$"),EZ=["material","materials","bones","map"],D7=["__proto__","constructor","prototype"];class bQ{constructor(J,Q,$){let Z=$||P0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,W=$.length;Z!==W;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class P0{constructor(J,Q,$){this.path=Q,this.parsedPath=$||P0.parseTrackName(Q),this.node=P0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new P0(J,Q,$);else return new P0.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(UZ,"")}static parseTrackName(J){let Q=NZ.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let W=$.nodeName.substring(Z+1);if(EZ.indexOf(W)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=W}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(W){for(let H=0;H<W.length;H++){let Y=W[H];if(Y.name===Q||Y.uuid===Q)return Y;let X=$(Y.children);if(X)return X}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,W=Q.propertyIndex;if(!J)J=P0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){W9("PropertyBinding: No target node found for track: "+this.path+".");return}if(D7.includes($)||D7.includes(Q.objectIndex)||D7.includes(Z)||D7.includes(W)){f0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){f0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){f0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){f0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let F=0;F<J.length;F++)if(J[F].name===U){U=F;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){f0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){f0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){f0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){f0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let H=J[Z];if(H===void 0){let U=Q.nodeName;f0("PropertyBinding: Trying to update property for track: "+U+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(W!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){f0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){f0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}if(H[W]===void 0){f0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}X=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=W}else if(H.fromArray!==void 0&&H.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))X=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=Z;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}P0.Composite=bQ;P0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};P0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};P0.prototype.GetterByBindingType=[P0.prototype._getValue_direct,P0.prototype._getValue_array,P0.prototype._getValue_arrayElement,P0.prototype._getValue_toArray];P0.prototype.SetterByBindingTypeAndVersioning=[[P0.prototype._setValue_direct,P0.prototype._setValue_direct_setNeedsUpdate,P0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[P0.prototype._setValue_array,P0.prototype._setValue_array_setNeedsUpdate,P0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[P0.prototype._setValue_arrayElement,P0.prototype._setValue_arrayElement_setNeedsUpdate,P0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[P0.prototype._setValue_fromArray,P0.prototype._setValue_fromArray_setNeedsUpdate,P0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HX=new Float32Array(1);class MZ{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=$,W[3]=Z,this}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)W9("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";var CZ=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IZ=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,AZ=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PZ=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TZ=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zZ=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kZ=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,wZ=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,SZ=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jZ=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fZ=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vZ=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bZ=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hZ=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,yZ=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gZ=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xZ=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pZ=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mZ=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uZ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dZ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lZ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cZ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nZ=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sZ=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,iZ=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oZ=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aZ=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rZ=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tZ="gl_FragColor = linearToOutputTexel( gl_FragColor );",eZ=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JW=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,QW=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$W=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ZW=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WW=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,HW=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YW=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XW=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UW=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FW=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,KW=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DW=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GW=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OW=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,NW=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,EW=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MW=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VW=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RW=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LW=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qW=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,BW=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_W=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,CW=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IW=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,AW=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PW=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TW=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zW=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kW=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wW=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,SW=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jW=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fW=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vW=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bW=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hW=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yW=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gW=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xW=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pW=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mW=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lW=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cW=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,nW=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sW=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iW=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oW=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aW=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rW=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tW=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eW=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$H=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ZH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WH=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,HH=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,YH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,XH=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,UH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FH=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,KH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DH=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,GH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,EH=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,MH=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,VH=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,RH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,LH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,BH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_H=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CH=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AH=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zH=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kH=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wH=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,SH=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vH=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bH=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hH=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yH=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gH=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xH=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pH=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mH=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uH=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dH=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lH=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cH=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nH=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sH=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iH=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oH=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aH=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rH=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tH=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eH=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JY=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,QY=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,V0={alphahash_fragment:CZ,alphahash_pars_fragment:IZ,alphamap_fragment:AZ,alphamap_pars_fragment:PZ,alphatest_fragment:TZ,alphatest_pars_fragment:zZ,aomap_fragment:kZ,aomap_pars_fragment:wZ,batching_pars_vertex:SZ,batching_vertex:jZ,begin_vertex:fZ,beginnormal_vertex:vZ,bsdfs:bZ,iridescence_fragment:hZ,bumpmap_pars_fragment:yZ,clipping_planes_fragment:gZ,clipping_planes_pars_fragment:xZ,clipping_planes_pars_vertex:pZ,clipping_planes_vertex:mZ,color_fragment:uZ,color_pars_fragment:dZ,color_pars_vertex:lZ,color_vertex:cZ,common:nZ,defaultnormal_vertex:sZ,displacementmap_pars_vertex:iZ,displacementmap_vertex:oZ,emissivemap_fragment:aZ,emissivemap_pars_fragment:rZ,colorspace_fragment:tZ,colorspace_pars_fragment:eZ,envmap_fragment:JW,envmap_common_pars_fragment:QW,envmap_pars_fragment:$W,envmap_pars_vertex:ZW,envmap_physical_pars_fragment:NW,envmap_vertex:WW,fog_vertex:HW,fog_pars_vertex:YW,fog_fragment:XW,fog_pars_fragment:UW,gradientmap_pars_fragment:FW,lightmap_pars_fragment:KW,lights_lambert_fragment:DW,lights_lambert_pars_fragment:GW,lights_pars_begin:OW,lights_toon_fragment:EW,lights_toon_pars_fragment:MW,lights_phong_fragment:VW,lights_phong_pars_fragment:RW,lights_physical_fragment:LW,lights_physical_pars_fragment:qW,lights_fragment_begin:BW,lights_fragment_maps:_W,lights_fragment_end:CW,lightprobes_pars_fragment:IW,logdepthbuf_fragment:AW,logdepthbuf_pars_fragment:PW,logdepthbuf_pars_vertex:TW,logdepthbuf_vertex:zW,map_fragment:kW,map_pars_fragment:wW,map_particle_fragment:SW,map_particle_pars_fragment:jW,metalnessmap_fragment:fW,metalnessmap_pars_fragment:vW,morphinstance_vertex:bW,morphcolor_vertex:hW,morphnormal_vertex:yW,morphtarget_pars_vertex:gW,morphtarget_vertex:xW,normal_fragment_begin:pW,normal_fragment_maps:mW,normal_pars_fragment:uW,normal_pars_vertex:dW,normal_vertex:lW,normalmap_pars_fragment:cW,clearcoat_normal_fragment_begin:nW,clearcoat_normal_fragment_maps:sW,clearcoat_pars_fragment:iW,iridescence_pars_fragment:oW,opaque_fragment:aW,packing:rW,premultiplied_alpha_fragment:tW,project_vertex:eW,dithering_fragment:JH,dithering_pars_fragment:QH,roughnessmap_fragment:$H,roughnessmap_pars_fragment:ZH,shadowmap_pars_fragment:WH,shadowmap_pars_vertex:HH,shadowmap_vertex:YH,shadowmask_pars_fragment:XH,skinbase_vertex:UH,skinning_pars_vertex:FH,skinning_vertex:KH,skinnormal_vertex:DH,specularmap_fragment:GH,specularmap_pars_fragment:OH,tonemapping_fragment:NH,tonemapping_pars_fragment:EH,transmission_fragment:MH,transmission_pars_fragment:VH,uv_pars_fragment:RH,uv_pars_vertex:LH,uv_vertex:qH,worldpos_vertex:BH,background_vert:_H,background_frag:CH,backgroundCube_vert:IH,backgroundCube_frag:AH,cube_vert:PH,cube_frag:TH,depth_vert:zH,depth_frag:kH,distance_vert:wH,distance_frag:SH,equirect_vert:jH,equirect_frag:fH,linedashed_vert:vH,linedashed_frag:bH,meshbasic_vert:hH,meshbasic_frag:yH,meshlambert_vert:gH,meshlambert_frag:xH,meshmatcap_vert:pH,meshmatcap_frag:mH,meshnormal_vert:uH,meshnormal_frag:dH,meshphong_vert:lH,meshphong_frag:cH,meshphysical_vert:nH,meshphysical_frag:sH,meshtoon_vert:iH,meshtoon_frag:oH,points_vert:aH,points_frag:rH,shadow_vert:tH,shadow_frag:eH,sprite_vert:JY,sprite_frag:QY};var d={common:{diffuse:{value:new F9(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new F0},alphaMap:{value:null},alphaMapTransform:{value:new F0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F0}},envmap:{envMap:{value:null},envMapRotation:{value:new F0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F0},normalScale:{value:new _9(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new F9(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new F9(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F0},alphaTest:{value:0},uvTransform:{value:new F0}},sprite:{diffuse:{value:new F9(16777215)},opacity:{value:1},center:{value:new _9(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F0},alphaMap:{value:null},alphaMapTransform:{value:new F0},alphaTest:{value:0}}},hQ={basic:{uniforms:V9([d.common,d.specularmap,d.envmap,d.aomap,d.lightmap,d.fog]),vertexShader:V0.meshbasic_vert,fragmentShader:V0.meshbasic_frag},lambert:{uniforms:V9([d.common,d.specularmap,d.envmap,d.aomap,d.lightmap,d.emissivemap,d.bumpmap,d.normalmap,d.displacementmap,d.fog,d.lights,{emissive:{value:new F9(0)},envMapIntensity:{value:1}}]),vertexShader:V0.meshlambert_vert,fragmentShader:V0.meshlambert_frag},phong:{uniforms:V9([d.common,d.specularmap,d.envmap,d.aomap,d.lightmap,d.emissivemap,d.bumpmap,d.normalmap,d.displacementmap,d.fog,d.lights,{emissive:{value:new F9(0)},specular:{value:new F9(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:V0.meshphong_vert,fragmentShader:V0.meshphong_frag},standard:{uniforms:V9([d.common,d.envmap,d.aomap,d.lightmap,d.emissivemap,d.bumpmap,d.normalmap,d.displacementmap,d.roughnessmap,d.metalnessmap,d.fog,d.lights,{emissive:{value:new F9(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:V0.meshphysical_vert,fragmentShader:V0.meshphysical_frag},toon:{uniforms:V9([d.common,d.aomap,d.lightmap,d.emissivemap,d.bumpmap,d.normalmap,d.displacementmap,d.gradientmap,d.fog,d.lights,{emissive:{value:new F9(0)}}]),vertexShader:V0.meshtoon_vert,fragmentShader:V0.meshtoon_frag},matcap:{uniforms:V9([d.common,d.bumpmap,d.normalmap,d.displacementmap,d.fog,{matcap:{value:null}}]),vertexShader:V0.meshmatcap_vert,fragmentShader:V0.meshmatcap_frag},points:{uniforms:V9([d.points,d.fog]),vertexShader:V0.points_vert,fragmentShader:V0.points_frag},dashed:{uniforms:V9([d.common,d.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:V0.linedashed_vert,fragmentShader:V0.linedashed_frag},depth:{uniforms:V9([d.common,d.displacementmap]),vertexShader:V0.depth_vert,fragmentShader:V0.depth_frag},normal:{uniforms:V9([d.common,d.bumpmap,d.normalmap,d.displacementmap,{opacity:{value:1}}]),vertexShader:V0.meshnormal_vert,fragmentShader:V0.meshnormal_frag},sprite:{uniforms:V9([d.sprite,d.fog]),vertexShader:V0.sprite_vert,fragmentShader:V0.sprite_frag},background:{uniforms:{uvTransform:{value:new F0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:V0.background_vert,fragmentShader:V0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F0}},vertexShader:V0.backgroundCube_vert,fragmentShader:V0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:V0.cube_vert,fragmentShader:V0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:V0.equirect_vert,fragmentShader:V0.equirect_frag},distance:{uniforms:V9([d.common,d.displacementmap,{referencePosition:{value:new m},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:V0.distance_vert,fragmentShader:V0.distance_frag},shadow:{uniforms:V9([d.lights,d.fog,{color:{value:new F9(0)},opacity:{value:1}}]),vertexShader:V0.shadow_vert,fragmentShader:V0.shadow_frag}};hQ.physical={uniforms:V9([hQ.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F0},clearcoatNormalScale:{value:new _9(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new F0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F0},sheen:{value:0},sheenColor:{value:new F9(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F0},transmissionSamplerSize:{value:new _9},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F0},attenuationDistance:{value:0},attenuationColor:{value:new F9(0)},specularColor:{value:new F9(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F0},anisotropyVector:{value:new _9},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F0}}]),vertexShader:V0.meshphysical_vert,fragmentShader:V0.meshphysical_frag};var $Y=new F0;$Y.set(-1,0,0,0,1,0,0,0,1);var tU={[$6]:"LINEAR_TONE_MAPPING",[Z6]:"REINHARD_TONE_MAPPING",[W6]:"CINEON_TONE_MAPPING",[H6]:"ACES_FILMIC_TONE_MAPPING",[X6]:"AGX_TONE_MAPPING",[U6]:"NEUTRAL_TONE_MAPPING",[Y6]:"CUSTOM_TONE_MAPPING"};var eU=new Float32Array(16),JF=new Float32Array(9),QF=new Float32Array(4);var $F={[$6]:"Linear",[Z6]:"Reinhard",[W6]:"Cineon",[H6]:"ACESFilmic",[X6]:"AgX",[U6]:"Neutral",[Y6]:"Custom"};var ZF={[DQ]:"SHADOWMAP_TYPE_PCF",[GQ]:"SHADOWMAP_TYPE_VSM"};var WF={[MQ]:"ENVMAP_MODE_REFRACTION"};var HF={[OQ]:"ENVMAP_BLENDING_MULTIPLY",[NQ]:"ENVMAP_BLENDING_MIX",[EQ]:"ENVMAP_BLENDING_ADD"};var ZY=new F0;ZY.set(-1,0,0,0,1,0,0,0,1);var YF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var M7=new Map,V7=new Map,q6=!(("document"in globalThis)&&("Worker"in globalThis)),gQ=(J,Q)=>{let $=V7.get(J);if($)V7.delete(J),$(Q);else M7.set(J,Q)},yQ=()=>{q6=!0;for(let J of[...V7.keys()])gQ(J,null)};if(!q6)fetch("grow.js").then((J)=>J.blob()).then((J)=>{let Q=URL.createObjectURL(J);for(let $=0;$<6;$++){let Z=new Worker(Q,{type:"module",name:`${$}/6`});Z.onmessage=(W)=>gQ(...W.data),Z.onerror=(W)=>{W.preventDefault(),yQ()}}}).catch(yQ);var n8=(J)=>new Promise((Q)=>{if(M7.has(J))Q(M7.get(J)),M7.delete(J);else if(q6)Q(null);else V7.set(J,Q)});function B6(J=512){let Q=new Float32Array(J*J*4),$=(M,E,V)=>{let L=Math.imul(M,374761393)^Math.imul(E,668265263)^Math.imul(V,1274126177);return L=Math.imul(L^L>>>13,1274126177),((L^L>>>16)>>>0)/4294967296},Z=(M)=>M*M*M*(M*(M*6-15)+10),W=(M)=>M&1?3:-3,H=(M,E,V,L,C)=>{let I=W(L),A=25*V,z=(v)=>(v%A+A)%A;return $(z(4*M-I*E),z(I*M+4*E),C)},Y=(M,E,V,L)=>{let C=V/5,I=W(L),A=(4*M+I*E)*C,z=(4*E-I*M)*C,v=Math.floor(A),P=Math.floor(z),S=A-v,p=z-P,w=Z(S),x=Z(p),s=(t,q0,N0,$9)=>{let A0=H(t,q0,C,L,L)*6.2831853;return Math.cos(A0)*N0+Math.sin(A0)*$9};return(s(v,P,S,p)*(1-w)+s(v+1,P,S-1,p)*w)*(1-x)+(s(v,P+1,S,p-1)*(1-w)+s(v+1,P+1,S-1,p-1)*w)*x};for(let M=0;M<J;M++)for(let E=0;E<J;E++){let V=E/J,L=M/J,C=0,I=0.5,A=0;for(let w=0;w<6;w++)C+=I*Y(V,L,5<<w,w),I*=0.55;I=0.5;for(let w=0;w<5;w++)A+=I*(1-Math.min(1,2.6*Math.abs(Y(V,L,5<<w,w+21)))),I*=0.5;let z=(4*V+3*L)*5,v=(4*L-3*V)*5,P=Math.floor(z),S=Math.floor(v),p=9;for(let w=-2;w<3;w++)for(let x=-2;x<3;x++){let s=P+x+H(P+x,S+w,5,1,50)-z,t=S+w+H(P+x,S+w,5,1,51)-v;p=Math.min(p,s*s+t*t)}Q.set([0.45+C*1.3,Math.sqrt(p)*0.9,0.5+0.55*Y(V,L,125,60)+0.4*($(E,M,61)-0.5),A*1.1-0.02],(M*J+E)*4)}let X=new Uint8Array(Q.length).map((M,E)=>R7(Q[E]*255)),U=new Uint8Array(J*J*4),F=(M,E,V)=>Q[((E+J)%J*J+(M+J)%J)*4+V];for(let M=0;M<J;M++)for(let E=0;E<J;E++)U.set([F(E+1,M,0)-F(E-1,M,0),F(E,M+1,0)-F(E,M-1,0),F(E+1,M,1)-F(E-1,M,1),F(E,M+1,1)-F(E,M-1,1)].map((V,L)=>R7((V*J/2/(L<2?40:48)+0.5)*255)),(M*J+E)*4);let K=512,D=256,G=new Float32Array(K*D*2),O=(M,E,V,L,C)=>{let I=Math.floor(M*V),A=Math.floor(E*L),z=M*V-I,v=E*L-A,P=Z(z),S=Z(v),p=(w,x,s,t)=>{let q0=$(w%V,x%L,C)*6.2831853;return Math.cos(q0)*s+Math.sin(q0)*t};return(p(I,A,z,v)*(1-P)+p(I+1,A,z-1,v)*P)*(1-S)+(p(I,A+1,z,v-1)*(1-P)+p(I+1,A+1,z-1,v-1)*P)*S};for(let M=0;M<D;M++)for(let E=0;E<K;E++){let V=E/K,L=M/D,C=(M*K+E)*2;G[C]=(0.52+0.75*O(V,L,26,3,70)+0.5*O(V,L,52,4,71)+0.35*O(V,L,104,5,72))*(1-0.55*Math.max(0,1-Math.abs(O(V,L,17,2,73))*11)),G[C+1]=0.5+0.9*O(V,L,110,5,74)+0.6*O(V,L,170,6,75)}let N=new Uint8Array(K*D*4);for(let M=0;M<D;M++)for(let E=0;E<K;E++)for(let V=0;V<2;V++){let L=(M*K+E)*4+V,C=(I)=>G[(M*K+(I+K)%K)*2+V];N[L]=R7(C(E)*255),N[L+2]=R7(((C(E+1)-C(E-1))*K/2/90+0.5)*255)}return[X,U,N]}var L7=(J,Q=J,$=4)=>{let Z=new E7(null,J,Q);return Z.wrapS=Z.wrapT=F6,Z.minFilter=D6,Z.magFilter=K6,Z.generateMipmaps=!0,Z.anisotropy=$,Z},xQ=(J,Q)=>{J.image={data:Q,width:J.image.width,height:J.image.height},J.needsUpdate=!0},HY=[L7(512),L7(512),L7(512,256)],YY=L7(2048,2048,8),GF="document"in globalThis&&Promise.all([n8("noise").then((J)=>(J??B6()).forEach((Q,$)=>xQ(HY[$],Q))),n8("roots").then((J)=>xQ(YY,J??C6()))]);function _6(J,Q,$,Z,W=1,H=!1){let Y=Math.sqrt(4*Z*Z+1),X=Math.floor(Y)-(Math.floor(Y)%2?0:1),U=Math.round((12*Z*Z-3*X*X-12*X-9)/(-4*X-4)),F=new Float32Array(Math.max(Q,$)),K=(D,G,O,N)=>{for(let V=0;V<O;V++)F[V]=J[D+V*G];let M=(V)=>V>=0&&V<O?F[V]:H?F[(V+O)%O]:0,E=0;for(let V=-N;V<=N;V++)E+=M(V);for(let V=0;V<O;V++)J[D+V*G]=E/(2*N+1),E+=M(V+N+1)-M(V-N)};for(let D=0;D<3;D++){let G=((D<U?X:X+2)-1)/2;if(G)for(let O=0;O<W;O++){for(let N=0;N<$;N++)K(N*Q*W+O,W,Q,G);for(let N=0;N<Q;N++)K(N*W+O,Q*W,$,G)}}return J}function C6(J=1024,Q=2){let $=J*Q,Z=new OffscreenCanvas($,$).getContext("2d",{willReadFrequently:!0});Z.scale(Q,Q),Z.lineCap="round",Z.globalCompositeOperation="lighten";let W=0,H=()=>k8(++W,3,71),Y=(D,G,O,N,M,E)=>{let V=(H()-0.5)*0.05;for(;M>0&&N>0.5;M--){let L=D+Math.cos(O)*7,C=G+Math.sin(O)*7,I=Math.min(1,0.35+N*0.2);Z.lineWidth=Math.max(0.8,N*Math.min(1,0.15+E*30)),Z.strokeStyle=`rgb(${I*255},${I*(E%1)*255},0)`;for(let A of[-J,0,J])for(let z of[-J,0,J]){if(L+A<-9||L+A>J+9||C+z<-9||C+z>J+9)continue;Z.beginPath(),Z.moveTo(D+A,G+z),Z.lineTo(L+A,C+z),Z.stroke()}if(D=(L+J)%J,G=(C+J)%J,V=V*0.92+(H()-0.5)*0.09,O+=V+(H()-0.5)*0.25,N*=0.985,E+=0.0045,H()<0.075){let A=H()<0.5?1:-1;Y(D,G,O+A*(0.45+0.5*H()),N*0.66,M*0.55|0,E),O-=A*0.15}}};for(let D=0;D<11;D++)Y(H()*J,H()*J,H()*a,3.3,105,0);let X=Z.getImageData(0,0,$,$).data,U=(D,G)=>_6(Float32Array.from({length:$*$},(O,N)=>X[N*4+D]*X[N*4+3]/255),$,$,G,1,!0),F=[U(0,1.6),U(1,1.6),U(0,16).map((D)=>Math.min(255,D*2.5))],K=new Uint8Array($*$*4).fill(255);for(let D=0;D<$*$;D++)for(let G=0;G<3;G++)K[D*4+G]=F[G][D];return K}var R7=(J)=>Math.max(0,Math.min(255,Math.round(J)));var{abs:P6,cos:_8,sin:N9,max:dQ,PI:VJ}=Math,H8=(J,Q,$=!1)=>{let Z="document"in globalThis?document.createElement("canvas"):new OffscreenCanvas(J,Q);return Z.width=J,Z.height=Q,[Z,Z.getContext("2d",{willReadFrequently:$})]},pQ=new Map,lQ=(J,Q)=>{let $=pQ.get(J);if(!$)pQ.set(J,$=Q());return $},I6=(J)=>(J/=255)<=0.04045?J/12.92:((J+0.055)/1.055)**2.4,A6=(J)=>255*J9(J<=0.0031308?12.92*J:1.055*J**0.4166666666666667-0.055),T6=(J,Q,$)=>{let Z=I6(J),W=I6(Q),H=I6($),Y=Math.cbrt(0.4122*Z+0.5363*W+0.0515*H),X=Math.cbrt(0.2119*Z+0.6807*W+0.1074*H),U=Math.cbrt(0.0883*Z+0.2817*W+0.63*H);return[0.2105*Y+0.7936*X-0.0041*U,1.978*Y-2.4286*X+0.4506*U,0.026*Y+0.7828*X-0.8087*U]},z6=([J,Q,$])=>{let Z=(J+0.3963*Q+0.2158*$)**3,W=(J-0.1056*Q-0.0639*$)**3,H=(J-0.0895*Q-1.2915*$)**3;return[A6(4.0767*Z-3.3077*W+0.231*H),A6(-1.2685*Z+2.6098*W-0.3413*H),A6(-0.0042*Z-0.7034*W+1.7076*H)]},k6=([J,Q,$])=>[B9(0.52,J,0.9),Q*0.86+0.003,$*0.86+0.01],cQ=(J)=>{let Q=parseInt(J.slice(1),16);return[Q>>16,Q>>8&255,Q&255]},u0=(J,Q=1)=>`rgba(${J[0]|0},${J[1]|0},${J[2]|0},${Q})`;function w6(J,Q,$=!1){let{width:Z,height:W}=J,[H,Y]=H8(Z,W,!0);Y.drawImage(J,0,0);let X=Y.getImageData(0,0,Z,W),U=X.data,F=new Float32Array(U.length);for(let K=0;K<U.length;K++)F[K]=K%4<3?U[K]*U[K|3]/255:U[K];_6(F,Z,W,Q,4);for(let K=0;K<U.length;K+=4){let D=F[K+3]/255||1,G=[0,1,2].map((N)=>F[K+N]/D),O=G[0]*0.213+G[1]*0.715+G[2]*0.072;for(let N=0;N<3;N++)U[K+N]=$?(O+(G[N]-O)*1.7)*1.3:G[N];U[K+3]=F[K+3]}return Y.putImageData(X,0,0),H}var nQ=(J)=>z6(k6(T6(...cQ((c0[J]??c0.brown)[4]))));function XY(J=512){let[Q,$]=H8(J,J),Z=new l9(41),W=(X,U,F,K)=>{for(let D of[0,-J,J])for(let G of[0,-J,J])if(X+D>-F&&X+D<J+F&&U+G>-F&&U+G<J+F)K(X+D,U+G)};$.lineCap="round";for(let X=0;X<90;X++){let U=Z.next()*J,F=Z.next()*J,K=Z.range(30,120),D=Z.chance(0.62),G=Z.range(0.03,0.12);W(U,F,K,(O,N)=>{let M=$.createRadialGradient(O,N,0,O,N,K);M.addColorStop(0,D?`rgba(0,0,0,${G*1.6})`:`rgba(150,190,184,${G*0.42})`),M.addColorStop(1,"#0000"),$.fillStyle=M,$.fillRect(O-K,N-K,K*2,K*2)})}for(let X=0;X<J;X+=3){let U=Z.range(0.03,0.2),F=Z.chance(0.22),K=Z.range(0.6,1.9);$.strokeStyle=F?`rgba(170,200,190,${U*0.2})`:`rgba(0,0,0,${U})`,$.lineWidth=K,$.beginPath();for(let D=0;D<=J;D+=8){let G=D/J*a,O=X+7*N9(G+X*a/J)+4*N9(G*2+1.3+X*2*a/J)+2*N9(G*5+X*3*a/J);D?$.lineTo(D,O):$.moveTo(D,O)}$.stroke()}let H=(X,U,F,K,D)=>{for(let G=0;G<D;G++){let O=X+_8(F)*5,N=U+N9(F)*5,M=0.2*g0(D,D*0.3,G);if(W(X,U,12,(E,V)=>{$.strokeStyle=`rgba(190,226,216,${M*K})`,$.lineWidth=0.5+K,$.beginPath(),$.moveTo(E,V),$.lineTo(E+O-X,V+N-U),$.stroke()}),X=(O+J)%J,U=(N+J)%J,F+=Z.range(-0.42,0.42),K>0.3&&Z.chance(0.1))H(X,U,F+(Z.chance(0.5)?0.8:-0.8),K*0.62,D*0.6)}};for(let X=0;X<13;X++)H(Z.next()*J,Z.next()*J,Z.next()*a,Z.range(0.45,0.95),Z.range(16,44));let Y=$.getImageData(0,0,J,J);for(let X=0;X<J*J;X++){let U=Z.next()-0.5,F=X*4,K=Y.data[F+3]/255,D=U>0?190:0,G=P6(U)*(U>0?0.07:0.2),O=K+G-K*G;if(O<=0)continue;for(let N=0;N<3;N++)Y.data[F+N]=(Y.data[F+N]*K*(1-G)+D*G)/O;Y.data[F+3]=O*255}return $.putImageData(Y,0,0),Q.toDataURL()}var sQ=(J)=>{let Q=c0[J]??c0.glow,$=Q.map(cQ);return[b8($[1],[4,8,10],0.45),$[2],J==="fly"||J==="amanita"||J==="brown"?$[4]:$[3],$[5],$[6]]},b8=(J,Q,$)=>J.map((Z,W)=>B9(Z,Q[W],$)),q7=(J,Q,$,Z,W,H)=>{let Y=J.createRadialGradient(Q,$,0,Q,$,Z);Y.addColorStop(0,u0(W,H)),Y.addColorStop(0.35,u0(W,H*0.34)),Y.addColorStop(1,u0(W,0)),J.fillStyle=Y,J.fillRect(Q-Z,$-Z,Z*2,Z*2)};function iQ(J,Q,$,Z,W,H,Y,X,U=1,F=1,K=0){let D=new l9(U*131+7),[G,O,N,M,E]=X,L=Math.round(B9(18,64,F)),C=(w)=>1+0.018*N9(w*5+U)+0.014*N9(w*11+U*2),I=(w,x=1)=>[Q+_8(w)*Z*x*(x>0.9?C(w):1),$+N9(w)*Z*0.24*x-(1-x)*Z*0.05],A=dQ(0.6,Z/120);J.save(),J.lineCap=J.lineJoin="round",J.globalCompositeOperation="screen",q7(J,Q,$,Z*1.9,N,0.34*F+0.1),J.globalCompositeOperation="source-over";let z=H-$,v=(w)=>{for(let x=0;x<=14;x++){let s=w>0?x/14:1-x/14,t=Y*(0.42+0.3*s**3+0.16*(1-s)**6);J.lineTo(Q+K*s*s+w*t,$+z*s)}};J.beginPath(),v(1),v(-1),J.closePath();let P=J.createLinearGradient(0,$,0,H);P.addColorStop(0,u0(b8(N,E,0.5))),P.addColorStop(0.22,u0(b8(O,N,0.55))),P.addColorStop(0.7,u0(b8(O,G,0.5))),P.addColorStop(1,u0(G)),J.fillStyle=P,J.fill(),J.save(),J.clip(),P=J.createLinearGradient(Q-Y*0.6,0,Q+Y*0.6,0),P.addColorStop(0,"rgba(255,255,255,.2)"),P.addColorStop(0.4,"#0000"),P.addColorStop(1,"rgba(0,4,8,.6)"),J.fillStyle=P,J.fillRect(Q-Y*2-P6(K),$,Y*4+P6(K)*2,z),J.lineWidth=A*0.8;for(let w=0;w<9*F;w++){let x=D.range(-0.4,0.4)*Y;J.strokeStyle=u0(w%2?E:G,0.24),J.beginPath(),J.moveTo(Q+x,$),J.quadraticCurveTo(Q+x,$+z*0.5,Q+x*1.7+K,H),J.stroke()}J.restore();let S=()=>{J.beginPath();for(let w=0;w<=60;w++)J.lineTo(...I(w/60*a));J.closePath()};S(),P=J.createRadialGradient(Q,$,Z*0.05,Q,$,Z),P.addColorStop(0,u0(b8(M,E,0.7))),P.addColorStop(0.35,u0(M)),P.addColorStop(1,u0(b8(N,O,0.35))),J.fillStyle=P,J.fill();for(let w=0;w<L*1.6;w++){let x=w/(L*1.6)*a,[s,t]=I(x,0.98),[q0,N0]=I(x,w%2?0.55:0.16);J.strokeStyle=u0(w%3?O:E,w%3?0.5:0.55),J.lineWidth=A*(w%3?1:0.7),J.beginPath(),J.moveTo(q0,N0),J.lineTo(s,t),J.stroke()}let p=()=>{J.beginPath();for(let w=0;w<=40;w++)J.lineTo(...I(-w/40*VJ));J.bezierCurveTo(Q-Z*1.02,$-W*0.62,Q-Z*0.56,$-W,Q,$-W),J.bezierCurveTo(Q+Z*0.56,$-W,Q+Z*1.02,$-W*0.62,...I(0)),J.closePath()};J.save(),p(),P=J.createLinearGradient(0,$-W,0,$),P.addColorStop(0,u0(b8(O,N,0.25))),P.addColorStop(0.45,u0(N)),P.addColorStop(0.82,u0(M)),P.addColorStop(1,u0(b8(M,E,0.65))),J.fillStyle=P,J.fill(),J.clip();for(let w=0;w<L;w++){let x=(w+D.range(-0.2,0.2))/L*VJ,s=_8(x),[t,q0]=I(-x),N0=D.range(0.55,0.96);J.strokeStyle=u0(w%3?E:O,w%3?0.34:0.4),J.lineWidth=A*D.range(0.5,1.4),J.beginPath(),J.moveTo(t,q0),J.bezierCurveTo(Q+s*Z*0.98,$-W*0.5*N0,Q+s*Z*0.6,$-W*0.88*N0,Q+s*Z*(1-N0)*0.9,$-W*N0),J.stroke()}for(let w=0;w<26*F;w++){let x=D.range(-0.86,0.86),s=D.range(0.12,0.9)*Math.sqrt(1-x*x),t=Z*D.range(0.012,0.04);q7(J,Q+x*Z,$-s*W,t*2.6,E,0.7)}P=J.createRadialGradient(Q-Z*0.42,$-W*0.74,0,Q-Z*0.42,$-W*0.74,Z*0.7),P.addColorStop(0,"rgba(255,255,255,.32)"),P.addColorStop(1,"#fff0"),J.fillStyle=P,J.fillRect(Q-Z*1.2,$-W*1.2,Z*2.4,W*1.5),P=J.createLinearGradient(Q+Z*0.2,0,Q+Z,0),P.addColorStop(0,"#0000"),P.addColorStop(1,u0(G,0.6)),J.fillStyle=P,J.fillRect(Q,$-W*1.2,Z*1.1,W*1.5),J.restore(),J.strokeStyle=u0(E,0.95),J.lineWidth=A*1.5,J.globalAlpha=0.8,S(),J.stroke(),J.globalAlpha=1;for(let w=0;w<9*F;w++){let x=D.range(0.12,0.88)*VJ,[s,t]=I(x,0.97),q0=Z*D.range(0.12,0.5);J.strokeStyle=u0(M,0.5),J.lineWidth=A*0.7,J.beginPath(),J.moveTo(s,t),J.lineTo(s,t+q0),J.stroke(),q7(J,s,t+q0,A*7,E,0.9)}J.restore()}function oQ(J,Q,$=1){J.lineCap=J.lineJoin="round";let Z=(W,H,Y,X)=>{let U=[],F=()=>{if(U.length>1)for(let[K,D,G,O]of[["rgba(3,5,6,.95)",Y+5,0,1.5],["#1c1613",Y+1.2,0,0],["#3a2e25",Y*0.7,-0.8,-1.2],["#5f4d3c",Y*0.3,-1.3,-2],["#8d7760",Y*0.1,-1.6,-2.8]])J.strokeStyle=K,J.lineWidth=D*$,J.beginPath(),U.forEach(([N,M],E)=>E?J.lineTo(N+G*$,M+O*$):J.moveTo(N+G*$,M+O*$)),J.stroke();U=[]};for(let K=0;K<=Q.length;K++){let[D,G,O,N,M]=Q[K%Q.length],E=M/128*a+W,V=_8(E)>=0===X,L=N9(E)*H+1.8*N9(M/64*a+W*2.3)+0.9*N9(M/25.6*a+W*5);if(V)U.push([D+O*L*$,G+N*L*$]);else F()}F()};J.shadowColor="rgba(0,0,0,.8)",J.shadowBlur=10,J.shadowOffsetY=3,Z(0,7,9,!1),J.shadowColor="#0000",Z(2.2,10,5.5,!1),Z(4.3,12,3.4,!1),Z(0,7,9,!0),Z(2.2,10,5.5,!0),Z(4.3,12,3.4,!0)}var UY=(J)=>lQ("frame"+J,()=>{let[Z,W]=H8(384,384),H=sQ(J),Y=new l9(9),X=[],F=(D)=>{for(let O=86;O<298;O+=2)X.push(D===0?[O,46,0,-1,O]:D===1?[338,O,1,0,O]:D===2?[384-O,338,0,1,O]:[46,384-O,-1,0,O]);let G=[[298,86],[298,298],[86,298],[86,86]][D];for(let O=0;O<32;O++){let N=O/32,M=-VJ/2+(D+N)*VJ/2;X.push([G[0]+_8(M)*40,G[1]+N9(M)*40,_8(M),N9(M),298+N*86*2])}};for(let D=0;D<4;D++)F(D);oQ(W,X),W.save(),W.globalCompositeOperation="lighter",W.strokeStyle=u0(H[3],0.5),W.shadowColor=u0(H[3]),W.shadowBlur=9,W.lineWidth=1.6,W.setLineDash([10,22]),W.beginPath(),X.forEach(([D,G,O,N,M],E)=>{let V=-13+2*N9(M/32*a);E?W.lineTo(D+O*V,G+N*V):W.moveTo(D+O*V,G+N*V)}),W.closePath(),W.stroke(),W.restore();let K=(D,G,O,N,M,E)=>{let V=[[D,G]];for(let L=0;L<N;L++)O+=M*(0.4+L/N*2.2),D+=_8(O)*3,G+=N9(O)*3,V.push([D,G]);for(let[L,C,I]of[["rgba(3,5,6,.9)",E+4,0],["#2e251e",E,0],["#7a6650",E*0.3,-1]]){W.strokeStyle=L;for(let A=1;A<V.length;A++)W.lineWidth=dQ(0.8,C*(1-A/V.length*0.75)),W.beginPath(),W.moveTo(V[A-1][0]+I,V[A-1][1]+I),W.lineTo(V[A][0]+I,V[A][1]+I),W.stroke()}return[D,G]};for(let[D,G]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let O=D>0?46:338,N=G>0?46:338,M=(E)=>D>0?E:VJ-E;for(let[E,V,L,C,I,A]of[[12,12,0.15,24,0.1,5],[12,12,1.42,24,-0.1,5],[16,4,-0.2,15,0.17,3.4],[4,16,1.77,15,-0.17,3.4]]){let[z,v]=K(O+E*D,N+V*G,M(L)*G,C,I*D*G,A);W.save(),W.globalCompositeOperation="lighter",q7(W,z,v,9,H[3],0.9),W.restore()}if(G<0)for(let[E,V,L,C]of[[-4,2,13,20],[17,6,9,13],[-20,6,7,10]]){let I=O+E*D,A=N+V-C;iQ(W,I,A,L,L*1.05,N+V+4,L*0.42,H,L,0.12,Y.range(-2,2))}}return Z.toDataURL()}),FY=()=>{let[Q,$]=H8(300,300),Z=Array.from({length:400},(W,H)=>{let Y=H/400*a;return[150+_8(Y)*128,150+N9(Y)*128,_8(Y),N9(Y),H/400*128*7]});return oQ($,Z,0.72),Q.toDataURL()},KY=(J)=>lQ("lamp"+J,()=>{let[Q,$]=H8(128,128);return iQ($,64,62,40,42,118,13,sQ(J),3,0.7,4),Q.toDataURL()}),mQ={hollow:["#6fe6ee","#1a6f8c","glow"],fen:["#ffb65c","#96501c","ember"],under:["#cda0ff","#5e35a0","violet"],reach:["#b4e4fb","#456f98","frost"],heart:["#ff907c","#96243a","rot"]},uQ="",DY=(J)=>{if(J===uQ||!mQ[J])return;uQ=J;let Q=document.documentElement.style,[$,Z,W]=mQ[J];Q.setProperty("--acc",$),Q.setProperty("--acc2",Z),Q.setProperty("--frame",`url(${UY(W)}) 128 round`),Q.setProperty("--lamp",`url(${KY(W)})`)};if(typeof document<"u"){let J=document.documentElement.style,Q=()=>J.setProperty("--dp",1/(devicePixelRatio||1)+"px");Q(),addEventListener("resize",Q),J.setProperty("--bark",`url(${XY()})`),J.setProperty("--ring",`url(${FY()})`),DY("hollow")}var{abs:jJ,cos:T0,sin:_0,max:v6,min:b6,PI:B0}=Math,r0=168,fJ=r0/24,[C7,h]=H8(r0,r0,!0),[GY,B7]=H8(r0,r0);{let J=new l9(17),Q=B7.createImageData(r0,r0),[$,Z]=H8(9,9),W=Z.createImageData(9,9);for(let H=0;H<81;H++){let Y=J.next();W.data.set(Y<0.5?[30,20,10,(0.5-Y)*74]:[255,238,196,(Y-0.5)*60],H*4)}Z.putImageData(W,0,0);for(let H=0;H<r0*r0;H++){let Y=J.next()-0.5;Q.data.set(Y<0?[24,16,8,-Y*52]:[255,244,214,Y*38],H*4)}B7.putImageData(Q,0,0),B7.imageSmoothingQuality="high",B7.drawImage($,0,0,r0,r0)}var OY={madder:[204,50,34],coral:[255,128,86],rose:[238,128,146],ochre:[222,148,44],straw:[255,212,108],bone:[246,230,194],white:[255,250,236],moss:[84,152,66],lichen:[168,220,116],fern:[48,112,70],slate:[48,138,184],sky:[120,212,238],ice:[208,242,252],heather:[138,80,188],lilac:[200,158,250],umber:[124,76,42],buff:[212,158,98],bark:[86,56,36],steel:[164,176,180],stone:[128,136,134],ink:[22,18,18],night:[62,74,124],soil:[98,66,44]},S6=(J)=>typeof J==="object"?J:OY[J],i=(J,Q,$)=>{let Z=S6(J),W=S6(Q);return[0,1,2].map((H)=>Z[H]+(W[H]-Z[H])*$)},C9=(J,Q=1)=>{let $=S6(J);return`rgba(${$[0]|0},${$[1]|0},${$[2]|0},${Q})`},RJ=(J)=>typeof J==="string"?new Path2D(J):J,_=(J,Q,{v:$=2.4,w:Z=0.5}={})=>{let W=RJ(J),H=new Path2D;H.rect(-60,-60,144,144),H.addPath(W),h.save(),h.fillStyle=C9(Q),h.fill(W,"evenodd"),h.clip(W,"evenodd"),h.fillStyle="#000";let Y=(X,U,F,K,D)=>{h.shadowColor=C9(X,U),h.shadowBlur=F*fJ,h.shadowOffsetX=K*fJ,h.shadowOffsetY=D*fJ,h.fill(H,"evenodd")};if(Y(i(Q,"ink",0.72),0.7,$*2.6,-$*0.66,-$*0.86),Y(i(Q,"ink",0.85),0.6,$*0.8,-$*0.2,-$*0.26),Y(i(Q,"white",0.55),0.62,$*1.3,$*0.42,$*0.52),Y(i(Q,"white",0.9),0.75,$*0.26,$*0.12,$*0.15),h.restore(),Z)h.lineJoin=h.lineCap="round",h.lineWidth=Z,h.strokeStyle=C9(i(Q,"ink",0.82)),h.stroke(W)},K0=(J,Q,$,Z,W=$)=>{let H=h.createRadialGradient(J-$*0.36,Q-W*0.42,$*0.08,J-$*0.1,Q-W*0.12,$*1.16);H.addColorStop(0,C9(i(Z,"white",0.86))),H.addColorStop(0.14,C9(i(Z,"white",0.45))),H.addColorStop(0.42,C9(Z)),H.addColorStop(0.78,C9(i(Z,"ink",0.36))),H.addColorStop(1,C9(i(Z,"ink",0.62))),h.beginPath(),h.ellipse(J,Q,$,W,0,0,a),h.fillStyle=H,h.fill(),h.lineWidth=b6(0.5,$*0.3),h.strokeStyle=C9(i(Z,"ink",0.82)),h.stroke()},k=(J,Q,$=0.7,Z=1)=>{h.lineCap=h.lineJoin="round",h.lineWidth=$,h.strokeStyle=C9(Q,Z),h.stroke(RJ(J))},R0=(J,Q,$=1)=>{h.fillStyle=C9(Q,$),h.fill(RJ(J),"evenodd")},D0=(J,Q,$=2)=>{k(J,i(Q,"ink",0.82),$+0.95),k(J,i(Q,"ink",0.2),$),h.save(),h.translate(-$*0.14,-$*0.18),k(J,i(Q,"white",0.4),$*0.36),h.restore()},Y0=(J,Q,$,Z,W)=>{h.save(),h.translate(J,Q),h.rotate($),h.scale(Z,Z),W(),h.restore()},NY=(...J)=>J.reduce((Q,$,Z)=>Q+(Z%2?" ":Z?"L":"M")+$,"")+"Z",u=(J,Q,$,Z=$)=>`M${J-$} ${Q}a${$} ${Z} 0 1 0 ${$*2} 0a${$} ${Z} 0 1 0 ${-$*2} 0Z`,h8=(J,Q,$,Z,W=$,H=Z)=>u(J,Q,$,W)+u(J,Q,Z,H),X8=(J,Q,$,Z,W,H=-B0/2)=>NY(...Array.from({length:W*2},(Y,X)=>{let U=H+X/W*B0,F=X%2?Z:$;return[J+T0(U)*F,Q+_0(U)*F]}).flat()),K9=(J,Q,$,Z,W,H=$)=>{let Y=new Path2D;return Y.ellipse(J,Q,$,H,0,Z*a,W*a),Y},i8=[-0.5,0.42,0.15,-0.06,0.66,0.17,0.42,0.36,0.14,-0.78,0.13,0.09,0.02,0.24,0.1,0.74,0.14,0.09],j9=(J,Q,$,{g:Z=0.26,gill:W="buff"}={})=>{if(Z<=0)return;R0(u(J,Q,$*0.98,$*Z),i(W,"ink",0.32));for(let H=0;H<26;H++){let Y=H/26*a;k(`M${J+T0(Y)*$*0.2} ${Q+_0(Y)*$*Z*0.2}L${J+T0(Y)*$*0.94} ${Q+_0(Y)*$*Z*0.94}`,_0(Y)>0?i(W,"white",0.35):W,0.32)}k(u(J,Q,$*0.98,$*Z),i(W,"ink",0.8),0.5)},R9=(J,Q,$,Z,W,{g:H=0.26,s:Y=[],p:X=0}={})=>{let U=1-X*0.62,F=`M${J-$} ${Q}C${J-$*(1.03-X*0.3)} ${Q-Z*0.72*U} ${J-$*(0.62-X*0.44)} ${Q-Z} ${J} ${Q-Z}C${J+$*(0.62-X*0.44)} ${Q-Z} ${J+$*(1.03-X*0.3)} ${Q-Z*0.72*U} ${J+$} ${Q}A${$} ${v6(0.01,$*jJ(H))} 0 0 ${H<0?1:0} ${J-$} ${Q}Z`;_(F,W,{v:b6(3,$*0.42)}),h.save(),h.clip(RJ(F));for(let K=0;K<Y.length;K+=3){let D=Y[K+2]*$,G=J+Y[K]*$,O=Q-Y[K+1]*Z;R0(u(G+D*0.12,O+D*0.2,D,D*0.78),i(W,"ink",0.5),0.6),R0(u(G,O,D,D*0.78),Y[K]>0.3?"bone":"white")}h.restore()},yJ=(J,Q,$,Z,W="bone",H=0)=>_(`M${J-Z*0.46} ${Q}C${J-Z*0.4} ${(Q+$)/2} ${J+H-Z*0.55} ${$-Z*0.7} ${J+H-Z*0.72} ${$-Z*0.12}Q${J+H} ${$+Z*0.36} ${J+H+Z*0.72} ${$-Z*0.12}C${J+H+Z*0.55} ${$-Z*0.7} ${J+Z*0.4} ${(Q+$)/2} ${J+Z*0.46} ${Q}Z`,W,{v:Z*0.42}),I9=(J,Q,$,Z,W,H,Y,X={})=>{j9(J,Q,$,X),yJ(J,Q-$*v6(0,X.g??0.26)*0.8,W,H,X.stem,X.lean),R9(J,Q,$,Z,Y,X)},j6=(J,Q,$=1.5,Z=0.62)=>{for(let W of[-1,1])R0(u(J+W*$,Q,Z,Z*1.25),"ink")},A7=(J,Q,$)=>`M${J} ${Q+$}C${J-$*0.5} ${Q+$*0.56} ${J-$*1.12} ${Q+$*0.1} ${J-$*1.1} ${Q-$*0.42}C${J-$*1.06} ${Q-$*1.05} ${J-$*0.26} ${Q-$*1.12} ${J} ${Q-$*0.44}C${J+$*0.26} ${Q-$*1.12} ${J+$*1.06} ${Q-$*1.05} ${J+$*1.1} ${Q-$*0.42}C${J+$*1.12} ${Q+$*0.1} ${J+$*0.5} ${Q+$*0.56} ${J} ${Q+$}Z`,C8=(J,Q,$,Z,W="moss")=>Y0(J,Q,$,Z/10,()=>{_("M0 0C2-4.2 7-4.2 10 0C7 3.8 2 3.8 0 0Z",W,{v:1.8,w:0.9}),k("M.6 0L8 0",i(W,"ink",0.45),0.5)}),p9=(J,Q,$,Z="straw")=>_(X8(J,Q,$,$*0.34,4),Z,{v:0.6,w:0.6}),kJ=(J,Q,$,Z,W,H=-B0/4)=>{Y0(J,Q,H,1,()=>{_(`M0 ${-$*0.92}C${-Z*0.4} ${-$*0.8} ${-Z*0.7} ${-$*0.1} ${-Z} ${$*0.1}C${-Z*0.72} ${$*0.12} ${-Z*0.7} ${$*0.42} ${-Z*0.82} ${$*0.62}C${-Z*0.5} ${$*0.5} ${-Z*0.3} ${$*0.95} 0 ${$*0.92}Z`,i(W,"white",0.45),{v:1.4,w:0.65})}),K0(J,Q,$,W)},vJ=(J,Q,$)=>`M${J-8*$} ${Q+4*$}C${J-11.5*$} ${Q+3.6*$} ${J-11*$} ${Q-1.6*$} ${J-7.4*$} ${Q-1.8*$}C${J-7.8*$} ${Q-6.4*$} ${J-1.8*$} ${Q-8*$} ${J} ${Q-4.4*$}C${J+3*$} ${Q-7.6*$} ${J+8.4*$} ${Q-5*$} ${J+7*$} ${Q-1.2*$}C${J+11*$} ${Q-1.4*$} ${J+11.4*$} ${Q+3.8*$} ${J+7.6*$} ${Q+4*$}C${J+5*$} ${Q+6.2*$} ${J-5*$} ${Q+6.2*$} ${J-8*$} ${Q+4*$}Z`,SJ=(J=12,Q=22,$=10,Z=4,W="soil")=>{_(`M${J-$} ${Q}C${J-$*0.8} ${Q-Z*1.2} ${J+$*0.8} ${Q-Z*1.2} ${J+$} ${Q}Z`,W,{v:1.6});for(let[H,Y]of[[-0.5,0.3],[0.1,0.5],[0.5,0.25]])R0(u(J+H*$,Q-Y*Z,0.45),i(W,"white",0.4))},bJ=(J,Q,$,Z="umber")=>{let W="";for(let H=0;H<11;H++){let Y=(H+0.5)/11*a,X=(H+1)/11*a,U=$*(1.16+0.05*_0(H*5));W+=`${H?"":`M${J+$} ${Q}`}Q${J+T0(Y)*U} ${Q+_0(Y)*U*0.92} ${J+T0(X)*$} ${Q+_0(X)*$*0.92}`}_(W+"Z",Z,{v:$*0.5});for(let H=0;H<9;H++){let Y=H*2.4,X=$*0.27*Math.sqrt(H);k(K9(J+T0(Y)*X,Q+_0(Y)*X,$*0.17,0.05,0.45),i(Z,"ink",0.62),$*0.075),k(K9(J+T0(Y)*X,Q+_0(Y)*X,$*0.17,0.55,0.85),i(Z,"white",0.35),$*0.06)}},aQ=(J,Q,$,Z="bone")=>Y0(J,Q,0,$,()=>{_("M0-1.200C-1.8-3.4-5-2.8-6.2-.6C-7.2 1.2-8.8 1.4-10 .4C-9.2 4-3.4 5 0 1.600C3.4 5 9.2 4 10 .4C8.8 1.4 7.2 1.2 6.2-.6C5-2.8 1.8-3.4 0-1.200Z",Z,{v:1.8,w:0.9}),k("M-1.6 0C-3-1.2-4.6-.8-6 1.400M1.6 0C3-1.2 4.6-.8 6 1.4",i(Z,"ink",0.4),0.5)}),hJ=(J,Q,$,Z,W)=>Y0(J,Q,$,Z,()=>_("M4 0L-2.5-3.600L-1.3 0L-2.5 3.600Z",W,{v:1,w:0.8})),f6=(J,Q,$,Z="bone")=>Y0(J,Q,0,$,()=>{_("M0-8.500C5-8.5 8.2-5.2 8.2-1C8.2 1.6 7 3 5.4 4L5 7.400C3 8.4-3 8.4-5 7.400L-5.4 4C-7 3-8.2 1.6-8.2-1C-8.2-5.2-5-8.5 0-8.500Z",Z,{v:3}),R0("M-3.6-2.200a2.3 2.5 0 1 0 .01 0ZM3.6-2.200a2.3 2.5 0 1 0 .01 0ZM0 2.400l1.2 2.200h-2.400Z",i("ink",Z,0.08)),k("M-2.2 5.900v1.700M0 6.100v1.800M2.2 5.900v1.7",i(Z,"ink",0.7),0.6)}),J$=(J)=>{_("M5.5 2.500H18.500C19.6 2.5 20 3 20 4V20.500C20 21.3 19.5 21.7 18.7 21.700H6.500C4.8 21.7 4 20.7 4 19.200V4.500C4 3.2 4.5 2.5 5.5 2.500Z",i(J,"ink",0.1),{v:2.6}),_("M5.9 18.700H19.400V21H6C4.6 21 4.5 18.7 5.9 18.700Z","bone",{v:0.8,w:0.55}),k("M6.3 19.500H19M6.3 20.200H19","umber",0.25),k("M6.6 3.100V18",i(J,"ink",0.6),0.5)},Q$=(J="bone")=>{_("M6 4.500H18.500V19.500H6Z",J,{v:2}),_("M5.5 2.500H18.500a2 2 0 0 1 0 4H5.500a2 2 0 0 1 0-4Z",i(J,"buff",0.3),{v:1.2}),_("M5.5 17.500H18.500a2 2 0 0 1 0 4H5.500a2 2 0 0 1 0-4Z",i(J,"buff",0.3),{v:1.2})},rQ=(J,Q,$,Z,W,H,Y=2.4)=>{let X=W*a;D0(K9(J,Q,$,Z,W),H,Y),hJ(J+T0(X+0.12)*$,Q+_0(X+0.12)*$,X+B0/2+0.22,Y*0.48,H)},P7=(J,Q,$,Z,W,H=1.4)=>D0(Z>0?K9(J,Q,$,-0.12,0.12):K9(J,Q,$,0.38,0.62),W,H),S9={s:i8},EY={staff:(J)=>{if(J)_(X8(16.6,7.3,7.3,4.6,12),"coral",{v:1.6});if(D0("M2.6 21.500C5 19.4 6.8 17.4 9.4 14.4","umber",J?2.4:2),Y0(9.4,14.2,B0/4,1,()=>{j9(0,0,4.9),R9(0,0,4.9,5,J?"ochre":"sky",S9)}),kJ(17.4,6.4,J?3.8:3.9,7,J?"straw":"coral"),J)p9(4.5,5.5,2.2),p9(19.5,18.5,2.2);else K0(20.6,13,1,"coral"),K0(10.4,3.4,1,"coral")},bolt:(J)=>{if(J)kJ(8.2,6.4,2.9,7,"slate",-B0*0.36),kJ(18,15.6,2.9,7,"slate",-B0*0.14),kJ(16.6,7.4,4.6,17,"slate");else kJ(15.4,8.6,5.4,17,"slate"),K0(5,7.5,1.3,"sky"),K0(17.5,19,1.3,"sky")},puff:(J)=>{if(J){_(X8(12,12,11,7.6,12),"ochre",{v:2});for(let Z=0;Z<6;Z++){let W=Z/6*a+0.3;K0(12+T0(W)*8,12+_0(W)*8,2.5,"bone")}}else for(let[Z,W,H]of[[8.5,4.6,2.3],[15.2,4,2.6],[12,5.8,2.6]])K0(Z,W,H,"buff");let Q=J?12:15;K0(12,Q,J?5:7.2,"bone",J?4.8:6.7);let $=J?0.7:1;for(let Z=0;Z<9;Z++){let W=Z*2.4,H=2+1.25*Math.sqrt(Z)*$;k(K9(12+T0(W)*H*$,Q+1+_0(W)*H*$,0.5,0,0.5),"umber",0.4,0.8)}_(u(12,Q-4.7*$,1.9*$,1.1*$),"bark",{v:0.6,w:0.6})},bonk:(J)=>{if(J)k(K9(12,12,10.2,0.3,0.74),"straw",1.3,0.9);_(X8(J?14.5:16.5,J?9.5:7.6,J?9:6.8,J?5:3.5,J?11:9),"straw",{v:1.6}),D0("M4 21.200C7 18 8.5 14.5 13.5 9.6","umber",J?2.6:2.2),Y0(J?14:14.6,J?9:8,B0/4,J?1.15:0.92,()=>{j9(0,0,5.6),R9(0,0,5.6,5.6,"madder",S9)})},star:(J)=>{let Q=($,Z,W)=>{K0($,Z,W,"umber");for(let H=0;H<3;H++)Y0($,Z,H/3*B0+0.2,1,()=>_(`M${-W*0.78} 0L0 ${-W*0.15}L${W*0.78} 0L0 ${W*0.15}Z`,"bone",{v:0.4,w:0.35}))};if(J){for(let $=0;$<5;$++){let Z=$/5*a-B0/2;k(`M12 12.500L${12+T0(Z)*9} ${12.5+_0(Z)*9}`,"buff",1.1,0.7)}for(let $=0;$<5;$++){let Z=$/5*a-B0/2;Q(12+T0(Z)*7.7,12.5+_0(Z)*7.7,3.5)}}else k(K9(12,12,10.4,0.02,0.16),"buff",1.1),k(K9(12,12,10.4,0.52,0.66),"buff",1.1),Q(12,12,8.2)},web:(J)=>{_(u(12,12,10.4),"moss",{v:3.4});let Q=8;for(let $=0;$<Q;$++){let Z=$/Q*a+0.2,W=(Y,X=0)=>12+T0(Z+X)*Y,H=(Y,X=0)=>12+_0(Z+X)*Y;k(`M12 12Q${W(4,0.2)} ${H(4,0.2)} ${W(6)} ${H(6)}L${W(9.2,0.16)} ${H(9.2,0.16)}M${W(6)} ${H(6)}L${W(9.2,-0.26)} ${H(9.2,-0.26)}`,"white",0.75);for(let Y of[3.8,6.7])k(`M${W(Y)} ${H(Y)}Q${W(Y*0.8,B0/Q)} ${H(Y*0.8,B0/Q)} ${W(Y,a/Q)} ${H(Y,a/Q)}`,"bone",0.5);if(J)K0(W(6.7),H(6.7),1.2,"straw")}if(J)I9(12,12,4.6,4.4,16.5,2.2,"madder",S9);else K0(12,12,1.5,"bone")},ring:(J)=>{_(h8(12,14.5,10.4,6.4,6.8,3.3),"moss",{v:1.6});let Q=J?8:6,$=(W,H,Y,X,U)=>({y:14+_0(W)*Y,f:()=>{let F=12+T0(W)*H,K=14+_0(W)*Y,D=X*(0.86+0.14*_0(W));I9(F,K-1.5*D,3*D,3*D,K+2.2*D,1.5*D,U,{s:i8.slice(0,9)})}}),Z=Array.from({length:Q},(W,H)=>$(H/Q*a+0.5,8.4,5,J?0.85:1.08,"madder"));if(J)for(let W=0;W<4;W++)Z.push($(W/4*a+0.2,3.4,1.9,0.7,"heather"));Z.sort((W,H)=>W.y-H.y).forEach((W)=>W.f())},cap:(J)=>{if(J)k("M1.5 17.500C4 21.5 9 22.5 13 21M2 13.500C2.5 15 3 16 4 17","straw",1.2),Y0(12.3,14.6,-0.2,1,()=>{for(let Q of[-1,1])_(`M${Q*4} -6C${Q*5} -8.5 ${Q*7} -8.8 ${Q*7.6} -10.800C${Q*9.6} -7.5 ${Q*8.5} -4.5 ${Q*6.5} -3Z`,"bone",{v:1.4});j9(0,0,9.4),R9(0,0,9.4,8.6,"madder",{...S9,s:[-0.7,0.2,0.1,0.7,0.2,0.1,0,0.78,0.13]}),_("M-5.2-4.800L-1.4-3.200C-1.8-1.2-4.4-1.2-5.2-4.800ZM5.2-4.800L1.4-3.200C1.8-1.2 4.4-1.2 5.2-4.800Z","straw",{v:0.6,w:0.6})});else k("M2 11.500C1.5 17 6 21.5 12 21.500M5.5 13C6 16 8.5 18.4 12 18.6","slate",1.2),hJ(13.5,21.4,0,0.7,"slate"),Y0(12.8,11.8,-0.3,1,()=>{j9(0,0,9.2),R9(0,0,9.2,8.4,"madder",S9)})},stink:(J)=>{if(J)_(vJ(14,6.5,0.62),"lichen",{v:1.8}),_("M7 12H14V9.500H7Z","ochre",{v:1}),D0("M7 10.700C4.5 10.5 3.5 12 3.6 13.5","umber",0.8),K0(3.8,15.3,2,"rose"),_("M7.5 12H13.500C18 13 19.5 21.8 16.5 21.800H4.500C1.5 21.8 4 13.6 7.5 12Z","ice",{v:1.6}),_("M5 16.500C8 15.5 13 17.6 17.3 16.300C18.2 19.5 17.7 21.1 16.3 21.100H4.900C3.9 21.1 4.2 18.4 5 16.500Z","moss",{v:1.8,w:0.5}),k("M8 13.500C6.5 14.5 5.8 16 5.5 18","white",0.9);else{_(vJ(12,14.6,0.98),"lichen",{v:3}),k("M6.5 15.500C8 13.5 10 13.8 10.5 15.200M13.5 16.800C15 15 17 15.3 17.5 16.6","fern",0.7);for(let Q of[7.5,12,16.5])k(`M${Q} 7.500C${Q-1.6} 6 ${Q+1.6} 4.5 ${Q} 2.5`,"moss",1.2);R0(u(20.4,5.3,0.95,0.75),"ink"),k("M20 4.700L18.9 3.600M20.7 4.700L21.6 3.5","steel",0.6)}},zap:(J)=>{let Q=($,Z,W,H)=>Y0($,Z,0,W,()=>_("M2-10L-5 1.500L-.8 1.500L-3.2 10.500L5.6-2.600L1.2-2.600L5-10Z",H,{v:1.6,w:0.8/W}));if(J)Q(6,15.5,0.6,"ice"),Q(18,15.5,0.6,"ice"),Q(12,14.5,0.82,"straw"),_(vJ(12,7,0.86),"night",{v:2.6});else D0("M6.5 21.500C6 17 6.8 14 5.2 9.500M18.5 21.500C18.8 18 17.8 15 19 12.5","bone",1.1),R9(5.2,9.3,2.5,2.6,"bone",{g:-0.3}),R9(19,12.3,2.3,2.4,"bone",{g:-0.3}),Q(12,12,1.05,"straw")},grumble:(J)=>{for(let Q of[-1,1]){if(J)P7(12+Q*2.5,12,8.5,Q,"heather",1.2);P7(12+Q*2,12,J?6.3:8.2,Q,"lilac",1.2)}if(J)_("M7 13C7 9 17 9 17 13C17 19.5 14.5 21.5 12 21.500C9.5 21.5 7 19.5 7 13Z","madder",{v:2}),_("M9 19C10 17.4 14 17.4 15 19C14 20.9 10 20.9 9 19Z","coral",{v:0.8,w:0.5}),aQ(12,10,0.7);else aQ(12,11.5,0.82),k("M9 18.500C10.5 16.7 13.5 16.7 15 18.5","ink",1.3);k("M7.5 5.500L11 7M16.5 5.500L13 7",J?"madder":"umber",1.5)},mine:(J)=>{if(J)k("M2.5 16C3.5 9.5 7 9.5 8 13M12 9C14 3.5 18 4.5 19 9","straw",1),bJ(6.5,16.8,4.2),bJ(16,14,5.2),D0("M17.5 9.500C18 7.5 19.5 7.5 20 6.3","bone",0.7),_(X8(20.5,5,2.9,1.3,7),"coral",{v:0.8,w:0.6}),SJ(12,22.5,10.5,2.2);else D0("M14 7C14.5 4.5 17 5.5 17.5 3.8","bone",0.8),_(X8(18,3.8,3.2,1.4,8),"coral",{v:0.8,w:0.6}),bJ(12,13.5,7),SJ(12,22.5,11,4.5)},minion:(J)=>{let Q=($,Z,W,H)=>Y0($,Z,0,W,()=>{for(let Y of[-1,1])D0(`M${Y*1.8} 6.500L${Y*2.2} 9`,"bone",1.1);j9(0,0,7),_("M-3.2-1.600C-4.2 3-4.4 7.6 0 7.600C4.4 7.6 4.2 3 3.2-1.600Z","bone",{v:2}),R9(0,0,7.2,7.4,H,S9),j6(0,3.6,1.5,0.68),k("M-1 5.500Q0 6.3 1 5.5","ink",0.5)});if(J)D0("M12 12V3.5","umber",1.1),_("M5.5 1.500H18.500V8H5.500Z","bone",{v:1.4}),k("M7.5 3.700H16.500M7.5 5.800H14","madder",0.9),Q(5.8,15.5,0.62,"slate"),Q(18.2,15.5,0.62,"slate"),Q(12,14.2,0.78,"madder");else Q(12,11.5,1.1,"slate")},beam:(J)=>{let Q=(Z,W)=>Y0(12,J?14:15,Z,1,()=>{_(`M0-1L${W}-4.200L${W} 4.200L0 1Z`,"lilac",{v:1.6,w:0.6}),_(`M1-.4L${W}-1.900L${W} 1.900L1 .4Z`,"white",{v:0.6,w:0})});if(h.save(),h.beginPath(),h.arc(12,12,11.6,0,a),h.clip(),J)Q(-B0*0.2,16),Q(-B0*0.8,16);else Y0(-4,2,0,1,()=>Q(-B0*0.22,22));h.restore();let $=J?12:7.5;yJ($,14,22,2.4),_(`M${$-4.6} 18.500C${$-4.8} 12 ${$-3} 7.5 ${$} 7.500C${$+3} 7.5 ${$+4.8} 12 ${$+4.6} 18.500Q${$+3} 17.3 ${$+2} 18.800Q${$} 17.3 ${$-1.8} 18.800Q${$-3.3} 17.3 ${$-4.6} 18.500Z`,"night",{v:2.2}),k(`M${$-2.4} 17V12M${$} 17.500V11M${$+2.4} 17V12`,"lilac",0.5,0.8);for(let[Z,W]of[[-3.2,20.5],[2.8,21]])K0($+Z,W,0.75,"night")},drop:(J)=>{if(J)k("M3 20C5 13 9 13 11 18.5","straw",1),Y0(6.5,8,-0.4,0.62,()=>I9(0,0,8,8,9,4,"madder",S9));let Q=J?15.5:12,$=J?0.84:1;k(`M${Q-6*$} 1.500V5M${Q} .8V3M${Q+6*$} 1.500V5`,"steel",1.1),Y0(Q,12.3,J?0.12:0,$,()=>I9(0,0,8.6,8.2,7,5,"madder",S9));for(let[Z,W]of[[-7,1.7],[-3.5,1.3],[3.5,1.3],[7,1.7]])K0(Q+Z*$,21.3,W,"buff",W*0.75)},sentry:(J)=>{let Q=($,Z,W)=>Y0($,Z,0,W,()=>{I9(0,0,6.6,6.6,8,4,"rose",{s:[-0.5,0.4,0.15,0,0.7,0.14]}),_(u(0.7,3.8,2,2.1),"white",{v:0.6,w:0.6}),R0(u(1.3,3.8,0.95,1.2),"ink")});if(J){SJ(12,22.5,11,3),Q(5.5,13,0.7),Q(18.5,13,0.7),Q(12,11.5,0.95);for(let $ of[6,12,18])K0($,2.5,1.15,"ochre")}else SJ(9.5,22.5,8.5,3.5),C8(5,20,-B0*0.85,5),Q(9.2,11.5,1.1),K0(18.5,13.8,1.5,"ochre"),K0(22,12.5,0.95,"ochre"),k("M14.5 14.700L16 14.4","ochre",1)},spike:(J)=>{let Q=($,Z,W,H)=>Y0($,Z,H,W,()=>{yJ(0,-5,1,3),j9(0,-4.5,4,{g:0.2}),R9(0,-4.5,4.2,9.5,"heather",{g:0.2,p:0.9})});if(J){for(let $=0;$<5;$++){let Z=$/5*a;Q(12+_0(Z)*2,12.8-T0(Z)*2,0.68,Z)}K0(12,12.8,2.2,"soil")}else Q(4.8,20,0.62,-0.16),Q(17.3,20,1.12,0.12),Q(11,20,0.9,0),_("M1.5 22.300L3.5 19.500L6 20.800L8.5 19L11.5 20.900L14.5 19L17.5 20.800L20.5 19.200L22.5 22.300Z","soil",{v:1.4})}},MY=(J,Q)=>{_("M12 1.800C15 3.6 18 4.2 21 4.200C21.3 12.5 18.5 19 12 22.500C5.5 19 2.7 12.5 3 4.200C6 4.2 9 3.6 12 1.800Z",Q,{v:2}),_("M12 4.400C14.4 5.8 16.6 6.3 18.7 6.400C18.7 12.5 16.7 17.2 12 20C7.3 17.2 5.3 12.5 5.3 6.400C7.4 6.3 9.6 5.8 12 4.400Z",J,{v:2.4,w:0.55})},tQ=(J="umber")=>{D0("M4 20L17 7",J,1.5),_("M22 2L19.7 10.300L17.3 6.700L13.7 4.300Z","steel",{v:1.2}),_("M2 18L6 14L8 15L6.8 17.200L9 16L10 18L6 22L5.5 18.500Z","coral",{v:1})},$$=(J)=>{_("M7 3.500H14C14.2 8 14.4 11 17 12.700C19.8 14.3 22 15 22 18V19.500H5.500C5.2 14 7.2 9 7 3.500Z",J,{v:2.6}),_("M5 18.700H22.200V20.300C22.2 21 21.8 21.4 21 21.400H6C5.3 21.4 5 21 5 20.300Z","bark",{v:0.8,w:0.6}),_("M6.4 2.300H14.600V5H6.400Z",i(J,"white",0.35),{v:0.8,w:0.6}),k("M12.5 9L15 8.300M13 11.300L15.4 10.300M14.6 13.200L16.6 11.8","bone",0.7)},VY=()=>{_("M3.5 4.500L9 4.500L9 13C9 17 15 17 15 13L15 4.500L20.5 4.500L20.5 13C20.5 24 3.5 24 3.5 13Z","madder",{v:2.4});for(let J of[3.5,15])_(`M${J} 3H${J+5.5}V8H${J}Z`,"bone",{v:1})},Z$=(J,Q,$)=>{K0(J,Q,$,"slate");let Z=h.createRadialGradient(J,Q,0,J,Q,$*0.86);Z.addColorStop(0,C9("white",0.95)),Z.addColorStop(0.3,C9("ice",0.8)),Z.addColorStop(1,C9("sky",0)),h.fillStyle=Z,h.fill(RJ(u(J,Q,$*0.9))),k(K9(J,Q,$*0.68,0.04,0.3),"ice",$*0.07,0.7),k(K9(J,Q,$*0.68,0.54,0.8),"ice",$*0.07,0.7)},W$=()=>{for(let[J,Q,$]of[[7.6,14.6,0.5],[16.3,15.6,-0.35],[12.2,7.2,-0.1]])Y0(J,Q,$,1,()=>{_("M0-7C3.3-6.6 4.9-2.5 4.6 1C4.3 4 2.4 5.7 .7 5.900L.5 7.200H-.5L-.7 5.900C-2.4 5.7-4.3 4-4.6 1C-4.9-2.5-3.3-6.6 0-7Z","rose",{v:2.2}),K0(0.3,-0.2,2,i("rose","white",0.45),2.3)})},RY=()=>{D0("M12.5 12C12.8 16 14.5 19 17.5 21.5","fern",1);for(let J=0;J<4;J++)Y0(12,10.5,J*B0/2+B0/4,1,()=>{_("M0 0C-5.5-3-4.8-9-2-9C-.8-9 0-8 0-7.200C0-8 .8-9 2-9C4.8-9 5.5-3 0 0Z","moss",{v:2}),k("M0-.8V-5.5","lichen",0.7)})},LY=(J=0)=>{_(`M3 ${19+J}L1.8 ${7+J}L7.5 ${12+J}L12 ${4+J}L16.5 ${12+J}L22.2 ${7+J}L21 ${19+J}Q12 ${22+J} 3 ${19+J}Z`,"ochre",{v:2.4}),k(`M4 ${16.3+J}Q12 ${19+J} 20 ${16.3+J}`,"umber",0.6);for(let[Q,$]of[[1.8,6.5],[12,3.5],[22.2,6.5]])K0(Q,$+J,1.3,"madder")},H$=()=>{D0("M12 4V2.5","ochre",1.6),_(h8(12,3,2.3,1.2),"ochre",{v:0.6,w:0.6}),_(u(12,13.2,9.2),"ochre",{v:2.4}),_(u(12,13.2,6.9),"white",{v:1.6,w:0.6});for(let J=0;J<12;J++){let Q=J/12*a;k(`M${12+T0(Q)*5.9} ${13.2+_0(Q)*5.9}L${12+T0(Q)*(J%3?5.3:4.7)} ${13.2+_0(Q)*(J%3?5.3:4.7)}`,"umber",0.5)}k("M12 13.200V8.8","ink",1.1),k("M12 13.200L15 15","madder",1.1),R0(u(12,13.2,0.9),"ink")},I7={maxHp:()=>{_(A7(12,12.5,9.2),"madder",{v:3}),k("M12 8.200V15.800M8.2 12H15.8","white",2.1)},regen:()=>{_(A7(12,14.5,7.8),"madder",{v:2.8}),D0("M12 10.500C12 8 12 6.5 12.5 5","fern",0.9),C8(12.3,6.5,-B0*0.2,8.5,"lichen"),C8(12.1,7.5,-B0*0.86,7,"moss")},armor:()=>{MY("umber","steel");for(let[J,Q]of[[12,7.5],[8,9],[16,9],[9,14.5],[15,14.5]])K0(J,Q,0.9,"straw");k("M12 9.500V18.500M7 11.800H17","bark",0.8)},dodge:()=>{for(let[J,Q]of[[5.5,0.3],[9.5,0.55]])h.globalAlpha=Q,I9(J,11,5.4,6.5,20,3,"sky",{lean:-1});h.globalAlpha=1,I9(15.2,11,6.4,7.4,21,3.6,"slate",{s:i8,lean:-1.5})},shield:()=>{_(u(12,12,10.2),"ice",{v:3}),_(u(12,12,8.3),"sky",{v:3.2,w:0.5}),k(K9(12,12,6,0.52,0.72),"white",1.8),K0(16,16.5,0.9,"white")},dmg:()=>{_("M19.5 1.800L22.2 1.800L22.2 4.500L10.5 16.200L7.8 13.500Z","steel",{v:1.6}),k("M20.8 3.200L9.8 14.2","white",0.6),_("M5 11.500L6.8 10L14 17.200L12.5 19Z","ochre",{v:1}),D0("M8.3 15.700L4.2 19.8","umber",2),K0(3.5,20.5,1.7,"madder")},rate:()=>{k("M1 9.500H4.500M.8 13H3M1.5 16.500H4.5","slate",1.2),Y0(2.2,0.6,0,0.92,H$)},area:()=>{_(h8(12,12,10.6,8.9),"ochre",{v:0.8,w:0.6});for(let J=0;J<4;J++){let Q=J*B0/2+B0/4;hJ(12+T0(Q)*6,12+_0(Q)*6,Q,0.62,"straw")}K0(12,12,2.9,"madder")},pspeed:()=>{k("M2 10.500L6.5 6M5 5.500L7.5 3M17 20.500L20 17.5","slate",1.2),tQ()},dur:()=>{_("M6.5 4C6.5 10 10.5 10.5 10.5 12C10.5 13.5 6.5 14 6.5 20H17.500C17.5 14 13.5 13.5 13.5 12C13.5 10.5 17.5 10 17.5 4Z","ice",{v:1.4}),R0("M8.5 7.500C9 9.5 11.5 10.2 12 11.200C12.5 10.2 15 9.5 15.5 7.500ZM7.6 19.300C8 16.5 10.5 16 12 14.800C13.5 16 16 16.5 16.4 19.300Z","ochre"),k("M12 11V15.5","ochre",0.7);for(let J of[1.8,19.3])_(`M4.8 ${J}H19.200V${J+3}H4.800Z`,"umber",{v:1.1})},count:()=>{for(let[J,Q,$]of[[12,6.5,4.9],[6.5,16,4.9],[17.5,16,4.9]])K0(J,Q,$,"ochre")},pierce:()=>{_(h8(12,12,9,5.4,9.8,6.2),"moss",{v:2}),tQ(),h.save(),h.beginPath(),h.rect(2,2,9.5,20),h.clip(),h.beginPath(),h.rect(2,2,7,11),h.clip(),_(h8(12,12,9,5.4,9.8,6.2),"moss",{v:2}),h.restore()},crit:()=>{_(u(12,12,10),"bone",{v:2}),_(u(12,12,7),"madder",{v:1.8,w:0.5}),_(u(12,12,4),"bone",{v:1,w:0.5}),_(u(12,12,1.7),"madder",{v:0.5,w:0.5}),Y0(5.5,5.5,0,1,()=>{D0("M6.5 6.500L13.5-.5","umber",1.2),_("M12-1.500L14.5-4L15 -2L17-1.500L14.5 1Z","straw",{v:0.6,w:0.6})})},critDmg:()=>{_(X8(12,12,11.3,6.4,9),"ochre",{v:2}),_(X8(12,12,8,4.6,9,-B0/2+0.35),"madder",{v:1.6,w:0.55}),_("M10.7 6.800H13.300L12.8 13.200H11.200Z","white",{v:0.4,w:0.35}),_(u(12,15.7,1.3),"white",{v:0.4,w:0.35})},kb:()=>{k("M1.2 8H4M.8 12H3M1.2 16H4","umber",1.2),_("M5 8.500C5 5.5 7 5 9 5H14.500C19.5 5 21.5 8 21.5 12C21.5 16.5 19 19.5 14 19.500H9.500C6.5 19.5 5 18 5 15.500Z","coral",{v:2.8}),k("M21 9.200C19 8.7 17 8.7 15 9.200M21.4 12.300C19 11.7 17 11.7 15 12.300M20.5 15.500C18.5 15 17 15 15 15.5","bark",0.7),_("M7.5 9.500C10 8.5 13.5 9 14.5 10.500C15.5 12.5 14 13.5 12.5 13C11 12.6 10 13 9 14.5","coral",{v:1.2,w:0.7})},speed:()=>{$$("ochre"),Y0(6.8,9,0,1,()=>{for(let[J,Q]of[[-2.5,8],[-2.85,7],[-3.25,5.5]])Y0(0,0,J,Q/10,()=>_("M0-1C3-3.5 8-3 10-1.500C8 1.5 3 2.5 0 1.500Z","white",{v:1.2,w:0.9}))})},jump:()=>{hJ(12,4.5,-B0/2,1.05,"moss");for(let J=0;J<4;J++){let Q=19.5-J*2.9;D0(`M6.5 ${Q}C9 ${Q+1.9} 15 ${Q+1.2} 17.5 ${Q-1.3}`,"steel",1.3)}_("M5 20.200H19V22.500H5Z","umber",{v:0.8})},jumps:()=>{k("M3 21.500C3.5 14 9 14 10 20M10 20C11 8.5 17.5 8.5 18.5 13.5","moss",1.5),hJ(18.7,14.8,B0/2,0.7,"moss");for(let J of[3,10])R0(u(J,21.5,2.2,0.8),"umber");R9(13.5,8.3,4.6,5.3,"madder",{...S9,g:0.25})},luck:RY,xp:()=>Z$(12,12,9.6),gold:()=>T7.gold(),pickup:()=>{VY(),p9(12,5.5,2.6)},thorns:()=>{for(let[Q,$,Z]of[[4.5,17,3.8],[9,16.5,1.3],[11.5,13,3.9],[15.5,10.5,1.2],[18.5,8,3.6],[20,6,0.4]])Y0(Q,$,Z,1,()=>_("M-1.5 0L.2-5.500L1.7 0Z","straw",{v:0.8,w:0.65}));D0("M3 21C6 13 9 19 12 12S18 11 21 3","fern",2.1)},leech:()=>{_("M12 1.800C16 8 19.5 11.5 19.5 15.500C19.5 19.8 16 22.3 12 22.300C8 22.3 4.5 19.8 4.5 15.500C4.5 11.5 8 8 12 1.800Z","madder",{v:3}),k(K9(12,15.5,5,0.3,0.5),"coral",1.2),_("M9 13.500H15C15 16 13.5 17.5 12 17.500C10.5 17.5 9 16 9 13.500Z","bark",{v:0.4,w:0.4}),R0("M9.6 13.500L10.6 16L11.5 13.500ZM12.5 13.500L13.4 16L14.4 13.500Z","white")},curse:()=>{j9(12,12.5,9.8,{gill:"stone"}),yJ(12,12.5,22,5.2,"stone",0.8),_("M2.2 12.500C1.9 6 6 2 12 2C18 2 22.1 6 21.8 12.500C21.8 15.5 20 16 19.6 13.300C19 11 17.5 11 17 12.800C16.8 17 14.5 17 14.3 12.300C13 10.3 11 10.3 9.7 12.300C9.5 14.5 7.5 14.8 7 12.600C5.5 11 4.9 12 4.4 14.500C4 17.5 2.2 16 2.2 12.500Z","heather",{v:2.6}),R0("M8.3 5.500a1.9 2.1 0 1 0 .01 0ZM15.7 5.500a1.9 2.1 0 1 0 .01 0Z","ink"),R0("M12 8.800l.9 1.600h-1.800Z","ink")},elite:()=>LY(1.5),revive:()=>{_("M5 21V10C5 1.5 19 1.5 19 10V21Z","stone",{v:2.8}),k("M8.8 11.500H15.200M12 8.300V16",i("stone","ink",0.55),1.2),SJ(12,22.5,10.5,2.6,"soil"),D0("M17.5 20C17.5 17 17.5 16 17 14.5","fern",0.8),C8(17.2,15.5,-B0*0.22,5.5,"lichen"),C8(17.2,16.5,-B0*0.85,5,"moss")}},qY=(J,Q,$)=>{let Z="";for(let W=0;W<$;W++)for(let[H,Y]of[[-0.29,Q],[-0.19,J],[0.19,J],[0.29,Q]]){let X=(W+H)/$*a;Z+=`${Z?"L":"M"}${12+T0(X)*Y} ${12+_0(X)*Y}`}return Z+"Z"},T7={xp:()=>Z$(12,12,9.6),gold:()=>{bJ(12,12,9.4,i("umber","ochre",0.55)),_("M8 7.500C12 3.5 20 6 19.7 12.500C19.5 18.5 12.5 20.5 8.5 17C5.5 14.3 5.5 10 8 7.500Z",i("ochre","umber",0.25),{v:2,w:0.45}),k("M7.2 10.500C9.5 8.5 10.5 11.5 12.8 9.800S14 6.8 15.5 6.300M12.8 9.800C14.5 9 16.5 10.5 19 9.500M7 13.500C9.5 12 11 14.5 13 13S17 12.5 19.3 13.800M13 13C13 15.5 15.5 15.5 16.3 17.500M9 16.800C10.5 15.5 11.5 16.8 12.2 18.5","white",0.85)},spore:W$,kills:()=>{Y0(12,13.5,0.16,1,()=>{j9(0,0,9.6),_("M-4.4-2.200C-5.4 3-5.6 7.8 0 7.800C5.6 7.8 5.4 3 4.4-2.200Z","bone",{v:2}),R9(0,0,9.8,9.6,"madder",S9),k("M-3.4 2.600L-1.2 5M-1.2 2.600L-3.4 5M1.2 2.600L3.4 5M3.4 2.600L1.2 5","ink",0.95)})},time:H$,heart:()=>_(A7(12,12.8,9.6),"madder",{v:3.2}),shield:()=>I7.shield(),lock:()=>{_("M6 12V8C6 0 18 0 18 8V12H14.800V8C14.8 4 9.2 4 9.2 8V12Z","steel",{v:1.2}),_("M4 11H20V20C20 21.5 19.5 22 18 22H6C4.5 22 4 21.5 4 20Z","ochre",{v:2.4}),R0("M12 13.500a2 2 0 0 1 1.1 3.600L13.6 20H10.400L10.9 17.100A2 2 0 0 1 12 13.500Z","ink")},check:()=>_("M2.5 13L6.5 9.500L10 13.500C12.5 9 16 5 20.5 2.500L22 5.500C17.5 9.5 14 14.5 11 21.500Z","moss",{v:1.6}),star:()=>_("M12 1.800L15.2 8.500L22.5 9.400L17.1 14.400L18.5 21.700L12 18.100L5.5 21.700L6.9 14.400L1.5 9.400L8.8 8.500Z","straw",{v:2.2}),skull:()=>f6(12,12.3,1.16),map:()=>{_("M2 5.500L8.5 3V19L2 21.500Z","bone",{v:1.4}),_("M8.5 3L15.5 5.500V21.500L8.5 19Z",i("bone","buff",0.4),{v:1.4}),_("M15.5 5.500L22 3V19L15.5 21.500Z","bone",{v:1.4}),h.save(),h.setLineDash([1.5,1.5]),k("M4.5 17.500C7 10 11 17 13.5 11.5","umber",0.9),h.restore(),k("M16.7 7.600L20 11M20 7.300L16.7 11.3","madder",1.3)},reroll:()=>{rQ(12,12,8,0.56,0.92,"slate",2.3),rQ(12,12,8,0.06,0.42,"slate",2.3)},banish:()=>{_(h8(12,12,10,7),"madder",{v:1.6}),_("M5.7 7.700L7.7 5.700L18.3 16.300L16.3 18.300Z","madder",{v:1,w:0.6})},skip:()=>{for(let J of[2.5,11])_(`M${J} 4L${J+9.5} 12L${J} 20L${J+2.5} 12Z`,"slate",{v:1.6})},chest:()=>{_("M2.5 11C2.5 5 5 3.5 8 3.500H16C19 3.5 21.5 5 21.5 11Z","umber",{v:2.2}),_("M2.5 11H21.500V20.500H2.500Z",i("umber","buff",0.25),{v:2.2}),k("M3 14.200H21M3 17.300H21","bark",0.5);for(let J of[5,16.5])_(`M${J} 4.200H${J+2.5}V20.500H${J}Z`,"steel",{v:0.8,w:0.5});_("M9.7 9H14.300V14.500L12 15.800L9.7 14.500Z","ochre",{v:1}),R0(u(12,11.7,0.9),"ink")},shrine:()=>{_("M4 22.300L5.5 18.500H18.500L20 22.300Z","stone",{v:1.4}),_("M7.5 18.500V16H16.500V18.500Z","stone",{v:1}),I9(12,9.5,7,8,16.5,3.2,"heather",S9),p9(3.5,6,2.2),p9(20.5,13,2)},totem:()=>{for(let[J,Q]of[[16,6.2],[10,5.7]])_(`M${12-Q} ${J}H${12+Q}V${J+6}H${12-Q}Z`,"stone",{v:1.6}),R0(`M${12-Q*0.62} ${J+1.8}L${12-Q*0.12} ${J+2.8}L${12-Q*0.2} ${J+3.7}L${12-Q*0.6} ${J+3.4}ZM${12+Q*0.62} ${J+1.8}L${12+Q*0.12} ${J+2.8}L${12+Q*0.2} ${J+3.7}L${12+Q*0.6} ${J+3.4}Z`,"straw"),k(`M${12-Q*0.4} ${J+5.3}H${12+Q*0.4}`,"ink",0.9);j9(12,9,8.6,{gill:"steel"}),R9(12,9,8.8,7.3,i("stone","moss",0.35),{s:[-0.45,0.42,0.13,0.1,0.7,0.14,0.5,0.3,0.12]})},merchant:()=>{D0("M4 9V22M20 9V22","umber",1.2),R0("M5 9H19V16H5Z","bark"),_("M2 15.500H22V21H2Z","buff",{v:1.6});for(let J=0;J<5;J++)_(`M${1.5+J*4.2} 9L${4+J*3.2} 2.500H${7.2+J*3.2}L${5.7+J*4.2} 9C${5.7+J*4.2} 11.8 ${1.5+J*4.2} 11.8 ${1.5+J*4.2} 9Z`,J%2?"bone":"madder",{v:1.1,w:0.55});K0(8,14,1.7,"ochre"),K0(12,13.8,1.9,"moss"),K0(16,14,1.7,"heather")},portal:()=>{_(h8(12,12,9.6,7,11,8.3),"stone",{v:1.6}),_(u(12,12,7,8.3),"heather",{v:2.4,w:0.5}),k("M12 12C12 10.5 14.5 10.5 14.5 13C14.5 16 9 16.5 8.5 12.500C8 8 14 6.5 16.5 9.500M12 12C10.5 12 10.5 9.5 12.5 9.5","white",1),K0(12,12,1.1,"straw");for(let J of[0.05,0.22,0.4,0.55,0.72,0.9])k(`M${12+T0(J*a)*7.2} ${12+_0(J*a)*8.6}L${12+T0(J*a)*9.3} ${12+_0(J*a)*10.7}`,i("stone","ink",0.6),0.6)},statue:()=>{_("M4 18.500H20V22.300H4Z","stone",{v:1.1}),I9(12,11,9.2,8.5,18.5,5,i("stone","steel",0.6),{gill:"stone",stem:"steel"}),k("M7 6.500L9 8L8.3 9.500L10 10.500M15.5 4.500L14.5 6.2",i("stone","ink",0.65),0.6),R0(u(17.5,9.3,1.8,1)+u(5.5,19,1.4,0.8),"moss")},landmark:()=>{for(let J of[3.5,15.5])_(`M${J} 8H${J+5}V22H${J}Z`,"stone",{v:1.6});_("M1.2 3.500L22 2.500L22.8 8H1.200Z","stone",{v:1.8}),R0(u(5,3.7,2.6,1)+u(17.5,7.8,2,0.9),"moss"),k("M5 12.500L6.3 14L5.5 16M18.5 11L17.5 13.2",i("stone","ink",0.6),0.6)},boss:()=>{for(let J of[-1,1])_(`M${12+J*5.5} 8C${12+J*10} 7.5 ${12+J*11} 4 ${12+J*9.5} 1C${12+J*8.5} 3.5 ${12+J*6.5} 4 ${12+J*3.5} 4.500Z`,"umber",{v:1.4});f6(12,13.5,1.04,i("bone","coral",0.18)),R0(u(8.3,13.7,0.9)+u(15.7,13.7,0.9),"coral")},arrow:()=>_("M12.5 3.500L22 12L12.5 20.500V15H2V9H12.500Z","slate",{v:1.8}),settings:()=>{_(qY(10.6,7.9,8)+u(12,12,3.3),"steel",{v:2}),k(K9(12,12,5.4,0.05,0.4),i("steel","ink",0.5),0.6)},book:()=>{_("M1.5 5.500V20.500C6 18.7 10 19 12 20.800C14 19 18 18.7 22.5 20.500V5.500C18 3.7 14 4 12 5.800C10 4 6 3.7 1.5 5.500Z","umber",{v:1.4}),_("M3 4.500V18.500C7 17 10.5 17.5 12 19V5.500C10 3.7 6 3.3 3 4.500Z","bone",{v:1.4,w:0.55}),_("M21 4.500V18.500C17 17 13.5 17.5 12 19V5.500C14 3.7 18 3.3 21 4.500Z","bone",{v:1.4,w:0.55}),k("M5 8C7 7.5 9 7.8 10.3 8.600M5 11C7 10.5 9 10.8 10.3 11.600M5 14C7 13.5 9 13.8 10.3 14.600M13.7 14.600C15 13.8 17 13.5 19 14","umber",0.6),Y0(16.4,9.5,0,0.36,()=>I9(0,0,7,7,8,4,"madder",{g:0.2}))},cap:()=>{j9(12,14.5,10.3,{g:0.3}),R9(12,14.5,10.5,11.5,"madder",{...S9,g:0.3})},quest:()=>{Q$(),_("M10.7 8H13.300L12.8 13H11.200Z","madder",{v:0.5,w:0.4}),_(u(12,15,1.2),"madder",{v:0.4,w:0.4})},play:()=>_("M5 3.500C5 2.3 6.2 1.8 7.2 2.400L20.5 10.700C21.5 11.3 21.5 12.7 20.5 13.300L7.2 21.600C6.2 22.2 5 21.7 5 20.500Z","moss",{v:2.6}),quit:()=>{_("M3 2H15V22.300H3Z","umber",{v:1.2}),R0("M5 4H13.300V22H5Z","ink"),_("M5 4L11.5 6.500V22.300L5 22Z","buff",{v:1.4,w:0.55}),K0(10,14,0.8,"straw"),_("M17 8.500L22.5 13L17 17.500V14.700H12.500V11.300H17Z","coral",{v:1.2})},sound:()=>{_("M2 9H6.500L13 3.500V20.500L6.5 15H2Z","ochre",{v:1.8}),k("M6.5 9V15","umber",0.6),P7(12,12,4.5,1,"slate",1.2),P7(12,12,8.5,1,"slate",1.2)}},BY={reroll:()=>T7.reroll(),banish:()=>T7.banish(),shelf:()=>{for(let[J,Q,$,Z]of[[3.5,13,"madder",0],[7.5,15,"slate",0],[11.5,12,"ochre",0],[16.5,13.5,"heather",0.2]])Y0(J,18.5,Z,1,()=>{_(`M0 0V${-Q}H3.800V0Z`,$,{v:1.2}),k(`M.6 ${-Q+2.5}H3.200M.6 ${-Q+3.7}H3.2`,"straw",0.5)});_("M1.5 18.500H22.500V21.500H1.500Z","umber",{v:1})},sleeve:()=>{_("M4 2.500H14L15.5 9L22 14.500L16.5 21L6.5 14Z","heather",{v:2.6}),_("M22 13L23 15.500L17 22.300L14.8 20.700Z","straw",{v:1}),k("M8 5C9 9 11 12 15 15.500M11.5 4.500C12.5 8 14 10.5 17 13",i("heather","ink",0.5),0.6)}},_Y=(J,Q,$,Z)=>_(`M${J} ${Q}H${$}V${Z}L${$-2} ${Z-1.6}L${$-4} ${Z}L${$-6} ${Z-1.6}L${$-8} ${Z}L${$-10} ${Z-1.6}L${$-12} ${Z}L${J} ${Z-1.2}Z`,"bone",{v:1.6}),wJ=(J,Q,$,Z="sky")=>Y0(J,Q,0,$,()=>_("M0-2.600C1.2-.8 2 .2 2 1.300A2 2 0 0 1-2 1.300C-2 .2-1.2-.8 0-2.600Z",Z,{v:1,w:0.6})),_7=(J,Q,$,Z="ink")=>Y0(J,Q,0,$,()=>{k("M-4.4-2.600L-1.2-1.100M4.4-2.600L1.2-1.1",Z,1.15),R0(u(-2.4,0.5,0.95)+u(2.4,0.5,0.95),Z),k("M-2 4.200Q0 2.5 2 4.2",Z,0.95)}),CY={badge:()=>{j9(12,13,9.2),yJ(12,11.5,21.5,6),R9(12,13,9.6,10,"buff");for(let[J,Q]of[[10,6.8],[14,6.8],[10,10],[14,10]])R0(u(J,Q,0.95),"bark");k("M10 6.800L14 10M14 6.800L10 10","madder",0.8)},socks:()=>{let J=(Q,$,Z)=>Y0(Q,$,0,1,()=>{_("M0 0H6.200V8.500C6.6 10.5 10 11.5 10 14C10 16.4 8 17 6 16.600C2.5 16 0 13.5 0 10.500Z",Z,{v:1.8}),h.save(),h.clip(RJ("M0 0H6.200V8.500C6.6 10.5 10 11.5 10 14C10 16.4 8 17 6 16.600C2.5 16 0 13.5 0 10.500Z")),R0("M-1 2.500H7V4H-1ZM-1 5.300H7V6.800H-1Z","madder",0.85),h.restore()});J(11.5,2.5,i("steel","sky",0.4)),J(3,3.5,"steel"),wJ(6,22,0.55),wJ(15,21.5,0.7)},poultice:()=>{_(u(12,12.5,9.8,9),"moss",{v:3});for(let J=0;J<34;J++){let Q=J*2.4,$=1.55*Math.sqrt(J);k(`M${12+T0(Q)*$} ${12.5+_0(Q)*$*0.9}l.5-1.1`,J%2?"lichen":"fern",0.65)}_("M3 9.200C8 12.5 14 16.5 19.5 18.500L17.5 20.300C12 18.5 6 14.8 2.3 12Z","bone",{v:1.2}),_("M15.5 4.200C13 9.5 9.5 16 6.5 20L9 21.200C12.5 17 16 10.5 18 5.500Z","bone",{v:1.2}),k("M4 11L18 19M16.5 5.500L8 20","buff",0.35)},stem:()=>Y0(12,12,0.78,1,()=>{_("M-3.3-10.500C-1.5-11.5 1.5-11.5 3.3-10.500C3.6-7 3.2-5 3-3C1.5-3.6 .6-2.2 1.4-1C.2-.6 .6 1.2 2 1.200C1.4 2.6 2.6 3.6 3.6 3.200C3.8 6 4.2 8 4.6 9.500C3 11.8-3 11.8-4.6 9.500C-3.8 4-3.3-4-3.3-10.500Z","bone",{v:2}),k("M-1.7-8.500C-1.5-3-2 4-2.6 8.500M.2-9C.2-6.5 0-5 0-3.500M-.4 2.500C-.4 5 0 7 .2 9.5","buff",0.6),_(u(0,-10.4,3.1,1.1),"white",{v:0.5,w:0.4})}),lint:()=>{let J="";for(let Q=0;Q<=26;Q++){let $=Q/26*a,Z=8.3+(Q%2?1.5:-0.4)+_0(Q*3.1)*0.8;J+=`${Q?"L":"M"}${12+T0($)*Z} ${12+_0($)*Z}`}_(J+"Z","steel",{v:3});for(let Q=0;Q<16;Q++){let $=Q*2.4,Z=1.9*Math.sqrt(Q);k(K9(12+T0($)*Z,12+_0($)*Z,1.9,Q*0.37%1,Q*0.37%1+0.4),Q%2?"white":i("steel","ink",0.4),0.45)}_(u(8.5,9.5,2.5),"rose",{v:0.8}),R0(u(7.8,9.5,0.5)+u(9.3,9.5,0.5),"ink"),k("M13 17C16 13 14 9 19 6.5","madder",0.8),C8(13,15.5,0.3,5,"moss")},monocle:()=>{k("M15.5 16.500C19.5 17 21.5 19 19 20.800S14 19.8 14.5 22.5","ochre",1.15),_(u(10.5,10.5,8.9),"ochre",{v:1.8}),_(u(10.5,10.5,6.9),"ice",{v:2,w:0.45}),k(K9(10.5,10.5,5,0.52,0.7),"white",1.3),k("M8 14L13 8.500M10.5 14.500L13.5 11","slate",0.6)},comb:()=>{_("M2 5.500C6 2.5 18 2.5 22 5.500V11H2Z","ochre",{v:2});for(let J=0;J<9;J++)if(J!==6)_(`M${2.3+J*2.2} 10.500H${3.9+J*2.2}L${3.5+J*2.2} ${20.5-jJ(J-4)*0.35}H${2.7+J*2.2}Z`,"ochre",{v:0.7,w:0.4});k("M4.5 7.300C9 5.8 15 5.8 19.5 7.3","umber",0.7),k("M3 15C7 13 9 18 12 15S17 13 20 17","coral",0.6)},umbrella:()=>{D0("M12.5 11C13.5 14 11.5 16 12.5 19C13.5 22.5 17.8 22 17.3 18.8","umber",1.2),_("M1.8 12C2 5 7 2 12 2C17 2 22 5 22.2 12C20.8 10.3 18.3 10.3 17 12C15.5 10.3 13.5 10.3 12 12C10.5 10.3 8.5 10.3 7 12C5.7 10.3 3.2 10.3 1.8 12Z","madder",{v:2.4}),k("M12 2.300C9.5 4.5 7.5 8 7 11.700M12 2.300C14.5 4.5 16.5 8 17 11.700M12 2.300V11.7",i("madder","ink",0.45),0.5),R0(u(5.7,7.5,1.2)+u(9.7,5.8,1.1)+u(14.6,7.7,1.3)+u(18.6,8.3,0.9),"white"),D0("M12 2V.900","bone",0.8)},boots:()=>{for(let J=0;J<3;J++)D0(`M7 ${22.3-J*1.9}C10 ${23.1-J*1.9} 16 ${22.3-J*1.9} 19 ${20.8-J*1.9}`,"steel",0.9);Y0(0.5,-2,0,0.94,()=>$$("buff"))},dung:()=>{_("M3 21.500C1 19 2.5 16.5 5 16.300C3.5 13.5 5.5 11.5 8 11.500C7 8.5 9 7 11 6.500C12 5.5 12 4 11 2.500C15 3 16.5 6 15.5 8.500C18 9 18.5 11 17.5 12.800C20 13 21 15 19.5 16.800C22.5 17.5 23 20 21 21.500Z","umber",{v:2.6}),k("M5.5 16.300C10 17.8 14 17.5 17.5 16.300M8.3 11.500C11 12.7 14 12.5 16 11.500M11 6.500C12.5 7.3 14 7.2 15 6.8",i("umber","ink",0.55),0.7),p9(4.5,7,2.3),p9(20.5,5,1.9)},invoice:()=>{_Y(4.5,1.8,19,22),k("M7 5.500H13M7 8.300H16.500M7 11H16.500M7 13.700H11","umber",0.85),Y0(14.5,15.8,-0.25,1,()=>{k(u(0,0,4),"madder",1),k("M-2.2-1.300L2.2 1.300M2.2-1.300L-2.2 1.3","madder",1)})},sleeves:()=>{_("M7.5 4C2.5 3 .8 8 1.5 11.500C2 14 5 14.8 7 13.500ZM16.5 4C21.5 3 23.2 8 22.5 11.500C22 14 19 14.8 17 13.500Z","lilac",{v:2.4}),_("M2.3 13C4 14.3 5.5 14.3 7 13.300L6.8 16.200C5.3 17 3.5 16.8 2.3 15.800ZM21.7 13C20 14.3 18.5 14.3 17 13.300L17.2 16.200C18.7 17 20.5 16.8 21.7 15.800Z","straw",{v:0.8}),_("M7 3.800L9.5 2.800C10.5 5 13.5 5 14.5 2.800L17 3.800L17.3 21.500H6.700Z","heather",{v:2.4}),k("M12 6V21",i("heather","ink",0.5),0.5);for(let J of[8,12,16])K0(12,J,0.8,"straw");k("M3.2 6.500C4.3 8 4.5 10 4 12M20.8 6.500C19.7 8 19.5 10 20 12",i("lilac","ink",0.4),0.55)},letter:()=>{_("M1.8 5H22.200V20H1.800Z","bone",{v:1.8}),k("M2.2 19.600L9.8 12.500M21.8 19.600L14.2 12.5","buff",0.6),_("M1.8 5H22.200L13.2 13.500Q12 14.5 10.8 13.500Z",i("bone","buff",0.25),{v:1.2}),_(u(12,13,4.4,4.2),"madder",{v:1.3}),_7(12,12.8,0.56,"bone"),k("M6 1L7.5 3.300M12 .5V3M18 1L16.5 3.3","madder",1)},match:()=>{D0("M4 21L15 8","buff",1.7),_("M13 7.500C12.5 4 15 1.5 18 1.800C21 2 22 5 20.3 7.500C18.5 10 14.5 11 13 7.500Z","madder",{v:1.8}),k("M15.5 5C16 4 17 3.5 18 3.7","coral",0.8),wJ(19,13.5,1.15),wJ(14,17.5,0.75),k("M4 5C5.5 4 4 2.5 5.5 1.500M8 6.500C9.5 5.5 8 4 9.5 3","steel",0.8)},spare:()=>{for(let J of[-1,1])h.save(),h.translate(12,0),h.scale(J,1),_("M6 14C9 13.5 11.5 10.5 11.7 5.500C9.5 6 8 6.7 7 8C6.5 6.5 6.3 5.5 5 4.500C4 8 4 12 6 14Z","white",{v:1.4}),k("M6.5 12.500C8.5 11.5 10 9.5 10.7 7M6 11.500C6.7 10 7 9 7 8","steel",0.45),h.restore();j9(12,16.5,7.4),R9(12,16.5,7.6,8.2,"heather",S9),k("M9 21V22.500M12 20.500V23M15 21V22.5","slate",0.8)},vest:()=>{_("M5 2.500L9 1.800C9.5 6 14.5 6 15 1.800L19 2.500C18.5 6 19.3 8 21 9.500V21.800H3V9.500C4.7 8 5.5 6 5 2.500Z","moss",{v:2.6}),k("M12 5.500V21.5","bark",1.3),k("M12 6V21.5","straw",0.7);for(let J of[12,16.5])k(`M3.5 ${J}H11M13 ${J}H20.5`,"fern",0.8);_("M4.5 13.300H9.500V17.500H4.500Z",i("moss","white",0.2),{v:0.8,w:0.4}),K0(17,9,1.7,"sky")},toupee:()=>{_("M2 18C1.5 10 6 5 12 5C18 5 22.5 10 22 18C20.5 16.5 20 18.5 19 20C17.8 17.5 16.5 18 15.5 20.300C14 17.8 13 18 12 20.300C11 18 9.5 18 8.5 20.300C7.5 18 6 17.8 5 20C4 18.5 3.5 16.5 2 18Z","ochre",{v:2.6}),k("M12 5.500C8 8 5.5 12 5 18M12 5.500C10.5 9 9 13 8.5 18.500M12 5.500C12.3 9 12.3 13 12 18.500M12 5.500C14.5 9 15.5 13 15.5 18.500M12 5.500C16.5 8 18.8 12 19 18",i("ochre","ink",0.45),0.55),D0("M13 5.500C13.5 3 16.5 4.5 17.5 3","bone",0.7),_(X8(18.8,3,2.9,1.3,7),"coral",{v:0.7})},beads:()=>{k(u(12,11,7.6),"umber",0.8);for(let J=0;J<12;J++){let Q=J/12*a+B0/2;if(J)K0(12+T0(Q)*7.6,11+_0(Q)*7.6,J%3?2.1:2.4,J%3?"night":"slate")}K0(12,18.6,2.5,"ochre"),k("M11 20.800V23.300M12 21V23.600M13 20.800V23.3","madder",0.7)},kombucha:()=>{_("M5 6.500H19C20.5 8 20.8 9.5 20.8 11.500V19.500C20.8 21.3 19.7 22.3 18 22.300H6C4.3 22.3 3.2 21.3 3.2 19.500V11.500C3.2 9.5 3.5 8 5 6.500Z","ice",{v:1.4}),R0("M4 11.500H20V19.500C20 21 19.2 21.6 18 21.600H6C4.8 21.6 4 21 4 19.500Z",i("ochre","coral",0.3)),_("M4 10.800C8 9.3 16 9.3 20 10.800C20 13.3 16 14 12 14C8 14 4 13.3 4 10.800Z","bone",{v:1,w:0.4});for(let[J,Q,$]of[[8,17,0.7],[14,16,0.5],[16,19,0.8],[11,19.5,0.5]])k(u(J,Q,$),"white",0.35);k("M5.3 12.500V19","white",0.9,0.8),_("M4.5 2.500H19.500V6.500H4.500Z","madder",{v:1.2})},pill:()=>Y0(12,12,B0/4,1,()=>{_("M-5.2 0V-5.500A5.2 5.2 0 0 1 5.2-5.500V0Z","moss",{v:2}),_("M-5.2 0V5.500A5.2 5.2 0 0 0 5.2 5.500V0Z","bone",{v:2}),k("M-2.8-6.500V-2","white",1,0.7),Y0(0,5,-B0/4,0.62,()=>_7(0,0,1))}),cauldron:()=>{_(vJ(12,6.5,0.72),"lichen",{v:1.8});for(let J of[6,18])D0(`M${J} 19.500L${J+(J<12?-1:1)} 22.3`,"night",1.2);_("M3.5 9.500H20.500C23 14.5 20.5 21 12 21C3.5 21 1 14.5 3.5 9.500Z","night",{v:3}),_("M2.3 7.500H21.700V10.300H2.300Z",i("night","steel",0.35),{v:0.9}),_("M15.5 9.500H18.500C18.3 12 18.8 14 18.3 16.500C18 18 16.4 18 16.2 16.500C15.7 14 15.9 12 15.5 9.500Z","lichen",{v:0.8}),wJ(17.3,21,0.7,"lichen")},hook:()=>{D0("M15.5 5V14.500C15.5 23 4.8 23 4.8 14.5","steel",1.7),_("M4.8 9.500L8.3 15H2.800Z","steel",{v:0.8}),_(h8(15.5,3.8,2.5,1.1),"steel",{v:0.7}),k("M17.5 2.500C20 1.5 21 3 22.5 1.5","bone",0.8),Y0(13.8,11.5,0,0.4,W$)},snack:()=>{_("M4.5 5.500C8 3.5 16 3.5 19.5 5.500C18.5 8 15 8.5 15 12.500C15 16.5 18.5 17.5 19.5 20C16 22.5 8 22.5 4.5 20C5.5 17.5 9 16.5 9 12.500C9 8.5 5.5 8 4.5 5.500Z","bone",{v:2}),_("M4.5 5.500C8 3.5 16 3.5 19.5 5.500C19 6.7 18 7.2 17 7.800C14 6.8 10 6.8 7 7.800C6 7.2 5 6.7 4.5 5.500ZM4.5 20C8 22.5 16 22.5 19.5 20C19 18.8 18.2 18.2 17.2 17.500C14 18.7 10 18.7 6.8 17.500C5.8 18.2 5 18.8 4.5 20Z","madder",{v:1.2}),R0("M11 11C10.2 12.5 10.5 13.5 11.2 14.200C12 13.3 11.9 12 11 11ZM13.2 10.800C12.5 12 12.7 13 13.3 13.800C14 13 14 11.8 13.2 10.800Z","bark"),D0("M12 5C12 3.5 12.5 2.5 13.5 1.5","umber",0.8)},grudge:()=>{J$("madder"),_7(12.7,10.5,1.05,"straw")},twig:()=>{D0("M2.5 21L10 14","umber",2.1),D0("M13 12.500L21.5 3.5","umber",1.9),_("M8.7 13L11.5 11.300L11 13.200L13.2 12.700L11.3 15.500Z","buff",{v:0.6,w:0.4}),D0("M16.5 8.500L15.5 3.5","umber",1),C8(15.5,4,-B0*0.72,5.5,"moss"),D0("M6 17.500L4.5 13.5","umber",0.9),C8(18,7,0.35,5,"lichen"),k("M10 9L8.8 7.200M13.5 16.500L15 18M8 11L6 10","straw",0.8)},flask:()=>{_("M9 2.500V9L2.8 18.800C1.8 20.6 2.8 22 4.8 22H19.200C21.2 22 22.2 20.6 21.2 18.800L15 9V2.500Z","ice",{v:1.8}),_("M6.2 14.700C9 13.7 14.5 15.7 17.8 14.700L20.3 18.900C21 20.2 20.4 21.2 19 21.200H5C3.6 21.2 3 20.2 3.7 18.900Z","slate",{v:1.6,w:0.4}),_("M8 1.500H16V3.800H8Z","umber",{v:0.7});for(let J=0;J<3;J++)Y0(12,17.8,J*B0/3,1,()=>k("M0-2.600V2.600M-.9-2.200L0-1.300L.9-2.200M-.9 2.200L0 1.300L.9 2.2","white",0.55))},brunch:()=>{D0("M4.5 7.500L1.5 4.5","umber",2),_(u(13,13,9.7,9),"night",{v:1.4}),_(u(13,13,8,7.3),i("night","steel",0.25),{v:2,w:0.4}),_("M7 11C7 8 10.5 7.5 12 9C14 7 18.5 8 18.5 11.500C18.5 14.5 15.5 14 14 15.500C12 17.5 7 15.5 7 11Z","white",{v:1.4,w:0.4}),K0(10.5,11.5,1.9,"ochre"),K0(15,11,1.9,"ochre"),D0("M9.5 17.800C12 19 15.5 18.5 18 16.2","coral",1.7),k("M9 2.500C10 1.5 8.5 .800 9.5 0M14 2.500C15 1.5 13.5 .800 14.5 0","steel",0.7)},violin:()=>{Y0(10,13.5,B0/4,1,()=>{_("M-1.1-14.500H1.100V-3H-1.100Z","bark",{v:0.6}),_("M0-7C3-7 4.2-5 3.7-2.700C3.4-1.5 3.3-.8 4 .4C6 3.5 4.5 8.5 0 8.500C-4.5 8.5-6 3.5-4 .4C-3.3-.8-3.4-1.5-3.7-2.700C-4.2-5-3-7 0-7Z",i("ochre","madder",0.35),{v:2.2}),k("M-.5-13V6M.5-13V6","bone",0.3),k("M-2.2 .500C-3 1.5-1.8 2.5-2.6 3.500M2.2 .500C3 1.5 1.8 2.5 2.6 3.5","ink",0.6),_("M-1.9 4H1.900V4.900H-1.900Z","bone",{v:0.3,w:0.35})}),D0("M14.5 22L22.3 12.5","umber",0.7),k("M13.7 20.600L21 11.7","bone",0.5)},slippers:()=>{let J=(Q,$)=>Y0(Q,$,0,1,()=>{_("M0 5C0 1 2 0 4.5 .500C8 1 12.5 3.5 13 6.200C13 7.7 12 8 10.5 8H1.500C.5 8 0 7 0 5Z","heather",{v:1.8}),_("M.8 3C1.5 .800 4 .600 5.5 1.300C5.5 3.3 3 4.6 .800 4.200Z","bark",{v:0.4,w:0.4}),_("M-.3 7H13.300V8.600H-.3Z","bone",{v:0.5,w:0.4}),K0(8.5,3,1.3,"white")});J(8,5.5),J(2,13);for(let[Q,$,Z]of[[4,7,0.34],[19.5,18,0.42],[21,3,0.26]])Y0(Q,$,0.1,Z,()=>_("M2-10L-5 1.500L-.8 1.500L-3.2 10.500L5.6-2.600L1.2-2.600L5-10Z","straw",{v:1.4,w:1}))},echo:()=>{_("M21.5 14.500C21.5 20 17 22 12 22C5.5 22 2 17.5 2 12C2 6.5 6 2.5 11.5 2.500C16.5 2.5 19.5 6 19.5 10C19.5 11.5 19 13 21.5 14.500Z",i("bone","coral",0.35),{v:3}),k("M19 13.500C18 18 13 19 9.5 17C6 15 5.5 10 8.5 7.700C11.5 5.5 15.5 7.5 15.5 11C15.5 14 12 15 10.5 13.200C9.3 11.7 10.5 10 12 10.5","bark",1),k("M3 15L6.3 13.700M4.5 6.500L7.6 8.700M11 2.800L11.3 6.500M17.3 5L14.8 7.700M8 21L9 17.300M15.5 21.500L14.7 17.8",i("bark","coral",0.4),0.5)},hog:()=>{for(let J of[-1,1])_(`M${12+J*4} 5.500L${12+J*9.5} 1.800C${12+J*10.8} 5 ${12+J*10} 8.5 ${12+J*8} 10Z`,i("rose","madder",0.2),{v:1.2});_(u(12,12.5,9.3,9),i("rose","coral",0.4),{v:3}),j6(12,10,4,0.95),_(u(12,14.5,4.3,3.2),"rose",{v:1.2}),R0(u(10.4,14.5,0.75,1.1)+u(13.6,14.5,0.75,1.1),"bark"),bJ(17.5,19.8,3)},mirror:()=>{D0("M15.5 15.500L21 21","ochre",2.2),_(u(10,9.7,8.6),"ochre",{v:1.8}),_(u(10,9.7,6.7),"ice",{v:2,w:0.4}),Y0(10.3,10.2,0,0.44,()=>I9(0,0,8,8,9.5,4.5,i("madder","ice",0.4),{s:i8})),k(K9(10,9.7,5.4,0.53,0.68),"white",1.2)},knife:()=>{_("M9.5 12.800C14 9.5 18 5.5 20 1.800C22.5 4.5 21 9.5 12.7 16.300Z","steel",{v:1.6}),k("M12.5 15.500C18 11 20.5 7 20.7 4","white",0.5),D0("M10.3 15.300L4 20.7","umber",2.5),R0(u(8.3,17,0.5)+u(6,19,0.5),"straw"),D0("M15 15C20.5 14 22 18 18.5 19.500C15.5 20.7 14.5 17.7 17 17.5","madder",1.2)},brows:()=>{for(let J of[-1,1])h.save(),h.translate(12,0),h.scale(J,1),_("M.8 10C1 6.5 4 3 8 2.500C9 1.5 11 1.5 11.8 3C10.8 3 10.8 4 11.5 5C10 5 9.8 6 10 7.500C8.5 6.5 7.5 7.5 7.3 9C5.5 8 4.5 9 4 10.800C2.8 9.5 1.8 9.8 .8 10Z","bone",{v:1.6}),k("M2 8.700C3.5 6.2 6 4.5 9 3.700M4 9C5 7.5 6.5 6.3 8.5 5.5","steel",0.5),_(u(5.5,14.5,3.7,3.5),"white",{v:1.2}),R0(u(4.7,14.8,1.7,2),"ink"),R0(u(4.2,14,0.55),"white"),h.restore();k("M8.5 21.300Q12 19.3 15.5 21.3","ink",1.15)},leech:()=>{_("M8 3.500C11 1.5 15.5 3 15.5 7C15.5 11 10.5 11.5 10.5 15C10.5 17.5 14.5 18 18.5 16.500C21.5 15.5 23 18.5 20.5 20.500C15 24 4.5 22.5 4.5 14.500C4.5 10 8 9.5 8 7.500C6.5 7.5 5.8 4.9 8 3.500Z",i("madder","bark",0.4),{v:2.4}),k("M6.3 12.500L10.8 13.200M5 16L10.7 15.800M7 19.500L11.5 17.500M11 21.700L13.7 18.200M15.8 21.800L16.3 17.7",i("madder","ink",0.7),0.5),j6(11.5,5.7,1.7,0.7),_(A7(19.5,6.5,2.6),"rose",{v:0.8})},straw:()=>{D0("M12 21L15.5 5L20.5 2.5","white",1.9),h.save(),h.setLineDash([1.2,1.4]),k("M12 21L15.5 5L20.5 2.5","madder",1.9),h.restore(),_("M4.5 9H18.500L17 22H6Z","ice",{v:1.2,w:0.5}),R0("M5.3 14C9 13 13.5 15 17.5 14L16.5 21.300H6.500Z","coral",0.9),k("M12.2 20L13.2 15.5","white",1.5,0.6),k("M6.5 11L7.2 17","white",0.8,0.8)},liqueur:()=>{_("M9.5 5.500H14.500V8.500C18 9.5 19.5 11.5 19.5 14V20C19.5 21.5 18.7 22.3 17 22.300H7C5.3 22.3 4.5 21.5 4.5 20V14C4.5 11.5 6 9.5 9.5 8.500Z","fern",{v:2.4}),_("M9 3.500H15V6H9Z","bone",{v:0.6}),_("M9.8 1H14.200V3.700H9.800Z","buff",{v:0.7}),_("M6.2 12.500H17.800V20.300H6.200Z","bone",{v:0.8,w:0.4}),f6(12,16.3,0.38,"white"),k("M6 11.500C6.5 10.7 7.5 10.2 8.5 9.9","lichen",0.8)},scroll:()=>{Q$(),k("M12 12C10 8.5 7.3 9.5 7.3 12C7.3 14.5 10 15.5 12 12C14 8.5 16.7 9.5 16.7 12C16.7 14.5 14 15.5 12 12Z","madder",1.2)},cloud:()=>{_("M9.5 10C10.3 14 9.5 18 6.5 20.500H17.500C14.5 18 13.7 14 14.5 10Z","coral",{v:1.8}),_(vJ(12,7.5,0.94),"ochre",{v:2.8}),_(u(12,14,5,1.5),"straw",{v:0.7});for(let[J,Q,$]of[[4,20.5,2.3],[20,20.5,2.3],[8,21.3,2],[16,21.3,2],[12,21.3,2.3]])K0(J,Q,$,"buff",$*0.8);k("M7.5 6.500C9 5 10.5 5.5 11 7M13.5 5.500C15 4.5 16.5 5.3 16.8 6.8",i("ochre","ink",0.45),0.55)},sign:()=>{_("M7 1.500H17C18 1.5 18.7 2.2 18.7 3.200V20.800C18.7 21.8 18 22.5 17 22.500H7C6 22.5 5.3 21.8 5.3 20.800V9.800L9.5 9A4 3.7 0 1 0 8.3 5.200L5.3 5.500V3.200C5.3 2.2 6 1.5 7 1.500Z","madder",{v:2}),k("M8 13H16M9.5 15.500H14.5","bone",1.15),_7(12,19,0.48,"bone")},compost:()=>{_("M1.5 22C3.5 16 7.5 11.5 12 11.500C16.5 11.5 20.5 16 22.5 22Z","soil",{v:2.6});for(let[J,Q]of[[6,19.5],[9,16],[15.5,17],[18.5,20],[12,20]])k(`M${J} ${Q}l1.5-.6`,"buff",0.7);C8(5.5,18,-0.5,4.5,"moss"),_("M12 2L16.3 5.500L15 11.500H9L7.7 5.500Z","madder",{v:1.8}),k("M7.9 5.600L10.5 6.800L12 2.300M16.1 5.600L13.5 6.800L12 2.300M10.5 6.800H13.500M10.5 6.800L9.3 11.200M13.5 6.800L14.7 11.2",i("madder","white",0.5),0.45),p9(4,7,2.2),p9(20.3,9,1.9)},clock:()=>{for(let[J,Q]of[[8,21],[16,20]])k(`M${J} 16V${Q-1}`,"ochre",0.6),_(`M${J-1} ${Q-2}H${J+1}L${J+0.7} ${Q+1.8}H${J-0.7}Z`,"umber",{v:0.6,w:0.4});_("M5 8.500H19V17.500H5Z","umber",{v:1.6}),_("M12 1L22.3 9L20.5 11L12 5L3.5 11L1.7 9Z","moss",{v:1.4}),R0("M10.3 8.300V6.600L12 5.300L13.7 6.600V8.300Z","ink"),K0(12,7.2,1,"sky"),_(u(12,13,3.9),"white",{v:1,w:0.45}),k("M12 13V10.500M12 13L13.8 13.8","ink",0.75),k("M9.5 15.700L14.5 10.3","madder",0.7)}};function IY(J,Q){let $=HTMLCanvasElement.prototype,Z=$.toDataURL,W;$.toDataURL=function(...H){return W=this.getContext("2d").getImageData(0,0,this.width,this.height),Z.apply(this,H)};try{a6(J,Q)}finally{$.toDataURL=Z}return W}function AY(J){let{width:Q,data:$}=J,Z=Math.round(r0/Q),W=Q*Z,H=new Int16Array(Q*Q),Y=[],X=(V,L)=>V<0||L<0||V>=Q||L>=Q?-1:L*Q+V,U=(V)=>V>=0&&$[V*4+3]>0,F=(V)=>$[V*4]+$[V*4+1]+$[V*4+2]<60,K=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];for(let V=0;V<Q*Q;V++)Y[V]=T6($[V*4],$[V*4+1],$[V*4+2]),H[V]=!U(V)?0:!F(V)?-1:K.slice(0,4).some(([L,C])=>!U(X(V%Q+L,(V/Q|0)+C)))?0:1;let D=(V,L)=>{let C=Math.hypot(V[1],V[2]),I=Math.hypot(L[1],L[2]),A=jJ(V[0]-L[0]);if(C<0.045||I<0.045)return jJ(C-I)<0.05&&A<0.28;let z=jJ(Math.atan2(V[2],V[1])-Math.atan2(L[2],L[1]));return b6(z,a-z)<0.62&&A<0.42},G=2;for(let V=0;V<Q*Q;V++)if(H[V]===-1){let L=[V];H[V]=G;while(L.length){let C=L.pop();for(let[I,A]of K){let z=X(C%Q+I,(C/Q|0)+A);if(z>=0&&H[z]===-1&&D(Y[C],Y[z]))H[z]=G,L.push(z)}}G++}let O=h.createImageData(W,W),N=new Float32Array(G),M=Array.from({length:Z},(V,L)=>Array.from({length:7},(C,I)=>Math.exp(-((I-3-((L+0.5)/Z-0.5))**2)/0.95))),E=Array.from({length:Z},(V,L)=>Array.from({length:7},(C,I)=>Math.exp(-((I-3-((L+0.5)/Z-0.5))**2)/2.3)));for(let V=0;V<W;V++)for(let L=0;L<W;L++){let C=L/Z|0,I=V/Z|0,A=M[L%Z],z=M[V%Z],v=E[L%Z],P=E[V%Z],S=3+(L%Z+0.5)/Z-0.5,p=3+(V%Z+0.5)/Z-0.5;N.fill(0);let w=0;for(let v0=0;v0<7;v0++)for(let P9=0;P9<7;P9++){let m9=X(C+P9-3,I+v0-3),b=A[P9]*z[v0];N[m9<0?0:H[m9]]+=b,w+=b}let x=0,s=-1;for(let v0=1;v0<G;v0++)if(N[v0]>N[x])x=v0;for(let v0=0;v0<G;v0++)if(v0!==x&&(s<0||N[v0]>N[s]))s=v0;let t=1-N[0]/w,q0=g0(0.42,0.5,t);if(q0<=0)continue;if(!x)x=s;let N0=0,$9=0,A0=0,s0=0,H9=0,L0=0,k0=0;for(let v0=0;v0<7;v0++)for(let P9=0;P9<7;P9++){let m9=X(C+P9-3,I+v0-3),b=v[P9]*P[v0];if($9+=b,m9<0||H[m9]!==x)continue;N0+=b,A0+=b*(P9-S),s0+=b*(v0-p),H9+=Y[m9][0]*b,L0+=Y[m9][1]*b,k0+=Y[m9][2]*b}let Y9=x===1?0:g0(0,0.16,(N[x]-v6(N[s],0))/w)*g0(0.5,0.66,t),t0=J9((A0*0.55+s0*0.83)/$9*0.7+0.5)-0.5,[T8,m8,F8]=x===1?[0.27,0.012,0.022]:k6([H9/(N0||1),L0/(N0||1),k0/(N0||1)]),a8=x===1?1:0.4+0.6*Y9,[sJ,iJ,v7]=z6([(T8+t0*0.34)*a8,m8*a8*0.86,F8*a8*0.86+0.01]);O.data.set([sJ,iJ,v7,q0*255],(V*W+L)*4)}h.setTransform(1,0,0,1,0,0),h.putImageData(O,r0-W>>1,r0-W>>1)}var PY={hollow:()=>{for(let[J,Q]of[[3,8],[7,4],[17,4],[21,8]])k(`M${J} 1V${Q}`,"ochre",1.1);I9(12,13.5,10,9,20.5,5.5,"madder",{s:i8}),k("M1.5 22.500L5.5 19.500M22.5 22.500L18.5 19.5","ochre",1.1)},fen:()=>{k("M5.5 18.500L22 2","moss",6.2),k("M5.5 18.500L22 2","lichen",3.6),k("M6 18L21.5 2.5","white",1.3),K0(6,17.8,5,"lichen"),K0(4.9,16.4,1.5,"white"),p9(4,6,2.6),p9(18.5,19.5,2.8)},under:()=>{_(u(12,12,10.4),"heather",{v:3}),_(u(12,12,7.8),"bone",{v:1.6,w:0.5});for(let J=0;J<12;J++){let Q=J/12*a;k(`M${12+T0(Q)*5.6} ${12+_0(Q)*5.6}L${12+T0(Q)*6.8} ${12+_0(Q)*6.8}`,"umber",0.7)}D0("M12 12V6.8","ink",1.1),D0("M12 12L15.8 14","madder",1),R0(u(12,12,1),"ink")},reach:()=>{for(let J=0;J<6;J++){let Q=J/6*a+0.5;Y0(12+T0(Q)*7.8,12.6+_0(Q)*7.8,0,0.34,()=>I9(0,0,8,8,9.5,4.5,J%2?"ice":"madder",{s:i8}))}p9(12,12,4.2,"white")},heart:()=>{_(X8(12,12,11.4,8.2,12),"ochre",{v:2}),I9(12,12.5,7.4,7,18.5,4.2,"madder",{s:i8})}},Y8=(J,Q)=>Object.hasOwn(J,Q)?J[Q]:void 0;function TY(J,Q){if(J==="spell"||J==="evo"){let $=Y8(EY,Q);return $&&(()=>$(J==="evo"))}if(J==="stat")return Y8(I7,Q);if(J==="ui")return Y8(T7,Q);if(J==="big")return Y8(PY,Q);if(J==="item")return Y8(CY,Q);if(J==="plot")return Y8(BY,Q)??Y8(I7,Y8(b7,Q)?.stat??"");if(J==="tome"){let $=Y8(BJ,Q),Z=$&&Y8(I7,$.stat);return Z&&(()=>{J$(nQ($.color)),_(u(12.7,10.7,5.7),"bone",{v:1.2,w:0.55}),Y0(7.9,5.9,0,0.4,Z)})}return}var eQ=new Map,[zY,s8]=H8(r0,r0),kY=(J)=>{h.globalCompositeOperation="source-atop",h.globalAlpha=0.5,h.drawImage(GY,0,0),h.globalAlpha=1;let Q=w6(C7,1.6),$=(Z,W,H,Y)=>{s8.globalCompositeOperation="copy",s8.drawImage(C7,0,0),s8.globalCompositeOperation="destination-out",s8.drawImage(Q,Z,W),s8.globalCompositeOperation="source-in",s8.fillStyle=H,s8.fillRect(0,0,r0,r0),h.globalCompositeOperation="source-atop",h.globalAlpha=Y,h.drawImage(zY,0,0),h.globalAlpha=1};if($(-5,-4,"#7fe0ff",0.62),$(3,4,"#fff0cc",0.4),/spell|evo|big/.test(J)){let Z=w6(C7,J==="spell"?7:9,!0);h.globalCompositeOperation="destination-over",h.globalAlpha=J==="spell"?0.55:0.9,h.drawImage(Z,0,0),h.globalAlpha=1}h.globalCompositeOperation="source-over"};function Y$(J,Q){h.setTransform(1,0,0,1,0,0),h.globalAlpha=1,h.clearRect(0,0,r0,r0),h.setTransform(fJ,0,0,fJ,0,0);let $=TY(J,Q);if($)h.translate(12,12),h.scale(0.95,0.95),h.translate(-12,-12),h.save(),$(),h.restore();else{let Z=IY(J,Q);if(!Z)return null;AY(Z)}return h.setTransform(1,0,0,1,0,0),kY(J),C7}for(let[J,Q]of Q7)n8("icon"+J+Q).then(($)=>{if($&&!eQ.has(J+Q))eQ.set(J+Q,URL.createObjectURL($))});var I0=(J,Q,$,Z,W=0)=>({lip:J,dome:Q,stem:$,top:Z,glow:W}),C0={broad:I0(1.5,0.62,0.12,0.96,1),bell:I0(2.3,1.35,0.16,0.7,1),dome:I0(1.3,0.86,0.2,0.9,1),flat:I0(2,0.24,0.1,0.96,1),button:I0(0.8,0.72,0.32,0.9,1),morel:I0(0.9,2.1,0.38,0,0.8),enoki:I0(2.6,0.5,0.16,0,0.8),coral:I0(0.6,1.4,0.3,0,0.8),bounce:I0(0.62,0.5,0.42,0.98,1),tree:I0(2.6,0,0.11,0),pine:I0(3,0,0.09,0),willow:I0(2,0,0.13,0,0.35),rock:I0(0.86,0.36,0.78,0.86),crystal:I0(1.2,0,0.42,0,1),fern:I0(0.5,0,0,0),flower:I0(1,0,0,0,0.7),tulip:I0(1,0,0,0,0.7),bush:I0(0.6,0,0,0),reed:I0(1,0,0,0),lily:I0(0.05,0,0,0.95),log:I0(0.55,0,0,0),stump:I0(0.5,0.03,0.44,0.5),column:I0(2.4,0,0.27,0.32),arch:I0(3,0,0,0),lantern:I0(1.6,0,0.1,0,1.6),ribs:I0(2,0,0,0),skull:I0(0.7,0.35,0.7,0.7),hut:I0(1.12,0.85,0.52,0.95,1.2),gnomehouse:I0(0.9,0.5,0.5,0),spire:I0(3,0,0.5,0,1.6),solid:I0(0.5,0.05,1,1)},wY={broad:[0.14,1,1.3],bell:[0.19,1,2],dome:[0.23,1,1.05],flat:[0.12,1,1.8],button:[0.38,1,0.55],morel:[0.55,0.84,0.85],enoki:[0.95],coral:[0.56,0.9,0.7],bounce:[0.47,1,0.4],tree:[0.2,0.9,1.4],pine:[0.13,0.9,0.55],willow:[0.2],rock:[1.03],crystal:[0.48,0.71,0.5],stump:[0.57],column:[0.42],lantern:[0.1],skull:[0.85],hut:[0.62],gnomehouse:[0.54,0.78,0.5],spire:[0.74,0.96,0.75],solid:[1]},y8={broad:(J)=>(0.62-0.2*J+0.38*Math.exp(-((J/0.42)**2)))*(1-J**12)**0.5,bell:(J)=>(1-J**2.2)**0.75,dome:(J)=>Math.sqrt(1-J*J),flat:(J)=>(1-J**4)**0.5*(0.75+0.25*(1-J)),button:(J)=>(1-J**2.4)**0.5,bounce:(J)=>(1-J**4)**0.5};y8.hut=y8.broad;var w7=(J,Q,$=0.045)=>J==="broad"||J==="hut"?Math.sin(Q)*0.072+Math.sin(Q*2+1)*0.05+Math.sin(Q*3+2.4)*0.04:(Math.sin(Q*2+1)*0.7+Math.sin(Q*3+2.4)*0.5)*$,vF=Object.keys(C0),gJ=new Set(["broad","bell","dome","flat","button","morel","enoki","coral","bounce"]),z7={grove:{hero:[["broad",4],["dome",2],["bell",2],["flat",2]],mate:[["broad",4],["dome",3],["bell",2],["button",1]],tiny:[["dome",4],["button",4],["bell",3],["fern",1]],heroes:1,drift:0.12,scale:[4,7.4],lift:0,rough:1,moss:0.5},woods:{hero:[["tree",5],["pine",4],["willow",3]],mate:[["log",2],["stump",2],["dome",2],["button",1.5],["lantern",0.4]],tiny:[["fern",5],["dome",4],["bell",2],["bush",2]],heroes:3,drift:0.2,scale:[3.8,6.4],lift:0.6,rough:0.8,moss:0.8},crags:{hero:[["rock",5],["crystal",2]],mate:[["rock",4],["crystal",3],["bell",1.5],["pine",0.6]],tiny:[["button",4],["crystal",2],["bell",2]],heroes:1,drift:0.05,scale:[2.4,4.2],lift:4,rough:2.1,moss:0.15},meadow:{hero:[["willow",2],["flat",1.5],["broad",1]],mate:[["tulip",3],["flower",3],["flat",2],["lantern",0.3]],tiny:[["flower",5],["tulip",5],["bush",2]],heroes:1,drift:0.85,scale:[4.4,6.8],lift:0.4,rough:0.35,moss:0.9},marsh:{hero:[["willow",3],["flat",3],["tree",1]],mate:[["flat",3],["button",2],["log",1],["stump",0.6]],tiny:[["reed",6],["dome",3],["lily",4]],heroes:1,drift:0.9,scale:[4,6.4],lift:-3.6,rough:0.45,moss:0.6},ruins:{hero:[["arch",3],["column",3],["broad",1.4]],mate:[["column",5],["stump",0.5],["button",2],["lantern",0.8]],tiny:[["button",4],["fern",3],["bell",2]],heroes:1,drift:0.12,scale:[2.4,3.6],lift:0.8,rough:0.3,moss:0.35},bones:{hero:[["ribs",3],["tree",2],["morel",2.4]],mate:[["skull",2],["morel",3],["coral",2]],tiny:[["coral",4],["morel",3]],heroes:1,drift:0.12,scale:[3,5],lift:-0.8,rough:1.2,moss:0.2}},SY=["twins","circle","ribs","biglog","spire","village","gate","garden"],l0=1536,f9=2;var a9=700,h6=-1.7,D9=l0/f9+1,xJ=8,I8=l0/xJ,H0=l0/2,k7=88,r9=10,pJ=8,U8=l0/pJ+1,d0=l0/4;class jY{seed;title;h=new Float32Array(D9*D9);surf=new Uint8Array(l0*l0*4);props=[];solid=Array.from({length:I8*I8},()=>[]);places=[];water;mushrooms=0;sites=[];tufts=[];co=Array.from({length:5},()=>new Float32Array(U8*U8));path=new Float32Array(d0*d0);dots=[];constructor(J,Q=!1){this.seed=J;this.title=Q;this.water=Q?null:h6;let $=new l9(J);if(Q)this.genTitle($);else{for(let Z=0;Z<d0;Z++)for(let W=0;W<d0;W++)this.lands[Z*d0+W]=this.landAt(W*4-H0+2,Z*4-H0+2);this.genSites($),this.genHeight(),this.genPlaces($),this.genTrails($),this.build($),this.genProps($)}this.firm(),this.bake();for(let Z of this.props)if(gJ.has(Z.sp))this.mushrooms+=Z.sp==="enoki"?7:1}lands=new Uint8Array(d0*d0);landIdx(J,Q){return this.lands[J9((Q+H0)/4|0,0,d0-1)*d0+J9((J+H0)/4|0,0,d0-1)]}landAt(J,Q){let $=J+(Z8(J/80,Q/80,this.seed+11)-0.5)*130,Z=Q+(Z8(J/80,Q/80,this.seed+12)-0.5)*130;if(Math.hypot($,Z)<225)return 0;let W=Math.atan2($,-Z)/a*4;return W>-0.5&&W<=0.5?3:W>0.5&&W<=1.5?2:W<=-0.5&&W>-1.5?1:4}land(J,Q){return e8[this.landIdx(J,Q)]}bw(J,Q){return z8[this.land(J,Q)].world}genSites(J){for(let Q=-r9;Q<=r9;Q++)for(let $=-r9;$<=r9;$++){let Z=($+(Q&1)*0.5)*k7+J.range(-24,24),W=Q*k7*0.9+J.range(-24,24),H=this.landIdx(Z,W),Y=$===0&&Q===0;this.sites.push({x:Y?0:Z,z:Y?0:W,r:Y?"grove":J.pick(z8[e8[H]].world.regions),land:H})}}nearSites(J,Q,$){let Z=Math.round(Q/(k7*0.9)),W=Math.round(J/k7);for(let H=Math.max(-r9,Z-2);H<=Math.min(r9,Z+2);H++)for(let Y=Math.max(-r9,W-2);Y<=Math.min(r9,W+2);Y++)$(this.sites[(H+r9)*(r9*2+1)+Y+r9])}regionAt(J,Q){let $=J+(Z8(J/22,Q/22,this.seed+3)-0.5)*34,Z=Q+(Z8(J/22,Q/22,this.seed+4)-0.5)*34,W=1e9,H=this.sites[0];return this.nearSites($,Z,(Y)=>{let X=(Y.x-$)**2+(Y.z-Z)**2;if(X<W)W=X,H=Y}),H}param(J,Q,$){let Z=J9((Q+H0)/pJ,0,U8-1.001),W=J9(($+H0)/pJ,0,U8-1.001),H=Z|0,Y=W|0,X=Z-H,U=W-Y,F=this.co[J],K=Y*U8+H;return(F[K]*(1-X)+F[K+1]*X)*(1-U)+(F[K+U8]*(1-X)+F[K+U8+1]*X)*U}genHeight(){let J=this.seed&65535;for(let Q=0;Q<U8;Q++)for(let $=0;$<U8;$++){let Z=$*pJ-H0,W=Q*pJ-H0,H=[0,0,0,0,0],Y=0;this.nearSites(Z,W,(X)=>{let U=1/(400+(X.x-Z)**2+(X.z-W)**2)**2,F=z7[X.r],K=z8[e8[X.land]].world;H[0]+=(F.lift+K.rise*g0(220,520,Math.hypot(Z,W)))*U,H[1]+=F.rough*U,H[2]+=F.moss*U,H[3]+=K.hill*U,H[4]+=K.mesa*U,Y+=U}),H.forEach((X,U)=>{this.co[U][Q*U8+$]=X/Y})}for(let Q=0;Q<D9;Q++)for(let $=0;$<D9;$++){let Z=$*f9-H0,W=Q*f9-H0,H=Math.hypot(Z,W);if(H>a9+60){this.h[Q*D9+$]=30;continue}let Y=this.param(1,Z,W),X=this.param(4,Z,W),U=Z8(Z/48,W/48,J+91),F=this.param(0,Z,W)+(u7(Z/70,W/70,J)-0.5)*this.param(3,Z,W)*2*(0.5+0.5*Y)+(u7(Z/17,W/17,J+9,2)-0.5)*1.3*Y+(g0(0.56,0.68,U)+g0(0.7,0.8,U)*0.8)*X*Y;F=B9(0.4,F,g0(6,34,H)),F+=g0(a9-10,a9+26,H)*(22+18*Z8(Z/14,W/14,J+5)),this.h[Q*D9+$]=F}}terrain(J,Q){let $=J9((J+H0)/f9,0,D9-1.001),Z=J9((Q+H0)/f9,0,D9-1.001),W=$|0,H=Z|0,Y=$-W,X=Z-H,U=H*D9+W,F=this.h;return(F[U]*(1-Y)+F[U+1]*Y)*(1-X)+(F[U+D9]*(1-Y)+F[U+D9+1]*Y)*X}slope(J,Q){return Math.hypot(this.terrain(J+1,Q)-this.terrain(J-1,Q),this.terrain(J,Q+1)-this.terrain(J,Q-1))/2}level(J,Q,$,Z=this.terrain(J,Q)){for(let W=Math.floor((Q-$*1.8+H0)/f9);W<=(Q+$*1.8+H0)/f9;W++)for(let H=Math.floor((J-$*1.8+H0)/f9);H<=(J+$*1.8+H0)/f9;H++){if(H<0||W<0||H>=D9||W>=D9)continue;let Y=W*D9+H;this.h[Y]=B9(this.h[Y],Z,g0($*1.8,$,Math.hypot(H*f9-H0-J,W*f9-H0-Q)))}return Z}near(J,Q){return this.solid[J9((Q+H0)/xJ|0,0,I8-1)*I8+J9((J+H0)/xJ|0,0,I8-1)]}girth(J,Q,$=0){return J.room<Q?J.wide:J.sp==="coral"||J.sp==="crystal"?B9(J.foot,J.wide,Math.min(1,(Q+$)/J.room)):J.foot}stemAt(J,Q){if(!y8[J.sp]||J.sp==="hut")return{x:J.x,z:J.z,r:J.foot};let $=C0[J.sp].stem*J.s,Z=J.sp==="bounce"?0:Math.sin(Q*Math.PI)*$*0.48;return{x:J.x+Math.cos(J.yaw)*Z,z:J.z-Math.sin(J.yaw)*Z,r:Math.min(J.foot,$*(Q<0.33?B9(1.35,1,Q/0.33):B9(1,0.9,(Q-0.33)/0.33)))}}firm(){for(let J of this.solid)J.length=0;for(let J of this.props){let Q=wY[J.sp];if(!J.size||!Q&&!C0[J.sp].top)continue;if(Q){let[W,H=W,Y=0]=Q;if(J.foot=W*J.s,J.wide=H*J.s,J.room=Y*J.s,H>W&&J.room<5){let X=J.y;for(let U=0;U<8;U++)X=Math.max(X,this.terrain(J.x+Math.cos(U*a/8)*J.wide,J.z+Math.sin(U*a/8)*J.wide));J.room-=X-J.y}}let $=Math.max(J.wide,C0[J.sp].top*J.s)+1.2,Z=(W)=>J9((W+H0)/xJ|0,0,I8-1);for(let W=Z(J.z-$);W<=Z(J.z+$);W++)for(let H=Z(J.x-$);H<=Z(J.x+$);H++)this.solid[W*I8+H].push(J)}}capTop(J,Q,$){let Z=C0[J.sp];if(!Z.top)return-1/0;let W=((Q-J.x)**2+($-J.z)**2)/(J.s*J.s);if(W>Z.top*Z.top)return-1/0;let H=y8[J.sp];if(H)return J.y+J.s*(Z.lip+Z.dome*H(Math.sqrt(W))+W*w7(J.sp,Math.atan2(Q-J.x,$-J.z)-J.yaw));if(J.sp==="rock"){let Y=Math.sqrt(W);return J.y+J.s*(1.21-0.15*g0(0.28,0.4,Y)-0.25*g0(0.6,0.86,Y))}return J.y+J.s*(Z.lip+Z.dome*(1-W*0.9))}support(J,Q,$){let Z=null,W=this.terrain(J,$);for(let H of this.near(J,$)){let Y=this.capTop(H,J,$);if(Y>W&&Q>=Y-0.7)W=Y,Z=H}return Z}ground(J,Q,$){let Z=this.support(J,Q,$);return Z?this.capTop(Z,J,$):this.terrain(J,$)}inWater(J){return this.water!==null&&J<this.water+0.1}add(J){let Q={...J,foot:0,wide:0,room:99};this.props.push(Q);let $=C0[Q.sp];if(Q.size>0&&($.stem||$.top)){let Z=Math.max($.stem,$.top)*Q.s+0.7,W=(H)=>J9((H+H0)/xJ|0,0,I8-1);for(let H=W(Q.z-Z);H<=W(Q.z+Z);H++)for(let Y=W(Q.x-Z);Y<=W(Q.x+Z);Y++)this.solid[H*I8+Y].push(Q)}}ghost(J,Q,$,Z=this.terrain(J,Q)){this.add({sp:"solid",x:J,y:Z,z:Q,s:$,yaw:0,row:0,seed:0,size:1,ghost:!0})}blocked(J,Q,$){for(let Z of this.near(J,Q))if((Z.x-J)**2+(Z.z-Q)**2<($+Z.s*Math.max(C0[Z.sp].stem,0.34))**2)return!0;return!1}put(J,Q,$,Z,W,H,Y,X=J.range(0,a)){let U=this.bw($,Z),F=this.terrain($,Z),K=this.water!==null&&F<this.water-0.05,D=F-W*0.03,G=Y;if(Q==="lily"){if(!K)return;D=this.water+0.02,G=m0[U.leaf],W=Math.max(W,H?0.9:0.35)}else if(Q==="reed"){if(this.water===null||F>this.water+0.7||F<this.water-1.1)return}else if(K&&H<2&&Q!=="rock"&&Q!=="log"&&Q!=="column")return;if(Q==="flower"||Q==="tulip")G=m0[U.bloom];if(Q==="fern"||Q==="bush"||Q==="reed")G=m0[U.leaf];if(Q==="skull"||Q==="ribs")G=m0.bone;if(Q==="lantern")G=m0.gold;this.add({sp:Q,x:$,y:D,z:Z,s:W,yaw:X,row:G,seed:J.next(),size:H,bounce:Q==="bounce"});let O=Math.cos(X),N=Math.sin(X),M=(E,V,L,C=0)=>this.ghost($+O*E+N*V,Z-N*E+O*V,L,D+C);if(Q==="log")for(let E=-2;E<=2;E++)M(E*W*0.55,0,W*0.42,W*0.18);if(Q==="arch")M(-W*1.05,0,W*0.3,W*1.5),M(W*1.05,0,W*0.3,W*1.5);if(Q==="ribs"&&H===2)for(let E=-2;E<=2;E++)M(E*W*0.42,W*0.8,W*0.1,W),M(E*W*0.42,-W*0.8,W*0.1,W)}genPlaces(J){let Q=this.places,$={id:"home",k:"home",land:"hollow",n:0,name:"The Red House",note:"One door. One chair. No visitors.",x:0,y:0.5,z:-13,r:16};Q.push($);let Z=(W,H,Y,X=0)=>{let U=0,F=0,K=-1e9;for(let D=0,G=0;D<900&&G<26;D++){let O=J.range(0,a),N=Math.sqrt(J.next())*(a9-H-24),M=Math.cos(O)*N,E=Math.sin(O)*N;if(this.landIdx(M,E)!==W||this.landIdx(M+H,E)!==W||this.landIdx(M-H,E)!==W)continue;let V=1e9;for(let C of Q)V=Math.min(V,Math.hypot(C.x-M,C.z-E)-C.r-H);let L=Math.min(V,Y)-Math.abs(N-X)*(X?0.35:0)-Math.max(0,h6+1-this.terrain(M,E))*6;if(G++,L>K)K=L,U=M,F=E}return[U,F]};e8.forEach((W,H)=>{let Y=m6[W],X=(U,F,K,D,G,O,N=0,M)=>{let[E,V]=Z(H,G,O,N),L=Math.max(this.terrain(E,V),h6+0.9);this.level(E,V,G,L),Q.push({id:`${W}:${M??U+F}`,k:U,land:W,n:F,mark:M,name:K,note:D,x:E,y:L,z:V,r:G})};X("lair",0,Y.lair,fY[W],34,150,H?560:170),Y.look.forEach(([U,F],K)=>X("look",K,U,F,12,190)),Y.camp.forEach(([U],F)=>X("camp",F,U,"Uninvited. All of them.",15,120)),SY.forEach((U,F)=>X("mark",F,...Y.mark[F],13,90,0,U))})}genTrails(J){let Q=this.places,$=new Set;for(let Z of Q)for(let W of[...Q].filter((H)=>H!==Z).sort((H,Y)=>(H.x-Z.x)**2+(H.z-Z.z)**2-(Y.x-Z.x)**2-(Y.z-Z.z)**2).slice(0,Z.k==="home"?5:2)){let H=Z.id<W.id?Z.id+W.id:W.id+Z.id;if($.has(H))continue;$.add(H);let Y=Math.hypot(W.x-Z.x,W.z-Z.z),X=(W.x-Z.x)/Y,U=(W.z-Z.z)/Y,F=Math.min(26,Y*0.12)*(J.chance(0.5)?1:-1),K=J.range(4,9);for(let D=Z.r*0.6;D<Y-W.r*0.6;D+=1.5){let G=Math.sin(D/Y*Math.PI),O=F*G+Math.sin(D/17)*K*G,N=Z.x+X*D-U*O,M=Z.z+U*D+X*O;for(let E=-1;E<=1;E++)for(let V=-1;V<=1;V++){let L=Math.floor((N+H0)/4)+V,C=Math.floor((M+H0)/4)+E;if(L>=0&&C>=0&&L<d0&&C<d0)this.path[C*d0+L]=Math.max(this.path[C*d0+L],V||E?0.6:1)}if(Math.floor(D/1.5)%2===0){let E=Math.floor(D/3)%2?2.7:-2.7;this.dots.push([N-U*E,M+X*E])}}}}trail(J,Q){let $=(J+H0)/4-0.5,Z=(Q+H0)/4-0.5,W=Math.floor($),H=Math.floor(Z);if(W<0||H<0||W>=d0-1||H>=d0-1)return 0;let Y=this.path,X=H*d0+W,U=$-W,F=Z-H;return(Y[X]*(1-U)+Y[X+1]*U)*(1-F)+(Y[X+d0]*(1-U)+Y[X+d0+1]*U)*F}onPath(J,Q){let $=Math.floor((J+H0)/4),Z=Math.floor((Q+H0)/4);return $<0||Z<0||$>=d0||Z>=d0?0:this.path[Z*d0+$]}build(J){this.put(J,"hut",0,-13,4.6,2,m0.amanita,0),this.level(0,-13,5,0.5),this.put(J,"lantern",4.4,-8.5,1.4,1,0),this.put(J,"lantern",-4.4,-8.5,1.4,1,0),this.tufts.push({x:0,z:-13,r:9});{let Q=new l9(this.seed+5),$=m0.glow;for(let[Z,W,H]of[[-15,-19,1],[16,-23,1.25],[-22,-2,0.8],[22,-4,0.7]]){for(let[Y,X,U,F,K]of[["broad",0,0,6.4,2],["broad",3.6,2.6,3.4,2],["dome",-2.9,3.1,1.9,1],["button",1.2,4.2,1.1,1],["bell",-4.6,0.8,0.9,1]])this.put(Q,Y,Z+X*H*Math.sign(-Z),W+U*H,F*H,K,$);for(let Y=0;Y<22;Y++){let X=Q.range(0,a),U=(2+4.4*Math.sqrt(Q.next()))*H;this.put(Q,"button",Z+Math.cos(X)*U,W+1.5+Math.sin(X)*U,Q.range(0.1,0.34),0,$)}this.tufts.push({x:Z,z:W+1.5,r:6.5*H})}}for(let Q of this.places){let{x:$,z:Z}=Q,W=z8[Q.land].world,H=m0[W.main],Y=m0[W.accent],X=Q.mark,U=(F,K,D,G=0)=>{for(let O=0;O<F;O++){let N=G+O/F*a;D($+Math.cos(N)*K,Z+Math.sin(N)*K,N,O)}};if(Q.k==="look"){let F=Q.land==="fen"||Q.land==="heart";this.put(J,F?"flat":Q.land==="under"?"dome":"broad",$,Z,F?13:Q.land==="under"?18:16.5,2,H,0),Q.top=this.props[this.props.length-1],U(5,9,(K,D,G,O)=>this.put(J,O%2?"dome":"broad",K,D,1.1+O*0.45,1,H)),U(26,10.5,(K,D)=>this.put(J,"button",K,D,J.range(0.14,0.4),0,H)),this.tufts.push({x:$,z:Z,r:15})}if(Q.k==="camp")U(4,10.5,(F,K,D,G)=>this.put(J,"gnomehouse",F,K,J.range(1.6,2.1),1,G%2?Y:H,-D-Math.PI/2),0.5),U(4,8.6,(F,K)=>this.put(J,"lantern",F,K,1.2,1,0),1.3),U(2,4.4,(F,K,D)=>this.put(J,"log",F,K,1.1,1,H,-D),0.9),U(3,13.5,(F,K)=>this.put(J,"stump",F,K,1.3,1,H),0.2);if(Q.k==="lair")U(16,33,(F,K,D,G)=>this.put(J,G%4===0?"arch":"column",F,K,G%4===0?3.4:2.7,2,H,-D+Math.PI/2)),U(11,43,(F,K)=>this.put(J,J.pick(["broad","bell","flat"]),F,K,J.range(7,11),2,H)),U(8,29.5,(F,K)=>this.put(J,"lantern",F,K,1.5,1,0),0.2),U(60,31.5,(F,K)=>this.put(J,J.pick(["button","bell"]),F,K,J.range(0.15,0.6),0,H));if(X==="twins")this.put(J,"broad",$-6,Z,9,2,H,0),this.put(J,"broad",$+6,Z+1,7.4,2,Y,2),U(6,11,(F,K)=>this.put(J,"bounce",F,K,1.8,1,m0.pink)),this.tufts.push({x:$,z:Z,r:12});if(X==="circle")U(10,11,(F,K,D,G)=>this.put(J,G%3?"column":"arch",F,K,G%3?2.2:1.9,2,H,-D+Math.PI/2)),this.put(J,"crystal",$,Z,1.6,1,H);if(X==="ribs"){this.put(J,"ribs",$,Z,7,2,0),this.put(J,"skull",$+13,Z+2,3.4,1,0,1.4);for(let F=0;F<14;F++)this.put(J,"coral",$+J.range(-8,8),Z+J.range(-4,4),J.range(0.3,0.8),0,H)}if(X==="biglog"){this.put(J,"log",$,Z,7.5,2,H),this.put(J,"stump",$-15,Z+4,6,1,H);for(let F=0;F<18;F++)this.put(J,J.pick(["button","dome","fern"]),$+J.range(-11,11),Z+J.range(4,7)*(F&1?1:-1),J.range(0.4,1.3),1,H);this.tufts.push({x:$,z:Z,r:13})}if(X==="spire"){this.put(J,"spire",$,Z,5.5,2,Y);for(let F=0;F<16;F++){let K=J.range(0,a),D=J.range(5,13);this.put(J,"crystal",$+Math.cos(K)*D,Z+Math.sin(K)*D,J.range(0.5,1.7),1,Y)}}if(X==="village")U(7,9,(F,K,D,G)=>{if(this.put(J,"gnomehouse",F,K,J.range(1.5,2.1),1,G%2?Y:H,-D-Math.PI/2),G&1)this.put(J,"lantern",$+Math.cos(D+0.4)*6.5,Z+Math.sin(D+0.4)*6.5,1.1,1,0)});if(X==="gate"){this.put(J,"arch",$,Z,5,2,H,0);for(let F of[-1,1])this.put(J,"column",$+F*9,Z+4,2.6,2,H),this.put(J,"lantern",$+F*3,Z+4,1.8,1,0)}if(X==="garden"){for(let F=0;F<130;F++){let K=F*2.4,D=Math.sqrt(F)*1.1;this.put(J,F%3?"tulip":"flower",$+Math.cos(K)*D,Z+Math.sin(K)*D,J.range(0.7,1.2),0,H)}this.tufts.push({x:$,z:Z,r:14})}}for(let[Q,$]of this.dots)if(J.chance(0.8))this.put(J,J.chance(0.3)?"bell":"button",Q,$,J.range(0.1,0.24),0,m0[this.bw(Q,$).main])}genProps(J){let Q=this.bw(0,0),$=(F)=>{let K=J.weighted(F,(D)=>D[1])[0];return Q.swap?.[K]??K},Z=(F,K,D=a9+4)=>{for(let G=-D;G<D;G+=F)for(let O=-D;O<D;O+=F){let N=O+J.range(0.1,0.9)*F,M=G+J.range(0.1,0.9)*F,E=Math.hypot(N,M);if(E<D)Q=this.bw(N,M),K(N,M,E)}},W=()=>m0[J.chance(0.88)?Q.main:Q.accent],H=(F,K,D)=>this.places.some((G)=>Math.abs(G.x-F)<G.r+D&&Math.hypot(G.x-F,G.z-K)<G.r+D),Y=(F,K,D,G,O,N,M)=>{for(let E=0;E<O;E++){let V=M??$(F.tiny),L=J.range(0,a),C=G*(0.25+0.75*Math.sqrt(J.next())),I=gJ.has(V);this.put(J,V,K+Math.cos(L)*C,D+Math.sin(L)*C,I?J.range(0.08,0.26)*(J.chance(0.14)?1.9:1):V==="crystal"?J.range(0.15,0.5):J.range(0.45,1),0,N)}};Z(17.5,(F,K,D)=>{if(D<19||H(F,K,7)||this.onPath(F,K)||this.onPath(F+4,K+4)||this.onPath(F-4,K-4)||Z8(F/44,K/44,this.seed+61)>0.66)return;let G=z7[this.regionAt(F,K).r];if(!J.chance(0.86))return;let O=W(),N=G.heroes>1?1+J.int(G.heroes):1,M=0;for(let C=0;C<N;C++){let I=$(G.hero),A=J.range(...G.scale)*(J.chance(0.09)?1.5:1)*(C?0.8:1),z=J.range(0,a),v=C?J.range(3.4,5.5):0,P=F+Math.cos(z)*v,S=K+Math.sin(z)*v;if(this.slope(P,S)>0.8&&I!=="rock")continue;this.put(J,I,P,S,A,2,O),M=Math.max(M,A)}let E=2+J.int(3),V=J.range(0,a),L=2.4+M*0.42;for(let C=0;C<E;C++){let I=(M||4)*[0.46,0.3,0.2,0.15][C]*J.range(0.85,1.15),A=V+C*2.1+J.range(-0.4,0.4),z=L*J.range(0.6,0.95),v=F+Math.cos(A)*z,P=K+Math.sin(A)*z,S=$(G.mate);if(C===3&&!gJ.has(S))S=Q.swap?.button??"button";if(!this.blocked(v,P,I*0.34))this.put(J,S,v,P,S==="flower"||S==="tulip"?Math.min(I,1.5):S==="lantern"?1.3:I,1,O)}Y(G,F,K,L+0.6,12+J.int(9),O),this.tufts.push({x:F,z:K,r:L+1.8})});for(let F=0;F<520;F++){let K=F/520*a+J.range(-0.004,0.004),D=J.range(a9+3,a9+26);Q=this.bw(Math.cos(K)*D,Math.sin(K)*D),this.put(J,J.chance(0.7)?J.pick(["broad","bell","flat","dome"]):J.pick(["pine","tree"]),Math.cos(K)*D,Math.sin(K)*D,J.range(6,12),2,m0[Q.main])}Z(38,(F,K,D)=>{if(D>12&&D<a9-8&&this.slope(F,K)<0.45&&!this.blocked(F,K,1.4))this.put(J,"bounce",F,K,J.range(1.4,2),1,m0.pink)}),Z(10,(F,K,D)=>{if(D<8||H(F,K,2)||this.onPath(F,K))return;let G=z7[this.regionAt(F,K).r];if(!J.chance(G.drift))return;let O=J.range(1.4,3.2);if(J.chance(0.08)){let M=W();for(let E=0;E<11;E++)this.put(J,Q.swap?.button??"button",F+Math.cos(E/11*a)*O,K+Math.sin(E/11*a)*O,J.range(0.16,0.34),0,M)}else Y(G,F,K,O,5+J.int(9),m0[Q.main],$(G.tiny));this.tufts.push({x:F,z:K,r:O+0.9})});let X=Math.ceil(l0/6),U=new Uint8Array(X*X);for(let F of this.props)if(F.size&&F.sp!=="bounce"&&gJ.has(F.sp)){let K=(F.x+H0)/6|0,D=(F.z+H0)/6|0;for(let G=-2;G<=2;G++)for(let O=-2;O<=2;O++)if(K+O>=0&&K+O<X&&D+G>=0&&D+G<X)U[(D+G)*X+K+O]=1}Z(15,(F,K,D)=>{if(D<24||D>a9-6||U[((K+H0)/6|0)*X+((F+H0)/6|0)]||H(F,K,4)||this.onPath(F,K)||this.slope(F,K)>0.6||this.blocked(F,K,2))return;let G=z7[this.regionAt(F,K).r],O=W(),N=J.range(1.5,2.6),M=J.range(0,a),E=()=>{let V=$(G.mate);return gJ.has(V)?V:Q.swap?.dome??"dome"};this.put(J,E(),F,K,N,1,O);for(let V=0;V<2+J.int(2);V++){let L=M+V*2.3,C=N*0.55+0.5+V*0.25;this.put(J,E(),F+Math.cos(L)*C,K+Math.sin(L)*C,N*[0.52,0.34,0.24][V],1,O)}Y(G,F,K,N*0.8+0.8,7+J.int(6),O),this.tufts.push({x:F,z:K,r:N*0.8+1.8})})}genTitle(J){for(let Z=0;Z<D9;Z++)for(let W=0;W<D9;W++){let H=W*f9-H0,Y=Z*f9-H0;this.h[Z*D9+W]=-0.35*g0(4,12,Math.hypot(H,Y*1.5))-0.5*g0(8,40,Math.hypot(H,Y))}let Q=m0.glow,$=(Z,W,H,Y,X,U=0,F=Q)=>this.add({sp:Z,x:W,y:this.terrain(W,H)-0.05,z:H,s:Y,yaw:U,row:F,seed:J.next(),size:X});$("broad",0.35,-0.4,2.85,2,0.15),$("broad",1.75,0.55,1.45,2,2.2),$("dome",-0.65,0.7,0.86,1,1),$("button",-2.05,0.9,0.45,1),$("button",2.95,0.5,0.5,1);for(let Z=0;Z<120;Z++){let W=J.range(-4.6,4.6),H=J.range(-1.6,2);if(J.next()>Math.abs(W)/5)$(J.pick(["bell","button","dome"]),W,H,J.range(0.05,0.13),0,J.range(0,6))}for(let Z=0;Z<90;Z++){let W=J.range(0,a),H=J.range(24,85),Y=Math.sin(W)*H;if(Y<6)$(J.pick(["broad","bell","flat","dome","tree","pine"]),Math.cos(W)*H,Y,J.range(3,7),2,W)}}bake(){let J=new Float32Array(l0*l0*3),Q=new Float32Array(l0*l0);for(let Z of this.props){if(Z.ghost)continue;let W=C0[Z.sp].glow;if(Z.size===0&&Z.s<0.3)continue;let H=W*(Z.row===m0.bone?0.15:1),Y=aJ(Object.values(c0)[Z.row][4]),X=Z.size===0?1.7:Z.s*1.5+2,U=Z.size===2?0.75:0.5,F=Math.floor(Z.x-X+H0),K=Math.floor(Z.z-X+H0);for(let D=K;D<=K+2*X+1;D++)for(let G=F;G<=F+2*X+1;G++){if(G<0||D<0||G>=l0||D>=l0)continue;let O=Math.hypot(G+0.5-H0-Z.x,D+0.5-H0-Z.z)/X;if(O>=1)continue;let N=(1-O)**2*U,M=D*l0+G,E=N*H;J[M*3]+=Y[0]*E,J[M*3+1]+=Y[1]*E,J[M*3+2]+=Y[2]*E}}let $=e8.map((Z)=>aJ(c0[z8[Z].world.main][4]));for(let Z of this.tufts)for(let W=Math.max(0,Math.floor(Z.z-Z.r+H0));W<=Math.min(l0-1,Z.z+Z.r+H0);W++)for(let H=Math.max(0,Math.floor(Z.x-Z.r+H0));H<=Math.min(l0-1,Z.x+Z.r+H0);H++){let Y=W*l0+H;Q[Y]=Math.max(Q[Y],1.15*g0(Z.r,Z.r*0.45,Math.hypot(H+0.5-H0-Z.x,W+0.5-H0-Z.z)))}for(let Z=0;Z<l0*l0;Z++){let W=Z%l0+0.5-H0,H=(Z/l0|0)+0.5-H0,Y=Math.hypot(W,H)>a9+26,X=0;if(this.title)X=g0(4.8,2.5,Math.hypot(W,H*1.6))*1.2;else if(!Y&&!(this.water!==null&&this.terrain(W,H)<this.water+0.15)){let U=this.param(2,W,H),F=Z8(W/13,H/13,this.seed+7),K=this.trail(W,H);if(X=(Q[Z]+(F>0.6?g0(0.6,0.82,F)*U:0))*(1-K),X>0)X*=g0(1.1,0.6,this.slope(W,H));if(K>0){let D=$[this.landIdx(W,H)];for(let G=0;G<3;G++)J[Z*3+G]+=D[G]*K*0.16}}for(let U=0;U<3;U++)this.surf[Z*4+U]=J9(J[Z*3+U])*255;this.surf[Z*4+3]=J9(X)*255}}spot(J,Q=16,$=a9-12,Z=1.6){let W=0,H=0;for(let Y=0;Y<80;Y++){let X=J.range(0,a),U=B9(Q,$,Math.sqrt(J.next()));W=Math.cos(X)*U,H=Math.sin(X)*U;let F=this.terrain(W,H);if(this.slope(W,H)>0.4||this.water!==null&&F<this.water+0.3)continue;if(this.near(W,H).every((K)=>Math.hypot(K.x-W,K.z-H)>this.girth(K,2.2)+Z))break}return{x:W,y:this.terrain(W,H),z:H}}}var fY={hollow:"The Baron owns it on paper.",fen:"Court is in session. It is always in session.",under:"They rehearse at night. It is always night.",reach:"Bring a jumper. She will eat it.",heart:"Something is soaking in the sink."};var mJ={BODY:0,FOOT_L:1,FOOT_R:2,ARM_L:3,ARM_R:4,CAP:5,SWAY:6,WING_L:7,WING_R:8};var xF={...y8,enoki:(J)=>Math.sqrt(1-J*J),witch:(J)=>0.62*(1-J)**2.6+0.38*(1-J**2)**0.6,trumpet:(J)=>0.25+0.75*J**1.6};var pF=m0.face;var $0={SKIN:0,CAP:1,GILL:2,STEM:3,FUR:4,CHITIN:5,CLOTH:6,WOOD:7,ROCK:8,LEAF:9,METAL:10,EYE:11,GLOW:12,BONE:13,CRYSTAL:14,MOSS:15},z0={CAP:0,RIM:1,GILL:2,STEM:3,STEM_LOW:4,SKIN:5,ACCENT:6,GLOW:7},X$=255;var{abs:vY,cos:S7,floor:A8,hypot:o8,max:t9,min:g8,sin:uJ,sqrt:U$,PI:bY}=Math,n=bY*2,S0=(J,Q=0,$=1)=>J<Q?Q:J>$?$:J,X0=(J,Q,$)=>J+(Q-J)*$,U0=(J,Q,$)=>{let Z=S0(($-J)/(Q-J));return Z*Z*(3-2*Z)},e=(J)=>{let Q=uJ(J*127.1+11.7)*43758.5453;return Q-A8(Q)},e9=(J,Q,$)=>{let Z=Math.imul(J,374761393)^Math.imul(Q,668265263)^Math.imul($,1274126177);return Z=Math.imul(Z^Z>>>13,1274126177),((Z^Z>>>16)>>>0)/2147483648-1};function G0(J,Q,$){let Z=A8(J),W=A8(Q),H=A8($),Y=J-Z,X=Q-W,U=$-H,F=Y*Y*Y*(Y*(Y*6-15)+10),K=X*X*X*(X*(X*6-15)+10),D=U*U*U*(U*(U*6-15)+10),G=X0(X0(e9(Z,W,H),e9(Z+1,W,H),F),X0(e9(Z,W+1,H),e9(Z+1,W+1,H),F),K),O=X0(X0(e9(Z,W,H+1),e9(Z+1,W,H+1),F),X0(e9(Z,W+1,H+1),e9(Z+1,W+1,H+1),F),K);return X0(G,O,D)}var n0=(J,Q,$,Z=4)=>{let W=0.5,H=0;for(let Y=0;Y<Z;Y++)H+=W*G0(J,Q,$),J=J*2.03+7.1,Q=Q*2.03+3.3,$=$*2.03+5.7,W*=0.5;return H};function K$(J,Q,$,Z=0.8){let W=A8(J),H=A8(Q),Y=A8($),X=9,U=9;for(let F=-1;F<2;F++)for(let K=-1;K<2;K++)for(let D=-1;D<2;D++){let G=W+F,O=H+K,N=Y+D,M=(G+0.5+e9(G,O,N)*0.5*Z-J)**2+(O+0.5+e9(G+57,O,N)*0.5*Z-Q)**2+(N+0.5+e9(G,O+91,N)*0.5*Z-$)**2;if(M<X)U=X,X=M;else if(M<U)U=M}return U$(U)-U$(X)}function dJ(J,Q=6){let $=[];for(let Z=0;Z<J.length-1;Z++){let W=J[t9(0,Z-1)],H=J[Z],Y=J[Z+1],X=J[g8(J.length-1,Z+2)];for(let U=0;U<Q;U++){let F=U/Q,K=F*F,D=K*F;$.push([0,1,2].map((G)=>0.5*(2*H[G]+(Y[G]-W[G])*F+(2*W[G]-5*H[G]+4*Y[G]-X[G])*K+(3*H[G]-W[G]-3*Y[G]+X[G])*D)))}}return $.push([...J[J.length-1]]),$}class D${pos=[];nor=[];col=[];mat=[];bone=[];q=[];idx=[];get n(){return this.pos.length/3}vert(J,Q,$,Z,W,H,Y,X=1,U=1,F){this.pos.push(J,Q,$),this.nor.push(Z,W,H);let[K,D,G]=F??hY(Y.col??"#808080"),O=Y.tint?.(J,Q,$,Z,W,H);if(O!==void 0)if(typeof O==="number")K*=O,D*=O,G*=O;else K*=O[0],D*=O[1],G*=O[2];if(this.col.push(S0(K)*255,S0(D)*255,S0(G)*255,Y.slot??X$),this.mat.push(Y.mat,S0(Y.rough??0.7)*255,S0(Y.glow??0)*255,S0(X)*255),this.bone.push(Y.bone??0,Y.bone?U*255:0,S0((Y.fur??0)*4)*255,0),Y.cap){let N=Y.cap;this.q.push((J-N.at[0])/N.r,(Q-N.at[1])/N.dome,($-N.at[2])/N.r)}else this.q.push(J,Q,$)}}var F$=new Map,hY=(J)=>{let Q=F$.get(J);if(!Q){let $=parseInt(J.slice(1),16);F$.set(J,Q=[($>>16)/255,($>>8&255)/255,($&255)/255])}return[Q[0],Q[1],Q[2]]};function G$(...J){let Q=new v8,$=J.reduce((O,N)=>O+N.n,0),Z=J.reduce((O,N)=>O+N.idx.length,0),W=new Float32Array($*3),H=new Float32Array($*3),Y=new Float32Array($*3),X=new Uint8Array($*4),U=new Uint8Array($*4),F=new Uint8Array($*4),K=$>65535?new Uint32Array(Z):new Uint16Array(Z),D=0,G=0;for(let O of J){W.set(O.pos,D*3),H.set(O.nor,D*3),Y.set(O.q,D*3),X.set(O.col.map(Math.round),D*4),U.set(O.mat.map(Math.round),D*4),F.set(O.bone.map(Math.round),D*4);for(let N of O.idx)K[G++]=N+D;D+=O.n}return Q.setAttribute("position",new Q9(W,3)),Q.setAttribute("normal",new Q9(H,3)),Q.setAttribute("aQ",new Q9(Y,3)),Q.setAttribute("aCol",new Q9(X,4,!0)),Q.setAttribute("aMat",new Q9(U,4,!0)),Q.setAttribute("aBone",new Q9(F,4,!0)),Q.setIndex(new Q9(K,1)),Q}function O$(J){let Q=new v8,$=[];return Q.userData.lod=(Z)=>$[Z]??=J([1,0.5,0.25,0.09,0.17][Z],Math.min(Z,2)),Q.userData.put=(Z,W)=>void($[Z]??=W),Q}class y6 extends D${sheet(J,Q,$,Z,W={}){Q=t9(1,Math.round(Q)),$=t9(1,Math.round($));let H=this.n,Y=0.001,X=W.flip?-1:1;for(let U=0;U<=$;U++)for(let F=0;F<=Q;F++){let K=F/Q,D=U/$,G=J(K,D),O=J(W.closed?K-Y:t9(0,K-Y),D),N=J(W.closed?K+Y:g8(1,K+Y),D),M=J(K,t9(0,D-Y)),E=J(K,g8(1,D+Y)),[V,L,C]=[N[0]-O[0],N[1]-O[1],N[2]-O[2]],[I,A,z]=[E[0]-M[0],E[1]-M[1],E[2]-M[2]];if(o8(V,L,C)<0.000000001){let w=D<0.5?D+4*Y:D-4*Y,x=J(K-Y,w),s=J(K+Y,w);V=s[0]-x[0],L=s[1]-x[1],C=s[2]-x[2]}let v=L*z-C*A,P=C*I-V*z,S=V*A-L*I,p=(o8(v,P,S)||1)*X;v/=p,P/=p,S/=p,this.vert(G[0],G[1],G[2],v,P,S,Z,W.ao?.(K,D)??1,W.weight?.(K,D)??1)}for(let U=0;U<$;U++)for(let F=0;F<Q;F++){let K=H+U*(Q+1)+F,D=K+Q+1;if(W.flip)this.idx.push(K,D,K+1,K+1,D,D+1);else this.idx.push(K,K+1,D,K+1,D+1,D)}return this}skin(J,Q,$,Z,W={}){Q=t9(3,Math.round(Q)),$=t9(1,Math.round($));let H=this.n,Y=Q+1,X=new Float32Array(Y*($+1)*3),U=W.flip?-1:1,F=[0,0,0,0,0,0];for(let D=0;D<=$;D++)for(let G=0;G<=Q;G++)X.set(J(G/Q,D/$),(D*Y+G)*3);let K=(D,G)=>(g8($,t9(0,G))*Y+(W.closed?(D+Q)%Q:g8(Q,t9(0,D))))*3;for(let D=0;D<=$;D++)for(let G=0;G<=Q;G++){let O=K(G-1,D),N=K(G+1,D),M=K(G,D-1),E=K(G,D+1),V=(D*Y+G)*3,L=G/Q,C=D/$;if(o8(X[N]-X[O],X[N+1]-X[O+1],X[N+2]-X[O+2])<0.000001){let P=D?D-1:1;O=K(G-1,P),N=K(G+1,P)}for(let P=0;P<3;P++)F[P]=X[N+P]-X[O+P],F[P+3]=X[E+P]-X[M+P];let I=F[1]*F[5]-F[2]*F[4],A=F[0]*F[4]-F[1]*F[3],z=F[2]*F[3]-F[0]*F[5];if(o8(I,z,A)<0.000000000001)z=U;let v=o8(I,z,A)*U;if(this.vert(X[V],X[V+1],X[V+2],I/v,z/v,A/v,Z,W.ao?.(L,C)??1),W.q){let P=W.q(L,C),S=this.q.length;this.q[S-3]=P[0],this.q[S-2]=P[1],this.q[S-1]=P[2],this.bone[this.bone.length-2]=S0(P[3])*255}}for(let D=0;D<$;D++)for(let G=0;G<Q;G++){let O=H+D*Y+G,N=O+Y;if(W.flip)this.idx.push(O,N,O+1,O+1,N,N+1);else this.idx.push(O,O+1,N,O+1,N+1,N)}return this}tip(J,Q,$,Z){let W=S7($),H=uJ($),Y=S7(Z),X=uJ(Z),U=(F,K,D)=>{let G=F[K]-D[0],O=F[K+1]-D[1],N=F[K+2]-D[2],M=G*W+N*H,E=M*Y+O*X-M;F[K]=D[0]+G+W*E,F[K+1]=D[1]+O*Y-M*X,F[K+2]=D[2]+N+H*E};for(let F=J*3;F<this.pos.length;F+=3)U(this.pos,F,Q),U(this.nor,F,[0,0,0]);return this}tube(J,Q,$,Z,W={}){let H=J.length>2&&(W.smooth??4)>1?dJ(J,Math.round(W.smooth??4)):J,Y=H.length,X=this.n;$=t9(3,Math.round($));let U=(K)=>typeof Q==="function"?Q(K):Q.length===1?Q[0]:(()=>{let D=K*(Q.length-1),G=g8(Q.length-2,A8(D));return X0(Q[G],Q[G+1],D-G)})(),F=[1,0,0];for(let K=0;K<Y;K++){let D=H[t9(0,K-1)],G=H[g8(Y-1,K+1)],O=[G[0]-D[0],G[1]-D[1],G[2]-D[2]],N=o8(...O)||1;if(O=[O[0]/N,O[1]/N,O[2]/N],!K&&vY(O[0])>0.9)F=[0,0,1];let M=F[0]*O[0]+F[1]*O[1]+F[2]*O[2],E=[F[0]-O[0]*M,F[1]-O[1]*M,F[2]-O[2]*M],V=o8(...E)||1;E=[E[0]/V,E[1]/V,E[2]/V],F=E;let L=[O[1]*E[2]-O[2]*E[1],O[2]*E[0]-O[0]*E[2],O[0]*E[1]-O[1]*E[0]],C=K/(Y-1),I=U(C);for(let A=0;A<=$;A++){let z=A/$*n,v=S7(z),P=uJ(z),S=E[0]*v+L[0]*P,p=E[1]*v+L[1]*P,w=E[2]*v+L[2]*P;this.vert(H[K][0]+S*I,H[K][1]+p*I,H[K][2]+w*I,S,p,w,Z,W.ao?.(C)??1,W.weight?.(C)??1)}}for(let K=0;K<Y-1;K++)for(let D=0;D<$;D++){let G=X+K*($+1)+D,O=G+$+1;this.idx.push(G,G+1,O,G+1,O+1,O)}return this}lathe(J,Q,$,Z,W={}){let H=dJ(Q.map(([U,F])=>[U,F,0]),8),Y=H.length-1,X=(U,F)=>{let K=S0(F)*Y,D=g8(Y-1,A8(K)),G=X0(H[D][0],H[D+1][0],K-D),O=X0(H[D][1],H[D+1][1],K-D),N=U*n,M=[uJ(N)*G,O,S7(N)*G];if(W.warp)M=W.warp(M,N,F);return[M[0]+J[0],M[1]+J[1],M[2]+J[2]]};return this.sheet(X,$,W.rows??Q.length*3,Z,{flip:!W.flip,closed:!0,ao:W.ao})}}function N$(J,Q,$=16){if(!J||J.name==="tight"||J.array.length>300000)return;J.name="tight";let Z=J.array,W=Z.length,H=Z.slice(),Y=new Uint32Array(Q),X=new Uint32Array(Q+1),U=new Uint32Array(W),F=new Uint8Array(W/3),K=new Int32Array(Q),D=[];for(let E of H)Y[E]++;for(let E=0;E<Q;E++)X[E+1]=X[E]+Y[E];let G=X.slice();for(let E=0;E<W;E++)U[G[H[E]]++]=Math.floor(E/3);let O=$+1,N=0,M=0;for(let E=0;E>=0;){let V=[];for(let I=X[E];I<X[E+1];I++){let A=U[I];if(F[A])continue;F[A]=1;for(let z=0;z<3;z++){let v=H[A*3+z];if(Z[M++]=v,D.push(v),V.push(v),Y[v]--,O-K[v]>$)K[v]=O++}}let L=-1,C=-1;for(let I of V)if(Y[I]){let A=O-K[I],z=A+2*Y[I]<=$?A:0;if(z>C)C=z,L=I}while(L<0&&D.length){let I=D.pop();if(Y[I])L=I}while(L<0&&N<Q){if(Y[N])L=N;N++}E=L}}var{sin:T,cos:y,abs:x0,max:Z0,min:p0,exp:A9,sqrt:L9,PI:h0}=Math,q$={...y8,enoki:(J)=>L9(Z0(0,1-J*J))},lJ=(J,Q)=>(J-Q+h0*5)%n-h0,E$=27;function E9(J,Q){let{r:$,dome:Z,y:W,rings:H,gill:Y=0.22,stem:X=0.14,lobes:U=0.05,splits:F=0,seed:K=1,droop:D=0.02,age:G=0.5,bites:O=0,meat:N=0.5,blades:M=0,down:E=0,hollow:V=0.5}=Q,[L,,C]=Q.at??[0,0,0],I=q$[Q.shape],A=Q.seg>60&&Q.seg<150?Q.seg*2:Q.seg,z=$===1,v=A>150,P=$*X0(0.055,0.02,G),S=(b)=>e(K*7.3+b),p=(b,j,c)=>G0(y(b)*j+K*1.7,T(b)*j+c*5.3,K*2.9+c),w=[],x=(b,j,c)=>{if(!v)return p(b,j,c);let J0=w[c]??=Float32Array.from({length:1025},(X9,u9)=>p(u9/1024*n,j,c)),E0=(b/n%1+1)%1*1024,y0=E0|0;return J0[y0]+(J0[y0+1]-J0[y0])*(E0-y0)},s=Array.from({length:F},(b,j)=>[S(j)*n,j%4?0.02+0.06*S(j+20):0.08+0.15*S(j+20),0.012+0.035*S(j+40)**2]),t=Array.from({length:O},(b,j)=>{let c=0.05+0.12*S(j+70);return[S(j+60)*n,c/Math.hypot(1,Z*(I(1-c)-I(1))/$/c),0.05+0.13*S(j+80)]}),q0=(b,j)=>{let c=0;for(let[J0]of s){let E0=lJ(b,J0);if(x0(E0)<0.3)c+=A9(-((E0/0.13)**2))*(0.05*G0(j*6,J0*9,K)+0.016*G0(j*21,J0*9,K+3))}return c},N0=(b)=>{let j=0;for(let[c,J0,E0]of s){let y0=x0(lJ(b,c))/E0;if(y0<1.5)j=Z0(j,J0*(1-y0/1.5)**1.7)}for(let[c,J0,E0]of t){let y0=x0(lJ(b,c))/E0;if(y0<1)j=Z0(j,J0*(1-y0*y0)**0.72*(0.9+0.75*G0(b*11,c*5,K)+0.22*G0(b*37,c,K)))}return j},$9=720,A0=[0];if(v)for(let b=0;b<720;b++){let j=(b+0.5)/720*n,c=1;for(let[J0,,E0]of[...s,...t])c+=3.5*A9(-((lJ(j,J0)/E0/1.3)**2));A0.push(A0[b]+c)}let s0=(b)=>{if(!v)return b*n;let j=b*A0[720],c=0,J0=720;while(J0-c>1){let E0=c+J0>>1;if(A0[E0]<=j)c=E0;else J0=E0}return(c+(j-A0[c])/(A0[J0]-A0[c]))/720*n},H9=Array.from({length:z?9:3},(b,j)=>[S(j+90)*n,0.2+0.72*L9(S(j+100)),0.06+0.13*S(j+110),(0.012+0.02*S(j+120))*(j%4?1:-1)]),L0=Array.from({length:z?f7(G*9):0},(b,j)=>[S(j+130)*n,0.25+0.68*L9(S(j+140)),0.03+0.07*S(j+150)**2]),k0=(b,j,c,J0)=>L9(Z0(0,j*j+J0*J0-2*j*J0*y(b-c))),Y9=(b,j)=>{let c=0;for(let[J0,E0,y0]of L0){let X9=k0(b,j,J0,E0)/y0;if(X9<1.7)c=Z0(c,U0(1.05,0.85,X9+0.55*G0(T(b)*j*17,y(b)*j*17,J0)))}return c},t0=(b,j,c=0)=>{let J0=p0(1,j),E0=z?w7(Q.shape,b)*j*j:(0.9*x(b,0.8,4)+0.45*x(b,2.1,5))*U*2.4*$*j**3,y0=X0(1,1+U*(1.7*x(b,1.1,1)+1.1*x(b,2.6,2)+0.5*x(b,6.5,3)),j*j)*j*$*(1-c),X9=n0(y(b)*j*1.7+K,T(b)*j*1.7,K*3,3)*(Q.walk?0.005:z?0.024:0.07*$)*(1-0.4*j);if(!Q.walk)for(let[t8,d9,J8,K8]of H9){let D8=k0(b,j,t8,d9)/J8;if(D8<2.2)X9-=K8*$*A9(-D8*D8)}if(L0.length)X9-=0.01*$*Y9(b,J0);let u9=U0(0.8,1.02,j),r8=Z0(0,G-0.45);X9+=$*u9*u9*(r8*(0.1+0.55*x(b,1.4,6))-D*(0.8+2.2*x(b,1.9,7)))+$*u9*(1+G)*0.055*U/0.05*x(b,4.2,8)*0.55;for(let[t8,d9,J8]of s){let K8=lJ(b,t8)/J8/3;if(x0(K8)<2)X9+=d9*0.3*$*A9(-K8*K8)*J0**6*(t8>h0?1:-0.6)}if(v)X9+=$*(Q.walk?0.3:1)*U0(0.42,1,j)*(0.012*(1-2.4*x0(x(b,13,9)))*(0.6+1.6*x(b,1.7,10))+0.0045*x(b,34,11));if(G<0.4)y0*=1-(0.4-G)*0.16*u9;let oJ=F?b+q0(b,j):b;return[L+T(oJ)*y0,W+Z*I(J0)+E0+X9,C+y(oJ)*y0]},T8=(b,j)=>j*(1-N0(b)*j*j),m8=(b)=>(1-U0(0.05,1,b))**1.25,F8=(b,j,c)=>[T(b)*j,I(p0(1,j)),y(b)*j,c],a8=P/$*(1+(1-G)*1.6),sJ=(b,j,c)=>{let J0=t0(b,j,c);if(z&&j>0.6)J0[1]=p0(J0[1],t0(b,j*(1-c))[1]);return J0},iJ=(b,j)=>{let c=(I(Z0(0,j-0.02))-I(p0(1,j+0.02)))/0.04*Z/$,J0=sJ(b,T8(b,j),a8*Z0(U0(0.5,1,j),c/Math.hypot(1,c)));return J0[1]-=P+N*Z*m8(j),J0};if(J.skin((b,j)=>{let c=s0(b);if(j<=0.88)return t0(c,T8(c,1-(1-j/0.88)**1.45));let J0=(j-0.88)/0.12*h0,E0=sJ(c,T8(c,1),a8*0.5*(1-y(J0)));return[E0[0],E0[1]-T(J0*0.5)*P-T(J0)*P*0.25,E0[2]]},A,H,{mat:$0.CAP,slot:z0.CAP,rough:0.5},{closed:!0,ao:(b,j)=>1-0.1*U0(0.93,1,j),q:(b,j)=>{let c=s0(b),J0=j<=0.88?1-(1-j/0.88)**1.45:1+(j-0.88)*0.3;return F8(c,J0,m8(p0(1,J0))*p0(1,N*1.5)+0.1*x(c,2.4,12)*J0-(z?0.5*Y9(c,J0):0))}}),Y<=0)return t0;let v7=(b)=>{let j=1-b;return Y*$*(0.1+0.72*U0(0,0.42,j)-0.22*U0(0.55,0.95,j)+E*U0(0.62,0.88,j)**2)},v0=p0(0.9,X/$*1.02),P9=(b,j,c,J0=1)=>{let E0=iJ(b,j);if(c){let y0=c*J0*v7(j)*V,X9=(I(Z0(0,j-0.02))-I(p0(1,j+0.02)))/0.04*Z/$,u9=Math.hypot(1,X9),r8=1-p0(0.6,y0*X9/u9/Z0(0.1,j*$));E0[1]-=y0/u9+c*J0*(1-V)*U0(0.99,0.8,j)*Z0(0.012*$,E0[1]-X0(W,iJ(b,1)[1],j*j)+Y*$*0.4*T(h0*j)),E0[0]=L+(E0[0]-L)*r8,E0[2]=C+(E0[2]-C)*r8}return E0},m9=(b)=>X0(1,v0,M?b:b**1.6);J.skin((b,j)=>P9(s0(b),m9(j),M?0:0.8),A,Z0(5,H*(M?0.3:0.6)),{mat:M?E$:$0.GILL,slot:z0.GILL,rough:0.75},{closed:!0,flip:!0,ao:(b,j)=>M?0.5-0.25*j:X0(0.95,0.4,j),q:(b,j)=>F8(s0(b),m9(j),0)});for(let b=0,j=M*6;b<j;b++){let c=(d9)=>e(b*1.37+d9*17.1+K),J0=b%4===0?0:b%4===2?1:2,E0=n/j;if(c(1)<0.03)continue;let y0=(b+(c(2)-0.5)*0.55)*E0,X9=[v0,X0(0.36,0.58,c(3)),X0(0.58,0.86,c(3))][J0],u9=J0&&c(4)<0.45?(J0===1?2:1)*E0*(c(5)<0.5?-1:1):0,r8=c(6)<0.1?X0(X9,1,c(7)):9,oJ=[1,0.74,0.46][J0]*(0.85+0.25*c(8)),t8=(c(9)-0.5)*0.5*E0;J.skin((d9,J8)=>{let K8=1-(1-d9)**1.5,D8=X0(X9,0.99,K8),P$=y0+u9*(1-U0(0,0.3,K8))+E0*(1.1*G0(D8*3.1,b*0.09,K)+J8*(t8+0.22*G0(D8*6,b*2.7,K+4))),T$=oJ*(J0?U0(0,0.22,K8+0.02):1)*(1-0.45*A9(-(((D8-r8)/0.04)**2)))*(1+0.06*G0(D8*6,b*1.9,3));return P9(P$,D8,J8,T$)},[26,17,12][J0],2,{mat:E$,slot:z0.GILL,rough:0.7},{ao:(d9,J8)=>X0(0.3,1,J8)*(J0?1:0.55+0.45*U0(0,0.2,d9)),q:(d9,J8)=>F8(y0,X0(X9,0.99,1-(1-d9)**1.5),0.12+0.88*J8)})}return t0}function yY(J,Q=!0){let{r:$,h:Z,bow:W=0.3,bulb:H=0.6,roots:Y=0,seed:X=1,flare:U=0.5,lean:F=[0,0]}=J,[K,,D]=J.at??[0,0,0],G=(e(X*3)-0.5)*1.6,O=Z/$*0.1;return{mid:(E)=>{let V=T(E*h0)*$,L=1-(1-E)**2.2;return[K+V*(0.48+W*0.8*G0(E*2.6,X,1))+F[0]*L,D+V*W*1.5*G0(E*2.2,X,7)+F[1]*L]},wide:(E,V)=>{let L=E+G*V,C=y(L),I=T(L),A=1+H*A9(-((V/0.13)**2))+U*U0(0.84,1,V)**2-0.1*T(V*h0)+0.13*G0(V*O*6,X,2)*T(p0(1,V*1.6)*h0/2);if(Y)A+=Y*A9(-((V/0.075)**2))*Z0(-0.25,2.2*G0(y(E)*1.5+X,X,T(E)*1.5)+0.25);if(A*=1+0.15*G0(C*1.7+X,V*O*1.6,I*1.7),Q){let z=G0(C*4.2,V*O*1.5+X,I*4.2),v=G0(C*11,V*O*3+X,I*11);A*=1+0.05*(1-3*x0(z))+0.018*(1-3*x0(v))}return A*$}}}function v9(J,Q){let{r:$,h:Z,rows:W,seed:H=1,shreds:Y=0}=Q,X=Q.seg>25?Q.seg*1.7:Q.seg,[,U]=Q.at??[0,0,0],{mid:F,wide:K}=yY(Q,X>60),D=1/(W+1);J.skin((G,O)=>{let N=G*n,M=Z0(0,(O-D)/(1-D)),E=K(N,M),[V,L]=F(M);return[V+T(N)*E,U+(O<D*0.5?-$*1.6:M*Z-0.1*(1-M)**6),L+y(N)*E]},X,W+1,{mat:$0.STEM,slot:z0.STEM,rough:0.8},{closed:!0,flip:!0,ao:(G,O)=>0.45+0.55*U0(0,0.14,O)-0.45*U0(0.9,1,O),q:(G,O)=>{let N=Z0(0,(O-D)/(1-D)),M=G*n,E=$;return[T(M)*E,N*Z,y(M)*E,N]}});for(let G=0;G<Y;G++){let O=(I)=>e(G*2.3+I*11+H),N=O(1)*n,M=0.14+0.72*O(2),E=O(3)<0.6?-1:1,V=$*(0.5+1.5*O(4)),L=0.1+0.2*O(5),C=0.7+2.2*O(6)**2;J.skin((I,A)=>{let z=C*A,v=V/C,P=M+E*v*T(z)/Z,S=N+(I-0.5)*L*(1-0.85*A**1.6)+0.12*G0(A*3,G,H),p=K(S,P)+$*0.015+v*(1-y(z))-$*0.05*(1-A)**8+$*0.05*(I*2-1)**2*A,[w,x]=F(S0(P));return[w+T(S)*p,U+P*Z,x+y(S)*p]},3,7,{mat:$0.STEM,slot:z0.STEM,rough:0.8},{ao:(I,A)=>0.6+0.4*A,q:(I,A)=>[T(N+(I-0.5)*L)*$,(M+A*0.1)*Z,y(N+(I-0.5)*L)*$,p0(0.92,M+0.35*A)]})}return F}var LJ=(J,Q,$,Z,W,H)=>J.skin((Y,X)=>{let U=Y*n,F=(M,E)=>G0(y(U)*M+H,T(U)*M+E,H*1.3),K=X*X,D=U+0.1*F(4,7)*K,G=1-2*x0(T(U*11+2.6*F(1.6,2)))+0.45*T(U*31+5*F(2.3,4)),O=0.62+0.3*F(1.3,3)+0.12*F(4.5,6)-0.3*U0(0.22,0.42,F(3.1,9))+0.05*F(10,8)+0.03*F(37,12),N=$*(1.02-0.2*A9(-X*12)+0.2*T(p0(1,X*1.7)*h0/2)*(1+0.7*F(1.1,1))+0.13*K+0.075*X*(1+0.8*F(2.2,11))*G);return[Q[0]+T(D)*N,Q[1]+Z*(0.3*F(1.4,13)+0.12*F(5.5,15))*(1-X)-Z*(X**1.35*Z0(0.14,O)*1.15+0.07*X*F(2.2,5)),Q[2]+y(D)*N]},W*7,W>30?16:7,{mat:$0.CAP,slot:z0.RIM,rough:0.55},{closed:!0,ao:(Y,X)=>0.55+0.45*X,q:(Y,X)=>{let U=X0(0.42,0.98,X);return[T(Y*n)*U,0.3-0.2*X,y(Y*n)*U,0.5-0.35*X]}});function B$(J,Q,$){let Z=J(Q,$),H=J(Q+0.02/Z0($,0.1),$),Y=J(Q,p0(1,$+0.02)),X=p8([H[0]-Z[0],H[1]-Z[1],H[2]-Z[2]]),U=p8([Y[0]-Z[0],Y[1]-Z[1],Y[2]-Z[2]]),F=p8([U[1]*X[2]-U[2]*X[1],U[2]*X[0]-U[0]*X[2],U[0]*X[1]-U[1]*X[0]]);return[Z,X,U,F[1]<0?[-F[0],-F[1],-F[2]]:F]}function x8(J,Q,$,Z,W,H){for(let Y=0;Y<$;Y++){let X=(V)=>e(Y*3.1+V*7+H);if(X(1)<0.12)continue;let U=L9((Y+0.6)/$)*0.95+0.05*(X(2)-0.5),F=Y*2.39996+(X(3)-0.5)*1.1,K=Z*(0.3+1.25*X(4)**1.6)*(1.15-0.55*U),[D,G,O,N]=B$(Q,F,U),M=K*(0.4+0.5*X(5)),E=0.35*(X(6)-0.5);J.skin((V,L)=>{let C=V*n,I=G0(y(C)*1.4+Y,T(C)*1.4,2),A=1-L,z=K*(1-L**2.4)**0.5*(1+0.42*I+0.1*G0(y(C)*3.1,T(C)*3.1,Y)),v=T(C)*z,P=y(C)*z*0.8,S=M*0.8*(1-(1-L)**2.2-0.15)*(1+0.45*G0(v/K*1.9,P/K*1.9,Y+5))+v*E*L;return[0,1,2].map((p)=>D[p]+G[p]*v+O[p]*P+N[p]*S)},W>9?18:W,W>9?7:4,{mat:$0.STEM,slot:z0.GILL,rough:0.85},{closed:!0,flip:!0,ao:(V,L)=>0.45+0.55*U0(0,0.5,L),q:(V,L)=>[D[0],D[1],D[2],0.35+0.2*X(7)+0.2*(1-L)]})}}function qJ(J,Q,$,Z,W){for(let H=0;H<$;H++){let Y=(I)=>e(H*4.7+I*5+W),X=Y(9)*5|0,U=e(X+W)*n+(Y(1)-0.5)*1.6,F=0.15+0.78*L9(Y(2)),[K,D,G,O]=B$(Q,U,F),N=Z*(0.55+0.8*Y(3)),M=Y(4)*n,E=y(M),V=T(M),L=0.15+0.7*Y(5),C=0.25*Y(6);J.skin((I,A)=>{let z=0.4*T(h0*p0(1,A*0.97+0.03)**0.8)**0.8*(1+0.16*T(A*34)),v=(I*2-1)*z,P=A*2-1,S=0.1+L*(v*v*2.2+P*P*0.35)+C*P+0.04*T(P*9+H);return[0,1,2].map((p)=>K[p]+N*(D[p]*(v*E-P*V)+G[p]*(v*V+P*E)+O[p]*S))},4,7,{mat:$0.LEAF,col:["#6d4a26","#7d5230","#4c3b24","#75632f","#5a3420"][Y(7)*5|0],rough:0.8,tint:(I,A,z)=>0.7+0.6*x0(G0(I*60,z*60,H))},{})}}function P8(J,Q,$,Z,W,H,Y=0.017,X={mat:$0.STEM,slot:z0.STEM,rough:0.75}){let U=Y>0.05?1.5:1,F=(K,D,G,O,N,M,E,V,L=0)=>{let C=[40,26,16][M]*U,I=(S)=>e(E*1.7+S*5.1),A=[],z=M>1||W<0.6&&M?[]:[0.16,0.36,0.6].slice(M).map((S,p)=>f7((S+0.14*I(p))*C)),v=$*1.5,P=1;for(let S=0;S<=C;S++){let p=S/C,w=p*O,x=N*P*(1-p)**0.8*(1+1.5*A9(-w/v*2.2)*+!M)*(1+0.35*G0(w/N*0.16,E,2))*(M?0.6+0.4*U0(0,0.15,p):1),t=x*0.05-(N*1.6+0.16*$)*U0(0.6,1,p)**1.5+x*1.5*G0(w/N*0.07,E,5)*p0(1,p*6)+(M?L*A9(-((p*3.5)**2)):0.55*$*A9(-((w/v)**2)*1.6));A.push([D,t,G,x,K,w]),K+=O/Z/C*(2*G0(w/Z*2.3,E,1)+5.2*G0(w/Z*8.2,E,3))+V*0.95*(A9(-p*7)-A9(-(p+1/C)*7)),D+=y(K)*O/C,G+=T(K)*O/C;let q0=z.indexOf(S);if(q0>=0){let N0=(q0+(I(9)<0.5?1:0))%2?1:-1;F(K,D,G,O*(1-p)*(0.55+0.4*I(q0+20)),x*0.88,M+1,E*3+q0+1,N0,t),K-=N0*0.16,P*=0.86}}J.skin((S,p)=>{let w=f7(p*C),[x,s,t,q0,N0,$9]=A[w],A0=A[Z0(0,w-1)],s0=A[p0(C,w+1)],H9=(s0[1]-A0[1])/(Math.hypot(s0[0]-A0[0],s0[2]-A0[2])||1),L0=1/Math.hypot(1,H9),k0=S*n,Y9=y(k0),t0=T(k0),T8=q0*(1+0.42*G0(Y9*1.2+E,t0*1.2,$9/N*0.13)+0.16*G0(Y9*3.4,t0*3.4+E,$9/N*0.2)),m8=Y9*T8*(1+0.45*U0(0.45,-0.4,t0)),F8=t0*T8;return[x-T(N0)*m8-y(N0)*F8*H9*L0,s+F8*L0,t+y(N0)*m8-T(N0)*F8*H9*L0]},Z0(4,[12,9,7][M]*W*U),Z0(5,C*W),X,{closed:!0,flip:!0,ao:(S,p)=>(0.5+0.5*U0(-0.3,0.7,T(S*n)))*(M?1:0.6+0.4*U0(0,0.25,p)),q:(S,p)=>[T(S*n)*N,p*O,y(S*n)*N,0.05+0.13*M+0.28*p]})};for(let K=0;K<Q;K++){let D=(K+0.7*e(H+K))/Q*n;F(D,y(D)*$*0.4,T(D)*$*0.4,Z*(0.6+0.65*e(H+K*5)),Y*(0.65+0.7*e(H+K*9)),0,H+K*13,0)}}var M$=(J,Q,$,Z,W)=>J.skin((H,Y)=>{let X=H*n,U=G0(y(X)*1.6+W,T(X)*1.6,2),F=G0(y(X)*5,T(X)*5+W,4),K=$*Z0(0.12,0.75+0.9*U+0.5*F),D=Q*(1.18+0.32*T(Y*2.4)+0.3*Y**3*(0.6+U)+0.12*F*Y);return[T(X)*D+0.1*Q,Y*K-0.06,y(X)*D]},Z,7,{mat:$0.STEM,slot:z0.STEM,rough:0.8},{closed:!0,flip:!0,ao:(H,Y)=>0.4+0.6*Y,q:(H,Y)=>[T(H*n)*Q,Y*$,y(H*n)*Q,0.15+0.3*Y]}),p8=(J)=>{let Q=Math.hypot(...J)||1;return[J[0]/Q,J[1]/Q,J[2]/Q]},{round:f7}=Math,_$=(J,Q,$)=>{for(let Z=Q;Z<J.n;Z++)J.bone[Z*4+1]=Z0(1,S0($)*255)};function V$(J,Q){let $=0;if(Math.hypot(J.x-Q.x,J.z-Q.z)>J.s+Q.s)return 0;for(let Z of[0,0.4,0.7,1])for(let W=0;W<(Z?12:1);W++){let H=Math.hypot(J.x+y(W*n/12)*Z*J.s-Q.x,J.z+T(W*n/12)*Z*J.s-Q.z)/Q.s,Y=J.lo+J.up*J.f(Z);if(H<0.98&&Y>Q.lo-0.1*Q.s&&Y<Q.lo+Q.up*Q.f(H)+0.03*Q.s)$++}return $}function gY(J,Q,$,Z){let W=e(Z+207)*n,H=[];for(let Y=0;Y<J;Y++)for(let X=0;X<24;X++){let U=(z)=>e(Z+Y*3.7+z*23+X*51.3),F=Y%5<3?0:1+(Y%5-3),K=W+F*2.1+(U(1)-0.5)*(1+X*0.2),D=Q*(1.1+0.45*U(2)),G=$*(0.3+0.95*e(Z+Y*3.7+69)**1.7),O=S0(0.1+0.9*e(Z+Y*3.7+92)*(0.5+G/$)),N=G*(1.6+2.2*U(5)),M=G*(0.5+1.7*U(6)),E=K+(U(7)-0.5)*(1.4+X*0.1),V=y(K)*D,L=T(K)*D,C=[y(E)*M,T(E)*M],I=O<0.35?"enoki":O<0.7?Y%2?"dome":"bell":"broad",A={x:V+C[0],z:L+C[1],s:G*X0(0.72,1.05,O),lo:N-G*0.12,up:G*X0(0.95,0.42,O),f:q$[I]};if(X<23&&H.some((z)=>V$(z.cap,A)+V$(A,z.cap)))continue;H.push({x:V,z:L,l:C,s:G,r:G*(0.13+0.08*(1-O)),age:O,H:N,dir:E,tip:0.1+0.42*U(8)*p0(1,M/G),shape:I,cap:A});break}return H}function nJ(J,Q,$,Z,W,H){gY(Q,$,Z,H).forEach(({x:Y,z:X,l:U,s:F,r:K,age:D,H:G,dir:O,tip:N,shape:M,cap:E},V)=>{let L=W>0.6?X0(1,1.8,S0(F/Z)):1,C=J.n;v9(J,{at:[Y,-F*0.2,X],r:K,h:G+F*0.3,bow:0.9,lean:U,seg:11*W*L,rows:11*W*L,seed:H+V,flare:0.4});let I=J.n;E9(J,{at:[E.x,0,E.z],r:E.s,dome:E.up,y:E.lo,shape:M,gill:0.24,stem:K,lobes:0.03+0.09*D,splits:W>0.6?D*5|0:0,age:D,seg:33*W*L,rings:13*W*L,seed:H+V*1.7,droop:0.05}),J.tip(I,[E.x,G,E.z],O,N),_$(J,C,F)})}var xY={broad:(J)=>[[7,5,13,9][J],C0.broad.stem,[0.1,0.08,0.15,0.09][J],21+J*9],bell:(J)=>[[5,4,9][J],C0.bell.stem,[0.11,0.09,0.17][J],31+J*9],dome:(J)=>[[5,7,4,6][J],C0.dome.stem*1.2,0.12,51+J*9],flat:(J)=>[[6,4,11,8][J],C0.flat.stem,[0.09,0.07,0.14,0.09][J],41+J*9]},j7=(J,Q,$,Z,W)=>{let[H,Y,X,U]=xY[Q]($);nJ(J,W?.[$]??H,Y,X,Z,U)},C$={broad:4,bell:3,dome:4,flat:4,button:3,coral:3},cJ={broad:(J)=>({r:C0.broad.stem,h:C0.broad.lip+0.16,bow:0.55,bulb:0.75,roots:0.5,seed:3+J*7}),bell:(J)=>({r:C0.bell.stem*0.92,h:C0.bell.lip+0.62,bow:0.5,bulb:0.5,roots:0.4,seed:5+J*7}),dome:(J)=>({r:C0.dome.stem,h:C0.dome.lip+0.28,bow:0.3,bulb:0.7,roots:0.4,seed:7+J*7}),flat:(J)=>({r:C0.flat.stem*1.05,h:C0.flat.lip+0.04,bow:0.9,bulb:0.6,roots:0.6,seed:9+J*7,flare:1.1}),button:(J)=>({r:C0.button.stem*0.92,h:C0.button.lip+0.16,bow:0.1,bulb:0.35,roots:0.12,seed:11+J*7,flare:0.1})};function pY(J,Q,$,Z){let W=Q.map((K)=>{let D=Math.max(...K.R)*1.6,G=[0,1,2].map((N)=>Math.min(...K.P.map((M)=>M[N]))-D),O=[0,1,2].map((N)=>Math.max(...K.P.map((M)=>M[N]))+D);return[...G,...O]}),H=[],Y=0,X=0,U=0,F=(K,D,G)=>{let O=9000000000;for(let N of H){let{P:M,R:E,on:V}=Q[N],L=9000000000,C=0,I=0;for(let v=0;v<M.length-1;v++){let P=M[v],S=M[v+1],p=S[0]-P[0],w=S[1]-P[1],x=S[2]-P[2],s=K-P[0],t=D-P[1],q0=G-P[2],N0=S0((s*p+t*w+q0*x)/(p*p+w*w+x*x)),$9=X0(E[v],E[v+1],N0),A0=L9((s-p*N0)**2+(t-w*N0)**2+(q0-x*N0)**2)-$9;if(A0<L)L=A0,C=(v+N0)/(M.length-1),I=$9}let A=(V+C)/($+1);if(O>8000000000){O=L,X=A,U=I;continue}let z=S0(0.5+0.5*(O-L)/Y);O=X0(O,L,z)-Y*z*(1-z),X=X0(X,A,z),U=X0(U,I,z)}return O};Q.forEach((K,D)=>{for(let G=K.n0;G<K.n1;G++){let O=G*3,N=J.pos[O],M=J.pos[O+1],E=J.pos[O+2],V=[0,1,0],L=Math.max(...K.R);Y=L*0.85,H=[D,...K.near.filter((A)=>{let z=W[A];return N>z[0]&&M>z[1]&&E>z[2]&&N<z[3]&&M<z[4]&&E<z[5]})];for(let A=0;A<(Z?1:3);A++){let z=L*0.06,v=F(N,M,E);if(V=p8([F(N+z,M,E)-v,F(N,M+z,E)-v,F(N,M,E+z)-v]),A<2){let P=S0(v,-L,L);N-=V[0]*P,M-=V[1]*P,E-=V[2]*P}}let C=Z?1:S0(F(N+V[0]*L*1.1,M+V[1]*L*1.1,E+V[2]*L*1.1)/(L*1.1));F(N,M,E);let I=U*(0.24*n0(N*7,M*4,E*7,2)+0.17*G0(N*24,M*3.5,E*24));J.pos[O]=J.q[O]=N+V[0]*I,J.pos[O+1]=J.q[O+1]=M+V[1]*I,J.pos[O+2]=J.q[O+2]=E+V[2]*I,J.nor[O]=V[0],J.nor[O+1]=V[1],J.nor[O+2]=V[2],J.mat[G*4+1]=255*S0(X),J.mat[G*4+3]=255*X0(0.32,1,S0(X*1.5))*X0(0.45,1,C)}})}var I$={broad(J,Q,$,Z){let W=C0.broad;v9(J,{...cJ.broad(Z),seg:60*Q,rows:60*Q,shreds:$?0:[12,26,5,20][Z]});let H=E9(J,{r:1,dome:W.dome,y:W.lip,shape:"broad",hollow:0.55,gill:0.2,stem:W.stem,lobes:[0.06,0.1,0.04,0.05][Z],splits:[5,8,3,6][Z],bites:[0,1,0,1][Z],age:[0.55,1,0.2,0.5][Z],meat:0.5,down:0.5,blades:$?0:66,walk:Z>2,seg:(Z>2?760:300)*Q,rings:(Z>2?130:58)*Q,seed:3+Z*5,droop:0.05});if(!$)qJ(J,H,[16,34,9,110][Z],Z>2?0.007:0.03,Z+3),P8(J,6,W.stem*1.3,0.75,Q,Z);if($<2)j7(J,"broad",Z,Q,$?[3,2,5,4]:void 0)},bell(J,Q,$,Z){let W=C0.bell;v9(J,{...cJ.bell(Z),seg:56*Q,rows:70*Q,shreds:$?0:[16,30,8][Z]});let H=E9(J,{r:1,dome:W.dome,y:W.lip,shape:"bell",hollow:0.7,gill:0.22,stem:W.stem,lobes:[0.05,0.09,0.03][Z],splits:[5,8,3][Z],bites:[0,1,0][Z],age:[0.5,0.95,0.15][Z],meat:0.45,blades:$?0:60,seg:300*Q,rings:66*Q,seed:5+Z*5,droop:0.06});if($<2){if(Z!==1)LJ(J,[0.02,1.42,0],W.stem*0.95,0.3,40*Q,5+Z);j7(J,"bell",Z,Q,$?[2,1,3]:void 0)}if(!$)qJ(J,H,[5,14,4][Z],0.03,Z+13),P8(J,6,W.stem*1.3,0.75,Q,Z+5)},dome(J,Q,$,Z){let W=C0.dome;v9(J,{...cJ.dome(Z),seg:60*Q,rows:54*Q,shreds:$?0:[10,24,6,16][Z]});let H=E9(J,{r:1,dome:W.dome,y:W.lip,shape:"dome",hollow:0.3,gill:0.2,stem:W.stem,lobes:[0.035,0.08,0.025,0.03][Z],splits:[3,7,2,4][Z],bites:[0,1,0,1][Z],age:[0.45,0.95,0.1,0.4][Z],meat:0.5,blades:$?0:64,walk:Z>2,seg:(Z>2?760:300)*Q,rings:(Z>2?130:60)*Q,seed:7+Z*5});if($<2){if(LJ(J,[0.03,0.98,0],W.stem*0.96,[0.28,0.2,0.34,0.26][Z],44*Q,7+Z),Z!==1)M$(J,W.stem,0.17,90*Q,Z);x8(J,H,($?[24,12,40,60]:[64,26,120,160])[Z],Z>2?0.022:0.036,$?9:15,4+Z),j7(J,"dome",Z,Q,$?[2,2,2,2]:void 0)}if(!$)qJ(J,H,[10,26,6,110][Z],Z>2?0.007:0.03,Z+23),P8(J,6,W.stem*1.4,0.7,Q,Z+9)},flat(J,Q,$,Z){let W=C0.flat;v9(J,{...cJ.flat(Z),seg:56*Q,rows:70*Q,shreds:$?0:[10,22,6,16][Z]});let H=E9(J,{r:1,dome:W.dome,y:W.lip,shape:"flat",hollow:0.95,gill:0.22,stem:W.stem*1.5,lobes:[0.08,0.13,0.05,0.06][Z],splits:[7,11,5,9][Z],bites:[0,1,1,1][Z],age:[0.7,1,0.35,0.6][Z],meat:0.55,down:0.8,blades:$?0:72,walk:Z>2,seg:(Z>2?760:320)*Q,rings:(Z>2?120:50)*Q,seed:9+Z*5,droop:0.01});if($<2)j7(J,"flat",Z,Q,$?[2,1,4,3]:void 0);if(!$)qJ(J,H,[20,40,12,110][Z],Z>2?0.008:0.028,Z+33),P8(J,6,W.stem*1.4,0.75,Q,Z+3)},button(J,Q,$,Z){let W=C0.button;v9(J,{...cJ.button(Z),seg:56*Q,rows:36*Q,shreds:$?0:7});let H=E9(J,{r:1,dome:W.dome,y:W.lip,shape:"button",hollow:0.15,gill:0.16,stem:W.stem,lobes:[0.025,0.06,0.015][Z],splits:[1,8,0][Z],bites:[1,3,0][Z],age:[0.3,0.85,0.05][Z],meat:0.6,blades:$?0:56,seg:260*Q,rings:52*Q,seed:11+Z*5,droop:0.05});if($<2)x8(J,H,($?[30,14,44]:[90,40,150])[Z],0.055,$?9:15,6+Z),LJ(J,[0,0.62,0],W.stem*0.92,0.2,44*Q,11+Z),M$(J,W.stem*0.95,0.12,90*Q,Z+6);if(!$)qJ(J,H,6,0.035,Z+43)},bounce(J,Q,$){let Z=C0.bounce;v9(J,{r:Z.stem*0.92,h:Z.lip+0.08,bow:0,bulb:0.25,roots:0.2,seg:60*Q,rows:30*Q,seed:13,flare:0.2});let W=E9(J,{r:1,dome:Z.dome,y:Z.lip,shape:"bounce",hollow:0.1,gill:0.14,stem:Z.stem,lobes:0.035,bites:2,age:0.35,meat:0.6,blades:$?0:56,seg:260*Q,rings:52*Q,seed:13});if($<2)x8(J,W,$?26:70,0.06,$?9:15,8);if(!$)qJ(J,W,9,0.035,53),nJ(J,4,Z.stem*1.1,0.13,Q,71),P8(J,7,Z.stem*1.2,0.8,Q,7)},morel(J,Q,$){let Z=C0.morel;v9(J,{r:Z.stem*0.86,h:Z.lip+0.4,bow:0.12,bulb:0.4,flare:-0.2,roots:0.2,seg:56*Q,rows:30*Q,seed:15});let W=2.12,H=0.86,Y=(N,M,E=!0,V)=>{let L=N*n,C=S0(M),I=0.8*T(h0*C**0.72)**0.62*(1-0.18*C)*(1+0.14*G0(y(L)*1.1,C*2.4,T(L)*1.1))+0.02,A=H+W*(1-C),z=0.05*T(A*1.7);if(!E)return[T(L)*I,A,y(L)*I];let v=0.5*G0(y(L)*3,A*3,T(L)*3),P=K$(y(L)*I*4.6+v,A*2.3+v,T(L)*I*4.6,0.95),S=1-0.27*U0(0.07,0.36,P)+0.05*n0(y(L)*3,A*3,T(L)*3,3);return V?.(P),[T(L)*I*S+z,A-0.1*(1-S),y(L)*I*S]},X=!$?1:$<2||Q<0.1?1.35:Q<0.2?1.6:1.9,U=Math.round(360*Q*X),F=Math.round(260*Q*X),K=J.n,D=U+1,G=new Float32Array(D*(F+1));for(let N=0;N<G.length;N++)Y(N%D/U,(N/D|0)/F,!0,(M)=>{G[N]=1-U0(0.02,0.34,M)});let O=(N,M)=>G[Math.round(M*F)*D+Math.round(N*U)];J.skin((N,M)=>Y(N,M),U,F,{mat:26,slot:z0.CAP},{closed:!0,ao:(N,M)=>X0(0.12,1,O(N,M))});for(let N=0;N<G.length;N++)J.mat[(K+N)*4+1]=255*(0.12+0.8*G[N]);if(!$)nJ(J,4,Z.stem,0.1,Q,81),P8(J,6,Z.stem*1.2,0.7,Q,4)},enoki(J,Q,$){let Z=C0.enoki;for(let W=0;W<($>1?7:15);W++){let H=(V)=>e(W*3.3+V*9),Y=W*2.39996+0.5*H(1),X=0.05*L9(W),U=W?0.17*L9(W)*(0.8+0.5*H(2)):0,F=Z.lip*(1-0.055*W)*(0.86+0.28*H(3)),K=y(Y)*X,D=T(Y)*X,G=(0.34-W*0.012)*(0.75+0.45*H(4)),O=[y(Y)*U,T(Y)*U],N=S0(0.2+0.6*H(5));v9(J,{at:[K,0,D],r:0.075,h:F+G*0.2,bow:0.9,bulb:0.4,seg:18*Q,rows:30*Q,seed:W+2,flare:0.8,lean:O});let M=J.n,E=[K+O[0],0,D+O[1]];E9(J,{at:E,r:G,dome:G*X0(1,0.5,N),y:F-0.03,shape:N<0.5?"enoki":"dome",gill:0.2,stem:0.08,lobes:0.03+0.06*N,splits:Q>0.6?N*5|0:0,age:N,seg:60*Q,rings:20*Q,seed:W}),J.tip(M,[E[0],F,E[2]],Y,0.08+0.35*H(6)*p0(1,U*3)),_$(J,M,G)}if(!$)P8(J,6,0.3,0.9,Q,6)},coral(J,Q,$,Z){let W=C0.coral,H=W.lip+W.dome,[Y,X,U,F,K]=[[8,4,1,1,0.42],[13,4,0.78,0.86,0.5],[6,3,1.05,1.2,0.3]][Z],D=Q<0.1,G=D?X-2:X,O=[],N=(E,V,L,C,I,A,z=-1)=>{let v=(L0)=>e(A+L0)-0.5,P=G-I,S=I===0,p=(L0,k0)=>[v(L0)*k0,0,v(L0+1)*k0],w=(L0,k0,Y9,t0)=>[L0[0]+k0[0]*Y9+t0[0],L0[1]+k0[1]*Y9+t0[1],L0[2]+k0[2]*Y9+t0[2]],x=p8([V[0]*0.72+v(3)*0.36,V[1]+0.34,V[2]*0.72+v(5)*0.36]),s=w(E,V,L*0.42,p(7,C*0.7)),t=w(s,x,L*0.6,[0,0,0]),q0=w(s,x,L*0.34,p(9,C*0.6)),N0=J.n,$9=e(A+12)*n,A0=(L0)=>C*(S?(1-L0)**0.62*(1+0.5*L0)+0.004:X0(1,0.7,L0)*(1+0.24*U0(0.6,0.95,L0)))*(1+0.1*G0(L0*4,A,1)),s0=O.length;J.tube([E,s,q0,t],(L0)=>A0(L0)*(S?1:L9(Z0(0.01,1-(Z0(0,L0-0.88)/0.12)**2))),Z0(D?3:$>1?4:6,[38,30,22,15,10][P+X-G]*Q),{mat:26,slot:z0.CAP},{smooth:$>1?1:$?3:[9,8,7,5,4][P+X-G]});let H9=dJ([E,s,q0,t],4);O.push({P:H9,R:H9.map((L0,k0)=>A0(k0/(H9.length-1))),on:P,n0:N0,n1:J.n,near:z<0?[]:[z,...O[z].near.filter((L0)=>O[L0].on===P)]});for(let L0 of O[s0].near)O[L0].near.push(s0);if(I){let L0=2+ +(e(A+31)<(I<2?0.6:0.3));for(let k0=0;k0<L0;k0++){let Y9=$9+k0/L0*n+v(k0+20)*0.7,t0=K*(0.75+0.6*e(A+k0*5+2));N(w(t,x,-C*0.55,[y(Y9)*C*0.22,0,T(Y9)*C*0.22]),p8([x[0]*0.9+y(Y9)*t0,x[1]*0.9,x[2]*0.9+T(Y9)*t0]),L*(I<2?0.52:0.86)*(0.72+0.5*e(A+k0+40)),C*0.65*(0.84+0.3*e(A+k0+8)),I-1,(A*3.1+k0*7+1)%977,s0)}}};for(let E=0;E<Y;E++){let V=E*2.39996+0.6*e(E+Z*7),L=0.105*L9(E);N([y(V)*L,-0.06,T(V)*L],p8([y(V)*L*2.1,1,T(V)*L*2.1]),H*0.27*F*(0.8+0.4*e(E*5+Z))*(1-0.018*E),(0.105-E*0.003)*U,G,E*17+3+Z*101)}let M=O.flatMap((E,V)=>E.on?[]:[V]);for(let E of M)O[E].near.push(...M.filter((V)=>V!==E));if(pY(J,O,G,$>1),!$)P8(J,6,0.25,0.7,Q,Z+11)},root(J,Q,$){let Z=(H,Y,X)=>[y(H)*Y,X,T(H)*Y],W={mat:$0.WOOD,col:"#5a4632",rough:0.9};P8(J,9,0.95,3,Q,4,0.12,W);for(let H=0;H<12;H++){let Y=H%3,X=(H-Y)/12*n,U=(O)=>e(H*3.3+O*7),F=dJ([Z(X-0.1,0.98,-0.5),Z(X+0.1,0.84,0.05),Z(X+0.6,0.68,0.8),Z(X+1.4,0.74,1.7),Z(X+2.2,0.5,2.6),Z(X+2.8,0.72,3.2),Z(X+3.1,1.2,3.6),Z(X+3.5,1.65,3.5+0.5*U(1))],8),K=[1,0.87,0.76][Y]*(F.length-1),D=$>1?12:$?24:48,G=(O)=>X0(0.36,0.09,O**0.8);J.tube(Array.from({length:D+1},(O,N)=>{let M=N/D,E=M*K,V=F[p0(F.length-1,f7(E))],L=F[p0(F.length-1,Math.floor(E)+1)],C=F[Math.floor(E)],I=E-Math.floor(E),A=E/(F.length-1),z=Y/3*n+A*5.5+H+0.5*G0(A*5,H,1),v=G(A)*(0.56+1.5*U0(0.16,0,A)+3.2*U0(0.62,1,A)*U(2)),P=Math.atan2(V[2],V[0]),S=y(z)*v,p=T(z)*v*0.75;return[X0(C[0],L[0],I)-T(P)*S+y(P)*p,X0(C[1],L[1],I)+p*0.6,X0(C[2],L[2],I)+y(P)*S+T(P)*p]}),(O)=>G(O*K/(F.length-1))*(0.62+0.1*U(3))*(1-O**4)**0.8*(1+0.3*G0(O*9,H,2)+0.12*G0(O*31,H,4))+0.002,Z0(5,15*Q),W,{smooth:1,ao:(O)=>0.6+0.4*U0(0.02,0.2,O)})}J.sheet((H,Y)=>{let X=H*n,U=Y*h0,F=[T(U)*y(X),y(U),T(U)*T(X)],K=0.55*(1+0.3*n0(F[0]*2,F[1]*2,F[2]*2,3));return[F[0]*K,1.55+F[1]*K,F[2]*K]},72*Q,44*Q,{mat:$0.GLOW,slot:z0.GLOW,rough:0.5},{closed:!0,flip:!0}),nJ(J,$>1?5:11,1.15,0.34,Q,97)},ringshroom(J,Q,$){v9(J,{r:0.17,h:0.6,bow:0.25,bulb:0.7,roots:0.25,seg:28*Q,rows:20*Q,seed:17,flare:0.2});let Z=E9(J,{r:0.62,dome:0.5,y:0.6,shape:"dome",gill:0.2,stem:0.17,lobes:0.05,splits:5,seg:64*Q,rings:22*Q,seed:17,droop:0.04});if($<2)x8(J,Z,$?18:44,0.045,$?9:8,9),LJ(J,[0,0.43,0],0.17,0.12,36*Q,17)},shrine(J,Q,$){for(let W=0;W<9;W++){let H=W/9*n+0.12*(e(W)-0.5),Y=2.6+0.18*(e(W+5)-0.5),X=[y(H)*Y,0,T(H)*Y],U=0.3+0.14*e(W*3+1),F=U*1.5;v9(J,{at:X,r:U*0.24,h:F,bow:0.5,bulb:0.8,roots:0.2,seg:16*Q,rows:12*Q,seed:W+3,flare:0.3});let K=E9(J,{at:X,r:U,dome:U*0.8,y:F-U*0.1,shape:W%3?"dome":"bell",gill:0.25,stem:U*0.24,lobes:0.07,splits:3,seg:34*Q,rings:14*Q,seed:W+3,droop:0.05});if($<2)x8(J,K,$?7:16,U*0.11,$?9:7,W)}for(let W=0;W<3;W++){let H=0.84-W*0.17,Y=W*0.12,X=0.09*(e(W+8)-0.5),U=0.09*(e(W+18)-0.5),F=5+W;J.sheet((K,D)=>{let G=K*n,O=p0(1,D*1.7),N=H*(1-0.16*x0(T(G*F/2+W*2)))*(1+0.14*(n0(y(G)*2+W*7,Y*3,T(G)*2,4)-0.5))*(D<0.59?1-0.09*O**5:(1-D)/0.41*0.91);return[X+y(G)*N,Y-0.03+0.15*p0(1,O*1.15)+0.045*n0(y(G)*N*4,W*5,T(G)*N*4,4)*O,U+T(G)*N]},54*Q,18*Q,{mat:$0.ROCK,col:"#57534f",rough:0.88},{closed:!0,flip:!0,ao:(K,D)=>0.5+0.5*U0(0,0.4,D)})}v9(J,{r:0.115,h:1.42,bow:0.4,bulb:1.1,roots:0.5,seg:30*Q,rows:30*Q,seed:23,flare:0.35});let Z=E9(J,{r:0.54,dome:0.6,y:1.36,shape:"bell",gill:0.26,stem:0.115,lobes:0.08,splits:7,seg:72*Q,rings:26*Q,seed:23,droop:0.07});if($<2)x8(J,Z,$?20:52,0.042,$?9:8,23),LJ(J,[0,1.12,0],0.12,0.13,36*Q,23);nJ(J,$>1?3:8,0.3,0.075,Q,61)},letter(J,Q){let $=(W,H)=>0.035*(1-(W/0.39)**4)*(1-((H-0.35)/0.25)**4)+0.008*n0(W*9,H*9,2,3),Z=(W)=>({mat:$0.BONE,col:"#cdb98d",rough:0.88,tint:(H,Y)=>{let X=p0((0.39-x0(H))/0.05,(0.25-x0(Y-0.35))/0.05),U=x0(x0(H)*0.62-(0.36-Y)*0.98)<0.008&&Y<0.36?0.55:1;return W*X0(0.72,1,S0(X))*(0.86+0.24*n0(H*7,Y*7,5,3))*U}});for(let W of[1,-1])J.sheet((H,Y)=>{let X=(H-0.5)*0.78,U=0.1+Y*0.5;return[X,U,W*(0.004+$(X,U))]},44*Q,30*Q,Z(1),{flip:W<0});J.sheet((W,H)=>{let Y=(W-0.5)*0.78*(1-H),X=0.6-H*0.29;return[Y,X,0.012+$(Y,X)+0.012*H]},30*Q,18*Q,Z(1.12),{flip:!0,ao:(W,H)=>1-0.55*U0(0.9,1,H)-0.4*U0(0.9,1,x0(W*2-1))}),J.sheet((W,H)=>{let Y=W*n,X=0.092*(1+0.1*T(Y*5+1)+0.07*T(Y*3))*(1-H),U=X/0.092;return[y(Y)*X,0.33+T(Y)*X,0.05+0.03*(U0(1.12,0.92,U)-0.45*U0(0.72,0.6,U)+0.4*U0(0.36,0.22,x0(U*y(Y*2))+U*0.3))]},40*Q,22*Q,{mat:$0.SKIN,col:"#7d1512",rough:0.28},{closed:!0})},parcel(J,Q){let $=[0.31,0.23,0.25],Z=(H,Y=0)=>{let X=(x0(H[0]/$[0])**9+x0(H[1]/$[1])**9+x0(H[2]/$[2])**9)**-0.1111111111111111+Y,U=Y?0:0.02*n0(H[0]*5,H[1]*5,H[2]*5,3);return[H[0]*(X+U),0.53+H[1]*(X+U),H[2]*(X+U)]},W={mat:$0.CLOTH,slot:z0.CAP,rough:0.9,tint:(H,Y,X)=>0.8+0.35*T((H+Y*1.3+X)*190)};J.sheet((H,Y)=>{let X=H*n,U=S0(Y)*h0;return Z([T(U)*y(X),y(U),T(U)*T(X)])},90*Q,60*Q,{mat:$0.BONE,col:"#7d5c38",rough:0.9,tint:(H,Y,X)=>0.72+0.5*n0(H*11,Y*11,X*11,4)},{closed:!0,flip:!0});for(let H of[0,1])for(let Y of[-1,1])J.tube(Array.from({length:49},(X,U)=>{let F=U/48*n,K=Z(H?[y(F),T(F),0]:[0,T(F),y(F)],0.012),D=0.014*Y;return H?[K[0],K[1],D]:[D,K[1],K[2]]}),[0.013],Z0(4,7*Q),W,{smooth:1});for(let H of[-1,1])J.tube([[0,0.775,0],[H*0.08,0.86,0.03],[H*0.17,0.85,0.05],[H*0.15,0.79,0.03],[0,0.778,0]],[0.013],Z0(4,7*Q),W,{smooth:5}),J.tube([[0,0.775,0],[H*0.05,0.79,0.08],[H*0.1,0.778,0.15],[H*0.11,0.79,0.2]],[0.013,0.013,0.016],Z0(4,7*Q),W,{smooth:4})},crest(J,Q){let $={mat:$0.WOOD,col:"#5a4330",rough:0.85},Z={mat:$0.METAL,col:"#a47c34",rough:0.4},W=(H,Y)=>{let X=(H-0.5)*0.72,U=0.86-0.2*x0(H*2-1)-0.09*x0(T(H*15.7+0.6))-0.05*e(Math.floor(H*40));return[X*(1-0.06*T(Y*3)),1.97-Y*U,-0.625+(0.012+0.03*Y)*T(H*21+Y*2)+0.02*n0(H*6,Y*6,3,2)]};J.tube([[0,0.3,-0.41],[0.015,0.9,-0.48],[-0.01,1.5,-0.56],[0,2.12,-0.64]],(H)=>0.036*(1-0.2*H)*(1+0.12*T(H*40)),12*Q,$,{smooth:6}),J.tube([[-0.42,1.965,-0.62],[0,1.99,-0.62],[0.42,1.97,-0.62]],(H)=>0.027*(1+0.14*T(H*33)),10*Q,$,{smooth:6});for(let H of[-1,1])J.lathe([H*0.43,1.965,-0.62],[[0.001,0.045],[0.035,0.03],[0.045,0],[0.035,-0.03],[0.001,-0.045]],14*Q,Z);J.lathe([0,2.12,-0.64],[[0.001,0.3],[0.03,0.2],[0.062,0.1],[0.03,0.04],[0.05,0.02],[0.045,-0.02],[0.03,-0.05]],16*Q,Z),J.sheet(W,64*Q,34*Q,{mat:$0.CLOTH,slot:z0.CAP,rough:0.9,bone:mJ.SWAY,tint:(H,Y)=>(0.62+0.5*n0(H*9,Y*9,1,3))*(Y<1.3?0.8:1)},{weight:(H,Y)=>Y});for(let H of[-1,1]){let Y=(U,F,K)=>{let D=W(U/0.72+0.5,(1.97-F)/0.86);return[U,F,D[2]+H*K]},X=(U,F,K,D,G,O)=>J.sheet((N,M)=>{let E=N*n,V=K(E)*(1-M);return Y(U+y(E)*V,F+T(E)*V*D,G+0.006*M)},34*Q,6,{mat:$0.CLOTH,col:O,rough:0.92,bone:mJ.SWAY},{closed:!0,flip:H<0,weight:()=>0.35});X(0,1.66,(U)=>0.17*(1+0.1*T(U))*(T(U)<-0.55?0.86+0.1*T(U*9):1),1.05,0.012,"#c9bb97");for(let U of[-1,1])X(U*0.066,1.685,(F)=>0.043*(1+0.15*T(F*2+U)),1.2,0.024,"#17110d");X(0,1.6,()=>0.018,1.5,0.024,"#17110d")}},shuriken(J,Q){for(let $=0;$<4;$++){let Z=$*h0/2,W=(H,Y,X)=>{let U=Z+0.5*H*H,F=0.3*(1-H)**0.8*(0.55+0.45*U0(0,0.25,H))*Y,K=0.12+0.9*H;return[y(U)*K-T(U)*F,T(U)*K+y(U)*F,X*0.085*(1-0.85*H)*(1-x0(Y))**0.8]};for(let H of[-1,1])J.sheet((Y,X)=>W(Y,X*2-1,H),18*Q,12*Q,{mat:$0.CHITIN,slot:z0.CAP,rough:0.3,tint:(Y,X)=>0.75+0.5*n0(Y*8,X*8,4,3)},{flip:H<0});J.tube([W(0.05,0,1.02),W(0.4,0,1.03),W(0.8,0,1.05)],[0.016,0.011,0.003],Z0(3,6*Q),{mat:$0.GLOW,slot:z0.GLOW,rough:0.5},{smooth:4}),J.tube([W(0.05,0,-1.02),W(0.4,0,-1.03),W(0.8,0,-1.05)],[0.016,0.011,0.003],Z0(3,6*Q),{mat:$0.GLOW,slot:z0.GLOW,rough:0.5},{smooth:4})}J.lathe([0,0,0],[[0.001,0.13],[0.13,0.1],[0.2,0],[0.13,-0.1],[0.001,-0.13]],22*Q,{mat:$0.GLOW,slot:z0.GLOW,rough:0.5},{warp:($)=>[$[0],$[2],$[1]]})},bolt(J,Q,$){J.tube([[0,0.12,0],[0.03,-0.25,0.02],[-0.03,-0.62,-0.02],[0.05,-1,0.03]],(W)=>0.12*(1+0.35*U0(0.6,0.9,W))*(1-U0(0.88,1,W)*0.8)*(1+0.06*T(W*31)),14*Q,{mat:$0.STEM,slot:z0.STEM,rough:0.7},{smooth:6});let Z=E9(J,{r:0.5,dome:0.56,y:0,shape:"bell",gill:0.22,stem:0.12,lobes:0.06,splits:4,seg:48*Q,rings:18*Q,seed:23,droop:0.05});if($<2)x8(J,Z,22,0.045,$?9:7,5),LJ(J,[0,-0.3,0],0.12,0.13,26*Q,23)},capdisc(J,Q,$){let Z=E9(J,{r:1,dome:0.5,y:0,shape:"broad",gill:0.16,stem:0.13,lobes:0.06,splits:6,seg:72*Q,rings:22*Q,seed:29,droop:0.05});if($<2)x8(J,Z,$?18:46,0.055,$?9:8,13);J.lathe([0,0,0],[[0.001,-0.3],[0.09,-0.29],[0.12,-0.24],[0.13,-0.1],[0.14,0.05]],18*Q,{mat:$0.STEM,slot:z0.STEM,rough:0.8})},seed(J,Q){J.sheet(($,Z)=>{let W=$*n,H=Z*h0,Y=[T(H)*y(W),y(H),T(H)*T(W)],X=0.86+0.14*n0(Y[0]*3,Y[1]*3,Y[2]*3,3);return[Y[0]*X,Y[1]*X,Y[2]*X]},28*Q,18*Q,{mat:$0.GLOW,slot:z0.GLOW,rough:0.4},{closed:!0,flip:!0});for(let $=0;$<40;$++){let Z=1-($+0.5)/20,W=L9(1-Z*Z),H=$*2.39996,Y=[y(H)*W,Z,T(H)*W],X=p8([-Y[2],0,Y[0]]),U=[Y[1]*X[2]-Y[2]*X[1],Y[2]*X[0]-Y[0]*X[2],Y[0]*X[1]-Y[1]*X[0]],F=0.105+0.07*e($);J.sheet((K,D)=>{let G=K*n,O=F*(1-D)**0.6,N=0.8+0.42*D**0.7;return[0,1,2].map((M)=>Y[M]*N+X[M]*y(G)*O+U[M]*T(G)*O)},7,3,{mat:$0.CAP,slot:z0.CAP,rough:0.45,cap:{at:[0,0,0],r:1,dome:1}},{closed:!0,ao:(K,D)=>0.5+0.5*D})}},cage(J,Q,$){let Z=(U)=>({mat:$0.WOOD,col:U,rough:0.9}),W={mat:$0.CLOTH,col:"#8d7650",rough:0.95,tint:(U,F,K)=>0.8+0.35*T((U+F*1.4+K)*160)},H={mat:$0.STEM,slot:z0.STEM,rough:0.65},Y=(U)=>Math.sign(U)*x0(U)**0.35;for(let U=0;U<7;U++){let F=(U-3)*0.222,K=0.78+0.06*e(U),D=(e(U+20)-0.5)*0.05;J.sheet((G,O)=>{let N=O<0.05||O>0.95?0.05:1,M=S0((O-0.1)/0.8),E=G*n;return[D+X0(-K,K,M),0.115+0.012*T(M*7+U)+Y(T(E))*0.035*N,F+Y(y(E))*0.103*N]},20*Q,10,Z(U%2?"#5d4833":"#6d563c"),{closed:!0})}for(let U of[-0.56,0.56])J.tube([[U,0.045,-0.92],[U,0.03,0.3],[U,0.06,0.85],[U,0.22,1.08],[U,0.36,1.06]],(F)=>0.062*(1-0.4*U0(0.7,1,F))*(1+0.08*T(F*30)),Z0(5,12*Q),Z("#4c3a29"),{smooth:4});for(let U=0;U<4;U++){let F=U*h0/2,K=y(F),D=T(F),G=(O,N,M)=>[K*M-D*O,N,D*M+K*O];for(let O of[1.5])J.tube([G(-0.86,O-0.01,0.68),G(0,O+0.03,0.69),G(0.86,O,0.68)],(N)=>0.056*(1+0.1*T(N*26+U)),Z0(5,12*Q),Z("#574230"),{smooth:5});for(let O=0;O<4;O++){let N=-0.68+O*0.453,M=U*4+O,E=(e(M)-0.5)*0.09,V=(e(M+30)-0.5)*0.06;if(O<3||U<4)J.tube([G(N+V,0.1,0.68),G(N+E,0.55,0.68+V*0.4),G(N-E*0.6,1.05,0.68+E*0.3),G(N,1.6+0.12*e(M+9),0.68)],(L)=>(0.045-0.012*L)*(1+0.16*T(L*23+M)+0.08*T(L*51)),Z0(4,9*Q),Z("#77603f"),{smooth:5});if(!$)J.tube(Array.from({length:41},(L,C)=>{let I=C/40*n*4;return G(N+y(I)*0.078,1.46+C/40*0.09+0.05*T(I*0.5),0.68+T(I)*0.078)}),[0.0125],5,W,{smooth:1})}}for(let U=0;U<6;U++){let F=-0.6+U*0.24;J.tube([[F,1.545,-0.8+0.1*e(U)],[F+0.03,1.57,0],[F-0.02,1.545,0.82]],(K)=>0.036*(1+0.14*T(K*31+U)),Z0(4,9*Q),Z("#6a5338"),{smooth:4})}J.tube(Array.from({length:25},(U,F)=>[y(F/24*n)*0.13,1.72+T(F/24*n)*0.13,0]),[0.02],Z0(5,9*Q),{mat:$0.METAL,col:"#4a443d",rough:0.55},{smooth:1}),v9(J,{r:0.155,h:0.68,bow:0.12,bulb:0.35,seg:30*Q,rows:20*Q,seed:4}),E9(J,{r:0.4,dome:0.31,y:0.66,shape:"dome",gill:0.2,stem:0.15,lobes:0.05,splits:2,seg:60*Q,rings:20*Q,seed:9,droop:0.12});let X=(U,F,K,D=0,G=1)=>J.sheet((O,N)=>{let M=O*n,E=X0(D,G,N)*h0;return[U[0]+T(E)*y(M)*F[0],U[1]+y(E)*F[1],U[2]+T(E)*T(M)*F[2]]},16*Q+4,10*Q+3,K,{closed:!0,flip:!0});for(let U of[-1,1]){X([U*0.066,0.475,0.142],[0.03,0.034,0.024],{mat:$0.EYE,col:"#1a1410",rough:0.06}),X([U*0.066,0.482,0.14],[0.041,0.042,0.032],H,0,0.42),X([U*0.066,0.462,0.138],[0.042,0.036,0.031],H,0.66,1),J.tube([[U*0.13,0.36,0.05],[U*0.21,0.3,0.28],[U*0.225,0.42,0.6]],[0.036,0.028,0.03],Z0(5,10*Q),H,{smooth:5});for(let F=0;F<3;F++)J.tube([[U*0.2,0.4+F*0.034,0.61],[U*0.275,0.405+F*0.034,0.66],[U*0.27,0.402+F*0.034,0.735],[U*0.2,0.4+F*0.034,0.745]],[0.018,0.016,0.015,0.01],Z0(4,7*Q),H,{smooth:4})}J.tube([[-0.04,0.372,0.158],[0,0.384,0.166],[0.04,0.37,0.158]],[0.004,0.008,0.004],5,{mat:$0.SKIN,col:"#4a2a24",rough:0.5},{smooth:3})},cauldron(J,Q,$){let Z={mat:$0.SKIN,col:"#3b3733",rough:0.6,tint:(Y,X,U)=>{let F=0.5+0.8*n0(Y*5,X*5,U*5,4),K=U0(0.52,0.7,n0(Y*2.3+5,X*2.3,U*2.3,4));return[F*(1+0.9*K),F*(1+0.25*K),F*(1-0.2*K)]}},W={mat:$0.SKIN,slot:z0.GLOW,col:"#5c5c50",rough:0.14,glow:0.012,tint:(Y,X,U)=>0.55+0.8*n0(Y*7,X*5,U*7,3)},H=(Y)=>0.012*T(Y*5)+0.01*T(Y*3+1);J.lathe([0,0,0],[[0.6,0.95],[0.63,1.11],[0.7,1.15],[0.79,1.135],[0.8,1.09],[0.735,1.05],[0.725,0.99],[0.8,0.86],[0.862,0.7],[0.868,0.665],[0.852,0.64],[0.83,0.47],[0.7,0.29],[0.42,0.18],[0.001,0.15]],84*Q,Z,{rows:60*Q,warp:([Y,X,U],F)=>{let K=1+0.02*n0(Y*3,X*3,U*3,3)+(X>1?H(F)*0.5:0);return[Y*K,X,U*K]}}),J.sheet((Y,X)=>{let U=Y*n,F=X*0.665;return[y(U)*F,1.045+0.045*n0(y(U)*F*4,T(U)*F*4,2,3)-0.03*X*X,T(U)*F]},56*Q,18*Q,W,{closed:!0,flip:!0});for(let Y=0;Y<13;Y++){let X=Y*2.4,U=0.58*L9((Y+0.5)/13),F=0.035+0.1*e(Y+3)**2;J.sheet((K,D)=>{let G=K*n,O=D*h0*0.55;return[y(X)*U+T(O)*y(G)*F,1.045+y(O)*F*0.9,T(X)*U+T(O)*T(G)*F]},16*Q,8*Q,{...W,rough:0.06,bone:mJ.CAP},{closed:!0,flip:!0,weight:()=>0.6})}for(let Y=0;Y<7;Y++){let X=Y*0.92+e(Y)*0.5,U=0.18+0.5*e(Y+8),F=(K,D)=>[y(X)*K,D,T(X)*K];J.tube([F(0.62,1.09),F(0.72,1.165),F(0.81,1.12),F(0.8,1.03),F(0.815,0.9),F(0.86,1.03-U)],(K)=>(0.055-0.028*K)*(1+0.5*A9(-(((K-0.97)/0.06)**2))),Z0(5,10*Q),W,{smooth:5})}for(let Y=0;Y<3;Y++){let X=Y/3*n+0.5,U=(F,K)=>[y(X)*F,K,T(X)*F];J.tube([U(0.55,0.36),U(0.74,0.26),U(0.78,0.1),U(0.83,0)],[0.11,0.085,0.06,0.075],Z0(5,13*Q),Z,{smooth:5})}for(let Y of[-1,1])J.tube([[Y*0.74,1,-0.07],[Y*0.86,1.02,0],[Y*0.74,1,0.07]],[0.03],Z0(5,9*Q),Z,{smooth:5}),J.tube(Array.from({length:29},(X,U)=>{let F=U/28*n;return[Y*(0.88+0.03*y(F)),0.86+0.155*y(F),0.155*T(F)]}),[0.023],Z0(5,9*Q),{...Z,rough:0.4},{smooth:1});if(J.tube([[0.22,0.95,-0.12],[0.42,1.38,-0.28],[0.6,1.78,-0.42]],(Y)=>0.032*(1+0.1*T(Y*30))+0.02*U0(0.9,1,Y),Z0(5,10*Q),{mat:$0.WOOD,col:"#7a5c3b",rough:0.8,bone:mJ.CAP},{smooth:5,weight:()=>0.5}),J.tube([[-0.3,0.98,0.2],[-0.42,1.2,0.3],[-0.5,1.36,0.36]],(Y)=>0.03+0.035*U0(0.75,0.95,Y)*(1+0.3*T(Y*40)),Z0(5,10*Q),{mat:$0.BONE,col:"#d8cdb0",rough:0.6},{smooth:6}),$<2)for(let[Y,X,U,F]of[[0.3,0.28,0.15,3],[-0.2,-0.3,0.12,5],[0.05,0.42,0.08,7]])E9(J,{at:[Y,0,X],r:U,dome:U*0.6,y:1.06,shape:"dome",gill:0,seg:28*Q,rings:12*Q,seed:F});for(let Y=0;Y<6;Y++){let X=Y/6*n+0.2,U=X+h0+(e(Y+40)-0.5),F=0.95+0.15*e(Y);J.tube([[y(X)*F,0.05,T(X)*F],[y(U)*0.2,0.09+0.05*e(Y+6),T(U)*0.2]],(K)=>0.07*(1+0.12*T(K*21+Y)),Z0(5,9*Q),{mat:$0.WOOD,col:"#1b1512",rough:0.95},{smooth:5})}for(let Y=0;Y<16;Y++){let X=Y*2.4,U=0.62*L9(Y/16),F=0.05+0.04*e(Y+70);J.sheet((K,D)=>{let G=K*n,O=D*h0;return[y(X)*U+T(O)*y(G)*F,0.06+y(O)*F*0.7,T(X)*U+T(O)*T(G)*F]},7,5,{mat:$0.GLOW,col:"#ff6a18",rough:0.8},{closed:!0,flip:!0})}},hearth(J,Q){for(let $=0;$<10;$++){let Z=$/10*n+e($)*0.3,W=0.2+0.1*e($+9),H=0.95+0.12*e($+4),Y=y(Z)*H,X=T(Z)*H;J.sheet((U,F)=>{let K=U*n,D=F*h0,G=[T(D)*y(K),y(D),T(D)*T(K)],O=W*(0.8+0.5*n0(G[0]*1.6+$*3,G[1]*1.6,G[2]*1.6,3));return[Y+G[0]*O*1.15,0.04+G[1]*O*0.8,X+G[2]*O]},18*Q,12*Q,{mat:$0.ROCK,col:"#4a4744",rough:0.9},{closed:!0,flip:!0})}for(let $=0;$<7;$++){let Z=$/7*n+e($+30)*0.5,W=Z+h0+(e($+40)-0.5)*0.9,H=0.62+0.25*e($+50),Y=0.42+0.3*e($+60);J.tube([[y(Z)*H,0,T(Z)*H],[y(Z)*H*0.4,Y*0.6,T(Z)*H*0.4],[y(W)*0.14,Y,T(W)*0.14]],(X)=>0.085*(1-0.35*X)*(1+0.14*T(X*19+$)),Z0(6,11*Q),{mat:$0.WOOD,col:"#1c1613",rough:0.95},{smooth:4})}for(let $=0;$<26;$++){let Z=$*2.4,W=0.56*L9($/26),H=0.05+0.05*e($+70),Y=y(Z)*W,X=T(Z)*W;J.sheet((U,F)=>{let K=U*n,D=F*h0;return[Y+T(D)*y(K)*H,0.05+y(D)*H*0.7,X+T(D)*T(K)*H]},7,5,$%3?{mat:$0.WOOD,col:"#0f0c0b",rough:1}:{mat:$0.GLOW,slot:z0.GLOW,rough:0.8},{closed:!0,flip:!0})}},gate(J,Q,$){let W=$>1?32:80,H=(Y,X,U)=>Array.from({length:W+1},(F,K)=>{let D=K/W*n,G=D*U+Y*n/3,O=2.5+0.07*T(D*3+1)+0.05*T(D*7)+X*y(G);return[y(D)*O,2.3+T(D)*O,X*T(G)]});for(let Y=0;Y<3;Y++)J.tube(H(Y,0.11,5),(X)=>0.095*(1+0.28*T(X*n*4+Y*2)+0.12*T(X*n*13+Y)),Z0(5,11*Q),{mat:$0.WOOD,col:"#5a4632",rough:0.9},{smooth:1});for(let Y=0;Y<2;Y++)J.tube(H(Y*1.5,0.2,4),(X)=>0.026*(1+0.5*T(X*n*9+Y)),Z0(4,6*Q),{mat:$0.GLOW,slot:z0.GLOW,rough:0.5},{smooth:1});for(let Y=0;Y<17;Y++){let X=-0.45+Y/16*(h0+0.9)+0.1*(e(Y)-0.5),U=0.13+0.2*e(Y*3+1),F=0.16+U*(0.7+e(Y*7)),D=y(X)*(2.62+0.5*U),G=(e(Y*5)-0.5)*0.2,O=2.3+T(X)*2.62;J.tube([[y(X)*2.5,2.3+T(X)*2.5,G*0.5],[X0(y(X)*2.5,D,0.8),O+F*0.4,G],[D,O+F,G]],[U*0.2,U*0.15,U*0.17],Z0(5,10*Q),{mat:$0.STEM,slot:z0.STEM,rough:0.7},{smooth:2}),E9(J,{at:[D,0,G],r:U,dome:U*0.6,y:O+F,shape:Y%3?"dome":"flat",gill:0.2,lobes:0.07,seg:30*Q,rings:12*Q,seed:Y+2})}}},R$=new Map;function g6(J,Q=0){let $=I$[J];if(!$)return null;let Z=Q%(C$[J]??1),W=J+Z,H=R$.get(W);if(!H)R$.set(W,H=O$((Y,X)=>{let U=new y6;return $(U,Y*(Y===0.25?0.92:[1,0.8,0.7][X]),X,Z),G$(U)}));return H}var x6=["coral","broad","dome","flat","bell","morel",...Object.keys(I$)].filter((J,Q,$)=>$.indexOf(J)===Q).flatMap((J)=>[0,1,2,3,4].flatMap((Q)=>Array.from({length:C$[J]??1},($,Z)=>[`${J}${Z}/${Q}`,J,Z,Q]))),tF=Promise.all(x6.map(([J,Q,$,Z])=>n8(J).then((W)=>{if(!W)return;let H=new v8;for(let[Y,X,U,F]of W.a)H.setAttribute(Y,new Q9(X,U,F));H.setIndex(new Q9(W.ix,1)),H.index.name="tight",g6(Q,$).userData.put(Z,H)}))),L$=[];if("document"in globalThis){let J=globalThis.requestIdleCallback??(($)=>setTimeout($,50)),Q=()=>{if(L$.shift()?.(),L$.length)J(Q);else setTimeout(Q,500)};Q()}var mY=[["noise",B6],["roots",C6],...x6.map(([J,Q,$,Z])=>[J,()=>{let W=g6(Q,$).userData.lod(Z);return N$(W.index,W.attributes.position.count),{a:Object.entries(W.attributes).map(([H,Y])=>[H,Y.array,Y.itemSize,Y.normalized]),ix:W.index.array}}]),...Q7.map(([J,Q])=>["icon"+J+Q,()=>Y$(J,Q)?.convertToBlob()])],A$=(J)=>ArrayBuffer.isView(J)?[J.buffer]:J&&typeof J==="object"&&!(J instanceof Blob)?Object.values(J).flatMap(A$):[],[uY,dY]=self.name.split("/").map(Number);for(let[J,[Q,$]]of mY.entries())if(J%dY===uY){let Z=null;try{Z=await $()??null}catch{}self.postMessage([Q,Z],[...new Set(A$(Z))])}close();
