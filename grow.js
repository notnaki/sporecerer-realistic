var Ze={glow:["#0c2e44","#00396d","#0069aa","#0098dc","#00cdf9","#0cf1ff","#bbfeff","#fdd2ed"],ember:["#2e0f26","#5a1a30","#9c2f2e","#d9572b","#ff8a2b","#ffb938","#fff0b8","#ffd9e8"],violet:["#1d1040","#34186b","#5a27a8","#8a3fe0","#c05cff","#e98bff","#ffdcff","#8ffcff"],ice:["#141b4c","#222f86","#3c54c4","#6f90f4","#58a6ff","#94ceff","#e2f3ff","#c9b8ff"],frost:["#16233f","#2a3f66","#4a6a94","#7fa3c4","#9ad4f0","#cdf2fb","#ffffff","#8fb0ff"],rot:["#1c0a1c","#3d0c2b","#6e1136","#a81a3c","#e0263f","#ff5a52","#ffd0c0","#c8ff3d"],lime:["#0c2e34","#134c4c","#1e6f50","#33984b","#5ac54f","#b6f04a","#f4ffc4","#ffffff"],gold:["#3a1f1a","#6e3a18","#b4701c","#e8a92c","#ffc935","#ffe66b","#fffbd2","#ffffff"],fly:["#54425f","#8a7490","#cdbcc6","#f4ead8","#c91f37","#f0384a","#ff9d8c","#fff6e0"],brown:["#23140f","#4a2b1a","#7a4b2c","#b07a48","#8f5530","#c08048","#f0c088","#fbe4bc"],bone:["#3b3a4f","#6a6780","#a7a3b0","#e2dcd6","#e4d4b4","#fff1d0","#ffffff","#ffb35c"],ink:["#0a0a18","#1a1a34","#30305c","#50508c","#36367a","#6a62c8","#c8c0ff","#ff4fa0"],pink:["#38142e","#6b2150","#a83a74","#e0669c","#ff7fb4","#ffaad0","#ffe8f4","#fff3a0"],death:["#141a18","#28342c","#4c5c48","#889878","#a8c068","#dcea9c","#fbffe4","#5a2a6a"],moss:["#0c2e44","#134c4c","#1e6f50","#33984b","#33984b","#5ac54f","#b6f04a","#fdd2ed"],amanita:["#4a2430","#8a5c50","#c49a7c","#ecd2ac","#b01c1c","#e23a22","#ff7a52","#fff0d8"],leaf:["#0c2430","#0f3a3c","#17604a","#2f8c4c","#2f8c4c","#5ac54f","#b6f04a","#fdd2ed"],autumn:["#2a1420","#5a2422","#94401f","#c8682a","#c8682a","#f09a34","#ffd47a","#fff0b8"],shade:["#120c26","#20164a","#2f3a7c","#3a70a8","#3a70a8","#4cc0c8","#b4fff0","#ffdcff"],dread:["#0a0c14","#141c26","#26343e","#445864","#161d26","#26322f","#5c7444","#e4f59c"],bark0:["#0a1426","#0e2340","#123a5e","#1c5a82","#00cdf9","#0cf1ff","#bbfeff","#fdd2ed"],bark1:["#180e14","#2e1820","#4c2a28","#744030","#ff8a2b","#ffb938","#fff0b8","#ffd9e8"],bark2:["#120c26","#20163e","#342460","#50388c","#c05cff","#e98bff","#ffdcff","#8ffcff"],bark3:["#0f1430","#18224e","#263674","#3e58a4","#58a6ff","#94ceff","#e2f3ff","#c9b8ff"],bark4:["#140a12","#28101e","#44182a","#6a2838","#e0263f","#ff5a52","#ffd0c0","#c8ff3d"],fur:["#4a1410","#8a2c12","#c44c18","#ec7420","#ff9430","#ffb450","#ffd890","#fff0b8"],skin:["#123040","#1f5468","#33829a","#56aec4","#7cd0dc","#a4e8ee","#d8ffff","#c05cff"],cape:["#0c2820","#14442a","#2a7030","#4f9c34","#6cb83c","#94d84a","#ccf480","#ffc935"],mask:["#4a4a64","#8c8ca4","#c4c6d4","#f0f0ee","#ffffff","#ffffff","#ffffff","#d06cff"],flesh:["#5a4058","#8a6a78","#c49c98","#ecccb4","#ecccb4","#fbe8d0","#fff8ec","#e87a80"],beard:["#3c4668","#6a7a9c","#a4b8cc","#e0ecf4","#c8dcec","#eefaff","#ffffff","#fdd2ed"],robe:["#17102e","#2a1a4e","#432a78","#6240a4","#5a3a98","#7e5cc8","#b49cf0","#ffc935"],robe2:["#0e1c20","#16343a","#1f5558","#2f7c74","#2f7c74","#49a890","#9ce8c4","#ffc935"],robe3:["#24090f","#4a1020","#7c1c2c","#b0323a","#b0323a","#d85a4c","#ffb09c","#ffc935"],wood:["#1a1018","#3a2028","#5e3834","#8a5a48","#8a5a48","#b48462","#e4bc90","#5ac54f"],stone:["#10142a","#1e2744","#344266","#56688c","#56688c","#8296b4","#c4d8e8","#0cf1ff"],face:["#0c0c18","#0c0c18","#0c0c18","#0c0c18","#ffffff","#ffffff","#ffffff","#ff3850"],spore:["#a83a74","#e0669c","#ffaad0","#fdd2ed","#ffaad0","#fdd2ed","#ffffff","#ffffff"]},wr=Object.keys(Ze),li=Object.fromEntries(wr.map((e,t)=>[e,t]));var it=(e,t,n=1,i=1,s=0,r=0,o=0,a=1)=>({dmg:e,cd:t,count:n,area:i,speed:s,dur:r,pierce:o,kb:a}),da={staff:{name:"Staff Blast",desc:"Your own attack: aim it, hold the button. Every fourth blast is a strong one.",evo:"The Last Word",evoDesc:"Every blast is a strong one.",tome:"knees",row:"ember",base:it(14,.36,1,2.1,32,.8,0,2.5),grow:{dmg:.2,cd:.07,count:.25,area:.14,pierce:.6}},bolt:{name:"Spore Bolt",desc:"Homing spores seek the nearest nuisance.",evo:"Spore Barrage",evoDesc:"Every bolt bursts into three more on impact.",tome:"hurry",row:"glow",base:it(13,.85,1,.4,17,2.4,0,1.2),grow:{dmg:.3,cd:.08,count:.5,speed:.15,pierce:.5}},puff:{name:"Puffball Mortar",desc:"Lobs a puffball that pops over a wide area.",evo:"Puffpocalypse",evoDesc:"Explosions scatter a ring of smaller puffballs.",tome:"spread",row:"bone",base:it(26,1.9,1,2.5,11,0,0,3),grow:{dmg:.2,cd:.08,count:.5,area:.12}},bonk:{name:"Staff Bonk",desc:"Swing the staff. Violence, but folksy.",evo:"Gigabonk",evoDesc:"Hits all around. One in six bonks is a GIGABONK: ten times the damage.",tome:"spite",row:"gold",base:it(31,1.1,1,2.9,0,0,0,5),grow:{dmg:.22,cd:.08,area:.1,kb:1}},star:{name:"Shiitake Shuriken",desc:"Throws spinning caps wherever you are facing.",evo:"Shiitake Happens",evoDesc:"Throws in every direction at once.",tome:"many",row:"brown",base:it(14,.7,2,.45,24,.9,1,1),grow:{dmg:.2,cd:.07,count:.5,pierce:1,speed:.12}},web:{name:"Mycelium Web",desc:"Threads around your feet sting and slow.",evo:"Wood Wide Web",evoDesc:"Kills inside the web heal you, and XP nearby comes to you.",tome:"nap",row:"moss",base:it(7.5,.45,1,3.1,0,0,0,0),grow:{dmg:.2,cd:.07,area:.1}},ring:{name:"Fairy Ring",desc:"Toadstools orbit you, clobbering whoever steps in.",evo:"Ring of Regret",evoDesc:"A second ring, wider, spinning the other way. It never stops.",tome:"linger",row:"fly",base:it(28,4.2,3,2.6,2.6,3,0,3),grow:{dmg:.2,cd:.06,count:.6,area:.08,dur:.14,speed:.1}},cap:{name:"Cap Toss",desc:"Your cap goes out. Your cap comes back.",evo:"Frisbeelzebub",evoDesc:"Huge caps that hit harder on the way home and drag monsters along.",tome:"fling",row:"glow",base:it(19,1.6,1,.95,15,1.1,99,1),grow:{dmg:.2,cd:.08,count:.5,area:.12,speed:.1}},stink:{name:"Stinkhorn Cloud",desc:"Leaves clouds of something. Do not ask.",evo:"Eau de Stinkhorn",evoDesc:"Clouds chase monsters and blow up when they fade.",tome:"worse",row:"lime",base:it(6,2.1,1,1.9,0,3.6,0,0),grow:{dmg:.2,cd:.08,count:.4,area:.1,dur:.14}},zap:{name:"Enoki Lightning",desc:"Lightning hops from monster to monster.",evo:"Enokinetic Storm",evoDesc:"Hops twice as far, forks, and always crits.",tome:"remark",row:"frost",base:it(19,1.35,1,5.5,0,0,3,.5),grow:{dmg:.2,cd:.08,count:.4,pierce:1,area:.08}},grumble:{name:"Grumble",desc:"A shockwave of pure disapproval.",evo:"HARRUMPH",evoDesc:"Three waves in a row. Stuns everyone who hears it.",tome:"stem",row:"violet",base:it(28,2.9,1,4.6,14,0,0,8),grow:{dmg:.22,cd:.08,area:.1,kb:1.5}},mine:{name:"Truffle Mines",desc:"Buries truffles that object to being stepped on.",evo:"Trouble Truffles",evoDesc:"Mines hop towards monsters and blow up twice.",tome:"clover",row:"brown",base:it(36,2.2,1,2.3,0,12,0,4),grow:{dmg:.22,cd:.08,count:.5,area:.1}},minion:{name:"Sporelings",desc:"Raises small mushrooms who adore you. Embarrassing.",evo:"Sporeling Union",evoDesc:"They organise: twice the workforce, and every hit goes off with a bang.",tome:"study",row:"glow",base:it(11,.75,2,.7,7,0,0,2),grow:{dmg:.22,cd:.07,count:.6,speed:.08}},beam:{name:"Inkcap Ray",desc:"A sweeping beam of concentrated ink.",evo:"Inkredible Ray",evoDesc:"Two beams, always on, always turning.",tome:"nag",row:"ink",base:it(10.5,4,1,8,1.6,1.7,99,.4),grow:{dmg:.2,cd:.07,area:.1,dur:.14,speed:.05}},drop:{name:"Toadstool Drop",desc:"Drops very heavy mushrooms from a great height.",evo:"Toadfall",evoDesc:"They bounce, landing twice more on somebody else.",tome:"greed",row:"fly",base:it(28,2.4,2,2.1,26,0,0,2),grow:{dmg:.22,cd:.08,count:.6,area:.1}},sentry:{name:"Sprout Sentry",desc:"Plants a mushroom with opinions and good aim.",evo:"Sentry Grove",evoDesc:"Sentries fire triple shots and sprout in threes.",tome:"hoard",row:"pink",base:it(7.5,5.5,1,11,20,9,0,1),grow:{dmg:.2,cd:.07,count:.35,dur:.12,area:.06}},spike:{name:"Sudden Shrooms",desc:"Mushrooms erupt in a line, uninvited.",evo:"Mushrupture",evoDesc:"Erupts in a five-way star and pins monsters in place.",tome:"skin",row:"violet",base:it(26,1.8,1,1.25,18,9,99,4),grow:{dmg:.2,cd:.08,count:.4,area:.1,dur:.1}}},Iu=Object.keys(da);var ci={spite:{name:"Tome of Spite",stat:"dmg",amt:.1,note:"It is mostly underlined passages.",color:"fly"},hurry:{name:"Tome of Hurry Up",stat:"rate",amt:.08,note:"Written in one sitting.",color:"glow"},spread:{name:"Tome of Spread",stat:"area",amt:.1,note:"The centrefold is a map of a stain.",color:"violet"},many:{name:"Tome of Too Many",stat:"count",amt:.4,note:"There are eleven copies of it.",color:"pink"},knees:{name:"Tome of Good Knees",stat:"speed",amt:.06,note:"Fiction.",color:"lime"},stem:{name:"Tome of Thick Stems",stat:"maxHp",amt:18,note:"A stout volume.",color:"moss"},nap:{name:"Tome of Napping",stat:"regen",amt:.5,note:"Most pages are blank. Restful.",color:"frost"},skin:{name:"Tome of Thick Skin",stat:"armor",amt:7,note:"Bound in something leathery.",color:"brown"},remark:{name:"Tome of Sharp Remarks",stat:"crit",amt:.06,note:"Paper cuts guaranteed.",color:"bone"},nag:{name:"Tome of Nagging",stat:"critDmg",amt:.2,note:"It gets worse every chapter.",color:"ink",extra:["crit",.02]},clover:{name:"Tome of Four Gills",stat:"luck",amt:.12,note:"Found it on the ground. Lucky.",color:"lime"},study:{name:"Tome of Studying",stat:"xp",amt:.08,note:"Reads you back.",color:"glow"},hoard:{name:"Tome of Hoarding",stat:"pickup",amt:.25,note:"Everything near it is now his.",color:"gold"},linger:{name:"Tome of Lingering",stat:"dur",amt:.12,note:"The smell never quite leaves.",color:"violet"},fling:{name:"Tome of Flinging",stat:"pspeed",amt:.13,note:"Dented on one corner.",color:"ember",extra:["pierce",.25]},prickle:{name:"Tome of Prickles",stat:"thorns",amt:9,note:"Hold with gloves.",color:"rot"},greed:{name:"Tome of Greed",stat:"gold",amt:.14,note:"Not for lending.",color:"gold"},worse:{name:"Tome of Making It Worse",stat:"curse",amt:.09,note:"More monsters, more spores, more complaints.",color:"death",extra:["xp",.05]}},Pu=Object.keys(ci),fa={badge:{name:"Button Button",rar:0,desc:"A button shaped like a button mushroom.",stats:{dmg:.08}},socks:{name:"Damp Socks",rar:0,desc:"You move faster to get away from the feeling.",stats:{speed:.06}},poultice:{name:"Moss Poultice",rar:0,desc:"Smells like a wall.",stats:{regen:.6}},stem:{name:"Chewy Stem",rar:0,desc:"Chewing it takes the whole run.",stats:{maxHp:20}},lint:{name:"Pocket Lint",rar:0,desc:"Things stick to it.",stats:{pickup:.25}},monocle:{name:"Scratched Monocle",rar:0,desc:"For looking down on people accurately.",stats:{crit:.06}},comb:{name:"Gill Comb",rar:0,desc:"Well-kept gills cast quicker.",stats:{rate:.07}},umbrella:{name:"Bent Parasol",rar:0,desc:"A mushroom under a mushroom.",stats:{armor:7}},boots:{name:"Springy Boots",rar:0,desc:"Landing from a height sends out a small shockwave.",stats:{jump:.15}},dung:{name:"Good Dung",rar:0,desc:"The very best dung.",stats:{xp:.07}},invoice:{name:"Unpaid Invoice",rar:0,desc:"Somebody owes you truffles.",stats:{gold:.18}},sleeves:{name:"Puffed Sleeves",rar:0,desc:"Take up more room.",stats:{area:.08}},letter:{name:"Angry Letter",rar:0,desc:"When hurt, shove everyone nearby away and hurt them back."},match:{name:"Wet Match",rar:0,desc:"8% chance on hit to set a monster on fire."},spare:{name:"Spare Cap",rar:1,desc:"Flap it for an extra jump.",stats:{jumps:1}},vest:{name:"Sporeproof Vest",rar:1,desc:"A shield that grows back when nobody is hitting you.",stats:{shield:18}},toupee:{name:"Explosive Toupee",rar:1,desc:"Foes have a 12% chance to explode when they die."},beads:{name:"Worry Beads",rar:1,desc:"You saw it coming. You always see it coming.",stats:{dodge:.07}},kombucha:{name:"Old Kombucha",rar:1,desc:"Every 30 kills, cast 40% faster for 5 seconds."},pill:{name:"Bitter Pill",rar:1,desc:"You are hard to swallow.",stats:{thorns:16,armor:3}},cauldron:{name:"Leaky Cauldron",rar:1,desc:"Drip poison behind you as you walk."},hook:{name:"Fishing Hook",rar:1,desc:"Every 20 seconds, pull in all the XP on the map."},snack:{name:"Compost Snack",rar:1,desc:"Heal 3 health every 15 kills."},grudge:{name:"Book of Grudges",rar:1,desc:"You remember the big ones.",stats:{elite:.25}},twig:{name:"Snappy Twig",rar:1,desc:"Shots go through one more monster.",stats:{pierce:1,pspeed:.08}},flask:{name:"Frostcap Flask",rar:2,desc:"6% chance on hit to freeze a monster solid for a moment."},brunch:{name:"Second Breakfast",rar:2,desc:"Soup heals twice as much.",stats:{maxHp:45}},violin:{name:"Tiny Violin",rar:2,desc:"The more hurt you are, the harder you hit. Up to +70%."},slippers:{name:"Static Slippers",rar:2,desc:"Shuffling builds a charge. Lightning strikes every 14 metres."},echo:{name:"Echo Shell",rar:2,desc:"12% chance to cast a spell twice."},hog:{name:"Truffle Hog",rar:2,desc:"Logs cost 15% less, and he finds more truffles.",stats:{gold:.25}},mirror:{name:"Mirror Cap",rar:2,desc:"Ignore one hit every 9 seconds."},knife:{name:"Paring Knife",rar:2,desc:"Ordinary monsters below 14% health are peeled."},brows:{name:"Overgrown Eyebrows",rar:2,desc:"Majestic. Slightly in the way.",stats:{area:.18,crit:.08}},leech:{name:"Clingy Leech",rar:2,desc:"It means well.",stats:{leech:.05}},straw:{name:"The Last Straw",rar:3,desc:"When you would die, you refuse, once.",stats:{revive:1}},liqueur:{name:"Death Cap Liqueur",rar:3,desc:"One sip. Hits like a door.",stats:{dmg:.6,maxHp:-25}},scroll:{name:"Endless Scroll",rar:3,desc:"One more shot from every spell. And one more. And one more.",stats:{count:1}},cloud:{name:"Mushroom Cloud",rar:3,desc:"Every 25 seconds, a huge explosion hits a monster near you."},sign:{name:"Do Not Disturb Sign",rar:3,desc:"Foes within 8 metres are 30% slower, out of respect."},compost:{name:"Philosopher's Compost",rar:3,desc:"+3.6% damage for every level you have."},clock:{name:"Stopped Cuckoo Clock",rar:3,desc:"Every 30 seconds, all monsters freeze for 3 seconds."}},Du=Object.keys(fa),pa={button:{name:"Button",hp:14,dmg:8,speed:3,r:.45,scale:1,xp:1,ai:"walk",row:"fly",model:{cap:"dome",style:1,capR:.48},note:"Small, round, and somehow in the way of everything."},enoki:{name:"Enoki Mob",hp:8,dmg:6,speed:4.7,r:.34,scale:.95,xp:1,ai:"walk",row:"bone",model:{cap:"enoki",capR:.3,body:.42,bodyR:.19,eyes:"dot"},note:"Travels in bunches. Thinks in bunches."},puff:{name:"Puffer",hp:24,dmg:16,speed:3.4,r:.52,scale:1.05,xp:2,ai:"bomb",row:"pink",model:{cap:"none",body:.75,bodyR:.42,eyes:"angry"},note:"Holds its breath until it is a problem for someone else."},bruiser:{name:"Portobello Bruiser",hp:95,dmg:16,speed:2.2,r:.85,scale:1.75,xp:6,ai:"walk",row:"brown",kbRes:.6,model:{cap:"broad",capR:.62,dome:.32,bodyR:.3,arms:!0},note:"Lifts logs. Will tell you about it."},spitter:{name:"Inkspitter",hp:26,dmg:10,speed:2.7,r:.45,scale:1.1,xp:3,ai:"shoot",row:"ink",model:{cap:"bell",style:4,capR:.36,dome:.66,eyes:"glow",bodyR:.2},note:"Poor manners, excellent range."},stinker:{name:"Stinkhorn",hp:42,dmg:9,speed:2.5,r:.45,scale:1.15,xp:3,ai:"walk",row:"lime",model:{cap:"morel",capR:.26,dome:.26,body:.8,bodyR:.18,eyes:"dot",bodyRow:li.moss},note:"You will smell it before you see it. You will smell it after, too."},knight:{name:"Morel Knight",hp:75,dmg:18,speed:2.6,r:.55,scale:1.3,xp:5,ai:"charge",row:"gold",kbRes:.4,model:{cap:"morel",capR:.4,dome:.4,arms:!0,extra:"shield"},note:"Has a code of honour. It is mostly running at people."},veil:{name:"Veiled Lady",hp:32,dmg:10,speed:3.7,r:.5,scale:1.1,xp:3,ai:"fly",row:"frost",model:{cap:"bell",capR:.34,dome:.5,feet:!1,body:.7,bodyR:.14,eyes:"glow",extra:"skirt"},note:"Floats. Judges."},truffle:{name:"Burrower",hp:50,dmg:17,speed:3.6,r:.6,scale:1.05,xp:4,ai:"burrow",row:"brown",model:{cap:"none",body:.5,bodyR:.4,eyes:"one",mouth:!0},note:"Expensive, underground, and very angry about being found."},twin:{name:"Twincap",hp:46,dmg:11,speed:3,r:.6,scale:1.25,xp:2,ai:"walk",row:"violet",model:{cap:"dome",style:2,capR:.55,eyes:"many"},note:"Pop one, get two. The economy of the forest."},husk:{name:"Cordyceps Husk",hp:62,dmg:15,speed:3.5,r:.5,scale:1.2,xp:4,ai:"walk",row:"ember",model:{cap:"none",body:.85,bodyR:.22,eyes:"glow",arms:!0,extra:"vines"},note:"Falls over. Gets up. Does not discuss it."},bard:{name:"Chanterelle Bard",hp:55,dmg:7,speed:2.8,r:.5,scale:1.15,xp:7,ai:"bard",row:"gold",model:{cap:"trumpet",capR:.5,dome:.55,eyes:"dot",mouth:!0},note:"The music makes them faster. It makes you furious."},shelf:{name:"Bracket Brute",hp:150,dmg:16,speed:2,r:.85,scale:1.7,xp:8,ai:"walk",row:"rot",kbRes:.8,model:{cap:"flat",capR:.55,dome:.14,body:.8,bodyR:.34,arms:!0,extra:"shield"},note:"A shelf. A shelf that hates you. Shrugs off small hits."},frost:{name:"Snow Ear",hp:38,dmg:11,speed:3.3,r:.48,scale:1.1,xp:3,ai:"walk",row:"frost",model:{cap:"trumpet",capR:.44,dome:.3,body:.4},note:"Its touch is chilly. So is its personality."},golden:{name:"Golden Button",hp:90,dmg:0,speed:7.2,r:.45,scale:1.05,xp:10,ai:"flee",row:"gold",model:{cap:"dome",capR:.5,eyes:"dot"},note:"Full of truffles. Knows it."},reaper:{name:"Death Cap",hp:700,dmg:34,speed:5,r:.6,scale:1.6,xp:14,ai:"walk",row:"dread",kbRes:.9,model:{cap:"broad",style:1,capR:.55,dome:.4,body:.8,eyes:"glow",extra:"skirt"},note:"Comes for anyone who overstays."},beetle:{name:"Stag Beetle",hp:85,dmg:17,speed:2.7,r:.65,scale:1.25,xp:5,ai:"charge",row:"shade",kbRes:.5,model:{beast:"beetle"},note:"Lowers its head and stops listening. We have that in common."},snail:{name:"Garden Snail",hp:120,dmg:13,speed:1.7,r:.7,scale:1.35,xp:6,ai:"walk",row:"autumn",kbRes:.7,model:{beast:"snail"},note:"Slow. Armoured. Leaves a trail and no apology."},toad:{name:"Bog Toad",hp:44,dmg:10,speed:6.4,r:.55,scale:1.1,xp:3,ai:"hop",row:"leaf",model:{beast:"toad"},note:"Do not let them sit down. They always want to sit down."},moth:{name:"Lamp Moth",hp:20,dmg:9,speed:5,r:.45,scale:.72,xp:2,ai:"fly",row:"ember",model:{beast:"moth"},note:"Thinks the staff is a lamp. Thinks everything is a lamp."},spider:{name:"Wolf Spider",hp:30,dmg:12,speed:5.2,r:.5,scale:1,xp:3,ai:"walk",row:"robe",model:{beast:"spider"},note:"Eight legs, zero boundaries."},hedgehog:{name:"Hedgehog",hp:58,dmg:16,speed:3,r:.5,scale:1.1,xp:4,ai:"roll",row:"brown",kbRes:.3,model:{beast:"hedgehog"},note:"Adorable at a distance of four metres or more."},gnome:{name:"Garden Gnome",hp:34,dmg:11,speed:3.3,r:.42,scale:1.05,xp:3,ai:"shoot",row:"fly",model:{beast:"gnome"},note:"They moved in next door. They have a shovel and a petition."},slug:{name:"Leopard Slug",hp:70,dmg:10,speed:1.9,r:.6,scale:1.25,xp:4,ai:"walk",row:"violet",kbRes:.4,model:{beast:"slug"},note:"Eats mushrooms. Makes eye contact while doing it."},cage:{name:"Cage",hp:120,dmg:0,speed:0,r:.8,scale:1.5,xp:0,ai:"still",row:"brown",kbRes:1,prop:!0,model:{beast:"cage"},note:""},cauldron:{name:"Soup Pot",hp:260,dmg:15,speed:0,r:.9,scale:1.6,xp:0,ai:"lob",row:"lime",kbRes:1,prop:!0,model:{beast:"pot"},note:""},thief:{name:"Thief",hp:120,dmg:0,speed:7.5,r:.45,scale:1.2,xp:12,ai:"flee",row:"pink",model:{cap:"bell",capR:.4,dome:.55,eyes:"dot",extra:"pack"},note:"Was told to run. Has not stopped since."},baron:{name:"Baron Portobello",hp:3200,dmg:22,speed:3,r:3.2,scale:7.4,xp:60,ai:"boss",row:"brown",kbRes:1,model:{cap:"broad",capR:.68,dome:.34,bodyR:.32,arms:!0,extra:"stache monocle crown"},note:"Owns the hollow on paper. Has the paper."},judge:{name:"Judge Croaker",hp:3600,dmg:24,speed:3.3,r:3.1,scale:6.6,xp:70,ai:"boss",row:"leaf",kbRes:1,model:{beast:"toad",body:.98,extra:"wig gavel"},note:"Presides over the fen. Sat on your cousin. That is what the stool is for."},choir:{name:"The Chanterelle Choir",hp:1700,dmg:22,speed:3,r:2.1,scale:5.4,xp:40,ai:"boss",row:"violet",kbRes:1,model:{cap:"trumpet",capR:.55,dome:.6,arms:!0,mouth:!0,eyes:"sleepy",extra:"robe"},note:"Three voices. One note. The wrong one."},empress:{name:"Her Grace the Moon Moth",hp:5200,dmg:26,speed:4,r:2.7,scale:7,xp:90,ai:"boss",row:"frost",kbRes:1,model:{beast:"moth",body:.88,extra:"crown"},note:"Has eaten every jumper in the kingdom. Is still cold."},deathcap:{name:"Mortimer, the Old Death Cap",hp:7200,dmg:30,speed:3.6,r:2.9,scale:7.6,xp:120,ai:"boss",row:"death",kbRes:1,model:{cap:"broad",capR:.66,dome:.5,arms:!0,eyes:"glow",extra:"robe scythe stache horn"},note:"Shared a house with you for two years. Never did the dishes. Says he can explain."},quiet:{name:"The Quiet",hp:26e3,dmg:46,speed:4.1,r:1.7,scale:3.1,xp:150,ai:"boss",row:"bone",kbRes:1,model:{look:{cap:"tall",row:"bone",style:0,cape:"beard",fur:"beard",dome:1.3}},note:"Looks just like you. Better manners. Never says a word."},gran:{name:"Gran",hp:14,dmg:0,speed:0,r:.45,scale:1,xp:0,ai:"still",row:"bone",prop:!0,model:{cap:"dome",style:1,capR:.48,eyes:"sleepy"},note:""}},Nu=Object.keys(pa);var xs={hollow:{name:"Glowcap Hollow",tag:"Home. Everyone else thinks so too.",hp:1,dmg:1,boss:"baron",minis:["snail","bruiser"],swarm:"enoki",world:{env:"hollow",main:"glow",accent:"violet",bloom:"pink",leaf:"leaf",bark:"bark0",regions:["grove","woods","meadow","crags","marsh","ruins"],hill:5,mesa:4.2,rise:0},phases:[{at:0,mix:{button:3,enoki:1}},{at:1,mix:{button:4,enoki:3,moth:1}},{at:2.5,mix:{button:3,gnome:2,puff:2,enoki:2}},{at:4,mix:{button:3,bruiser:1,gnome:2,snail:1,moth:2}},{at:6,mix:{hedgehog:2,bruiser:1.4,spitter:2,twin:2,enoki:3}},{at:8,mix:{twin:3,beetle:2,bruiser:2,knight:1.6,gnome:2,spider:2}}],outro:'The Baron has surrendered the deed. It says "forest, haunted, as is". The noise is coming from further in.'},fen:{name:"Rustgill Fen",tag:"Damp. Itchy. Smells like a foot.",hp:1.1,dmg:1,boss:"judge",minis:["toad","shelf"],swarm:"toad",world:{env:"fen",main:"ember",accent:"gold",bloom:"gold",leaf:"autumn",bark:"bark1",regions:["marsh","woods","marsh","meadow","bones","grove"],hill:4.5,mesa:2.6,rise:-.7},phases:[{at:0,mix:{toad:2,enoki:3}},{at:1,mix:{toad:3,stinker:1.4,button:2}},{at:2.5,mix:{slug:2,puff:2,toad:3}},{at:4,mix:{truffle:2,stinker:2,snail:1.5,moth:3}},{at:6,mix:{shelf:1,toad:3,puff:2.5,spider:2,slug:2}},{at:8,mix:{shelf:1.6,stinker:2,truffle:2,beetle:2,toad:4}}],outro:"Case dismissed. Under the bench there is a hole, and somebody in it is singing."},under:{name:"Violet Undercroft",tag:"Something down here hums. Off-key.",hp:1.6,dmg:1.15,boss:"choir",bossN:3,minis:["spider","beetle"],swarm:"spider",world:{env:"under",main:"violet",accent:"glow",bloom:"glow",leaf:"shade",bark:"bark2",regions:["grove","crags","ruins","crags","meadow","woods"],hill:7,mesa:5.5,rise:9,swap:{flat:"coral",button:"enoki"}},phases:[{at:0,mix:{spider:2,enoki:3}},{at:1,mix:{veil:1.5,spider:3,button:2}},{at:2.5,mix:{veil:2,twin:2,spitter:1.5,beetle:1}},{at:4,mix:{bard:.6,twin:3,veil:2,spider:3}},{at:6,mix:{bard:.8,beetle:2,veil:2.5,husk:2,slug:1.5}},{at:8,mix:{bard:1,husk:3,knight:2,veil:3,spider:4}}],outro:"Silence at last. Lovely. It lasted four seconds, and then it started to snow."},reach:{name:"Frostcap Reach",tag:"Cold enough to preserve a grudge.",hp:2.4,dmg:1.4,boss:"empress",minis:["hedgehog","husk"],swarm:"moth",ice:!0,world:{env:"reach",main:"ice",accent:"glow",bloom:"violet",leaf:"ice",bark:"bark3",regions:["woods","crags","grove","marsh","ruins","meadow"],hill:8,mesa:5,rise:24,swap:{tree:"pine",broad:"bell",dome:"enoki"}},phases:[{at:0,mix:{frost:2,enoki:3}},{at:1,mix:{frost:3,moth:3,hedgehog:1}},{at:2.5,mix:{frost:2,gnome:3,hedgehog:2}},{at:4,mix:{husk:2,frost:3,moth:4,snail:1}},{at:6,mix:{husk:2,shelf:1.2,hedgehog:3,gnome:3}},{at:8,mix:{shelf:2,husk:3,bard:.8,moth:4,beetle:2}}],outro:"Her Grace flutters off toward the moon. Beneath the ice the roots all run one way, and they are all rotten."},heart:{name:"The Rotheart",tag:"Where it all went off.",hp:3.2,dmg:1.6,boss:"deathcap",minis:["shelf","reaper"],swarm:"husk",world:{env:"heart",main:"rot",accent:"death",bloom:"lime",leaf:"death",bark:"bark4",regions:["bones","woods","grove","ruins","crags","marsh"],hill:6.5,mesa:5,rise:7,swap:{button:"morel",pine:"tree"}},phases:[{at:0,mix:{husk:1,spider:2,button:2}},{at:1,mix:{husk:2,twin:2,spider:3}},{at:2.5,mix:{stinker:2,husk:2,beetle:2}},{at:4,mix:{shelf:1.5,truffle:2,veil:3,slug:2}},{at:6,mix:{shelf:2,knight:3,bard:1,husk:3,hedgehog:2}},{at:8,mix:{shelf:2,reaper:.35,beetle:3,husk:3,spider:4,bard:.8}}],outro:"Mortimer has put the spoon down. It is quiet at last. It is a bit too quiet."}},ma=Object.keys(xs);var ga={fly:{name:"Old Fly Agaric",look:{cap:"tall",row:"amanita",style:0,cape:"cape",fur:"fur"},spell:"bolt",desc:"His own head. Warts and all. Gets angrier with experience.",stats:{},perLevel:["dmg",.024]},puff:{name:"Short Fuse",look:{cap:"button",row:"pink",style:1,cape:"robe3",fur:"robe",r:.66,dome:.6},spell:"puff",desc:"Round. Explosive. A bit much for daytime.",stats:{area:.15},perLevel:["area",.014]},morel:{name:"High Horse",look:{cap:"morel",row:"brown",style:3,cape:"robe2",fur:"autumn",r:.72},spell:"bonk",desc:"The morel high ground. Sturdy and slow.",stats:{armor:12,maxHp:30,speed:-.08},perLevel:["maxHp",3.6]},enoki:{name:"Bad Hair Day",look:{cap:"broad",row:"frost",style:2,cape:"shade",fur:"beard",r:.62,dome:.4},spell:"zap",desc:"Conducts electricity. And himself, very quickly.",stats:{speed:.12,maxHp:-20},perLevel:["rate",.014]},glow:{name:"Night Light",look:{cap:"tall",row:"glow",style:0,cape:"robe",fur:"shade",warts:!1,curl:.8},spell:"web",desc:"Glows in the dark. Cannot sleep because of it.",stats:{regen:.5,pickup:.2},perLevel:["regen",.07]},ink:{name:"The Drip",look:{cap:"bell",row:"ink",style:4,cape:"robe",fur:"shade",r:.58,dome:1,curl:.2},spell:"beam",desc:"Ruins every carpet he owns.",stats:{crit:.05},perLevel:["crit",.014]},gold:{name:"Sunday Best",look:{cap:"flat",row:"gold",style:0,cape:"robe3",fur:"brown",r:.82,dome:.3},spell:"mine",desc:"For funerals and debt collection.",stats:{gold:.25},perLevel:["luck",.02]},frost:{name:"Winter Growth",look:{cap:"button",row:"bone",style:0,cape:"shade",fur:"beard",r:.6,dome:.7},spell:"star",desc:"Dormant until provoked. Slips out of trouble.",stats:{dodge:.1},perLevel:["pspeed",.024]},stink:{name:"Unwashed",look:{cap:"tall",row:"lime",style:4,cape:"autumn",fur:"leaf",warts:!1,curl:1.2,dome:1.1},spell:"stink",desc:"He has his own weather.",stats:{dur:.2,thorns:8},perLevel:["dur",.02]},pink:{name:"Pretty in Spite",look:{cap:"broad",row:"pink",style:1,cape:"robe",fur:"ember",r:.9,dome:.42},spell:"ring",desc:"He did not choose the colour. Do not mention the colour.",stats:{jumps:1,pickup:.3},perLevel:["speed",.01]},brood:{name:"Reluctant Father",look:{cap:"dome",row:"glow",style:1,cape:"cape",fur:"autumn",r:.7,dome:.55},spell:"minion",desc:"Things keep growing on him. They call him Dad.",stats:{xp:.1},perLevel:["xp",.01]},boom:{name:"Loud Cap",look:{cap:"bounce",row:"violet",style:2,cape:"robe3",fur:"robe",r:.84,dome:.4},spell:"grumble",desc:"Not a volume problem. A people problem.",stats:{kb:.3,maxHp:15},perLevel:["kb",.05]},garden:{name:"Green Thumb",look:{cap:"flat",row:"moss",style:1,cape:"leaf",fur:"brown",r:.86,dome:.34},spell:"sentry",desc:"He grew it himself. He talks to it. It answers.",stats:{regen:1,dur:.1},perLevel:["area",.012]},death:{name:"Mortimer's Cap",look:{cap:"tall",row:"death",style:0,cape:"robe3",fur:"ink",curl:1.1,dome:1.45},spell:"drop",desc:"Still warm. Half the health, half again the harm.",stats:{maxHp:-50,dmg:.5,curse:.15},perLevel:["critDmg",.05]}},Uu=Object.keys(ga),ys={spite:{name:"Old Spite",stat:"dmg",amt:.05,ranks:10,cost:60,grow:1.5},bark:{name:"Bark",stat:"maxHp",amt:10,ranks:10,cost:50,grow:1.45},moss:{name:"Moss",stat:"regen",amt:.2,ranks:5,cost:80,grow:1.7},hide:{name:"Tough Hide",stat:"armor",amt:3,ranks:6,cost:90,grow:1.65},quick:{name:"Quick Gills",stat:"rate",amt:.03,ranks:8,cost:100,grow:1.6},legs:{name:"Spare Knees",stat:"speed",amt:.03,ranks:5,cost:70,grow:1.7},wide:{name:"Personal Space",stat:"area",amt:.04,ranks:6,cost:90,grow:1.6},eye:{name:"Withering Stare",stat:"crit",amt:.02,ranks:6,cost:80,grow:1.6},luck:{name:"Four-Gilled Clover",stat:"luck",amt:.06,ranks:6,cost:90,grow:1.65},brain:{name:"Ripe Mind",stat:"xp",amt:.04,ranks:6,cost:80,grow:1.6},purse:{name:"Deep Pockets",stat:"gold",amt:.08,ranks:5,cost:60,grow:1.6},reach:{name:"Grabby Roots",stat:"pickup",amt:.12,ranks:5,cost:50,grow:1.6},reroll:{name:"Second Opinion",amt:1,ranks:5,cost:100,grow:1.8,desc:"Rerolls"},banish:{name:"Blocked List",amt:1,ranks:5,cost:100,grow:1.8,desc:"Banishes"},shelf:{name:"Longer Shelf",amt:1,ranks:2,cost:700,grow:4,desc:"Tome slots"},sleeve:{name:"Another Sleeve",amt:1,ranks:2,cost:900,grow:4,desc:"Spell slots"},wind:{name:"Second Wind",stat:"revive",amt:1,ranks:1,cost:2500,grow:1},many:{name:"Budding",stat:"count",amt:1,ranks:1,cost:4e3,grow:1}},ku=Object.keys(ys);var ba={rain:{name:"Rain",when:"in the rain",tag:"You heal faster",note:"Mushrooms love rain. He will not admit it.",add:{regen:1.5}},gale:{name:"Wind",when:"in strong wind",tag:"You run faster and jump higher",note:"Hold on to your cap. It is your head.",add:{speed:.12,jump:.3}},mist:{name:"Mist",when:"in the mist",tag:"More hits miss you",note:"If you cannot see them, they cannot see you.",add:{dodge:.15}},spores:{name:"Spore fall",when:"during a spore fall",tag:"You earn more XP",note:"Every mushroom has let go at once. Do not breathe in.",add:{xp:.4}},moon:{name:"Big moon",when:"under a big moon",tag:"Twice the truffles, tougher monsters",note:"It does this now and then. Nobody sleeps.",add:{gold:1,curse:.35}}},Fu=Object.keys(ba);var Re=24,hi="#0c0c18",Ye=Math.PI*2,{abs:se,cos:tn,max:Ct,min:sn,round:We,sin:Rt}=Math,Pe=(e,t)=>Math.sqrt(e*e+t*t),en=[],Er=()=>Array(Re*Re).fill(""),Tr=(e,t)=>e>=0&&t>=0&&e<Re&&t<Re?en[t*Re+e]:"",Xt=(e,t,n)=>{if(e>=0&&t>=0&&e<Re&&t<Re)en[t*Re+e]=n},rn=(e)=>{for(let t=0;t<Re;t++)for(let n=0;n<Re;n++)e(n,t)},_a=(e)=>e==="k"?hi:Ze[e.slice(0,-1)][+e.slice(-1)],x=(e,...t)=>{for(let n=0;n<t.length;n+=2)Xt(Math.floor(t[n]),Math.floor(t[n+1]),_a(e))},xa=new Set(["glow","ember","violet","frost","rot","lime","gold","pink","death","cape","fur","skin"]),zi=(e)=>{let[t,n]=e.split(":"),i=Ze[t];if(!n&&(t==="fly"||t==="amanita"))return[i[6],i[5],i[4],Ze.robe3[2],Ze.robe3[1]];return[...n??(xa.has(t)?"65432":"65321")].map((s)=>i[+s])},ws=[0,1,0,-1,1,0,-1,0,1,-1,0,1,1,0,-1,0],te=(e,t,n=!1)=>{let i=zi(t),s=Re+2,r=new Uint8Array(s*s),o=Re,a=Re,l=0,c=0;for(let f=-1;f<=Re;f++)for(let d=-1;d<=Re;d++)if(e(d,f))r[(f+1)*s+d+1]=1,o=sn(o,d),a=sn(a,f),l=Ct(l,d),c=Ct(c,f);let h=l-o+1,u=c-a+1;rn((f,d)=>{let p=(d+1)*s+f+1;if(!r[p])return;let g=!r[p-s],m=!r[p+s],_=!r[p-1],v=!r[p+1],w=u>5?ws[f*5+a&15]*.8:0,S=n?Pe((f-o)/h-.32,(d-a+w*.6)/u-.3)*1.25:(f-o)/h*.3+(d-a+w)/u*.8;Xt(f,d,i[g?m?1:0:m?_?3:4:_?v?1:0:v?3:S<.36?1:S<.68?2:3])})},ui=(e,t)=>{let n=se(t-We(t)),i=Ct(0,Math.floor(e-n))+n;return Pe(i,.3*i+.72)},O=(e,t,n,i,s)=>{let r=ui(n,e),o=ui(i,t);te((a,l)=>((a-e)/r)**2+((l-t)/o)**2<=1,s,!0)},P=(e,t,n,i,s,r=0)=>te((o,a)=>{let l=sn(o-e,e+n-1-o),c=sn(a-t,t+i-1-a);return l>=0&&c>=0&&l+c>=r},s),Cr=0,Ts=(e,t,n,i,s,r)=>{let o=s-n,a=r-i,l=Ct(0,sn(1,((e-n)*o+(t-i)*a)/(o*o+a*a||1)));return Cr=l,Pe(e-n-o*l,t-i-a*l)},ya=(e)=>(t,n)=>{let i=!1;for(let s=0,r=e.length-2;s<e.length;r=s,s+=2){if(Ts(t,n,e[r],e[r+1],e[s],e[s+1])<.36)return!0;if(e[s+1]>n!==e[r+1]>n&&t<(e[r]-e[s])*(n-e[s+1])/(e[r+1]-e[s+1])+e[s])i=!i}return i},K=(e,t)=>te(ya(e),t),J=(e,t,n,i=t)=>te((s,r)=>{let o=e.length/2-1;for(let a=0;a<o;a++)if(Ts(s,r,e[a*2],e[a*2+1],e[a*2+2],e[a*2+3])<=t+(i-t)*(a+Cr)/o)return!0;return!1},n),y=(e,...t)=>{for(let n=0;n+3<t.length;n+=2){let i=Ct(se(t[n+2]-t[n]),se(t[n+3]-t[n+1]),1);for(let s=0;s<=i;s++)x(e,We(t[n]+(t[n+2]-t[n])*s/i),We(t[n+1]+(t[n+3]-t[n+1])*s/i))}},Ve=(e,t,n,i,s,r=0,o=1)=>te((a,l)=>se(Pe(a-e,l-t)-n)<=i/2&&((Math.atan2(l-t,a-e)/Ye-r)%1+1)%1<=o-r,s),yt=(e,t,n=!1)=>te((i,s)=>{for(let r=0;r<e.length;r+=3)if(Pe(i-e[r],s-e[r+1])<=e[r+2])return!0;return!1},t,n),W=(e,t,n,i,s=i,r=i)=>n.trim().split(/\s*[/\n]\s*/).forEach((o,a)=>[...o].forEach((l,c)=>{if(l===".")return;let h=l.charCodeAt(0);Xt(e+c,t+a,l==="#"?hi:h<58?Ze[i][h-48]:h>96?Ze[s][h-97]:Ze[r][h-65])})),Rr=()=>{let e=[...en],t=(n,i)=>n>=0&&i>=0&&n<Re&&i<Re&&!!e[i*Re+n]&&e[i*Re+n]!==hi;rn((n,i)=>{if(!e[i*Re+n]&&(t(n-1,i)||t(n+1,i)||t(n,i-1)||t(n,i+1)))Xt(n,i,hi)})},b=(e)=>{let t=en;en=Er(),e(),Rr(),en=en.map((n,i)=>n||t[i])},Hn=(e)=>rn((t,n)=>{if(e(t,n))Xt(t,n,"")}),fe=(e,t,n,i,s,{a:r=0,g:o=2.4,p:a=2,spots:l=[]}={})=>{let c=tn(r),h=Rt(r),u=s.split(":")[0],f=(g,m)=>(g-e)*c+(m-t)*h,d=(g,m)=>(m-t)*c-(g-e)*h;rn((g,m)=>{let _=f(g,m),v=d(g,m);if(v>0&&(_/(n-.7))**2+(v/o)**2<=1)Xt(g,m,Ze[u][We(se(_)*1.2-v)&1?1:2])});let p=(g,m)=>{let _=d(g,m);return _<=.5&&(se(f(g,m))/n)**a+(Ct(0,-_)/i)**a<=1};te(p,s),rn((g,m)=>{if(!p(g,m))return;let _=f(g,m),v=d(g,m);if(v>-.5)return Xt(g,m,zi(s)[0]);for(let w=0;w<l.length;w+=3)if(((_-l[w])/l[w+2])**2+((v-l[w+1])/(l[w+2]*.8))**2<=1)Xt(g,m,Ze[u][7])})},Oi=(e,t,n,i,s)=>{te((r,o)=>o>=t&&o<=n&&se(r-e)<=i/2+(o>n-2?.8:0),s),rn((r,o)=>{if(o===t&&se(r-e)<=i/2)Xt(r,o,zi(s)[4])})},va=[-.45,-.45,.2,.15,-.65,.16,.55,-.35,.16,0,-.25,.12],vt=(e,t)=>va.map((n,i)=>i%3===1?n*t:n*e),Wt=(e,t,n,i,s,r,o,a,l)=>b(()=>{Oi(e,t,s,r,a),fe(e,t,n,i,o,l)}),nn=(e,t,n,i="bone")=>b(()=>W(e,t,"..666../.65554./6575474/6666666/..cb.../..db.../..db...",n,i)),pt=(e,t,n,i="bone")=>b(()=>W(e,t,".665./65754/66666/..c../..b..",n,i)),Ue=(e,t,n,i=1)=>{y(`${n}5`,e-i,t,e+i,t),y(`${n}5`,e,t-i,e,t+i),x(`${n}6`,e,t)},ht=(e,t,n,i,s,r,o=0)=>K(Array.from({length:s*2},(a,l)=>{let c=(l/s/2+o)*Ye,h=l%2?n:i;return[e+tn(c)*h,t+Rt(c)*h]}).flat(),r),zn=(e,t,n,i,s,r)=>b(()=>{J([e-i,t+i,e-1,t+1],.4,s,n*.8),b(()=>O(e,t,n,n,r))}),Et=()=>{te((e,t)=>t>17&&t<23&&((e-11.5)/10.4)**2+((t-23)/5.2)**2<=1,"brown:32110"),x("brown3",6,20,15,21,18,20),x("moss5",4,19,19,19),x("moss4",3,20,20,20,8,18)},Ms=(e,t,n,i)=>te((s,r)=>{let o=se(s-e),a=r-t;return Pe(o-n*.94,a)<=n||a>0&&a<=n*.7&&o<=n||a>n*.7&&o+a<=n*2.35},i),je=(e,t,n,i=!0)=>{let s=(r,o)=>{for(let a=1+r;a<=18+r;a++)for(let l=2+r;l<=17+r;l++)x(o,l,a)};if(s(4,n),s(3,"bone1"),s(2,"bone3"),s(1,"bone5"),x(n,3,19,4,20,5,21,18,2,19,3,20,4),P(2,1,16,18,e),y(n,4,2,4,17),x(`${t}5`,2,4,3,4,2,14,3,14),x(`${t}3`,4,4,4,14),i)x(`${t}5`,15,1,16,1,17,1,17,2,17,3),x(`${t}4`,17,16,17,17,15,18,16,18),x(`${t}3`,16,2,16,17,17,18)},Bi={staff:[()=>{b(()=>{J([2.5,21.5,9,15],1.2,"wood"),x("wood6",4,19,6,17)}),b(()=>fe(10,14,4.6,4.4,"glow",{a:.78,g:1.4,spots:[-1.5,-2,1]})),zn(18,5.5,3.6,5,"ember:54322","ember"),x("gold6",13,3,21,11,15,15,9,8),x("gold7",17,4,18,4,17,5)},()=>{ht(16.5,7,5,9.5,9,"ember:65432",.02),b(()=>{J([2.5,21.5,9,15],1.6,"wood"),x("gold5",4,19,6,17)}),b(()=>fe(10,14,5.2,5,"gold",{a:.78,g:1.6,spots:[-1.5,-2.4,1.2]})),zn(17,6.5,4.6,4,"gold:65432","gold"),x("gold7",15,5,16,5,15,6),x("rot4",3,5,21,18),x("ember5",6,3,20,15)}],bolt:[()=>{y("glow3",2,14,7,9),y("glow3",10,21,15,16),y("glow2",4,16,6,14),zn(15.5,7.5,5.6,13,"glow:43322","glow"),x("glow6",13,5,14,5,13,6,14,6),x("spore2",4,9,5,9,4,10,5,10,14,20,15,20,14,21,15,21),x("spore3",9,4,20,16)},()=>{zn(6.5,6,3.2,5,"ember:54322","glow"),zn(17.5,17,3.2,8,"ember:54322","glow"),zn(15.5,7.5,5.2,12,"ember:65432","glow"),Ue(20,2,"gold"),Ue(10,2,"gold"),x("gold6",21,13,3,12,9,21),x("spore2",21,12,12,21)}],puff:[()=>{P(9,19,6,3,"bone:32110",1),O(11.5,15,9,7,"bone"),x("bone2",7,13,11,16,16,15,15,12,8,17,18,12,5,16),x("bone1",13,18,17,17,6,11),b(()=>O(11.5,8.5,3,1.5,"bone:32221")),y("k",10,8,13,8),b(()=>W(5,1,"....6666...../.6666555.665./665555545554./6555544455443/.55444.44443./....4444....","ember")),x("ember5",3,5,20,6,2,2,21,1),x("ember4",4,8,19,9)},()=>{ht(11.5,11.5,6.5,11,8,"ember:54432",.0625),b(()=>O(11.5,11.5,5.7,5.5,"bone")),W(8,9,"##....##/.##..##./.#g##g#./......../..####../.#....#.","ember","ember"),x("ember5",7,13,16,13),x("ember4",7,14,16,14);for(let e=0;e<8;e++)b(()=>O(We(11.5+9*tn(e/8*Ye)+.5)-.5,We(11.5+9*Rt(e/8*Ye)+.5)-.5,1.6,1.6,"bone"))}],bonk:[()=>{ht(14.5,9,5.6,9.6,10,"gold:65443",.02),b(()=>{J([2.5,21.5,13,11],1.3,"wood"),x("wood6",5,18,8,15)}),b(()=>fe(13.5,10,6,5.8,"glow",{a:.78,g:1.8,spots:[-2.5,-2.5,1.2,2,-2.5,1]})),x("gold6",3,8,6,3,19,20,22,15)},()=>{ht(14,10,6.5,12.5,9,"ember:54332",.02),ht(14,10,4,9,9,"gold:66554",.02),b(()=>{J([2.5,21.5,12,12],1.7,"wood"),x("gold5",5,18,6,19,8,15,9,16)}),b(()=>fe(13,11,8.6,8,"gold",{a:.78,spots:[-3,-3,1.7,3,-4,1.4,.5,-1.5,1]})),x("rot4",3,3,21,21,3,11),x("ember5",2,7,18,21)}],star:[()=>{te((e,t)=>{let n=e-11.5,i=t-11.5,s=Pe(n,i),r=((Math.atan2(i,n)/Ye*4+s*.045)%1+1)%1;return s<=4.4+7*(1-r)**1.5},"brown"),b(()=>O(11.5,11.5,4.2,4.2,"brown:65421")),W(9,9,"7....7/.7..7./..77../..77../.7..7./7....7","brown")},()=>{te((e,t)=>{let n=e-11.5,i=t-11.5,s=Pe(n,i),r=((Math.atan2(i,n)/Ye*8+s*.05)%1+1)%1;return s<=6+5.8*(1-r)**1.2},"gold"),b(()=>O(11.5,11.5,5.4,5.4,"ember:54322")),W(8,8,"7..77..7/.7.77.7./..7777../77777777/77777777/..7777../.7.77.7./7..77..7","gold")}],web:[()=>{let e=(t,n)=>[We(11+tn(t/8*Ye)*n),We(11+Rt(t/8*Ye)*n)];for(let t=0;t<8;t++)y("moss3",11,11,...e(t,t%2?14:11));for(let[t,n]of[[10,"moss6"],[6.6,"moss5"],[3.4,"moss6"]])for(let i=0;i<8;i++)y(n,...e(i,t),...e(i+.5,t*.82),...e(i+1,t));for(let t=0;t<8;t++)x("glow6",...e(t,10));b(()=>W(13,13,".66../65554/44444/.33..","glow")),x("glow7",5,7,14,5)},()=>{O(11.5,11.5,10.8,10.8,"leaf:43211");for(let e of[0,5.4])for(let t=2;t<22;t++)for(let n of[-1,1])x("moss6",We(11.5+n*e*Math.sqrt(Ct(0,1-((t-11.5)/10.5)**2))),t);for(let e of[6,11,12,17])y("moss6",e===6||e===17?3:1,e,e===6||e===17?20:22,e);Ve(11.5,11.5,10.6,1.2,"moss:66555");for(let[e,t]of[[11,1],[11,22],[6,6],[16,6],[6,17],[16,17],[1,11],[21,11]])x("gold5",e,t,e+1,t),x("gold6",e,t);b(()=>W(7,8,".66..66./65544554/65444443/.544443./..5443../...43...","rot"))}],ring:[()=>{te((e,t)=>{let n=Pe(e-11.5,(t-13)*1.35);return n<=9.5&&n>=6.5},"moss:54321"),x("moss6",6,9,17,9,11,19,4,14);for(let[e,t]of[[8,1],[1,5],[16,5],[3,14],[14,14]])nn(e,t,"fly")},()=>{Ve(11.5,12,6.2,2,"ember:65432");for(let[e,t]of[[9,0],[2,4],[16,4],[1,12],[17,12],[6,18],[13,18]])pt(e,t,"fly");nn(8,8,"gold")}],cap:[()=>{y("glow3",2,17,5,20,10,22,14,22),y("glow2",3,14,4,16),y("glow3",17,21,20,19),x("spore2",21,17,3,20),fe(11.5,11.5,10.5,8,"glow",{a:-.3,g:4,spots:[-4.5,-3,1.8,2,-4.6,1.7,6,-2,1.3]})},()=>{J([1.5,21.5,9,14],.4,"ember:54322",3),J([11,22,15,16],.4,"ember:54322",2),x("ember5",6,22,18,20,21,17),b(()=>{J([7,9,3.4,6.5,3,2],2,"bone:65321",.4),J([15,6,19.4,4.4,20,.6],2,"bone:65321",.4),fe(12,13,10.5,9,"rot",{a:-.2,g:4})}),x("gold6",6,9,7,10,8,10,7,11,8,11,9,11,16,7,15,8,14,9,15,9,16,8,13,10),x("k",9,10,8,9,7,9,13,9,14,8,15,7),x("rot1",8,11,15,9)}],stink:[()=>{b(()=>{J([12,12,13,6],1.7,"bone:65321"),fe(13,5.5,3.6,4.6,"leaf",{p:1.5,g:.6})}),b(()=>yt([5,15,3.8,9.5,12.5,4.2,15,13,4.4,19,16,3.4,8,18.5,3.4,13.5,18.5,3.6],"lime")),W(6,12,"##.....##/.##...##./#.......#/........./..##.##../.#..#..#.","ink"),y("lime4",5,8,4,6,6,4,5,2),y("lime4",20,9,21,7,19,5,20,3),x("lime5",2,20,20,21,1,10),x("beard6",1,4,3,4),x("beard2",2,5)},()=>{b(()=>yt([4.5,5,3.4,8.5,3.6,2.6,4,10,2.4],"lime")),x("lime6",3,15,8,9,1,14),x("lime4",9,8,4,17),b(()=>{O(13.5,16,7.4,6.4,"lime:65321"),P(9,21,10,2,"gold:54321")}),W(11,13,"..66../.6556./655556/.6446./..66..","pink"),b(()=>{P(11,6,6,4,"gold"),P(9,5,3,2,"gold:55443"),y("gold3",17,7,18,7)}),b(()=>O(19.5,4.5,2.6,2.6,"rot"))}],zap:[()=>{b(()=>{for(let e of[[4.5,8,6,11,11.5,13],[18.5,8,17,11,11.5,13],[11.5,4,11.5,13]])J(e,.9,"bone:65443");K([8,11,15,11,12,15,17,15,8,23,10,18,6,18],"frost"),fe(4.5,8.5,3.4,3.6,"bone",{g:.4}),fe(18.5,8.5,3.4,3.6,"bone",{g:.4}),fe(11.5,4.5,3.8,4,"bone",{g:.4})}),x("frost6",3,14,20,14,19,20),x("frost7",2,15,21,15,4,13,18,21,4,20,3,21)},()=>{for(let e of[-1,1])b(()=>{let t=11.5+e*7.5;J([t,8,t+e*2,13,t-e,14,t+e*2,22],1.4,"ember:65432",.5),fe(t,9,3.6,4,"bone",{g:.4})});b(()=>{K([8,5,15,5,13,11,18,11,8,23,11,15,6,15],"gold"),fe(11.5,6,5.6,5.4,"bone",{g:.8})}),x("gold6",4,2,19,2,6,20,15,21),x("frost7",3,1,20,1)}],grumble:[()=>{b(()=>{P(3,10,10,12,"violet:54332",2),fe(8,10.5,7.4,8.8,"violet",{g:1.4,spots:vt(7,8.8)}),W(4,13,"##....##/.##..##./..#..#../......../..####../.#....#.","ink")});for(let[e,t]of[[9.8,"violet:66554"],[13.4,"violet:55443"]])Ve(7,14,e,1.9,t,-.13,.13)},()=>{for(let e of[0,.5])for(let[t,n]of[[8.2,"gold:65443"],[11,"ember:54332"]])Ve(11.5,14,t,1.8,n,e-.1,e+.1);b(()=>{O(11.5,15,6.4,7,"violet:54332"),fe(11.5,8.5,9.5,7.4,"violet",{g:1.4,spots:vt(9.5,7.4)}),W(6,10,"###....###/.6##..##6./..6#..#6..","gold")}),b(()=>O(11.5,17.5,4.2,4.4,"rot:21100")),W(9,14,"666666/.6..6./....../.3443./344443","fly")}],mine:[()=>{b(()=>{yt([6.5,14,4.8,11.5,11.8,4.6,16.8,13.6,4.7,8.5,17,4,15,17,4],"brown:54210",!0),x("brown0",7,14,10,17,15,15,13,11,18,12,5,16,12,14,17,17),x("brown3",8,11,12,13,5,14,15,12)}),b(()=>{P(9,6,5,2,"stone"),O(11.5,3.5,2.5,2.5,"rot")}),x("rot5",6,2,17,2,7,5,16,5),x("rot6",11,2),te((e,t)=>t>19&&t<23&&se(e-11.5)<10.5-(22-t)*1.5&&(t>20||!!(e%3)),"moss:32110")},()=>{y("ember3",3,22,6,22),y("ember3",16,22,20,22),b(()=>{P(5,19,5,2,"rot:43211"),P(14,18,5,2,"rot:43211")}),b(()=>{yt([6.5,11.5,5,11.5,9.5,5,16.8,11.5,5,8.5,15.5,4.4,15,15.5,4.4],"brown:54210",!0),x("gold4",5,16,12,18,18,14,4,12,15,7),W(6,10,"55......55/.655..556./..6#..#6../..55..55..","gold"),y("k",9,16,10,15,13,15,14,16)}),ht(11.5,3.5,2.4,4.6,7,"ember:65543",.1),x("rot4",11,3,12,3,11,4,12,4),Ue(2,5,"gold"),Ue(21,6,"gold")}],minion:[()=>{b(()=>{J([8,17,4.5,19],1,"skin:65432"),J([15,17,19,14.5],1,"skin:65432"),P(7,11,10,11,"skin:65432",2),fe(11.5,11.5,9.2,8.6,"glow",{g:1.4,spots:vt(9.2,8.6)})}),x("k",9,15,9,16,14,15,14,16,11,18,12,18,10,17,13,17),x("pink4",8,17,15,17),x("glow6",9,14,14,14),W(19,1,"6.6/656/.5.","pink"),W(1,4,"6.6/.5.","pink")},()=>{b(()=>P(11,8,2,5,"wood")),b(()=>{P(3,1,18,8,"bone"),W(5,2,"4..4..44..44/44.4.4..4.44/4.44.4..4.44/4..4.4..4.../4..4..44..44","rot")});for(let[e,t]of[[1,"glow"],[16,"glow"],[8,"gold"]])b(()=>{let n=t==="gold";W(e,n?11:13,n?"..6666../.665555./66555544/65554444/66666666":"..666../.66555./6655544/6666666",t),W(e+1,n?16:17,n?"655544/6#55#4/6#55#4/65##54/655544/43..43":"65554/6#5#4/6#5#4/65554/43.43","skin")})}],beam:[()=>{J([11,12,23,0],2.6,"ink:75543"),J([11,12,23,0],1,"ink:66667"),x("ink7",17,12,13,3,20,9),b(()=>{J([2,21,8,15],1.7,"ink:63321"),fe(8.5,14.5,6,7.6,"ink:65321",{a:.78,g:1.8})}),x("ink6",8,11,9,12,7,13),x("ink3",14,20,14,21,17,18),x("ink5",18,17)},()=>{for(let e of[-1,1])b(()=>{J([11.5-e*12,0,11.5+e*12,23],2.3,"pink:54321"),J([11.5-e*12,0,11.5+e*12,23],.8,"gold:66655")});b(()=>{Oi(11.5,14,21,3,"ink:63321"),fe(11.5,15.5,6.4,13,"ink:65321",{p:1.8,g:1}),y("ink1",9,8,7,14),y("ink1",13,6,14,14),y("ink6",11,4,10,13),x("ink4",6,16,6,17,9,17,14,17,17,16,17,17,17,18)}),W(8,10,"77..77/.7..7.","ink"),x("ink7",1,11,21,12),x("gold5",11,0,3,14,20,9)}],drop:[()=>{y("fly3",4,2,4,6),y("fly2",7,0,7,3),y("fly3",11,1,11,3),y("fly2",16,0,16,3),y("fly3",19,2,19,6),Wt(11.5,13.5,8.8,8.2,20,5,"fly","fly:33210",{spots:vt(8.8,8.2)}),b(()=>O(4,20.5,2.6,1.6,"brown:53210")),b(()=>O(19,20.5,2.6,1.6,"brown:53210")),y("brown3",7,22,16,22),x("brown5",1,17,22,17,7,19)},()=>{ht(11.5,18,6,11.6,11,"ember:65432",.02),Hn((e,t)=>t>22),te((e,t)=>{let n=[7,9,4,1,5,2,0,3,6,2,4,8][(e-6)%12];return e>5&&e<18&&t>=n&&t<13},"gold:65443"),Wt(11.5,14.5,7.8,6.8,21,5,"fly","fly:33210",{spots:vt(7.8,6.8)}),pt(1,3,"fly"),pt(18,1,"fly"),y("ember5",2,1,2,1),y("ember4",21,7,21,8),y("ember4",3,9,3,10)}],sentry:[()=>{Et(),b(()=>{J([10,20,8.5,13],2,"pink:32110")}),b(()=>{P(11,7,8,4,"pink:43211"),P(18,5,3,8,"pink")}),b(()=>fe(8.5,11.5,7.4,8.6,"pink",{spots:[-3.5,-3,1.6,-.5,-6,1.2]})),b(()=>{O(11.5,8.5,2.4,2.4,"mask:43210"),x("k",12,8,13,8,12,9,13,9)}),x("gold5",22,3,22,8,22,13),x("gold6",23,8)},()=>{Et();for(let e of[-1,1]){let t=11.5+e*5.5;b(()=>J([t-e,20,t,15],1.2,"pink:32110")),b(()=>{P(e<0?1:17,11,6,3,"pink:43211"),P(e<0?1:21,10,2,5,"pink")}),b(()=>fe(t,14.5,4.2,5,"pink",{g:1}))}b(()=>{P(9,9,6,11,"pink:65432",1),fe(11.5,9.5,7,8,"gold",{g:1,spots:[-3,-3,1.4,2.5,-4,1.3]})}),x("mask3",10,13,13,13),x("k",10,12,13,12,11,13,12,13,11,16,12,16);for(let e of[1,21])x("ember5",e,7,e+1,8),x("ember6",e+1,7),x("ember4",e,17,e+1,17);x("ember5",4,3,19,3),x("ember4",4,4,19,4)}],spike:[()=>{for(let[e,t,n,i]of[[17,14,4.6,12.5],[9.5,16,3.6,8.6],[4,18,2.4,4.6]])Wt(e,t,n,i,21,n*.8,"violet","violet:32110",{p:1.25,g:1.4});te((e,t)=>t>19&&t<23&&(e*7+t*3)%5!==0&&e>0&&e<23,"brown:32110"),x("violet6",12,18,7,11,22,17)},()=>{ht(11.5,12.5,3,10.5,10,"ember:65432",.03);for(let e=0;e<5;e++){let t=e/5*Ye,n=Rt(t),i=-tn(t);b(()=>{J([11.5,12.5,11.5+n*5,12.5+i*5],1,"violet:32110"),fe(11.5+n*4.8,12.5+i*4.8,3.1,6.6,"violet",{a:t,p:1.3,g:1})})}b(()=>O(11.5,12.5,2.5,2.5,"gold"))}]},Ss={spite:(e)=>{je(e,"gold","robe31"),W(6,4,"6........6/66......66/.666..666./..66..66../..6#..#6../........../.33333333./#3#33#33#3/.33333333./..#33#33..","fly","bone")},hurry:(e)=>{je(`${e}:43221`,"frost","glow1"),b(()=>O(11.5,10,4.6,4.6,"bone")),y("rot3",11,10,11,7),y("rot3",11,10,13,11),x("k",11,10),y("glow6",5,5,8,5),y("glow6",5,14,9,14),y("glow5",5,7,6,7),y("glow5",5,12,6,12),x("gold5",11,4,12,4)},spread:(e)=>{je(`${e}:43221`,"gold","violet0"),W(6,4,"666....666/66......66/6.6....6.6/...6..6.../....77..../....77..../...6..6.../6.6....6.6/66......66/666....666","violet")},many:(e)=>{je(`${e}:43221`,"gold","pink1",!1),pt(6,3,"gold"),pt(12,3,"glow"),pt(6,10,"glow"),pt(12,10,"gold")},knees:(e)=>{je(`${e}:43221`,"gold","lime0"),b(()=>{J([7,5,13,8,9.5,13],2,"flesh:65321",1.5),P(8,13,7,3,"rot"),y("fly3",8,12,10,12)}),b(()=>P(11,6,5,5,"bone",1)),x("rot4",13,7,13,8,13,9,12,8,14,8)},stem:(e)=>{je(`${e}:43221`,"wood","moss0"),b(()=>P(7,9,8,7,"bone",1)),b(()=>fe(10.5,8.5,5,4.4,"lime",{g:1})),W(9,11,"4.4/444/.4.","rot")},nap:(e)=>{je(`${e}:43221`,"bone","frost0"),te((t,n)=>Pe(t-10,n-10)<=5&&Pe(t-12.6,n-8.6)>4.4,"gold:65443"),W(12,5,"666/.6./666","frost"),W(14,9,"55/.5/55","frost")},skin:(e)=>{je(`${e}:53221`,"brown","brown0",!1);for(let t=6;t<17;t+=2)x("brown7",t,2,t,17);for(let t=4;t<17;t+=2)x("brown7",16,t);b(()=>W(7,5,"66666655/65555443/65555443/65555443/65554432/.655443./..5443../...43...","stone")),x("stone7",10,7,11,7,10,8,11,8)},remark:(e)=>{je(`${e}:63322`,"rot","bone0"),b(()=>{J([15,3,9,11],.8,"frost:65432",1.8)}),y("frost2",14,4,8,13),x("ink1",7,14,7,15),x("rot4",10,15,11,15,12,14,13,15,6,15,14,15)},nag:(e)=>{je(`${e}:54321`,"pink","ink0"),b(()=>W(6,6,"..555.555../.556656655./55#######55/5#ggggggg#4/5##bbbbb##4/.4##ccc##4./..4444444..","rot","bone","pink")),y("ink7",5,4,7,5),y("ink7",16,4,14,5),x("ink7",11,3,11,4),y("ink7",7,15,6,16),y("ink7",14,15,15,16)},clover:(e)=>{je(`${e}:32110`,"gold","lime0"),y("lime4",11,10,12,14,14,16);for(let[t,n]of[[8.5,6.5],[13.5,6.5],[8.5,11],[13.5,11]])O(t,n,2.7,2.4,"lime");x("lime1",10,8,12,8,10,9,12,9,11,9),x("lime6",11,8,8,5,13,5)},study:(e)=>{je(`${e}:32110`,"gold","glow0"),b(()=>te((t,n)=>se(n-9.5)<=4.6*(1-((t-10.5)/6.6)**2),"bone")),b(()=>O(10.5,9.5,2.7,2.7,"glow")),P(10,8,2,4,"ink:00000"),x("glow6",9,8);for(let t of[6,10,14])x("glow5",t,t===10?3:4);y("glow4",7,15,14,15)},hoard:(e)=>{je(`${e}:43221`,"fly","gold1"),b(()=>W(6,5,"ggg....ddd/ggg....ddd/655....443/655....443/655....443/6555..4443/.655554443/.65555443./..555443../...4433...","rot","bone")),x("glow5",10,7,11,7),x("glow6",10,6,11,6),x("spore2",10,3,12,4,9,3)},linger:(e)=>{je(`${e}:32110`,"violet","violet0"),b(()=>{P(6,3,10,2,"gold"),P(6,14,10,2,"gold:54321"),te((t,n)=>n>4&&n<14&&se(t-10.5)<=.6+se(n-9.5)*.75,"frost:65433")}),W(8,6,".5555./..55.","ember"),x("ember5",10,10,11,11),y("ember5",9,13,12,13),x("ember5",10,12,11,12)},fling:(e)=>{je(`${e}:43221`,"gold","ember0",!1),b(()=>K([16,4,15,11,13,9,9,13,7,11,11,7,9,5],"gold")),y("ember6",6,7,8,5),y("ember6",10,16,13,13),y("ember5",5,15,7,13),Hn((t,n)=>t+n>38||t>14&&n<3&&t-n>14),x("ember1",15,1,16,2,17,3)},prickle:(e)=>{je(`${e}:43211`,"lime","rot0",!1),ht(10.5,9.5,3.4,6.6,9,"bone:65433",.02),b(()=>O(10.5,9.5,2.9,2.9,"lime")),x("lime1",11,10,10,11,12,9);for(let[t,n]of[[6,2],[15,2],[6,16],[15,16]])x("bone5",t,n,t+1,n,t,n+1),x("bone1",t+1,n+1)},greed:(e)=>{je(`${e}:43221`,"gold","gold0",!1);for(let t=0;t<16;t++)x(t%3?"stone5":"stone2",2+t,We(3+t*.85)),x(t%3?"stone5":"stone2",17-t,We(3+t*.85));b(()=>{Ve(9.5,8,2.7,1.6,"stone",.5,1),P(6,8,8,7,"stone:65432",1)}),x("k",9,10,10,10,9,11,10,11,9,12)},worse:(e)=>{je(`${e}:43211`,"robe3","death0"),b(()=>W(6,4,"..66666../.6666665./666666655/6##666##5/6##666##5/66665665./.666#665../..66666../..6#6#5..","bone")),x("rot5",7,7,12,7),x("rot4",8,16,11,15,11,16)}},Lr={badge:()=>{b(()=>{P(7,11,10,11,"bone",2),fe(11.5,12.5,10.4,10.4,"brown",{g:2})});for(let[e,t]of[[8,5],[14,5],[8,9],[14,9]])x("brown0",e,t,e+1,t,e,t+1),x("brown6",e+1,t+1);y("rot4",10,6,13,9),y("rot4",10,9,13,6),x("rot5",11,7,12,8),y("rot3",9,5,9,5)},socks:()=>{let e=(t,n,i)=>b(()=>{K([t,n,t+6,n,t+6,n+9,t+11,n+12,t+11,n+15,t+9,n+16,t+3,n+15,t,n+11],i)});e(9,2,"frost:43221"),e(3,2,"frost");for(let t of[5,8])y("rot4",3,t,9,t),y("rot3",3,t+1,9,t+1);y("rot2",11,5,15,5),y("rot2",11,8,15,8),x("glow5",5,19,5,20,12,20,12,21,18,20),y("glow3",3,22,14,22),x("glow6",7,22,12,19)},poultice:()=>{b(()=>{O(11.5,12,9.6,8.8,"moss"),x("moss6",7,6,12,5,5,11,16,8),x("moss1",14,17,8,18,18,14,15,11)}),b(()=>{K([2,14,5,18,21,9,18,5],"bone"),y("bone2",5,15,18,8)}),b(()=>{O(12,11.5,3,2.6,"bone"),J([13,13,16,18],1.2,"bone")}),x("rot4",11,11,12,11,12,12,13,11,12,10),Ue(19,3,"lime")},stem:()=>{b(()=>{J([7,17.5,16,5],3.7,"bone",3.3),O(6.5,17.5,5.4,4.4,"bone"),Hn((e,t)=>Pe(e-14,t-.5)<2.7||Pe(e-18.6,t-3)<2.8||Pe(e-21,t-7.5)<2.7);for(let e of[0,2.4,-2.2])y("bone2",7+e,16+e*.7,12.5+e,8+e*.7);x("bone1",9,19,5,20,7,21)}),x("brown4",2,20,3,21,4,22),x("brown3",10,21,1,18,6,22),x("bone5",20,1,21,4,17,1),x("bone3",22,10,18,12,22,2),W(15,16,".6./654/.4.","glow")},lint:()=>{b(()=>{te((e,t)=>{let n=Math.atan2(t-12,e-11.5);return Pe(e-11.5,t-12)<=8+Rt(n*11)*1.3+Rt(n*5)*.8},"beard:54321",!0),y("beard1",6,12,9,9,13,10,14,13,11,15),y("beard5",8,15,10,17,14,17)}),y("fur3",15,7,19,4,21,5),b(()=>P(5,7,3,3,"spore:32211")),b(()=>O(16,15,2,2,"gold")),b(()=>W(9,18,".55/554/44.","lime"))},monocle:()=>{b(()=>O(10,10,8.4,8.4,"gold:65432")),O(10,10,6,6,"frost:43322"),y("frost6",6,9,9,6),y("frost6",6,11,11,6),y("frost5",12,14,14,10),y("frost5",11,13,14,13);for(let[e,t]of[[18,13],[19,15],[20,17],[19,19],[17,21],[14,21]])x("gold5",e,t,e+1,t),x("gold3",e,t+1)},comb:()=>{b(()=>{for(let e=4;e<20;e+=2)y(e%4?"autumn5":"autumn4",e,9,e,e===14?13:20);te((e,t)=>e>0&&e<23&&t>=3+((e-11.5)/7.5)**2&&t<(e<3||e>20?21:11),"autumn")}),y("autumn6",5,7,17,7),y("glow5",5,13,8,15,11,14,14,17,18,16,20,18),y("glow3",5,18,9,17,12,19)},umbrella:()=>{b(()=>{Ve(12.5,19.5,2.6,1.8,"wood",0,.5),J([11.5,11,11.5,13.5,14.8,16,15,19],.9,"wood:65332"),fe(11.5,11.5,10.4,9,"fly",{g:.1,spots:vt(10.4,9)});for(let e of[1,5,6,11,12,17,18,22])x("fly6",e,12);y("robe32",7,10,9,4),y("robe32",16,10,14,4),x("gold5",11,1,12,1,11,2,12,2)})},boots:()=>{b(()=>{P(6,17,11,1,"stone:55555");for(let e of[18,20,22])y("stone6",6,e,16,e);x("stone4",16,19,15,19,6,21,7,21)}),b(()=>{K([5,3,13,3,13,9,19,11,20,14,5,14],"fur:65321"),P(4,14,18,2,"brown:53210"),P(4,2,11,3,"bone"),x("gold5",12,7,13,7,13,9,14,9,15,10)}),y("stone5",2,18,2,21),y("stone5",20,18,20,21)},dung:()=>{b(()=>{O(11.5,18.5,9.8,4,"brown:53210")}),b(()=>O(11,13,7,3.8,"brown:53210")),b(()=>{O(11.5,8.5,4.4,3.2,"brown:53210"),J([12,7,13,4,11,3],1.4,"brown:53210",.4)}),b(()=>K([14,17,13,22,16,20,18,20,21,22,20,17],"glow:43211")),b(()=>{ht(17,14,3.4,5.2,9,"glow"),O(17,14,2,2,"bone"),y("rot4",17,13,17,15),x("rot4",16,13)}),x("k",4,6,5,6,19,5),x("beard6",3,5,6,5,18,4,20,4)},invoice:()=>{b(()=>{te((e,t)=>e>3&&e<20&&t>0&&t<(e%4<2?23:21),"bone:65433")}),y("ink3",6,4,11,4);for(let e of[8,11,14])y("bone1",6,e,11,e),y("ink3",15,e,17,e);b(()=>O(16,4,2.3,2,"gold")),y("k",6,17,17,17),Ve(13,15,4.6,1.5,"rot:44444"),W(10,13,"4.4.4.4/.4.4.4./4.4.4.4","rot")},sleeves:()=>{b(()=>K([8,5,15,5,16,21,7,21],"violet:65432"));for(let e of[-1,1])b(()=>{O(11.5+e*6.6,9.5,4.8,6.2,"violet:65443");let t=11.5+e*6.6;y("violet3",t-2,6,t-2,13),y("violet3",t+1,5,t+1,14),b(()=>P(We(t-2.6),15,5,3,"gold"))});b(()=>{O(11.5,5,4.4,2.4,"bone")}),x("ink2",10,5,11,5,12,5,13,5),x("gold5",11,10,11,13,11,16),y("violet6",8,20,15,20)},letter:()=>{b(()=>{P(2,7,20,14,"bone"),y("bone1",3,8,11,14,12,14,20,8),y("bone2",3,19,8,14),y("bone2",20,19,15,14)}),W(6,9,"##......##/.###..###./..##..##..","rot"),x("rot4",8,12,9,12,14,12,15,12),b(()=>O(11.5,16,3,2.8,"rot")),x("rot6",11,15,12,16),y("rot5",5,5,4,3,6,1),y("rot5",11,5,10,3,12,1),y("rot5",17,5,16,3,18,1)},match:()=>{b(()=>J([4,21,14,9],1.4,"brown:75332")),b(()=>{O(16,7,3.8,4.6,"rot")}),x("rot6",14,5,15,4),b(()=>W(18,12,".6./.5./654/554/.4.","glow")),b(()=>W(10,16,".6./654/554/.4.","glow")),y("glow4",7,21,12,21),y("beard2",14,2,12,1),y("beard2",17,1,19,2,20,1),x("glow5",19,8,11,12)},spare:()=>{for(let e of[0,1])b(()=>{W(e?17:1,7,e?"....66/..6665/666655/66554./.554../..4...":"66..../5666../556666/.45566/..455./...4..","beard")});b(()=>fe(11.5,12,7.4,9.5,"violet",{g:3,p:1.7,spots:vt(7.4,9.5)})),y("violet5",8,18,8,20),y("violet5",11,18,11,22),y("violet5",15,18,15,20)},vest:()=>{b(()=>{te((e,t)=>{let n=se(e-11.5);return t>1&&t<22&&n<9&&(t>9||n<7.6)&&!(t<7&&n<3.4-(t-2)*.5)&&!(t>4&&t<11&&n>6.6)},"moss");for(let e of[9,13,17])y("moss1",4,e,19,e),y("moss5",4,e+1,10,e+1)}),y("gold4",11,7,11,21),y("gold2",12,7,12,21),b(()=>O(16,12,2.4,2.4,"glow")),x("glow7",16,11),W(5,14,"444/4.4","gold")},toupee:()=>{b(()=>{te((e,t)=>{let n=(e-10.5)/9.6,i=(t-15)/8;return t<17+[3,1,4,2,5,3,1,4,2,0,3,5][(e+1)%12]&&n*n+(t<15?i*i:0)<=1},"fur:65321"),y("fur1",13,8,8,11,5,16),y("fur1",14,9,11,13,10,18),y("fur1",15,9,15,14,16,18),y("fur1",17,11,19,15),y("fur6",12,9,8,10,5,13)}),y("bone4",13,7,14,5,17,4),b(()=>ht(19,4,1.8,4.2,6,"ember:65543")),x("ember6",19,4,18,4,19,3)},beads:()=>{b(()=>{y("wood3",11,17,11,22),y("gold4",10,19,10,22),y("gold4",12,19,12,22),y("gold5",11,19,11,22)});for(let e=0;e<9;e++){let t=(e/9+.25)*Ye;b(()=>O(11.5+tn(t)*7.6,9.5+Rt(t)*6.8,e?2.4:3,e?2.4:3,e?e%3?"robe:65321":"glow":"gold"))}},kombucha:()=>{b(()=>{P(4,7,16,15,"frost:65432",2),P(5,9,14,12,"autumn:65432",1)}),O(11.5,10.5,6,1.7,"flesh:65432"),y("frost6",5,12,5,18),x("ember6",7,14,16,15,17,19,7,20,14,13),b(()=>{P(8,15,8,5,"bone"),W(9,16,".444../444444/..55..","rot")}),b(()=>{te((e,t)=>t>1&&t<7&&se(e-11.5)<(t<5?6.6:8.6)-(t===2?1:0),"rot"),y("gold4",5,5,18,5)}),x("rot6",8,3,11,3,14,3,17,3)},pill:()=>{b(()=>{let e=(t,n)=>Ts(t,n,7,16,16,7)<=5.6;te(e,"bone"),te((t,n)=>e(t,n)&&t-n>1,"lime:54321");for(let t=6;t<18;t++)if(e(t,t-1))x("k",t,t-1)}),x("lime6",15,4,16,4,14,5),W(4,13,"##...##/.##.##./.#...#./......./..###../.#...#.","ink"),y("lime4",2,4,5,7),y("lime4",7,2,8,5),y("lime4",18,17,21,20),y("lime4",16,20,17,22)},cauldron:()=>{b(()=>{P(5,19,3,3,"ink:32110"),P(15,19,3,3,"ink:32110"),O(11.5,14.5,9.4,6.8,"ink:53211")}),b(()=>O(11.5,8.5,9.6,2.8,"ink:65321")),O(11.5,8.4,7.4,1.6,"lime:65443"),b(()=>O(8,6,2.2,2.2,"lime")),b(()=>O(14.5,4,1.8,1.8,"lime")),x("lime5",11,3,18,6,10,1),y("lime5",17,13,16,15,18,17),y("lime4",18,17,18,21),y("lime5",16,22,21,22),x("lime6",18,19)},hook:()=>{b(()=>{Ve(15,4,2.1,1.5,"beard:65321"),P(14,6,3,10,"beard:65321"),Ve(10,15.5,5.5,2.8,"beard:65321",0,.5),K([3,15,3,8,9,14,6,14,6,15],"beard:65321")}),y("bone4",15,0,15,1),b(()=>P(9,8,3,3,"spore:32211")),x("glow5",20,8,21,8,20,9,21,9,6,3,7,3,6,4,7,4),x("spore2",19,15,20,15,19,16,20,16,2,20,3,20,2,21,3,21),x("spore3",10,3,18,20,21,12,2,5)},snack:()=>{b(()=>{O(11.5,7,7,4,"rot"),O(11.5,19,6,3.4,"rot:54321"),te((e,t)=>t>6&&t<20&&se(e-11.5)<=2.6+((t-13)/5)**2*2.4,"flesh:65432")}),x("k",11,12,12,13,11,14),y("wood4",12,4,13,1),b(()=>W(14,1,".555/5554/444.","lime")),b(()=>{J([14,13,17,12,19,14,21,12],1,"cape:65432")}),x("k",20,11)},grudge:()=>{b(()=>{K([1,5,11,7,12,7,22,5,22,19,12,22,11,22,1,19],"robe3:53211")}),b(()=>K([3,3,7,3,11,5,11,19,7,17,3,17],"bone:65433")),b(()=>K([12,5,16,3,20,3,20,17,16,17,12,19],"bone:55433"));for(let e of[6,9,12])y("ink2",5,e,9,e+1),y("ink2",14,e+1,18,e);y("rot4",4,7,10,6),y("rot4",4,10,10,9),y("rot4",13,6,19,7),W(13,12,"#...#/.#.#./.4.4./...../.###./#...#","rot"),x("rot4",5,14,6,15,7,14)},twig:()=>{b(()=>J([2,20,10,13],1.7,"wood",1.5)),b(()=>{J([14,11,21,5],1.6,"wood",.8),J([16,9,15,3],1,"wood",.6)}),x("brown7",10,11,11,12,12,13,11,14,13,10,13,12,14,13),b(()=>W(16,1,".5554/55544/5444.","lime")),b(()=>W(3,13,"65./.55/..4","lime")),y("gold5",9,6,10,8),y("gold5",15,15,17,17),y("gold5",12,5,12,7)},flask:()=>{b(()=>{te((e,t)=>{let n=se(e-11.5);return t>5&&t<22&&n<=(t<11?2.6:sn(9.6,2.6+(t-10)*.85))-(t===21?1:0)},"beard:65432"),te((e,t)=>t>12&&t<21&&se(e-11.5)<=sn(8.6,1.4+(t-10)*.85),"glow:65432"),fe(11.5,5.5,5.4,4.8,"frost",{g:1.4})}),W(8,13,"...6.../.6.6.6./..666../6666666/..666../.6.6.6./...6...","frost"),x("frost6",3,9,19,8,20,11),x("glow5",4,13)},brunch:()=>{b(()=>J([6,10,1.5,6.5],1.5,"wood")),b(()=>O(13,13.5,9.4,7.6,"ink:65321")),O(13,13,7.4,5.5,"ink:11110"),yt([9.5,12,3,11.5,13.5,2],"mask:43321"),yt([16.5,14,3,14.5,12.5,1.6],"mask:43321"),O(9.5,11.5,1.5,1.5,"gold"),O(16.5,13.5,1.5,1.5,"gold"),W(14,9,"4545/3434","robe3"),W(8,16,"45454/34343","robe3"),y("beard4",9,4,10,3,9,1),y("beard4",14,4,15,3,14,1),y("beard4",19,5,20,3,19,2)},violin:()=>{b(()=>{J([12,11.5,20,3.5],1,"wood:54321"),J([19.5,2,21.5,4],.9,"wood:65432")}),b(()=>yt([7,16.5,5,10,13.5,3,13,10.5,3.6],"fur:65321")),y("bone5",6,18,18,5),x("k",5,13,6,14,11,17,12,18,10,18),y("wood1",7,15,9,17),x("brown0",4,19,4,20,5,20),b(()=>y("wood5",14,22,22,12)),y("bone6",13,21,21,11)},slippers:()=>{for(let[e,t]of[[5.5,12.5],[17.5,11.5]])b(()=>{O(e,t,4.5,9.5,"bone:65432");let n=ui(4.5,e),i=ui(9.5,t);te((s,r)=>r<t+1&&((s-e)/n)**2+((r-t)/i)**2<=1,"pink"),y("pink2",e-3,t+1,e+3,t+1),y("bone2",e-2,t+3,e+2,t+3),b(()=>O(e,t-4,2.4,2.4,"bone"))});b(()=>K([12,8,14,8,12,12,14,12,9,20,11,14,9,14],"gold")),x("gold5",11,3,12,4,11,5,12,21,11,22),x("gold6",1,2,22,21,21,22,1,22)},echo:()=>{b(()=>O(17.5,4,1.8,1.8,"pink")),b(()=>O(15.5,6.5,3,3,"flesh:65321")),b(()=>O(12.5,9.5,4.5,4.4,"pink")),b(()=>{O(8.5,14.5,7,6.6,"flesh:65321");for(let e of[-.3,0,.3])y("pink3",9+e*5,9,11+e*14,15-e*6)}),b(()=>O(6.5,16.5,3.6,3.6,"pink:32110"));for(let e of[9.5,12.8])Ve(8.5,15.5,e,1.9,"glow:65443",-.05,.13)},hog:()=>{b(()=>{K([3,2,9,5,4,10],"pink:54321"),K([20,2,14,5,19,10],"pink:54321"),O(11.5,12,9,7.8,"pink")}),W(6,8,"#6....6#../##....##..","face"),x("k",6,8,7,8,6,9,7,9,16,8,17,8,16,9,17,9),x("face4",6,8,16,8),x("pink4",8,8,8,9,9,8,10,8,11,8,12,8,13,8,9,9,12,9,13,9),b(()=>O(11.5,14,4.8,3.4,"pink:65433")),x("pink1",9,13,9,14,14,13,14,14),b(()=>{yt([9,20,2,12,19.6,2.4,14.5,20.2,1.8],"brown:53210")}),x("gold5",11,19,14,20)},mirror:()=>{b(()=>J([14,14,20,21],1.7,"gold:65421")),b(()=>O(9.5,9,8.4,8,"gold:65421")),O(9.5,9,6.2,5.8,"beard:54321"),b(()=>W(6,6,"..666../.65554./6575474/6666666/..cb../..db..","glow","glow")),y("beard6",4,9,7,4),y("beard6",13,13,15,9),Ue(19,4,"gold",2)},knife:()=>{b(()=>{K([20,2,21,6,12,15,9,12],"beard:65432")}),y("beard6",19,4,12,12),b(()=>{J([10,14,4,20],1.9,"wood"),x("gold5",8,16,5,19)}),b(()=>{Ve(16,17,4,2,"fly:65544",.6,1.35),J([13,21,10,22],.8,"fly:65544")}),x("bone5",18,14,19,16,19,18)},brows:()=>{b(()=>{O(11.5,14.5,8.5,7.6,"skin")});for(let e of[-1,1]){let t=11.5+e*4;b(()=>O(t,14.5,2,2,"mask:43210")),x("k",t-e*.5,14,t-e*.5,15,t-e*1.5,15,t-e*1.5,14)}b(()=>O(11.5,17,1.6,2,"flesh")),y("skin1",9,20,14,20);for(let e of[-1,1])b(()=>te((t,n)=>{let i=e*(t-11.5),s=10.5-i*.62+Ct(0,i-7)*1.5;return i>0&&i<11&&n>=s-2.6-(t%2?1.4:0)&&n<=s+1.4-Ct(0,i-7)*.5+(t%3?0:1)},"beard:65432"))},leech:()=>{b(()=>{J([19,20,13,21,8,18,9,12,13,8],2.2,"rot:54321",4.4)}),b(()=>O(15,6.5,4.4,4,"rot:65432")),b(()=>O(16.5,7.5,2.4,2.2,"rot:11110")),x("bone6",15,6,18,6,15,9,18,9),x("face4",11,4,12,4,11,5,14,2,15,2),x("k",12,5,15,3,14,3),y("rot1",6,16,9,17),y("rot1",7,13,10,14),W(3,5,"6.6/656/.5.","pink"),x("rot5",11,18,14,19)},straw:()=>{b(()=>{P(4,10,13,12,"frost:65432",1)}),P(6,11,9,9,"frost:22222"),b(()=>J([9,20,12,6,20,3],1.5,"bone"));for(let[e,t]of[[9,18],[10,14],[11,9],[15,5],[19,3]])x("rot4",e,t,e+1,t,e,t-1,e+1,t-1,e+2,t-1);y("ember4",6,20,14,20),y("ember5",6,19,8,19),y("frost6",5,12,5,19),Ue(19,9,"gold"),x("gold5",5,5,20,14,3,7)},liqueur:()=>{b(()=>{O(11.5,15.5,8.6,6.8,"death"),P(9,5,6,5,"death"),fe(11.5,5.5,6,4.8,"lime:65433",{g:1.2})}),y("death6",5,13,5,17),b(()=>W(8,12,".666666./66666666/6##66##6/6##66##6/.666666./.6#66#6.","bone")),x("rot5",10,14,14,14),x("death7",3,6,20,8,21,7,2,9)},scroll:()=>{b(()=>K([4,17,17,17,20,22,7,22],"flesh:65443")),b(()=>K([5,14,19,14,17,17,3,17],"flesh:32221")),b(()=>{P(5,4,14,11,"flesh:65443"),P(2,1,20,4,"flesh:65321",1),x("rot4",1,2,1,3,22,2,22,3)}),W(7,7,".44...44./4..4.4..4/4...4...4/4..4.4..4/.44...44.","violet"),y("flesh1",8,19,15,19),y("flesh1",9,21,16,21)},cloud:()=>{b(()=>yt([4,20,2.6,8,20.5,2.6,15,20.5,2.6,19,20,2.6],"bone:54321")),b(()=>{te((e,t)=>t>9&&t<21&&se(e-11.5)<=2.4+Ct(0,t-16)*.6+(t<13?1.2:0),"ember:65443"),yt([5,8.5,3.7,9,5,4,14,5,4,18,8.5,3.7,11.5,9,4],"ember")}),y("ember2",6,10,8,9),y("ember2",12,7,15,8),te((e,t)=>se(Pe((e-11.5)/2.2,t-15)-3)<.45&&t>15,"bone:66655")},sign:()=>{b(()=>{P(5,1,14,21,"rot:65432",2)}),Hn((e,t)=>Pe(e-11.5,t-6)<=3||e>4&&e<10&&t-e>=-1&&t-e<1&&t<8),W(7,11,"66666..../...6...../..6..555./.6.....5./66666.5../......555","bone"),y("rot6",7,19,16,19)},compost:()=>{b(()=>{te((e,t)=>t>10&&t<23&&se(e-11.5)<=3+(t-10)*.75+ws[t&15]*.7,"brown:53210"),x("gold5",6,19,14,15,17,20,10,20,9,14),x("moss5",12,18,5,21,16,17),x("fly5",8,17,19,21),x("bone4",14,21,13,21)}),b(()=>{te((e,t)=>{let n=se(e-11.5),i=t-6.5;return n<=4.6&&se(i)<=5&&n+se(i)*.8<=5.6},"rot"),y("rot6",9,5,11,7,13,5),y("rot3",11,7,11,10)}),Ue(4,5,"gold",2),Ue(20,8,"gold",1),Ue(18,2,"gold")},clock:()=>{b(()=>{y("gold4",11,16,11,20),y("gold2",6,17,6,19),y("gold2",17,17,17,19),O(11.5,20.5,2,1.8,"gold"),P(5,19,3,4,"wood:54321",1),P(16,19,3,4,"wood:54321",1)}),b(()=>P(4,7,16,10,"fur:43211")),b(()=>{K([11,1,12,1,22,8,20,10,12,4,11,4,3,10,1,8],"moss")}),b(()=>O(11.5,12.5,3.8,3.8,"bone")),y("k",11,12,11,10),y("k",11,12,13,13),b(()=>{O(11.5,6.5,1.9,1.7,"glow")}),x("k",12,6),x("gold4",14,7,15,7)}},Ma={spite:()=>{Et(),b(()=>{J([11.5,20,11.5,13],1.1,"moss:54321"),x("moss5",9,17,14,15,8,16,15,14),te((e,t)=>{let n=se(e-11.5);return t<14.5&&((n/7)**2+((t-9)/5.6)**2<=1||t<8&&t>0&&n<=1+t%3||t<7&&t>2&&se(n-4.5)<(t-1)*.4)},"rot")}),W(7,7,"##......##/.6##..##6./..6#..#6../........../..######../..6#6#6#..","bone")},bark:()=>{Et(),b(()=>{P(5,9,14,11,"wood");for(let e of[8,11,15])y("wood1",e,13,e,18);y("wood5",6,13,6,17),K([2,21,5,17,6,21],"wood"),K([21,21,18,17,17,21],"wood:43211")}),b(()=>O(11.5,9,7.4,3.2,"brown:76532")),te((e,t)=>se(Pe((e-11.5)/1.9,t-9)-1.8)<.4,"brown:33322"),x("brown2",11,9,12,9),b(()=>{J([16,7,17,3],.6,"lime:54433"),W(14,1,"55.66/.5565/..5..","lime")})},moss:()=>{Et(),b(()=>O(11.5,15,9,6,"stone")),b(()=>{te((e,t)=>((e-11.5)/9.4)**2+((t-14)/8)**2<=1&&t<13+ws[e&15]*2+(e%5?0:2),"moss"),x("moss6",8,8,13,9,16,11,5,12),x("moss1",10,11,14,12)}),y("moss5",9,6,9,3),y("moss5",14,6,14,4),x("glow6",9,2,14,3),b(()=>W(17,2,".6./.5./654/554/.4.","glow"))},hide:()=>{b(()=>{K([4,1,7,4,16,4,19,1,22,4,18,8,18,14,22,19,19,22,15,18,13,22,10,22,8,18,4,22,1,19,5,14,5,8,1,4],"brown")});for(let[e,t]of[[7,7],[16,7],[7,15],[16,15]])x("brown7",e,t);y("brown1",11,5,11,18);for(let e of[7,10,13,16])y("brown7",10,e,13,e);x("brown1",14,10,8,12,15,13,8,9),x("stone6",3,3,20,3,3,20,20,20)},quick:()=>{O(12.5,11.5,9.6,9.6,"glow:65432"),rn((e,t)=>{let n=e-12.5,i=t-11.5,s=Pe(n,i);if(s<8&&s>2.6)x(We(Math.atan2(i,n)/Ye*22+s*.25)&1?"glow1":s>5.5?"glow3":"glow2",e,t)}),b(()=>O(12.5,11.5,2.4,2.4,"glow")),y("glow4",1,5,4,2),y("glow3",1,9,1,14),y("glow4",2,18,5,21)},legs:()=>{for(let e of[-1,1])b(()=>{let t=11.5+e*4.5;J([t,19,t+e*1.5,14,t,6],2,"flesh:65321"),x("flesh7",t+e*1.5,13,t+e*1.5,14,t+e*.5,13,t+e*.5,14,t+e*2.5,13),P(t-2,7,5,1,"lime:55555"),P(t-2,5,5,2,"bone"),K(e<0?[2,1,9,1,9,4,3,4]:[21,1,14,1,14,4,20,4],"rot"),y("robe31",e<0?2:14,1,e<0?9:21,1)});Et()},wide:()=>{for(let e=0;e<16;e++){let t=(e+.5)/16*Ye,n=We(11.5+tn(t)*9),i=We(11.5+Rt(t)*9);if(e%4!==3&&e%4!==0)x("violet5",n,i,n,i+1,n+1,i)}for(let e=0;e<3;e++)y("violet6",11-e,1+e,12+e,1+e),y("violet6",11-e,22-e,12+e,22-e),y("violet6",1+e,11-e,1+e,12+e),y("violet6",22-e,11-e,22-e,12+e);Wt(11.5,11.5,5.4,4.8,17,5,"violet","bone:63321",{g:.4,spots:vt(5.4,4.8)}),x("k",10,14,13,14,11,16,12,16)},eye:()=>{Et(),b(()=>{J([10,20,9,16,12,13],1.2,"moss:54321"),W(3,15,".44../44333/..33.","autumn")}),b(()=>O(12,8.5,8,7,"mask:43210")),b(()=>O(12.5,9.5,3.4,3.4,"autumn:65432")),x("k",12,9,13,9,12,10,13,10,12,11,13,11),y("rot5",5,10,8,11),y("rot5",19,11,17,12),y("rot5",6,13,9,13),b(()=>te((e,t)=>((e-12)/8.6)**2+((t-8.5)/7.6)**2<=1&&t<=6.5+(e-12)*.12,"autumn:65321"))},luck:()=>{Et(),b(()=>J([12,20,11,15,11.5,10],.9,"lime:54321"));for(let[e,t,n]of[[11.5,7,0],[8,10.5,-Ye/4],[15,10.5,Ye/4],[11.5,14,Ye/2]])b(()=>fe(e,t,4.2,5,"lime",{a:n,g:1.4,spots:[-1.5,-2,.8,1.8,-2.4,.8]}));b(()=>O(11.5,10.5,1.5,1.5,"gold"))},brain:()=>{Et(),b(()=>Oi(11.5,13,20,4,"pink:33210")),b(()=>{yt([6,9,4.4,9,5.6,4,14,5.6,4,17,9,4.4,11.5,10,4],"pink"),y("pink2",11,2,12,5,11,8,12,12),y("pink2",4,8,7,7,8,9,6,11),y("pink2",19,8,16,7,15,9,17,11),y("pink2",8,4,9,6),y("pink2",15,3,14,5)}),Ue(3,3,"gold"),Ue(20,3,"gold")},purse:()=>{b(()=>{O(11.5,15.5,9,6.8,"fur:54321"),te((e,t)=>t>2&&t<10&&se(e-11.5)<=2.8+se(t-8)*.85-(t===3?e%3:0),"fur:65321"),P(7,8,10,2,"gold"),J([16,9,19,12],.7,"gold")}),b(()=>O(11.5,16,3.8,3.8,"gold")),W(10,14,".21./2112/.12.","gold"),b(()=>O(4.5,20.5,2.5,2,"gold")),b(()=>O(18.5,20.5,2.5,2,"gold"))},reach:()=>{Et(),b(()=>{for(let e of[[11,20,11,14,6,10,4,4],[11,20,11,13,10,9,10,3],[12,20,12,14,16,10,16,4],[12,20,13,16,18,14,21,9]])J(e,1.7,"wood",.7)}),b(()=>O(12.5,7,3.2,3.2,"glow")),x("glow7",12,6,2,9,20,4),y("wood1",11,15,12,19),b(()=>{J([15,12,14,8],.8,"wood")})},reroll:()=>{Et(),b(()=>{K([11,4,20,8,20,17,11,21,3,17,3,8],"bone:33321"),K([11,4,20,8,12,12,3,8],"bone:65554"),K([12,12,20,8,20,17,12,21],"bone:22221")});for(let[e,t]of[[11,8]])x("pink3",e,t,e+1,t,e,t-1,e+1,t-1);x("pink2",5,11,5,12,9,17,9,18,7,14,7,15),x("pink1",14,13,14,14,18,15,18,16,14,18,18,11),b(()=>{y("lime4",11,5,11,4),W(7,1,"555..666/45555655/...55...","lime")})},banish:()=>{b(()=>{P(3,3,17,20,"wood",1)}),b(()=>{P(5,6,13,15,"bone:65433")}),b(()=>P(8,1,7,4,"stone",1));for(let e of[9,12,15,18])y("ink3",7,e,e===15?13:15,e);y("rot4",6,10,16,8),y("rot4",6,13,16,11),b(()=>{J([13,13,20,20],1.3,"rot"),J([20,13,13,20],1.3,"rot")})},shelf:()=>{let e=(t,n,i,s,r)=>b(()=>{P(t,n,i,s,r),y("gold5",t+1,n+2,t+i-2,n+2)});e(3,5,4,12,"rot:54321"),e(8,7,3,10,"glow"),e(12,4,4,13,"violet"),b(()=>{J([18,15.5,21,7],1.5,"lime")}),b(()=>{P(1,17,22,3,"wood"),K([4,20,8,20,4,23],"wood:43211"),K([19,20,15,20,19,23],"wood:43211")}),pt(8,1,"fly")},sleeve:()=>{b(()=>{K([1,22,1,14,5,9,11,5,17,9,21,19,19,21,14,17,9,22],"robe"),y("robe2",5,13,4,20),y("robe2",9,10,12,16),y("robe5",7,10,7,16),J([11,5,17,9.5,20.5,20],1.2,"gold")}),b(()=>{O(16,5.5,2.8,2.8,"skin");for(let e of[[14,4,12,1],[16,4,16,0],[18,4,20,1],[18,6,21,6]])J(e,.9,"skin",.6)}),x("violet6",22,3,10,2,21,10),x("violet5",6,5,3,9,22,13)},wind:()=>{b(()=>{J([1,18,15,18,20,16.5,20,13,17,12,15,14],1.1,"beard",.7),J([3,21.5,17,21.5],.8,"beard")}),b(()=>{P(7,8,7,9,"glow:66554",1),fe(10.5,9,6.6,5.4,"beard",{g:.6}),x("k",9,11,9,12,12,11,12,12)}),te((e,t)=>se(Pe((e-10.5)/2.4,t-2.4)-1.4)<.42,"gold:65443"),x("glow5",3,13,20,8,18,6,3,6),y("beard4",1,15,4,15)},many:()=>{Et(),b(()=>{Oi(11.5,12,20,6,"bone:63210"),P(11,3,2,4,"bone:33221"),fe(12,3.5,3.2,3,"gold",{g:.8}),fe(11.5,12.5,7.6,7,"pink",{spots:[-4,-2.5,1.4,4,-2.4,1.3]})}),nn(0,14,"pink"),nn(16,13,"pink")}},vs=(e,t)=>b(()=>K([11,e,12,e,19,e+7,19,e+10,12,e+4,11,e+4,4,e+10,4,e+7],t)),Ir={maxHp:()=>{Ms(11.5,8.5,5.4,"rot"),te((e,t)=>{let n=se(e-11.5),i=se(t-11.5);return Ct(n,i)<5&&sn(n,i)<2},"bone:66655")},regen:()=>{te((e,t)=>{let n=se(e-10.5),i=se(t-12.5);return Ct(n,i)<9&&sn(n,i)<4&&n+i<12},"lime"),b(()=>W(14,1,"....666./..65555/.655554/655454./65544../.443...","moss"))},armor:()=>{b(()=>te((e,t)=>{let n=se(e-11.5);return t>2&&t<21&&n<=(t<9?8.6:6.6-(t>16?(t-16)*.8:0))&&!(t<6&&n<3.2-(t-3)*.6)&&!(t>8&&n>6.6)},"stone")),y("stone1",11,7,11,18),y("stone6",12,7,12,15),y("stone2",6,13,17,13),x("gold5",5,6,18,6,8,16,15,16)},dodge:()=>{for(let[e,t]of[[17,"shade:22222"],[12.5,"shade:33333"]])b(()=>{P(e-2.5,11,6,9,t,1),fe(e,11.5,5,7,t,{g:.1})});b(()=>{P(3,11,7,10,"skin:65432",1),fe(6.5,11.5,5.6,7.4,"glow",{g:1})}),x("k",4,14,4,15,7,14,7,15),y("k",5,17,6,17)},shield:()=>{O(11.5,11.5,10,10,"glow:65321"),O(11.5,11.5,7.8,7.8,"glow:21110"),Ve(11.5,11.5,6.6,1.4,"glow:66655",.52,.72),x("glow6",16,16,17,15),nn(8,9,"glow")},dmg:()=>{b(()=>K([20,2,21,3,20,7,10,16,7,13,16,3],"beard")),y("beard2",19,4,9,14),b(()=>{J([5,11,12,18],1.1,"gold")}),b(()=>{J([7,16,3,20],1.1,"wood"),O(3.5,20,1.8,1.8,"rot")})},rate:()=>{b(()=>K([14,1,4,13,10,13,8,22,19,9,13,9,17,1],"gold"))},area:()=>{P(9,9,6,6,"violet",1);for(let e=0;e<4;e++){let t=e%2?1:-1,n=e<2?-1:1;te((i,s)=>{let r=(i-11.5)*t,o=(s-11.5)*n;return r<10&&o<10&&(r>8&&o>4||o>8&&r>4||r>5&&o>5&&se(r-o)<1.5)},"violet:66554")}},pspeed:()=>{b(()=>K([12,5,21,11,21,12,12,18,12,14,6,14,6,9,12,9],"ember")),y("ember5",1,8,4,8),y("ember4",1,11,3,11),y("ember5",1,15,4,15),y("ember4",5,5,9,5),y("ember4",5,18,9,18)},dur:()=>{b(()=>{te((e,t)=>t>3&&t<20&&se(e-11.5)<=.9+se(t-11.5)*.72,"frost:65322"),te((e,t)=>t>6&&t<11&&se(e-11.5)<=se(t-11.5)*.72-.4,"gold:55544"),te((e,t)=>t>14&&t<19&&se(e-11.5)<=(t-13)*1.1,"gold:65443"),x("gold5",11,11,11,13,12,12),P(4,2,16,3,"wood",1),P(4,19,16,3,"wood",1)})},count:()=>{for(let[e,t,n]of[[6,16,4],[17,16,4],[11.5,7,4.8]])b(()=>{O(e,t,n,n,"glow"),x("glow6",We(e-1),We(t-1))})},pierce:()=>{for(let e of[5,12])b(()=>{P(e,2,4,20,"stone:65432",1),y("stone1",e+1,7,e+2,9),y("stone1",e+2,14,e+1,17)});b(()=>{P(1,11,17,2,"bone"),K([17,7,22,11,22,12,17,16],"rot")});for(let e of[3,10])x("gold5",e,8,e,15,e-1,7,e-1,16)},crit:()=>{Ve(11.5,11.5,7.6,2.2,"rot");for(let[e,t,n,i]of[[11,1,2,6],[11,17,2,6],[1,11,6,2],[17,11,6,2]])b(()=>P(e,t,n,i,"bone:65544"));P(10,10,4,4,"gold",1)},critDmg:()=>{ht(11.5,11.5,6.4,11.6,9,"rot",.03),ht(11.5,11.5,5.4,8.8,9,"gold:65544",.03),P(10,5,4,7,"ink:11110"),P(10,14,4,3,"ink:11110")},kb:()=>{b(()=>{P(2,9,8,7,"flesh:65321",1),P(1,9,3,7,"robe3"),P(8,7,7,11,"flesh",2)});for(let e of[9,12,15])y("flesh1",11,e,14,e);y("gold5",17,6,19,4),y("gold5",17,18,19,20),Ve(9,12.5,9.6,1.6,"gold:65443",-.09,.09),Ve(9,12.5,12.6,1.5,"gold:44332",-.08,.08)},speed:()=>{b(()=>{K([10,4,16,4,16,11,21,14,21,18,8,18,9,11],"fur:65321"),P(8,17,14,3,"brown:43210")}),b(()=>P(9,3,8,3,"gold")),b(()=>W(1,5,"6666..../56666.../.5666666/..566655/...5565./....55..","beard")),y("beard3",2,15,5,15),y("beard3",1,18,5,18)},jump:()=>{b(()=>K([11,1,12,1,20,9,20,10,15,10,15,15,8,15,8,10,3,10,3,9],"lime"));for(let[e,t]of[[17,"stone6"],[19,"stone5"],[21,"stone6"]])y(t,7,e,16,e);x("stone4",16,18,7,20)},jumps:()=>{vs(12,"lime:54321"),vs(6,"lime"),vs(0,"lime:66555"),Hn((e,t)=>t<1)},luck:()=>{b(()=>J([12,13,13,18,16,21],.9,"moss:54321"));for(let[e,t]of[[7.5,6.5],[15.5,6.5],[7.5,14],[15.5,14]])O(e,t,4.4,4,"moss");y("moss1",11,10,8,7),y("moss1",12,10,15,7),y("moss1",11,11,8,14),y("moss1",12,11,15,14)},xp:()=>{b(()=>{K([11,1,12,1,18,8,18,14,12,22,11,22,5,14,5,8],"glow")}),y("glow6",11,2,9,9,9,14,11,21),y("glow3",9,9,17,9),y("glow6",6,8,9,9),y("glow3",14,10,14,15,12,20)},gold:()=>{for(let[e,t]of[[6.5,16.5],[16.5,16.5],[11.5,8.5]])b(()=>{O(e,t,5,4.4,"gold"),x("gold2",e+1,t+1,e-3,t+1,e+3,t-1,e,t-2),x("gold1",e-1,t+3,e+2,t+3),x("gold6",e-2,t-2)});Ue(20,5,"gold"),x("gold6",3,8)},pickup:()=>{b(()=>{Ve(11.5,13,6.4,5,"rot",0,.5),P(3,7,5,7,"rot"),P(16,7,5,7,"rot:54432")}),P(3,5,5,4,"mask:43210"),P(16,5,5,4,"mask:43210"),b(()=>O(11.5,8,1.8,1.8,"glow")),x("gold5",5,2,18,2,11,2,4,3,6,1,17,1,19,3)},thorns:()=>{b(()=>{for(let e of[[4,16,1,11,7,14],[9,14,6,8,11,12],[14,11,11,4,16,9],[7,17,11,21,10,14],[12,14,17,18,15,11],[17,9,22,13,18,6]])K(e,"bone:65433");J([2,21,6,15,13,12,17,8,20,1],1.7,"moss",1.2)}),b(()=>W(17,16,".6./.5./654/554/.4.","rot"))},leech:()=>{b(()=>te((e,t)=>{let n=se(e-11.5);return t>1&&(t<13?n<=(t-1)*.62:Pe(n,t-13.5)<=7.4)},"rot")),x("rot6",8,12,8,13,9,11,8,14),W(8,13,"66..66./66..66./6...6../","bone"),x("k",8,12,9,12,12,12,13,12)},curse:()=>{b(()=>yt([5,17,3.4,11.5,18.5,3.6,18,17,3.4],"death:54321")),b(()=>W(5,2,"...666666..../..66666665.../.6666666655../.6666666655../.6##666##55../.###66###55../.###66###5.../.6666#66655../..666##6655../...666665..../...6#6#6#..../...6#6#6#....","death")),x("rot5",8,7,13,7),x("death6",3,9,20,7,19,12)},elite:()=>{b(()=>{K([2,6,7,11,11,3,12,3,16,11,21,6,19,19,4,19],"gold"),P(4,17,16,3,"gold:54321")}),x("rot5",11,13,12,13,11,14,12,14),x("rot4",11,15,12,15),x("glow5",6,15,7,15,16,15,17,15);for(let[e,t]of[[2,5],[11,2],[21,5]])b(()=>O(e+(e===11?.5:0),t,1.5,1.5,"rot"))},revive:()=>{Ve(11.5,13,8.4,2.8,"gold",.02,.74),b(()=>K([11,0,18,5,11,10],"gold")),b(()=>Ms(11.5,12.5,2.7,"rot"))}},As={xp:()=>{Wt(11.5,13,8.8,9.6,21,4,"glow","glow:43210",{spots:[-3.5,-4,1.5,3,-5.5,1.3,5,-2,1]}),Ue(3,4,"glow"),Ue(20,18,"glow"),x("glow6",20,3,3,19)},gold:()=>{b(()=>{yt([7,12,4.6,12,10,5,16.5,13,4.6,9,16.5,4.6,14,17,4.6],"gold",!0),y("gold2",8,16,11,14,13,16),y("gold2",14,10,17,12),x("gold1",12,18,16,16,6,13),x("gold6",8,10,9,9,9,10)}),Ue(19,4,"gold",2),Ue(3,5,"gold")},spore:()=>{b(()=>{P(7,8,9,9,"pink"),P(8,9,3,3,"spore:66666")}),b(()=>P(16,3,5,5,"pink")),b(()=>P(2,16,5,5,"pink")),P(3,3,3,3,"spore:32211"),P(18,16,3,3,"spore:32211"),x("spore3",11,3,12,20,20,12)},kills:()=>{b(()=>{P(6,10,12,12,"bone:63321",2),fe(11.5,11.5,9.8,9,"fly",{a:.12,g:1.4,spots:vt(9.8,9)})}),W(8,14,"#.#..#.#/.#....#./#.#..#.#/......../..####../...55...","rot"),y("k",14,2,12,5,14,7,13,9)},time:()=>{b(()=>{P(10,1,4,3,"gold"),J([18,5,19,4],.9,"gold")}),b(()=>O(11.5,13,9.2,9,"gold")),b(()=>O(11.5,13,6.6,6.4,"bone")),y("k",11,13,11,9),y("k",12,13,14,15),x("bone1",11,7,12,7,11,19,12,19,5,13,18,13),x("rot4",11,13,12,13)},heart:()=>{Ms(11.5,8.5,5.4,"rot"),x("rot6",5,7,6,6,5,8,6,7)},shield:()=>{b(()=>K([3,3,11,1,12,1,20,3,20,12,17,18,12,22,11,22,6,18,3,12],"glow:65321")),K([5,5,11,3,11,20,8,17,5,12],"glow:43322"),K([12,3,18,5,18,12,15,17,12,20],"glow:22211"),nn(8,8,"gold")},lock:()=>{b(()=>{Ve(11.5,9,5.8,3,"stone",.5,1),P(4,9,4,4,"stone"),P(15,9,4,4,"stone")}),b(()=>P(3,11,18,11,"gold",1)),W(10,14,"####/####/.##./.##.","ink")},check:()=>b(()=>K([2,12,5,9,9,13,18,3,21,6,9,20],"lime")),star:()=>{ht(11.5,12.5,4.9,11.2,5,"gold",-.25),x("gold6",10,8,9,10,10,9)},skull:()=>b(()=>W(4,4,"....6666666...../..66666666655.../.6666666666555../.66666666666552../6666666666665552/6666666666665552/66####666####552/66####666####552/66####666####552/666##66#66##5552/.666666##666552./..6666666665522./...66666665522../...6#66#66#52.../...6#66#66#52.../....6.66.65.....","bone")),map:()=>{b(()=>{K([2,5,8,2,8,18,2,21],"flesh:65433"),K([8,2,15,5,15,21,8,18],"flesh:43322"),K([15,5,21,2,21,18,15,21],"flesh:65433")});for(let[e,t]of[[4,16],[6,13],[9,12],[11,14],[13,12]])x("k",e,t);W(16,6,"4..4/.44./.44./4..4","rot"),x("moss4",4,8,5,7,4,7,11,7,12,7,12,8),y("glow3",10,17,14,19)},reroll:()=>{for(let e of[0,.5])Ve(11.5,11.5,8,3.2,"lime:65543",e+.06,e+.4);b(()=>K([13,6,22,6,18,11,17,11],"lime")),b(()=>K([1,17,10,17,6,12,5,12],"lime"))},banish:()=>{Wt(11.5,12,5.8,5.4,17,4,"brown","bone:33210",{g:1});let e=ui(10.5,11.5);b(()=>te((t,n)=>{let i=Pe(t-11.5,n-11.5);return i<=e&&(i>=7.9||se(t-n)<1.8)},"rot"))},skip:()=>{b(()=>K([3,4,11,11,11,12,3,19],"ember")),b(()=>K([11,4,19,11,19,12,11,19],"ember")),b(()=>P(19,4,3,16,"ember"))},chest:()=>{b(()=>{P(4,10,17,11,"wood",1);for(let e of[13,16,18])y("wood1",9,e,19,e);P(12,9,3,13,"gold")}),b(()=>O(5,15.5,3.4,5.6,"brown:65421")),O(5,15.5,2,3.7,"gold:65544"),nn(7,3,"glow","glow"),pt(15,5,"fly"),Ue(3,5,"gold")},shrine:()=>{b(()=>{K([5,22,7,18,16,18,18,22],"stone")}),Wt(11.5,12.5,6.6,11,18,3,"violet","violet:33210",{p:1.7,spots:vt(6.6,11)}),pt(0,16,"gold"),pt(19,16,"gold"),Ue(3,6,"violet"),Ue(20,7,"violet"),x("stone7",11,20,12,20)},totem:()=>{for(let[e,t]of[[16,16],[11,14],[6,12]])b(()=>{P(We(12-t/2),e,t,6,"stone:65432",1),x("ember5",8,e+2,9,e+2,9,e+3,14,e+2,15,e+2,14,e+3),x("k",8,e+1,9,e+1,14,e+1,15,e+1,10,e+2,13,e+2),y("k",10,e+4,13,e+4)});b(()=>fe(11.5,6,9.6,5.4,"fly",{g:1.2,spots:vt(9.6,5.4)}))},merchant:()=>{b(()=>{P(4,10,2,12,"wood"),P(18,10,2,12,"wood")}),P(6,10,12,6,"ink:11100"),b(()=>P(2,16,20,6,"wood")),y("wood1",3,19,20,19),te((e,t)=>{let n=t-1;return t>1&&t<10+(e%4<2?1:0)&&se(e-11.5)<=6+n*.6&&se(e-11.5)<11},"bone"),rn((e,t)=>{if(t>1&&t<11&&Tr(e,t)&&(e+1>>2)%2&&Tr(e,t)!==hi)Xt(e,t,zi("fly")[t<3?0:t<6?1:t<9?2:3])}),pt(6,12,"glow"),b(()=>O(15,14,2.2,2,"gold"))},portal:()=>{rn((e,t)=>{let n=(e-11.5)/8.4,i=(t-11)/10,s=Pe(n,i);if(s<=1)x(["violet6","violet5","violet4","violet3","violet2","violet1"][Math.floor(((Math.atan2(i,n)/Ye*2+s*2.4)%1+1)%1*6)],e,t)}),te((e,t)=>{let n=Pe((e-11.5)/9.4,(t-11.5)/11);return n<=1&&n>.8},"glow"),O(11.5,11,1.6,2,"mask:44444"),pt(1,17,"pink"),pt(18,17,"pink")},statue:()=>{b(()=>P(5,18,14,4,"stone")),Wt(11.5,11,9,8.6,17,5,"stone:65432","stone:54321"),x("stone1",8,6,9,7,9,8,15,5,16,6),x("moss5",5,18,6,18,7,19,17,9,18,10,16,8),x("moss4",6,19,17,10,5,19),y("gold4",9,20,14,20)},landmark:()=>{b(()=>P(3,8,5,14,"stone")),b(()=>P(16,8,5,14,"stone")),b(()=>P(1,3,22,5,"stone",1)),x("stone7",5,12,5,13,5,15,18,12,18,14,18,15),x("moss5",3,3,4,3,5,3,4,4,17,7,18,7,18,8,19,7),x("moss6",5,2,4,2),y("moss3",1,22,22,22),x("moss5",9,22,14,22,2,21,21,21),Ue(11,14,"glow",2)},boss:()=>{b(()=>{P(5,13,14,9,"ink:32110",2),fe(11.5,14,10.4,7.4,"rot",{g:1})}),W(6,16,"5#......#5/655#..#556/.65#..#56./........../.b#bb#bb../..........","gold","bone"),W(7,20,"6.66.66.6/5..5..5.5","bone"),b(()=>{K([5,2,8,5,11,1,12,1,15,5,18,2,17,9,6,9],"gold")}),x("rot5",11,6,12,6,11,7,12,7),x("glow5",8,7,15,7)},arrow:()=>b(()=>K([11,3,21,11,21,12,11,20,11,15,2,15,2,8,11,8],"glow")),settings:()=>b(()=>te((e,t)=>{let n=e-11.5,i=t-11.5,s=Pe(n,i);if(s<3.3)return!1;for(let r=0;r<4;r++){let o=tn(r/8*Ye),a=Rt(r/8*Ye);if(se(n*o+i*a)<=10.6&&se(i*o-n*a)<=1.9)return!0}return s<=7.9},"stone:65432")),book:()=>{b(()=>K([1,6,11,8,12,8,22,6,22,20,12,22,11,22,1,20],"glow:43211")),b(()=>K([3,4,7,4,11,6,11,20,7,18,3,18],"bone")),b(()=>K([12,6,16,4,20,4,20,18,16,18,12,20],"bone:55433")),nn(4,7,"fly","brown");for(let e of[8,11,14])y("bone1",14,e,18,e-1);b(()=>P(16,2,2,7,"rot"))},cap:()=>{b(()=>{fe(11.5,18,10.6,5,"amanita",{g:3}),te((e,t)=>{let n=(18-t)/16,i=11.5+Rt(n*2.6)*1.5+(n>.7?(n-.7)*14:0);return t>1&&t<18&&se(e-i)<=7*(1-n)**.8+.6},"amanita")});for(let[e,t]of[[8,13],[13,10],[15,15],[5,16],[11,6]])x("amanita7",e,t,e+1,t,e,t+1)},quest:()=>{b(()=>{P(5,4,14,16,"flesh:65443"),P(3,2,18,4,"flesh:65321",1),P(3,18,18,4,"flesh:65321",1)}),b(()=>{P(10,7,4,6,"rot"),P(10,14,4,3,"rot")})},play:()=>b(()=>K([5,2,20,11,20,12,5,21],"lime")),quit:()=>{b(()=>P(2,2,13,20,"wood")),P(4,4,9,18,"ink:11110"),b(()=>K([4,4,10,7,10,22,4,22],"brown")),x("gold5",8,14,8,15),b(()=>K([16,7,22,12,16,17,16,14,11,14,11,10,16,10],"rot"))},sound:()=>{b(()=>{P(2,8,5,8,"gold"),K([6,8,12,2,13,2,13,21,12,21,6,15],"gold")}),y("gold2",8,9,11,6),y("gold2",8,14,11,17);for(let e of[6,10])Ve(12,11.5,e,1.8,"glow:65443",-.13,.13)}},Pr={hollow:()=>{for(let e of[3,7,16,20])y(e%2?"ember5":"gold6",e,1,e,e===3||e===20?8:4);Wt(11.5,13,10,8.4,20,6,"fly","bone",{spots:vt(10,8.4)}),y("gold6",1,22,5,19),y("gold6",22,22,18,19),y("ember5",2,18,5,18),y("ember5",21,18,18,18)},fen:()=>{b(()=>J([5,18,23,2],4.2,"lime:54322")),J([5,18,23,2],1.6,"lime:77666"),b(()=>O(5.5,17.5,4.6,4.6,"lime")),x("lime7",4,16,5,16,4,17),Ue(3,6,"lime"),Ue(17,20,"lime")},under:()=>{b(()=>O(11.5,11.5,10.2,10.2,"violet")),O(11.5,11.5,7.4,7.4,"bone:55433"),x("gold4",11,5,12,5,11,18,12,18,5,11,5,12,18,11,18,12),y("violet1",11,11,11,7),y("violet1",12,11,12,7),y("rot4",12,12,16,14),x("violet0",11,11,12,11,11,12,12,12)},reach:()=>{for(let e=0;e<6;e++){let t=e/6*Ye+.52;nn(We(8.5+tn(t)*7.4),We(8.5+Rt(t)*7.4),e%2?"frost":"fly")}Ue(11,11,"glow",2)},heart:()=>{ht(11.5,12,8.4,11.4,11,"gold:65432",.02),As.cap()}},Hi=Object.entries({spell:Bi,evo:Bi,tome:Ss,item:Lr,stat:Ir,ui:As,big:Pr}).flatMap(([e,t])=>Object.keys(t).map((n)=>[e,n])),Qt=()=>Wt(11.5,13,9.4,10,21,5,"brown","brown:63321",{spots:vt(9.4,10)}),Sa=(e,t)=>{let n=(i)=>Object.hasOwn(i,t)?i[t]:void 0;switch(e){case"spell":return n(Bi)?.[0]??Qt;case"evo":return n(Bi)?.[1]??Qt;case"tome":return n(Ss)?()=>Ss[t](ci[t].color):Qt;case"item":return n(Lr)??Qt;case"plot":return n(Ma)??Qt;case"stat":return n(Ir)??Qt;case"ui":return n(As)??Qt;case"big":return n(Pr)??Qt;default:return Qt}},Ar=new Map,Fi;function Dr(e,t){let n=e+":"+t,i=Ar.get(n);if(i)return i;en=Er(),Sa(e,t)(),Hn((o,a)=>!o||!a||o===Re-1||a===Re-1),Rr(),Fi??=Object.assign(document.createElement("canvas"),{width:Re,height:Re}).getContext("2d",{willReadFrequently:!0});let s=Fi.createImageData(Re,Re);en.forEach((o,a)=>{if(o){let l=parseInt(o.slice(1),16);s.data.set([l>>16,l>>8&255,l&255,255],a*4)}}),Fi.putImageData(s,0,0);let r=Fi.canvas.toDataURL();return Ar.set(n,r),r}var re=Math.PI*2,En=(e,t=0,n=1)=>e<t?t:e>n?n:e,di=(e,t,n)=>e+(t-e)*n,Cn=(e,t,n)=>{let i=En((n-e)/(t-e));return i*i*(3-2*i)};class on{s;constructor(e){this.s=e}next(){let e=this.s=this.s+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return this.next()*e|0}chance(e){return this.next()<e}pick(e){return e[this.int(e.length)]}weighted(e,t){let n=0;for(let s of e)n+=t(s);let i=this.next()*n;for(let s of e)if((i-=t(s))<=0)return s;return e[e.length-1]}}function Gi(e,t,n=0){let i=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}var Zr=1;var Yr=3;var Jr=0,Kr=1,jr=2;var zs=1,Hs=2,Gs=3,Vs=4,Ws=5,Xs=6,$s=7;var Qr=302;var qs=1e3;var Zs=1006;var Ys=1008;function wa(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Ta={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Ta.Float16Array=Float16Array;function Aa(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Bs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var Nr={},Qi=null;function eo(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Qe(...e){e=eo(e);let t="THREE."+e.shift();if(Qi)Qi("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function De(...e){e=eo(e);let t="THREE."+e.shift();if(Qi)Qi("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function xn(...e){let t=e.join(" ");if(t in Nr)return;Nr[t]=!0,Qe(...e)}class jn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vu=Math.PI/180,Ea=180/Math.PI;function es(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ot[e&255]+ot[e>>8&255]+ot[e>>16&255]+ot[e>>24&255]+"-"+ot[t&255]+ot[t>>8&255]+"-"+ot[t>>16&15|64]+ot[t>>24&255]+"-"+ot[n&63|128]+ot[n>>8&255]+"-"+ot[n>>16&255]+ot[n>>24&255]+ot[i&255]+ot[i>>8&255]+ot[i>>16&255]+ot[i>>24&255]).toLowerCase()}function ge(e,t,n){return Math.max(t,Math.min(n,e))}function Ca(e,t){return(e%t+t)%t}function Es(e,t,n){return(1-n)*e+n*t}function Js(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ra(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Js(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function La(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Js(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class mt{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],f=s[r+1],d=s[r+2],p=s[r+3];if(h!==p||a!==u||l!==f||c!==d){let g=a*u+l*f+c*d+h*p;if(g<0)u=-u,f=-f,d=-d,p=-p,g=-g;let m=1-o;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,a=a*m+u*o,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o}else{a=a*m+u*o,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o;let _=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=_,l*=_,c*=_,h*=_}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],f=s[r+2],d=s[r+3];return e[t]=o*d+c*h+a*f-l*u,e[t+1]=a*d+c*u+l*h-o*f,e[t+2]=l*d+c*f+o*u-a*h,e[t+3]=c*d-o*h-a*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),f=a(i/2),d=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*f*d,this._y=l*f*h-u*c*d,this._z=l*c*d+u*f*h,this._w=l*c*h-u*f*d;break;case"YXZ":this._x=u*c*h+l*f*d,this._y=l*f*h-u*c*d,this._z=l*c*d-u*f*h,this._w=l*c*h+u*f*d;break;case"ZXY":this._x=u*c*h-l*f*d,this._y=l*f*h+u*c*d,this._z=l*c*d+u*f*h,this._w=l*c*h-u*f*d;break;case"ZYX":this._x=u*c*h-l*f*d,this._y=l*f*h+u*c*d,this._z=l*c*d-u*f*h,this._w=l*c*h+u*f*d;break;case"YZX":this._x=u*c*h+l*f*d,this._y=l*f*h+u*c*d,this._z=l*c*d-u*f*h,this._w=l*c*h-u*f*d;break;case"XZY":this._x=u*c*h-l*f*d,this._y=l*f*h-u*c*d,this._z=l*c*d+u*f*h,this._w=l*c*h+u*f*d;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],u=n+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-a)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(c-a)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(a+c)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(a+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ur.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ur.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this.z=ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this.z=ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cs.copy(this).projectOnVector(e),this.sub(Cs)}reflect(e){return this.sub(Cs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Cs=new H,Ur=new Pn;class ce{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],f=n[5],d=n[8],p=i[0],g=i[3],m=i[6],_=i[1],v=i[4],w=i[7],S=i[2],T=i[5],C=i[8];return s[0]=r*p+o*_+a*S,s[3]=r*g+o*v+a*T,s[6]=r*m+o*w+a*C,s[1]=l*p+c*_+h*S,s[4]=l*g+c*v+h*T,s[7]=l*m+c*w+h*C,s[2]=u*p+f*_+d*S,s[5]=u*g+f*v+d*T,s[8]=u*m+f*w+d*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,u=o*a-c*s,f=l*s-r*a,d=t*h+n*u+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/d;return e[0]=h*p,e[1]=(i*l-c*n)*p,e[2]=(o*n-i*r)*p,e[3]=u*p,e[4]=(c*t-i*a)*p,e[5]=(i*s-o*t)*p,e[6]=f*p,e[7]=(n*a-l*t)*p,e[8]=(r*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rs.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rs.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rs.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Rs=new ce,kr=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fr=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ia(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=cn(s.r),s.g=cn(s.g),s.b=cn(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:kr,fromXYZ:Fr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:kr,fromXYZ:Fr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var It=Ia();function cn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Kn(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Gn;class to{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Gn===void 0)Gn=Bs("canvas");Gn.width=e.width,Gn.height=e.height;let i=Gn.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Gn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=cn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(cn(t[n]/255)*255);else t[n]=cn(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Pa=0;class no{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pa++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Ls(i[r].image));else s.push(Ls(i[r]))}else s=Ls(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ls(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return to.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Qe("Texture: Unable to serialize Texture."),{}}var Da=0,Is=new H;class hn extends jn{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=hn.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Da++}),this.uuid=es(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Is).x}get height(){return this.source.getSize(Is).y}get depth(){return this.source.getSize(Is).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=300;hn.DEFAULT_ANISOTROPY=1;class io{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ge(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,o=.1,a=e.elements,l=a[0],c=a[4],h=a[8],u=a[1],f=a[5],d=a[9],p=a[2],g=a[6],m=a[10];if(Math.abs(c-u)<.01&&Math.abs(h-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,w=(f+1)/2,S=(m+1)/2,T=(c+u)/4,C=(h+p)/4,N=(d+g)/4;if(v>w&&v>S)if(v<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(v),i=T/n,s=C/n;else if(w>S)if(w<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(w),n=T/i,s=N/i;else if(S<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(S),n=C/s,i=N/s;return this.set(n,i,s,t),this}let _=Math.sqrt((g-d)*(g-d)+(h-p)*(h-p)+(u-c)*(u-c));if(Math.abs(_)<.001)_=1;return this.x=(g-d)/_,this.y=(h-p)/_,this.z=(u-c)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this.z=ge(this.z,e.z,t.z),this.w=ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this.z=ge(this.z,e,t),this.w=ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,u,f,d,p,g){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,u,f,d,p,g)}set(e,t,n,i,s,r,o,a,l,c,h,u,f,d,p,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=a,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=f,m[7]=d,m[11]=p,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Vn.setFromMatrixColumn(e,0).length(),s=1/Vn.setFromMatrixColumn(e,1).length(),r=1/Vn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,f=r*h,d=o*c,p=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=f+d*l,t[5]=u-p*l,t[9]=-o*a,t[2]=p-u*l,t[6]=d+f*l,t[10]=r*a}else if(e.order==="YXZ"){let u=a*c,f=a*h,d=l*c,p=l*h;t[0]=u+p*o,t[4]=d*o-f,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=f*o-d,t[6]=p+u*o,t[10]=r*a}else if(e.order==="ZXY"){let u=a*c,f=a*h,d=l*c,p=l*h;t[0]=u-p*o,t[4]=-r*h,t[8]=d+f*o,t[1]=f+d*o,t[5]=r*c,t[9]=p-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let u=r*c,f=r*h,d=o*c,p=o*h;t[0]=a*c,t[4]=d*l-f,t[8]=u*l+p,t[1]=a*h,t[5]=p*l+u,t[9]=f*l-d,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,f=r*l,d=o*a,p=o*l;t[0]=a*c,t[4]=p-u*h,t[8]=d*h+f,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=f*h+d,t[10]=u-p*h}else if(e.order==="XZY"){let u=r*a,f=r*l,d=o*a,p=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=u*h+p,t[5]=r*c,t[9]=f*h-d,t[2]=d*h-f,t[6]=o*c,t[10]=p*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Na,e,Ua)}lookAt(e,t,n){let i=this.elements;if(Mt.subVectors(e,t),Mt.lengthSq()===0)Mt.z=1;if(Mt.normalize(),gn.crossVectors(n,Mt),gn.lengthSq()===0){if(Math.abs(n.z)===1)Mt.x+=1e-4;else Mt.z+=1e-4;Mt.normalize(),gn.crossVectors(n,Mt)}return gn.normalize(),Vi.crossVectors(Mt,gn),i[0]=gn.x,i[4]=Vi.x,i[8]=Mt.x,i[1]=gn.y,i[5]=Vi.y,i[9]=Mt.y,i[2]=gn.z,i[6]=Vi.z,i[10]=Mt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],f=n[13],d=n[2],p=n[6],g=n[10],m=n[14],_=n[3],v=n[7],w=n[11],S=n[15],T=i[0],C=i[4],N=i[8],E=i[12],D=i[1],z=i[5],L=i[9],B=i[13],Z=i[2],j=i[6],ye=i[10],pe=i[14],Ke=i[3],we=i[7],Ge=i[11],et=i[15];return s[0]=r*T+o*D+a*Z+l*Ke,s[4]=r*C+o*z+a*j+l*we,s[8]=r*N+o*L+a*ye+l*Ge,s[12]=r*E+o*B+a*pe+l*et,s[1]=c*T+h*D+u*Z+f*Ke,s[5]=c*C+h*z+u*j+f*we,s[9]=c*N+h*L+u*ye+f*Ge,s[13]=c*E+h*B+u*pe+f*et,s[2]=d*T+p*D+g*Z+m*Ke,s[6]=d*C+p*z+g*j+m*we,s[10]=d*N+p*L+g*ye+m*Ge,s[14]=d*E+p*B+g*pe+m*et,s[3]=_*T+v*D+w*Z+S*Ke,s[7]=_*C+v*z+w*j+S*we,s[11]=_*N+v*L+w*ye+S*Ge,s[15]=_*E+v*B+w*pe+S*et,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],u=e[10],f=e[14],d=e[3],p=e[7],g=e[11],m=e[15],_=a*f-l*u,v=o*f-l*h,w=o*u-a*h,S=r*f-l*c,T=r*u-a*c,C=r*h-o*c;return t*(p*_-g*v+m*w)-n*(d*_-g*S+m*T)+i*(d*v-p*S+m*C)-s*(d*w-p*T+g*C)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],u=e[10],f=e[11],d=e[12],p=e[13],g=e[14],m=e[15],_=t*o-n*r,v=t*a-i*r,w=t*l-s*r,S=n*a-i*o,T=n*l-s*o,C=i*l-s*a,N=c*p-h*d,E=c*g-u*d,D=c*m-f*d,z=h*g-u*p,L=h*m-f*p,B=u*m-f*g,Z=_*B-v*L+w*z+S*D-T*E+C*N;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/Z;return e[0]=(o*B-a*L+l*z)*j,e[1]=(i*L-n*B-s*z)*j,e[2]=(p*C-g*T+m*S)*j,e[3]=(u*T-h*C-f*S)*j,e[4]=(a*D-r*B-l*E)*j,e[5]=(t*B-i*D+s*E)*j,e[6]=(g*w-d*C-m*v)*j,e[7]=(c*C-u*w+f*v)*j,e[8]=(r*L-o*D+l*N)*j,e[9]=(n*D-t*L-s*N)*j,e[10]=(d*T-p*w+m*_)*j,e[11]=(h*w-c*T-f*_)*j,e[12]=(o*E-r*z-a*N)*j,e[13]=(t*z-n*E+i*N)*j,e[14]=(p*v-d*S-g*_)*j,e[15]=(c*S-h*v+u*_)*j,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,u=s*l,f=s*c,d=s*h,p=r*c,g=r*h,m=o*h,_=a*l,v=a*c,w=a*h,{x:S,y:T,z:C}=n;return i[0]=(1-(p+m))*S,i[1]=(f+w)*S,i[2]=(d-v)*S,i[3]=0,i[4]=(f-w)*T,i[5]=(1-(u+m))*T,i[6]=(g+_)*T,i[7]=0,i[8]=(d+v)*C,i[9]=(g-_)*C,i[10]=(1-(u+p))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Vn.set(i[0],i[1],i[2]).length(),o=Vn.set(i[4],i[5],i[6]).length(),a=Vn.set(i[8],i[9],i[10]).length();if(s<0)r=-r;kt.copy(this);let l=1/r,c=1/o,h=1/a;return kt.elements[0]*=l,kt.elements[1]*=l,kt.elements[2]*=l,kt.elements[4]*=c,kt.elements[5]*=c,kt.elements[6]*=c,kt.elements[8]*=h,kt.elements[9]*=h,kt.elements[10]*=h,t.setFromRotationMatrix(kt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,p;if(a)d=s/(r-s),p=r*s/(r-s);else if(o===2e3)d=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(o===2001)d=-r/(r-s),p=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),d,p;if(a)d=1/(r-s),p=r/(r-s);else if(o===2e3)d=-2/(r-s),p=-(r+s)/(r-s);else if(o===2001)d=-1/(r-s),p=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Vn=new H,kt=new Bt,Na=new H(0,0,0),Ua=new H(1,1,1),gn=new H,Vi=new H,Mt=new H,Or=new Bt,Br=new Pn;class bi{constructor(e=0,t=0,n=0,i=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ge(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(o,f),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,f),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,f);break;case"XZY":if(this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,f),this._y=0;break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Or.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Or,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Br.setFromEuler(this),this.setFromQuaternion(Br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Ks{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var ka=0,zr=new H,Wn=new Pn,an=new Bt,Wi=new H,fi=new H,Fa=new H,Oa=new Pn,Hr=new H(1,0,0),Gr=new H(0,1,0),Vr=new H(0,0,1),Wr={type:"added"},Ba={type:"removed"},Xn={type:"childadded",child:null},Ps={type:"childremoved",child:null},Ds=!0,Ns=!0;class ts extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ka++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ts.DEFAULT_UP.clone();let e=new H,t=new bi,n=new Pn,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ce}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Ds,this.matrixWorldAutoUpdate=Ns,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.premultiply(Wn),this}rotateX(e){return this.rotateOnAxis(Hr,e)}rotateY(e){return this.rotateOnAxis(Gr,e)}rotateZ(e){return this.rotateOnAxis(Vr,e)}translateOnAxis(e,t){return zr.copy(e).applyQuaternion(this.quaternion),this.position.add(zr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hr,e)}translateY(e){return this.translateOnAxis(Gr,e)}translateZ(e){return this.translateOnAxis(Vr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Wi.copy(e);else Wi.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)an.lookAt(fi,Wi,this.up);else an.lookAt(Wi,fi,this.up);if(this.quaternion.setFromRotationMatrix(an),i)an.extractRotation(i.matrixWorld),Wn.setFromRotationMatrix(an),this.quaternion.premultiply(Wn.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return De("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wr),Xn.child=e,this.dispatchEvent(Xn),Xn.child=null;else De("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ba),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld);return e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wr),Xn.child=e,this.dispatchEvent(Xn),Xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fi,e,Fa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fi,Oa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),d=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(f.length>0)n.animations=f;if(d.length>0)n.nodes=d}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ds}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ds=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ns}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ns=e}}ts.DEFAULT_UP=new H(0,1,0);var so={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ft={h:0,s:0,l:0},Rn={h:0,s:0,l:0};function Us(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=Ca(e,1),t=ge(t,0,1),n=ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Us(r,s,e+.3333333333333333),this.g=Us(r,s,e),this.b=Us(r,s,e-.3333333333333333)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=so[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Qe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return It.workingToColorSpace(at.copy(this),e),Math.round(ge(at.r*255,0,255))*65536+Math.round(ge(at.g*255,0,255))*256+Math.round(ge(at.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(at.copy(this),t);let{r:n,g:i,b:s}=at,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(at.copy(this),t),e.r=at.r,e.g=at.g,e.b=at.b,e}getStyle(e="srgb"){It.workingToColorSpace(at.copy(this),e);let{r:t,g:n,b:i}=at;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ft),this.setHSL(Ft.h+e,Ft.s+t,Ft.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Ft),e.getHSL(Rn),Ft.s===0)Ft.h=Rn.h;if(Rn.s===0)Rn.h=Ft.h;let n=Es(Ft.h,Rn.h,t),i=Es(Ft.s,Rn.s,t),s=Es(Ft.l,Rn.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var at=new st;st.NAMES=so;class Qn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ot.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ot.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ot.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,Ot);else Ot.fromBufferAttribute(s,r);Ot.applyMatrix4(e.matrixWorld),this.expandByPoint(Ot)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Xi.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Xi.copy(n.boundingBox)}Xi.applyMatrix4(e.matrixWorld),this.union(Xi)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Ot),Ot.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(pi),$i.subVectors(this.max,pi),$n.subVectors(e.a,pi),qn.subVectors(e.b,pi),Zn.subVectors(e.c,pi),!ks(za,$n,qn,Zn,$i))return!1;bn.subVectors(qn,$n),_n.subVectors(Zn,qn),Ln.subVectors($n,Zn);let t=[0,-bn.z,bn.y,0,-_n.z,_n.y,0,-Ln.z,Ln.y,bn.z,0,-bn.x,_n.z,0,-_n.x,Ln.z,0,-Ln.x,-bn.y,bn.x,0,-_n.y,_n.x,0,-Ln.y,Ln.x,0];if(!ks(t,$n,qn,Zn,$i))return!1;return qi.crossVectors(bn,_n),t=[qi.x,qi.y,qi.z],ks(t,$n,qn,Zn,$i)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ot).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Ot).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ln=[new H,new H,new H,new H,new H,new H,new H,new H],Ot=new H,Xi=new Qn,$n=new H,qn=new H,Zn=new H,bn=new H,_n=new H,Ln=new H,pi=new H,$i=new H,qi=new H,In=new H,za=[1,0,0,0,1,0,0,0,1];function ks(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){In.fromArray(e,r);let a=s.x*Math.abs(In.x)+s.y*Math.abs(In.y)+s.z*Math.abs(In.z),l=t.dot(In),c=n.dot(In),h=i.dot(In);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new H,Zi=new mt,Ha=0;class Je extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ha++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Js(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zi.fromBufferAttribute(this,t),Zi.applyMatrix3(e),this.setXY(t,Zi.x,Zi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xe.fromBufferAttribute(this,t),Xe.applyMatrix3(e),this.setXYZ(t,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xe.fromBufferAttribute(this,t),Xe.applyMatrix4(e),this.setXYZ(t,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xe.fromBufferAttribute(this,t),Xe.applyNormalMatrix(e),this.setXYZ(t,Xe.x,Xe.y,Xe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xe.fromBufferAttribute(this,t),Xe.transformDirection(e),this.setXYZ(t,Xe.x,Xe.y,Xe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ra(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):La(e,this.array)}}class js extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Qs extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class er extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Ga=new Qn,mi=new H,Fs=new H;class ro{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Ga.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mi.subVectors(e,this.center);let t=mi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mi,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mi.copy(e.center).add(Fs)),this.expandByPoint(mi.copy(e.center).sub(Fs));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Va=0,Lt=new Bt,Os=new ts,Yn=new H,St=new Qn,gi=new Qn,$t=new H,Yi=new H,Ji=new H;class yn extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Va++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(wa(e)?Qs:js)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ce().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Lt.makeRotationFromQuaternion(e),this.applyMatrix4(Lt),this}rotateX(e){return Lt.makeRotationX(e),this.applyMatrix4(Lt),this}rotateY(e){return Lt.makeRotationY(e),this.applyMatrix4(Lt),this}rotateZ(e){return Lt.makeRotationZ(e),this.applyMatrix4(Lt),this}translate(e,t,n){return Lt.makeTranslation(e,t,n),this.applyMatrix4(Lt),this}scale(e,t,n){return Lt.makeScale(e,t,n),this.applyMatrix4(Lt),this}lookAt(e){return Os.lookAt(e),Os.updateMatrix(),this.applyMatrix4(Os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new er(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Qn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(St.setFromBufferAttribute(s),this.morphTargetsRelative)Yi.addVectors(this.boundingBox.min,St.min),Ji.addVectors(this.boundingBox.max,St.max),this.boundingBox.expandByPoint(Yi),this.boundingBox.expandByPoint(Ji);else this.boundingBox.expandByPoint(St.min),this.boundingBox.expandByPoint(St.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ro;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(St.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(gi.setFromBufferAttribute(o),this.morphTargetsRelative)Yi.addVectors(St.min,gi.min),Ji.addVectors(St.max,gi.max),St.expandByPoint(Yi),St.expandByPoint(Ji);else St.expandByPoint(gi.min),St.expandByPoint(gi.max)}St.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)$t.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared($t));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if($t.fromBufferAttribute(o,l),a)Yn.fromBufferAttribute(e,l),$t.add(Yn);i=Math.max(i,n.distanceToSquared($t))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new H,a[E]=new H;let c=new H,h=new H,u=new H,f=new mt,d=new mt,p=new mt,g=new H,m=new H;function _(E,D,z){l[E]=l[D]=l[z]=1,c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,z),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,z),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let L=1/(d.x*p.y-p.x*d.y);if(!isFinite(L))return;g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(L),o[E].add(g),o[D].add(g),o[z].add(g),a[E].add(m),a[D].add(m),a[z].add(m)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let E=0,D=v.length;E<D;++E){let z=v[E],{start:L,count:B}=z;for(let Z=L,j=Math.min(e.count,L+B);Z<j;Z+=3)_(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let w=new H,S=new H,T=new H,C=new H;function N(E){T.fromBufferAttribute(i,E),C.copy(T);let D=o[E];if(w.copy(D),w.sub(T.multiplyScalar(T.dot(D))).normalize(),w.lengthSq()===0){if(Math.abs(C.x)<.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(C,w).normalize()}S.crossVectors(C,D);let L=S.dot(a[E])<0?-1:1;r.setXYZW(E,w.x,w.y,w.z,L)}for(let E=0,D=n.count;E<D;++E)if(l[E])N(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new H,s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H;if(e)for(let u=0,f=e.count;u<f;u+=3){let d=e.getX(u+0),p=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,d),s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),o.add(c),a.add(c),l.add(c),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),f=0,d=0;for(let p=0,g=a.length;p<g;p++){if(o.isInterleavedBufferAttribute)f=a[p]*o.data.stride+o.offset;else f=a[p]*c;for(let m=0;m<c;m++)u[d++]=l[f++]}return new Je(u,c,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new yn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],f=e(u,n);a.push(f)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];c.push(f.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends hn{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}function oo(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Xr(s))if(s.isRenderTargetTexture)Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Xr(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function ut(e){let t={};for(let n=0;n<e.length;n++){let i=oo(e[n]);for(let s in i)t[s]=i[s]}return t}function Xr(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Jn(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Ki(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ei{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ao extends ei{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-t)/(i-t),p=d*d,g=p*d,m=-u*g+2*u*p-u*d,_=(1+u)*g+(-1.5-2*u)*p+(-.5+u)*d+1,v=(-1-f)*g+(1.5+f)*p+.5*d,w=f*g-f*p;for(let S=0;S!==o;++S)s[S]=m*r[c+S]+_*r[l+S]+v*r[a+S]+w*r[h+S];return s}}class lo extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class co extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ho extends ei{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let d=(n-t)/(i-t),p=1-d;for(let g=0;g!==o;++g)s[g]=r[l+g]*p+r[a+g]*d;return s}let u=o*2,f=e-1;for(let d=0;d!==o;++d){let p=r[l+d],g=r[a+d],m=f*u+d*2,_=h[m],v=h[m+1],w=e*u+d*2,S=c[w],T=c[w+1],C=Xa(n,t,_,S,i);s[d]=uo(C,p,v,T,g)}return s}}function uo(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Wa(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Xa(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=uo(r,t,n,i,s)-e;if(Math.abs(a)<1e-10)break;let l=Wa(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class zt{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jn(t,this.TimeBufferType),this.values=Jn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jn(e.times,Array),values:Jn(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Ki(e.settings))n.settings={inTangents:Jn(e.settings.inTangents,Array),outTangents:Jn(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Ki(this.settings))$r(this.settings.inTangents,e),$r(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Ki(this.settings))qr(this.settings.inTangents,e),qr(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)De("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)De("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){De("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){De("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(Aa(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){De("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,u=h-n,f=h+n;for(let d=0;d!==n;++d){let p=t[h+d];if(p!==t[u+d]||p!==t[f+d]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,u=r*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Ki(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function $r(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function qr(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}zt.prototype.ValueTypeName="";zt.prototype.TimeBufferType=Float32Array;zt.prototype.ValueBufferType=Float32Array;zt.prototype.DefaultInterpolation=2301;class ti extends zt{constructor(e,t,n){super(e,t,n)}}ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=2300;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;class fo extends zt{constructor(e,t,n,i){super(e,t,n,i)}}fo.prototype.ValueTypeName="color";class po extends zt{constructor(e,t,n,i){super(e,t,n,i)}}po.prototype.ValueTypeName="number";class mo extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Pn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class tr extends zt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}}tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;class ni extends zt{constructor(e,t,n){super(e,t,n)}}ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=2300;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;class go extends zt{constructor(e,t,n,i){super(e,t,n,i)}}go.prototype.ValueTypeName="vector";class bo{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],d=l[h+1];if(f.global)f.lastIndex=0;if(f.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var $a=new bo;class _o{constructor(e){if(this.manager=e!==void 0?e:$a,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr="\\[\\]\\.:\\/",qa=new RegExp("["+nr+"]","g"),ir="[^"+nr+"]",Za="[^"+nr.replace("\\.","")+"]",Ya=/((?:WC+[\/:])*)/.source.replace("WC",ir),Ja=/(WCOD+)?/.source.replace("WCOD",Za),Ka=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ir),ja=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ir),Qa=new RegExp("^"+Ya+Ja+Ka+ja+"$"),el=["material","materials","bones","map"],ji=["__proto__","constructor","prototype"];class xo{constructor(e,t,n){let i=n||Te.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Te{constructor(e,t,n){this.path=t,this.parsedPath=n||Te.parseTrackName(t),this.node=Te.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Te(e,t,n);else return new Te.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qa,"")}static parseTrackName(e){let t=Qa.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(el.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Te.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ji.includes(n)||ji.includes(t.objectIndex)||ji.includes(i)||ji.includes(s)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;De("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Te.Composite=xo;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wu=new Float32Array(1);class tl{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Qe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";var ll=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cl=`#ifdef USE_ALPHAHASH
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
#endif`,hl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ul=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pl=`#ifdef USE_AOMAP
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
#endif`,ml=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gl=`#ifdef USE_BATCHING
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
#endif`,bl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_l=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vl=`#ifdef USE_IRIDESCENCE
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
#endif`,Ml=`#ifdef USE_BUMPMAP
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
#endif`,Sl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Al=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,El=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ll=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Il=`#define PI 3.141592653589793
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
} // validated`,Pl=`vec3 transformedNormal = objectNormal;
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
#endif`,Dl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ul=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ol=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bl=`#ifdef USE_ENVMAP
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
#endif`,zl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hl=`#ifdef USE_ENVMAP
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
#endif`,Gl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vl=`#ifdef USE_ENVMAP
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
#endif`,Wl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$l=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ql=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zl=`#ifdef USE_GRADIENTMAP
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
}`,Yl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ql=`#ifdef USE_ANISOTROPY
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
#endif`,ec=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ic=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sc=`PhysicalMaterial material;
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
#endif`,rc=`uniform sampler2D dfgLUT;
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
}`,oc=`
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
#endif`,ac=`#if defined( RE_IndirectDiffuse )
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
#endif`,lc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bc=`#if defined( USE_POINTS_UV )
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
#endif`,_c=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vc=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sc=`#ifdef USE_MORPHTARGETS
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
#endif`,wc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ac=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lc=`#ifdef USE_NORMALMAP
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
#endif`,Ic=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Oc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$c=`float getShadowMask() {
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
}`,qc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zc=`#ifdef USE_SKINNING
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
#endif`,Yc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jc=`#ifdef USE_SKINNING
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
#endif`,Kc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,th=`#ifdef USE_TRANSMISSION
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
#endif`,nh=`#ifdef USE_TRANSMISSION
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
#endif`,ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ah=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lh=`uniform sampler2D t2D;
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
}`,ch=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hh=`uniform float backgroundBlurriness;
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
}`,uh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fh=`#include <common>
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
}`,ph=`#if DEPTH_PACKING == 3200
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
}`,mh=`#define DISTANCE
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
}`;var gh=`#define DISTANCE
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
}`,bh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_h=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xh=`uniform float scale;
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
}`,yh=`uniform vec3 diffuse;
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
}`,vh=`#include <common>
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
}`,Mh=`uniform vec3 diffuse;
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
}`,Sh=`#define LAMBERT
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
}`,wh=`#define LAMBERT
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
}`,Th=`#define MATCAP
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
}`,Ah=`#define MATCAP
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
}`,Eh=`#define NORMAL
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
}`,Ch=`#define NORMAL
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
}`,Rh=`#define PHONG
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
}`,Lh=`#define PHONG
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
}`,Ih=`#define STANDARD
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
}`,Ph=`#define STANDARD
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
}`,Dh=`#define TOON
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
}`,Nh=`#define TOON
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
}`,Uh=`uniform float size;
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
}`,kh=`uniform vec3 diffuse;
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
}`,Fh=`#include <common>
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
}`,Oh=`uniform vec3 color;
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
}`,Bh=`uniform float rotation;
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
}`,zh=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:ll,alphahash_pars_fragment:cl,alphamap_fragment:hl,alphamap_pars_fragment:ul,alphatest_fragment:dl,alphatest_pars_fragment:fl,aomap_fragment:pl,aomap_pars_fragment:ml,batching_pars_vertex:gl,batching_vertex:bl,begin_vertex:_l,beginnormal_vertex:xl,bsdfs:yl,iridescence_fragment:vl,bumpmap_pars_fragment:Ml,clipping_planes_fragment:Sl,clipping_planes_pars_fragment:wl,clipping_planes_pars_vertex:Tl,clipping_planes_vertex:Al,color_fragment:El,color_pars_fragment:Cl,color_pars_vertex:Rl,color_vertex:Ll,common:Il,defaultnormal_vertex:Pl,displacementmap_pars_vertex:Dl,displacementmap_vertex:Nl,emissivemap_fragment:Ul,emissivemap_pars_fragment:kl,colorspace_fragment:Fl,colorspace_pars_fragment:Ol,envmap_fragment:Bl,envmap_common_pars_fragment:zl,envmap_pars_fragment:Hl,envmap_pars_vertex:Gl,envmap_physical_pars_fragment:Ql,envmap_vertex:Vl,fog_vertex:Wl,fog_pars_vertex:Xl,fog_fragment:$l,fog_pars_fragment:ql,gradientmap_pars_fragment:Zl,lightmap_pars_fragment:Yl,lights_lambert_fragment:Jl,lights_lambert_pars_fragment:Kl,lights_pars_begin:jl,lights_toon_fragment:ec,lights_toon_pars_fragment:tc,lights_phong_fragment:nc,lights_phong_pars_fragment:ic,lights_physical_fragment:sc,lights_physical_pars_fragment:rc,lights_fragment_begin:oc,lights_fragment_maps:ac,lights_fragment_end:lc,lightprobes_pars_fragment:cc,logdepthbuf_fragment:hc,logdepthbuf_pars_fragment:uc,logdepthbuf_pars_vertex:dc,logdepthbuf_vertex:fc,map_fragment:pc,map_pars_fragment:mc,map_particle_fragment:gc,map_particle_pars_fragment:bc,metalnessmap_fragment:_c,metalnessmap_pars_fragment:xc,morphinstance_vertex:yc,morphcolor_vertex:vc,morphnormal_vertex:Mc,morphtarget_pars_vertex:Sc,morphtarget_vertex:wc,normal_fragment_begin:Tc,normal_fragment_maps:Ac,normal_pars_fragment:Ec,normal_pars_vertex:Cc,normal_vertex:Rc,normalmap_pars_fragment:Lc,clearcoat_normal_fragment_begin:Ic,clearcoat_normal_fragment_maps:Pc,clearcoat_pars_fragment:Dc,iridescence_pars_fragment:Nc,opaque_fragment:Uc,packing:kc,premultiplied_alpha_fragment:Fc,project_vertex:Oc,dithering_fragment:Bc,dithering_pars_fragment:zc,roughnessmap_fragment:Hc,roughnessmap_pars_fragment:Gc,shadowmap_pars_fragment:Vc,shadowmap_pars_vertex:Wc,shadowmap_vertex:Xc,shadowmask_pars_fragment:$c,skinbase_vertex:qc,skinning_pars_vertex:Zc,skinning_vertex:Yc,skinnormal_vertex:Jc,specularmap_fragment:Kc,specularmap_pars_fragment:jc,tonemapping_fragment:Qc,tonemapping_pars_fragment:eh,transmission_fragment:th,transmission_pars_fragment:nh,uv_pars_fragment:ih,uv_pars_vertex:sh,uv_vertex:rh,worldpos_vertex:oh,background_vert:ah,background_frag:lh,backgroundCube_vert:ch,backgroundCube_frag:hh,cube_vert:uh,cube_frag:dh,depth_vert:fh,depth_frag:ph,distance_vert:mh,distance_frag:gh,equirect_vert:bh,equirect_frag:_h,linedashed_vert:xh,linedashed_frag:yh,meshbasic_vert:vh,meshbasic_frag:Mh,meshlambert_vert:Sh,meshlambert_frag:wh,meshmatcap_vert:Th,meshmatcap_frag:Ah,meshnormal_vert:Eh,meshnormal_frag:Ch,meshphong_vert:Rh,meshphong_frag:Lh,meshphysical_vert:Ih,meshphysical_frag:Ph,meshtoon_vert:Dh,meshtoon_frag:Nh,points_vert:Uh,points_frag:kh,shadow_vert:Fh,shadow_frag:Oh,sprite_vert:Bh,sprite_frag:zh};var V={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},yo={basic:{uniforms:ut([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:ut([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:ut([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:ut([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:ut([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new st(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:ut([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:ut([V.points,V.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:ut([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:ut([V.common,V.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:ut([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:ut([V.sprite,V.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:ut([V.common,V.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:ut([V.lights,V.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};yo.physical={uniforms:ut([yo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Hh=new ce;Hh.set(-1,0,0,0,1,0,0,0,1);var Of={[zs]:"LINEAR_TONE_MAPPING",[Hs]:"REINHARD_TONE_MAPPING",[Gs]:"CINEON_TONE_MAPPING",[Vs]:"ACES_FILMIC_TONE_MAPPING",[Xs]:"AGX_TONE_MAPPING",[$s]:"NEUTRAL_TONE_MAPPING",[Ws]:"CUSTOM_TONE_MAPPING"};var Bf=new Float32Array(16),zf=new Float32Array(9),Hf=new Float32Array(4);var Gf={[zs]:"Linear",[Hs]:"Reinhard",[Gs]:"Cineon",[Vs]:"ACESFilmic",[Xs]:"AgX",[$s]:"Neutral",[Ws]:"Custom"};var Vf={[Zr]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};var Wf={[Qr]:"ENVMAP_MODE_REFRACTION"};var Xf={[Jr]:"ENVMAP_BLENDING_MULTIPLY",[Kr]:"ENVMAP_BLENDING_MIX",[jr]:"ENVMAP_BLENDING_ADD"};var Gh=new ce;Gh.set(-1,0,0,0,1,0,0,0,1);var $f=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var is=new Map,ss=new Map,sr=!(("document"in globalThis)&&("Worker"in globalThis)),Mo=(e,t)=>{let n=ss.get(e);if(n)ss.delete(e),n(t);else is.set(e,t)},vo=()=>{sr=!0;for(let e of[...ss.keys()])Mo(e,null)};if(!sr)fetch("grow.js").then((e)=>e.blob()).then((e)=>{let t=URL.createObjectURL(e);for(let n=0;n<6;n++){let i=new Worker(t,{type:"module",name:`${n}/6`});i.onmessage=(s)=>Mo(...s.data),i.onerror=(s)=>{s.preventDefault(),vo()}}}).catch(vo);var Dn=(e)=>new Promise((t)=>{if(is.has(e))t(is.get(e)),is.delete(e);else if(sr)t(null);else ss.set(e,t)});function rr(e=512){let t=new Float32Array(e*e*4),n=(g,m,_)=>{let v=Math.imul(g,374761393)^Math.imul(m,668265263)^Math.imul(_,1274126177);return v=Math.imul(v^v>>>13,1274126177),((v^v>>>16)>>>0)/4294967296},i=(g)=>g*g*g*(g*(g*6-15)+10),s=(g)=>g&1?3:-3,r=(g,m,_,v,w)=>{let S=s(v),T=25*_,C=(N)=>(N%T+T)%T;return n(C(4*g-S*m),C(S*g+4*m),w)},o=(g,m,_,v)=>{let w=_/5,S=s(v),T=(4*g+S*m)*w,C=(4*m-S*g)*w,N=Math.floor(T),E=Math.floor(C),D=T-N,z=C-E,L=i(D),B=i(z),Z=(j,ye,pe,Ke)=>{let we=r(j,ye,w,v,v)*6.2831853;return Math.cos(we)*pe+Math.sin(we)*Ke};return(Z(N,E,D,z)*(1-L)+Z(N+1,E,D-1,z)*L)*(1-B)+(Z(N,E+1,D,z-1)*(1-L)+Z(N+1,E+1,D-1,z-1)*L)*B};for(let g=0;g<e;g++)for(let m=0;m<e;m++){let _=m/e,v=g/e,w=0,S=.5,T=0;for(let L=0;L<6;L++)w+=S*o(_,v,5<<L,L),S*=.55;S=.5;for(let L=0;L<5;L++)T+=S*(1-Math.min(1,2.6*Math.abs(o(_,v,5<<L,L+21)))),S*=.5;let C=(4*_+3*v)*5,N=(4*v-3*_)*5,E=Math.floor(C),D=Math.floor(N),z=9;for(let L=-2;L<3;L++)for(let B=-2;B<3;B++){let Z=E+B+r(E+B,D+L,5,1,50)-C,j=D+L+r(E+B,D+L,5,1,51)-N;z=Math.min(z,Z*Z+j*j)}t.set([.45+w*1.3,Math.sqrt(z)*.9,.5+.55*o(_,v,125,60)+.4*(n(m,g,61)-.5),T*1.1-.02],(g*e+m)*4)}let a=new Uint8Array(t.length).map((g,m)=>rs(t[m]*255)),l=new Uint8Array(e*e*4),c=(g,m,_)=>t[((m+e)%e*e+(g+e)%e)*4+_];for(let g=0;g<e;g++)for(let m=0;m<e;m++)l.set([c(m+1,g,0)-c(m-1,g,0),c(m,g+1,0)-c(m,g-1,0),c(m+1,g,1)-c(m-1,g,1),c(m,g+1,1)-c(m,g-1,1)].map((_,v)=>rs((_*e/2/(v<2?40:48)+.5)*255)),(g*e+m)*4);let h=512,u=256,f=new Float32Array(h*u*2),d=(g,m,_,v,w)=>{let S=Math.floor(g*_),T=Math.floor(m*v),C=g*_-S,N=m*v-T,E=i(C),D=i(N),z=(L,B,Z,j)=>{let ye=n(L%_,B%v,w)*6.2831853;return Math.cos(ye)*Z+Math.sin(ye)*j};return(z(S,T,C,N)*(1-E)+z(S+1,T,C-1,N)*E)*(1-D)+(z(S,T+1,C,N-1)*(1-E)+z(S+1,T+1,C-1,N-1)*E)*D};for(let g=0;g<u;g++)for(let m=0;m<h;m++){let _=m/h,v=g/u,w=(g*h+m)*2;f[w]=(.52+.75*d(_,v,26,3,70)+.5*d(_,v,52,4,71)+.35*d(_,v,104,5,72))*(1-.55*Math.max(0,1-Math.abs(d(_,v,17,2,73))*11)),f[w+1]=.5+.9*d(_,v,110,5,74)+.6*d(_,v,170,6,75)}let p=new Uint8Array(h*u*4);for(let g=0;g<u;g++)for(let m=0;m<h;m++)for(let _=0;_<2;_++){let v=(g*h+m)*4+_,w=(S)=>f[(g*h+(S+h)%h)*2+_];p[v]=rs(w(m)*255),p[v+2]=rs(((w(m+1)-w(m-1))*h/2/90+.5)*255)}return[a,l,p]}var os=(e,t=e,n=4)=>{let i=new ns(null,e,t);return i.wrapS=i.wrapT=qs,i.minFilter=Ys,i.magFilter=Zs,i.generateMipmaps=!0,i.anisotropy=n,i},So=(e,t)=>{e.image={data:t,width:e.image.width,height:e.image.height},e.needsUpdate=!0},Xh=[os(512),os(512),os(512,256)],$h=os(2048,2048,8),jf="document"in globalThis&&Promise.all([Dn("noise").then((e)=>(e??rr()).forEach((t,n)=>So(Xh[n],t))),Dn("roots").then((e)=>So($h,e??ar()))]);function or(e,t,n,i,s=1,r=!1){let o=Math.sqrt(4*i*i+1),a=Math.floor(o)-(Math.floor(o)%2?0:1),l=Math.round((12*i*i-3*a*a-12*a-9)/(-4*a-4)),c=new Float32Array(Math.max(t,n)),h=(u,f,d,p)=>{for(let _=0;_<d;_++)c[_]=e[u+_*f];let g=(_)=>_>=0&&_<d?c[_]:r?c[(_+d)%d]:0,m=0;for(let _=-p;_<=p;_++)m+=g(_);for(let _=0;_<d;_++)e[u+_*f]=m/(2*p+1),m+=g(_+p+1)-g(_-p)};for(let u=0;u<3;u++){let f=((u<l?a:a+2)-1)/2;if(f)for(let d=0;d<s;d++){for(let p=0;p<n;p++)h(p*t*s+d,s,t,f);for(let p=0;p<t;p++)h(p*s+d,t*s,n,f)}}return e}function ar(e=1024,t=2){let n=e*t,i=new OffscreenCanvas(n,n).getContext("2d",{willReadFrequently:!0});i.scale(t,t),i.lineCap="round",i.globalCompositeOperation="lighten";let s=0,r=()=>Gi(++s,3,71),o=(u,f,d,p,g,m)=>{let _=(r()-.5)*.05;for(;g>0&&p>.5;g--){let v=u+Math.cos(d)*7,w=f+Math.sin(d)*7,S=Math.min(1,.35+p*.2);i.lineWidth=Math.max(.8,p*Math.min(1,.15+m*30)),i.strokeStyle=`rgb(${S*255},${S*(m%1)*255},0)`;for(let T of[-e,0,e])for(let C of[-e,0,e]){if(v+T<-9||v+T>e+9||w+C<-9||w+C>e+9)continue;i.beginPath(),i.moveTo(u+T,f+C),i.lineTo(v+T,w+C),i.stroke()}if(u=(v+e)%e,f=(w+e)%e,_=_*.92+(r()-.5)*.09,d+=_+(r()-.5)*.25,p*=.985,m+=.0045,r()<.075){let T=r()<.5?1:-1;o(u,f,d+T*(.45+.5*r()),p*.66,g*.55|0,m),d-=T*.15}}};for(let u=0;u<11;u++)o(r()*e,r()*e,r()*re,3.3,105,0);let a=i.getImageData(0,0,n,n).data,l=(u,f)=>or(Float32Array.from({length:n*n},(d,p)=>a[p*4+u]*a[p*4+3]/255),n,n,f,1,!0),c=[l(0,1.6),l(1,1.6),l(0,16).map((u)=>Math.min(255,u*2.5))],h=new Uint8Array(n*n*4).fill(255);for(let u=0;u<n*n;u++)for(let f=0;f<3;f++)h[u*4+f]=c[f][u];return h}var rs=(e)=>Math.max(0,Math.min(255,Math.round(e)));var{abs:hr,cos:un,sin:lt,max:Eo,PI:ii}=Math,qt=(e,t,n=!1)=>{let i="document"in globalThis?document.createElement("canvas"):new OffscreenCanvas(e,t);return i.width=e,i.height=t,[i,i.getContext("2d",{willReadFrequently:n})]},wo=new Map,Co=(e,t)=>{let n=wo.get(e);if(!n)wo.set(e,n=t());return n},lr=(e)=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4,cr=(e)=>255*En(e<=.0031308?12.92*e:1.055*e**.4166666666666667-.055),ur=(e,t,n)=>{let i=lr(e),s=lr(t),r=lr(n),o=Math.cbrt(.4122*i+.5363*s+.0515*r),a=Math.cbrt(.2119*i+.6807*s+.1074*r),l=Math.cbrt(.0883*i+.2817*s+.63*r);return[.2105*o+.7936*a-.0041*l,1.978*o-2.4286*a+.4506*l,.026*o+.7828*a-.8087*l]},dr=([e,t,n])=>{let i=(e+.3963*t+.2158*n)**3,s=(e-.1056*t-.0639*n)**3,r=(e-.0895*t-1.2915*n)**3;return[cr(4.0767*i-3.3077*s+.231*r),cr(-1.2685*i+2.6098*s-.3413*r),cr(-.0042*i-.7034*s+1.7076*r)]},fr=([e,t,n])=>[di(.52,e,.9),t*.86+.003,n*.86+.01],Ro=(e)=>{let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255]},ze=(e,t=1)=>`rgba(${e[0]|0},${e[1]|0},${e[2]|0},${t})`;function pr(e,t,n=!1){let{width:i,height:s}=e,[r,o]=qt(i,s,!0);o.drawImage(e,0,0);let a=o.getImageData(0,0,i,s),l=a.data,c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=h%4<3?l[h]*l[h|3]/255:l[h];or(c,i,s,t,4);for(let h=0;h<l.length;h+=4){let u=c[h+3]/255||1,f=[0,1,2].map((p)=>c[h+p]/u),d=f[0]*.213+f[1]*.715+f[2]*.072;for(let p=0;p<3;p++)l[h+p]=n?(d+(f[p]-d)*1.7)*1.3:f[p];l[h+3]=c[h+3]}return o.putImageData(a,0,0),r}var Lo=(e)=>dr(fr(ur(...Ro((Ze[e]??Ze.brown)[4]))));function qh(e=512){let[t,n]=qt(e,e),i=new on(41),s=(a,l,c,h)=>{for(let u of[0,-e,e])for(let f of[0,-e,e])if(a+u>-c&&a+u<e+c&&l+f>-c&&l+f<e+c)h(a+u,l+f)};n.lineCap="round";for(let a=0;a<90;a++){let l=i.next()*e,c=i.next()*e,h=i.range(30,120),u=i.chance(.62),f=i.range(.03,.12);s(l,c,h,(d,p)=>{let g=n.createRadialGradient(d,p,0,d,p,h);g.addColorStop(0,u?`rgba(0,0,0,${f*1.6})`:`rgba(150,190,184,${f*.42})`),g.addColorStop(1,"#0000"),n.fillStyle=g,n.fillRect(d-h,p-h,h*2,h*2)})}for(let a=0;a<e;a+=3){let l=i.range(.03,.2),c=i.chance(.22),h=i.range(.6,1.9);n.strokeStyle=c?`rgba(170,200,190,${l*.2})`:`rgba(0,0,0,${l})`,n.lineWidth=h,n.beginPath();for(let u=0;u<=e;u+=8){let f=u/e*re,d=a+7*lt(f+a*re/e)+4*lt(f*2+1.3+a*2*re/e)+2*lt(f*5+a*3*re/e);u?n.lineTo(u,d):n.moveTo(u,d)}n.stroke()}let r=(a,l,c,h,u)=>{for(let f=0;f<u;f++){let d=a+un(c)*5,p=l+lt(c)*5,g=.2*Cn(u,u*.3,f);if(s(a,l,12,(m,_)=>{n.strokeStyle=`rgba(190,226,216,${g*h})`,n.lineWidth=.5+h,n.beginPath(),n.moveTo(m,_),n.lineTo(m+d-a,_+p-l),n.stroke()}),a=(d+e)%e,l=(p+e)%e,c+=i.range(-.42,.42),h>.3&&i.chance(.1))r(a,l,c+(i.chance(.5)?.8:-.8),h*.62,u*.6)}};for(let a=0;a<13;a++)r(i.next()*e,i.next()*e,i.next()*re,i.range(.45,.95),i.range(16,44));let o=n.getImageData(0,0,e,e);for(let a=0;a<e*e;a++){let l=i.next()-.5,c=a*4,h=o.data[c+3]/255,u=l>0?190:0,f=hr(l)*(l>0?.07:.2),d=h+f-h*f;if(d<=0)continue;for(let p=0;p<3;p++)o.data[c+p]=(o.data[c+p]*h*(1-f)+u*f)/d;o.data[c+3]=d*255}return n.putImageData(o,0,0),t.toDataURL()}var Io=(e)=>{let t=Ze[e]??Ze.glow,n=t.map(Ro);return[vn(n[1],[4,8,10],.45),n[2],e==="fly"||e==="amanita"||e==="brown"?n[4]:n[3],n[5],n[6]]},vn=(e,t,n)=>e.map((i,s)=>di(i,t[s],n)),as=(e,t,n,i,s,r)=>{let o=e.createRadialGradient(t,n,0,t,n,i);o.addColorStop(0,ze(s,r)),o.addColorStop(.35,ze(s,r*.34)),o.addColorStop(1,ze(s,0)),e.fillStyle=o,e.fillRect(t-i,n-i,i*2,i*2)};function Po(e,t,n,i,s,r,o,a,l=1,c=1,h=0){let u=new on(l*131+7),[f,d,p,g,m]=a,v=Math.round(di(18,64,c)),w=(L)=>1+.018*lt(L*5+l)+.014*lt(L*11+l*2),S=(L,B=1)=>[t+un(L)*i*B*(B>.9?w(L):1),n+lt(L)*i*.24*B-(1-B)*i*.05],T=Eo(.6,i/120);e.save(),e.lineCap=e.lineJoin="round",e.globalCompositeOperation="screen",as(e,t,n,i*1.9,p,.34*c+.1),e.globalCompositeOperation="source-over";let C=r-n,N=(L)=>{for(let B=0;B<=14;B++){let Z=L>0?B/14:1-B/14,j=o*(.42+.3*Z**3+.16*(1-Z)**6);e.lineTo(t+h*Z*Z+L*j,n+C*Z)}};e.beginPath(),N(1),N(-1),e.closePath();let E=e.createLinearGradient(0,n,0,r);E.addColorStop(0,ze(vn(p,m,.5))),E.addColorStop(.22,ze(vn(d,p,.55))),E.addColorStop(.7,ze(vn(d,f,.5))),E.addColorStop(1,ze(f)),e.fillStyle=E,e.fill(),e.save(),e.clip(),E=e.createLinearGradient(t-o*.6,0,t+o*.6,0),E.addColorStop(0,"rgba(255,255,255,.2)"),E.addColorStop(.4,"#0000"),E.addColorStop(1,"rgba(0,4,8,.6)"),e.fillStyle=E,e.fillRect(t-o*2-hr(h),n,o*4+hr(h)*2,C),e.lineWidth=T*.8;for(let L=0;L<9*c;L++){let B=u.range(-.4,.4)*o;e.strokeStyle=ze(L%2?m:f,.24),e.beginPath(),e.moveTo(t+B,n),e.quadraticCurveTo(t+B,n+C*.5,t+B*1.7+h,r),e.stroke()}e.restore();let D=()=>{e.beginPath();for(let L=0;L<=60;L++)e.lineTo(...S(L/60*re));e.closePath()};D(),E=e.createRadialGradient(t,n,i*.05,t,n,i),E.addColorStop(0,ze(vn(g,m,.7))),E.addColorStop(.35,ze(g)),E.addColorStop(1,ze(vn(p,d,.35))),e.fillStyle=E,e.fill();for(let L=0;L<v*1.6;L++){let B=L/(v*1.6)*re,[Z,j]=S(B,.98),[ye,pe]=S(B,L%2?.55:.16);e.strokeStyle=ze(L%3?d:m,L%3?.5:.55),e.lineWidth=T*(L%3?1:.7),e.beginPath(),e.moveTo(ye,pe),e.lineTo(Z,j),e.stroke()}let z=()=>{e.beginPath();for(let L=0;L<=40;L++)e.lineTo(...S(-L/40*ii));e.bezierCurveTo(t-i*1.02,n-s*.62,t-i*.56,n-s,t,n-s),e.bezierCurveTo(t+i*.56,n-s,t+i*1.02,n-s*.62,...S(0)),e.closePath()};e.save(),z(),E=e.createLinearGradient(0,n-s,0,n),E.addColorStop(0,ze(vn(d,p,.25))),E.addColorStop(.45,ze(p)),E.addColorStop(.82,ze(g)),E.addColorStop(1,ze(vn(g,m,.65))),e.fillStyle=E,e.fill(),e.clip();for(let L=0;L<v;L++){let B=(L+u.range(-.2,.2))/v*ii,Z=un(B),[j,ye]=S(-B),pe=u.range(.55,.96);e.strokeStyle=ze(L%3?m:d,L%3?.34:.4),e.lineWidth=T*u.range(.5,1.4),e.beginPath(),e.moveTo(j,ye),e.bezierCurveTo(t+Z*i*.98,n-s*.5*pe,t+Z*i*.6,n-s*.88*pe,t+Z*i*(1-pe)*.9,n-s*pe),e.stroke()}for(let L=0;L<26*c;L++){let B=u.range(-.86,.86),Z=u.range(.12,.9)*Math.sqrt(1-B*B),j=i*u.range(.012,.04);as(e,t+B*i,n-Z*s,j*2.6,m,.7)}E=e.createRadialGradient(t-i*.42,n-s*.74,0,t-i*.42,n-s*.74,i*.7),E.addColorStop(0,"rgba(255,255,255,.32)"),E.addColorStop(1,"#fff0"),e.fillStyle=E,e.fillRect(t-i*1.2,n-s*1.2,i*2.4,s*1.5),E=e.createLinearGradient(t+i*.2,0,t+i,0),E.addColorStop(0,"#0000"),E.addColorStop(1,ze(f,.6)),e.fillStyle=E,e.fillRect(t,n-s*1.2,i*1.1,s*1.5),e.restore(),e.strokeStyle=ze(m,.95),e.lineWidth=T*1.5,e.globalAlpha=.8,D(),e.stroke(),e.globalAlpha=1;for(let L=0;L<9*c;L++){let B=u.range(.12,.88)*ii,[Z,j]=S(B,.97),ye=i*u.range(.12,.5);e.strokeStyle=ze(g,.5),e.lineWidth=T*.7,e.beginPath(),e.moveTo(Z,j),e.lineTo(Z,j+ye),e.stroke(),as(e,Z,j+ye,T*7,m,.9)}e.restore()}function Do(e,t,n=1){e.lineCap=e.lineJoin="round";let i=(s,r,o,a)=>{let l=[],c=()=>{if(l.length>1)for(let[h,u,f,d]of[["rgba(3,5,6,.95)",o+5,0,1.5],["#1c1613",o+1.2,0,0],["#3a2e25",o*.7,-.8,-1.2],["#5f4d3c",o*.3,-1.3,-2],["#8d7760",o*.1,-1.6,-2.8]])e.strokeStyle=h,e.lineWidth=u*n,e.beginPath(),l.forEach(([p,g],m)=>m?e.lineTo(p+f*n,g+d*n):e.moveTo(p+f*n,g+d*n)),e.stroke();l=[]};for(let h=0;h<=t.length;h++){let[u,f,d,p,g]=t[h%t.length],m=g/128*re+s,_=un(m)>=0===a,v=lt(m)*r+1.8*lt(g/64*re+s*2.3)+.9*lt(g/25.6*re+s*5);if(_)l.push([u+d*v*n,f+p*v*n]);else c()}c()};e.shadowColor="rgba(0,0,0,.8)",e.shadowBlur=10,e.shadowOffsetY=3,i(0,7,9,!1),e.shadowColor="#0000",i(2.2,10,5.5,!1),i(4.3,12,3.4,!1),i(0,7,9,!0),i(2.2,10,5.5,!0),i(4.3,12,3.4,!0)}var Zh=(e)=>Co("frame"+e,()=>{let[i,s]=qt(384,384),r=Io(e),o=new on(9),a=[],c=(u)=>{for(let d=86;d<298;d+=2)a.push(u===0?[d,46,0,-1,d]:u===1?[338,d,1,0,d]:u===2?[384-d,338,0,1,d]:[46,384-d,-1,0,d]);let f=[[298,86],[298,298],[86,298],[86,86]][u];for(let d=0;d<32;d++){let p=d/32,g=-ii/2+(u+p)*ii/2;a.push([f[0]+un(g)*40,f[1]+lt(g)*40,un(g),lt(g),298+p*86*2])}};for(let u=0;u<4;u++)c(u);Do(s,a),s.save(),s.globalCompositeOperation="lighter",s.strokeStyle=ze(r[3],.5),s.shadowColor=ze(r[3]),s.shadowBlur=9,s.lineWidth=1.6,s.setLineDash([10,22]),s.beginPath(),a.forEach(([u,f,d,p,g],m)=>{let _=-13+2*lt(g/32*re);m?s.lineTo(u+d*_,f+p*_):s.moveTo(u+d*_,f+p*_)}),s.closePath(),s.stroke(),s.restore();let h=(u,f,d,p,g,m)=>{let _=[[u,f]];for(let v=0;v<p;v++)d+=g*(.4+v/p*2.2),u+=un(d)*3,f+=lt(d)*3,_.push([u,f]);for(let[v,w,S]of[["rgba(3,5,6,.9)",m+4,0],["#2e251e",m,0],["#7a6650",m*.3,-1]]){s.strokeStyle=v;for(let T=1;T<_.length;T++)s.lineWidth=Eo(.8,w*(1-T/_.length*.75)),s.beginPath(),s.moveTo(_[T-1][0]+S,_[T-1][1]+S),s.lineTo(_[T][0]+S,_[T][1]+S),s.stroke()}return[u,f]};for(let[u,f]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let d=u>0?46:338,p=f>0?46:338,g=(m)=>u>0?m:ii-m;for(let[m,_,v,w,S,T]of[[12,12,.15,24,.1,5],[12,12,1.42,24,-.1,5],[16,4,-.2,15,.17,3.4],[4,16,1.77,15,-.17,3.4]]){let[C,N]=h(d+m*u,p+_*f,g(v)*f,w,S*u*f,T);s.save(),s.globalCompositeOperation="lighter",as(s,C,N,9,r[3],.9),s.restore()}if(f<0)for(let[m,_,v,w]of[[-4,2,13,20],[17,6,9,13],[-20,6,7,10]]){let S=d+m*u,T=p+_-w;Po(s,S,T,v,v*1.05,p+_+4,v*.42,r,v,.12,o.range(-2,2))}}return i.toDataURL()}),Yh=()=>{let[t,n]=qt(300,300),i=Array.from({length:400},(s,r)=>{let o=r/400*re;return[150+un(o)*128,150+lt(o)*128,un(o),lt(o),r/400*128*7]});return Do(n,i,.72),t.toDataURL()},Jh=(e)=>Co("lamp"+e,()=>{let[t,n]=qt(128,128);return Po(n,64,62,40,42,118,13,Io(e),3,.7,4),t.toDataURL()}),To={hollow:["#6fe6ee","#1a6f8c","glow"],fen:["#ffb65c","#96501c","ember"],under:["#cda0ff","#5e35a0","violet"],reach:["#b4e4fb","#456f98","frost"],heart:["#ff907c","#96243a","rot"]},Ao="",Kh=(e)=>{if(e===Ao||!To[e])return;Ao=e;let t=document.documentElement.style,[n,i,s]=To[e];t.setProperty("--acc",n),t.setProperty("--acc2",i),t.setProperty("--frame",`url(${Zh(s)}) 128 round`),t.setProperty("--lamp",`url(${Jh(s)})`)};if(typeof document<"u"){let e=document.documentElement.style,t=()=>e.setProperty("--dp",1/(devicePixelRatio||1)+"px");t(),addEventListener("resize",t),e.setProperty("--bark",`url(${qh()})`),e.setProperty("--ring",`url(${Yh()})`),Kh("hollow")}var{abs:vi,cos:Ae,sin:Me,max:_r,min:xr,PI:ve}=Math,$e=168,Mi=$e/24,[hs,k]=qt($e,$e,!0),[jh,ls]=qt($e,$e);{let e=new on(17),t=ls.createImageData($e,$e),[n,i]=qt(9,9),s=i.createImageData(9,9);for(let r=0;r<81;r++){let o=e.next();s.data.set(o<.5?[30,20,10,(.5-o)*74]:[255,238,196,(o-.5)*60],r*4)}i.putImageData(s,0,0);for(let r=0;r<$e*$e;r++){let o=e.next()-.5;t.data.set(o<0?[24,16,8,-o*52]:[255,244,214,o*38],r*4)}ls.putImageData(t,0,0),ls.imageSmoothingQuality="high",ls.drawImage(n,0,0,$e,$e)}var Qh={madder:[204,50,34],coral:[255,128,86],rose:[238,128,146],ochre:[222,148,44],straw:[255,212,108],bone:[246,230,194],white:[255,250,236],moss:[84,152,66],lichen:[168,220,116],fern:[48,112,70],slate:[48,138,184],sky:[120,212,238],ice:[208,242,252],heather:[138,80,188],lilac:[200,158,250],umber:[124,76,42],buff:[212,158,98],bark:[86,56,36],steel:[164,176,180],stone:[128,136,134],ink:[22,18,18],night:[62,74,124],soil:[98,66,44]},mr=(e)=>typeof e==="object"?e:Qh[e],Y=(e,t,n)=>{let i=mr(e),s=mr(t);return[0,1,2].map((r)=>i[r]+(s[r]-i[r])*n)},gt=(e,t=1)=>{let n=mr(e);return`rgba(${n[0]|0},${n[1]|0},${n[2]|0},${t})`},si=(e)=>typeof e==="string"?new Path2D(e):e,M=(e,t,{v:n=2.4,w:i=.5}={})=>{let s=si(e),r=new Path2D;r.rect(-60,-60,144,144),r.addPath(s),k.save(),k.fillStyle=gt(t),k.fill(s,"evenodd"),k.clip(s,"evenodd"),k.fillStyle="#000";let o=(a,l,c,h,u)=>{k.shadowColor=gt(a,l),k.shadowBlur=c*Mi,k.shadowOffsetX=h*Mi,k.shadowOffsetY=u*Mi,k.fill(r,"evenodd")};if(o(Y(t,"ink",.72),.7,n*2.6,-n*.66,-n*.86),o(Y(t,"ink",.85),.6,n*.8,-n*.2,-n*.26),o(Y(t,"white",.55),.62,n*1.3,n*.42,n*.52),o(Y(t,"white",.9),.75,n*.26,n*.12,n*.15),k.restore(),i)k.lineJoin=k.lineCap="round",k.lineWidth=i,k.strokeStyle=gt(Y(t,"ink",.82)),k.stroke(s)},he=(e,t,n,i,s=n)=>{let r=k.createRadialGradient(e-n*.36,t-s*.42,n*.08,e-n*.1,t-s*.12,n*1.16);r.addColorStop(0,gt(Y(i,"white",.86))),r.addColorStop(.14,gt(Y(i,"white",.45))),r.addColorStop(.42,gt(i)),r.addColorStop(.78,gt(Y(i,"ink",.36))),r.addColorStop(1,gt(Y(i,"ink",.62))),k.beginPath(),k.ellipse(e,t,n,s,0,0,re),k.fillStyle=r,k.fill(),k.lineWidth=xr(.5,n*.3),k.strokeStyle=gt(Y(i,"ink",.82)),k.stroke()},R=(e,t,n=.7,i=1)=>{k.lineCap=k.lineJoin="round",k.lineWidth=n,k.strokeStyle=gt(t,i),k.stroke(si(e))},_e=(e,t,n=1)=>{k.fillStyle=gt(t,n),k.fill(si(e),"evenodd")},ue=(e,t,n=2)=>{R(e,Y(t,"ink",.82),n+.95),R(e,Y(t,"ink",.2),n),k.save(),k.translate(-n*.14,-n*.18),R(e,Y(t,"white",.4),n*.36),k.restore()},oe=(e,t,n,i,s)=>{k.save(),k.translate(e,t),k.rotate(n),k.scale(i,i),s(),k.restore()},eu=(...e)=>e.reduce((t,n,i)=>t+(i%2?" ":i?"L":"M")+n,"")+"Z",G=(e,t,n,i=n)=>`M${e-n} ${t}a${n} ${i} 0 1 0 ${n*2} 0a${n} ${i} 0 1 0 ${-n*2} 0Z`,Mn=(e,t,n,i,s=n,r=i)=>G(e,t,n,s)+G(e,t,i,r),Yt=(e,t,n,i,s,r=-ve/2)=>eu(...Array.from({length:s*2},(o,a)=>{let l=r+a/s*ve,c=a%2?i:n;return[e+Ae(l)*c,t+Me(l)*c]}).flat()),rt=(e,t,n,i,s,r=n)=>{let o=new Path2D;return o.ellipse(e,t,n,r,0,i*re,s*re),o},Un=[-.5,.42,.15,-.06,.66,.17,.42,.36,.14,-.78,.13,.09,.02,.24,.1,.74,.14,.09],Tt=(e,t,n,{g:i=.26,gill:s="buff"}={})=>{if(i<=0)return;_e(G(e,t,n*.98,n*i),Y(s,"ink",.32));for(let r=0;r<26;r++){let o=r/26*re;R(`M${e+Ae(o)*n*.2} ${t+Me(o)*n*i*.2}L${e+Ae(o)*n*.94} ${t+Me(o)*n*i*.94}`,Me(o)>0?Y(s,"white",.35):s,.32)}R(G(e,t,n*.98,n*i),Y(s,"ink",.8),.5)},dt=(e,t,n,i,s,{g:r=.26,s:o=[],p:a=0}={})=>{let l=1-a*.62,c=`M${e-n} ${t}C${e-n*(1.03-a*.3)} ${t-i*.72*l} ${e-n*(.62-a*.44)} ${t-i} ${e} ${t-i}C${e+n*(.62-a*.44)} ${t-i} ${e+n*(1.03-a*.3)} ${t-i*.72*l} ${e+n} ${t}A${n} ${_r(.01,n*vi(r))} 0 0 ${r<0?1:0} ${e-n} ${t}Z`;M(c,s,{v:xr(3,n*.42)}),k.save(),k.clip(si(c));for(let h=0;h<o.length;h+=3){let u=o[h+2]*n,f=e+o[h]*n,d=t-o[h+1]*i;_e(G(f+u*.12,d+u*.2,u,u*.78),Y(s,"ink",.5),.6),_e(G(f,d,u,u*.78),o[h]>.3?"bone":"white")}k.restore()},Ai=(e,t,n,i,s="bone",r=0)=>M(`M${e-i*.46} ${t}C${e-i*.4} ${(t+n)/2} ${e+r-i*.55} ${n-i*.7} ${e+r-i*.72} ${n-i*.12}Q${e+r} ${n+i*.36} ${e+r+i*.72} ${n-i*.12}C${e+r+i*.55} ${n-i*.7} ${e+i*.4} ${(t+n)/2} ${e+i*.46} ${t}Z`,s,{v:i*.42}),bt=(e,t,n,i,s,r,o,a={})=>{Tt(e,t,n,a),Ai(e,t-n*_r(0,a.g??.26)*.8,s,r,a.stem,a.lean),dt(e,t,n,i,o,a)},gr=(e,t,n=1.5,i=.62)=>{for(let s of[-1,1])_e(G(e+s*n,t,i,i*1.25),"ink")},ds=(e,t,n)=>`M${e} ${t+n}C${e-n*.5} ${t+n*.56} ${e-n*1.12} ${t+n*.1} ${e-n*1.1} ${t-n*.42}C${e-n*1.06} ${t-n*1.05} ${e-n*.26} ${t-n*1.12} ${e} ${t-n*.44}C${e+n*.26} ${t-n*1.12} ${e+n*1.06} ${t-n*1.05} ${e+n*1.1} ${t-n*.42}C${e+n*1.12} ${t+n*.1} ${e+n*.5} ${t+n*.56} ${e} ${t+n}Z`,dn=(e,t,n,i,s="moss")=>oe(e,t,n,i/10,()=>{M("M0 0C2-4.2 7-4.2 10 0C7 3.8 2 3.8 0 0Z",s,{v:1.8,w:.9}),R("M.6 0L8 0",Y(s,"ink",.45),.5)}),Pt=(e,t,n,i="straw")=>M(Yt(e,t,n,n*.34,4),i,{v:.6,w:.6}),_i=(e,t,n,i,s,r=-ve/4)=>{oe(e,t,r,1,()=>{M(`M0 ${-n*.92}C${-i*.4} ${-n*.8} ${-i*.7} ${-n*.1} ${-i} ${n*.1}C${-i*.72} ${n*.12} ${-i*.7} ${n*.42} ${-i*.82} ${n*.62}C${-i*.5} ${n*.5} ${-i*.3} ${n*.95} 0 ${n*.92}Z`,Y(s,"white",.45),{v:1.4,w:.65})}),he(e,t,n,s)},Si=(e,t,n)=>`M${e-8*n} ${t+4*n}C${e-11.5*n} ${t+3.6*n} ${e-11*n} ${t-1.6*n} ${e-7.4*n} ${t-1.8*n}C${e-7.8*n} ${t-6.4*n} ${e-1.8*n} ${t-8*n} ${e} ${t-4.4*n}C${e+3*n} ${t-7.6*n} ${e+8.4*n} ${t-5*n} ${e+7*n} ${t-1.2*n}C${e+11*n} ${t-1.4*n} ${e+11.4*n} ${t+3.8*n} ${e+7.6*n} ${t+4*n}C${e+5*n} ${t+6.2*n} ${e-5*n} ${t+6.2*n} ${e-8*n} ${t+4*n}Z`,yi=(e=12,t=22,n=10,i=4,s="soil")=>{M(`M${e-n} ${t}C${e-n*.8} ${t-i*1.2} ${e+n*.8} ${t-i*1.2} ${e+n} ${t}Z`,s,{v:1.6});for(let[r,o]of[[-.5,.3],[.1,.5],[.5,.25]])_e(G(e+r*n,t-o*i,.45),Y(s,"white",.4))},wi=(e,t,n,i="umber")=>{let s="";for(let r=0;r<11;r++){let o=(r+.5)/11*re,a=(r+1)/11*re,l=n*(1.16+.05*Me(r*5));s+=`${r?"":`M${e+n} ${t}`}Q${e+Ae(o)*l} ${t+Me(o)*l*.92} ${e+Ae(a)*n} ${t+Me(a)*n*.92}`}M(s+"Z",i,{v:n*.5});for(let r=0;r<9;r++){let o=r*2.4,a=n*.27*Math.sqrt(r);R(rt(e+Ae(o)*a,t+Me(o)*a,n*.17,.05,.45),Y(i,"ink",.62),n*.075),R(rt(e+Ae(o)*a,t+Me(o)*a,n*.17,.55,.85),Y(i,"white",.35),n*.06)}},No=(e,t,n,i="bone")=>oe(e,t,0,n,()=>{M("M0-1.200C-1.8-3.4-5-2.8-6.2-.6C-7.2 1.2-8.8 1.4-10 .4C-9.2 4-3.4 5 0 1.600C3.4 5 9.2 4 10 .4C8.8 1.4 7.2 1.2 6.2-.6C5-2.8 1.8-3.4 0-1.200Z",i,{v:1.8,w:.9}),R("M-1.6 0C-3-1.2-4.6-.8-6 1.400M1.6 0C3-1.2 4.6-.8 6 1.4",Y(i,"ink",.4),.5)}),Ti=(e,t,n,i,s)=>oe(e,t,n,i,()=>M("M4 0L-2.5-3.600L-1.3 0L-2.5 3.600Z",s,{v:1,w:.8})),br=(e,t,n,i="bone")=>oe(e,t,0,n,()=>{M("M0-8.500C5-8.5 8.2-5.2 8.2-1C8.2 1.6 7 3 5.4 4L5 7.400C3 8.4-3 8.4-5 7.400L-5.4 4C-7 3-8.2 1.6-8.2-1C-8.2-5.2-5-8.5 0-8.500Z",i,{v:3}),_e("M-3.6-2.200a2.3 2.5 0 1 0 .01 0ZM3.6-2.200a2.3 2.5 0 1 0 .01 0ZM0 2.400l1.2 2.200h-2.400Z",Y("ink",i,.08)),R("M-2.2 5.900v1.700M0 6.100v1.800M2.2 5.900v1.7",Y(i,"ink",.7),.6)}),Oo=(e)=>{M("M5.5 2.500H18.500C19.6 2.5 20 3 20 4V20.500C20 21.3 19.5 21.7 18.7 21.700H6.500C4.8 21.7 4 20.7 4 19.200V4.500C4 3.2 4.5 2.5 5.5 2.500Z",Y(e,"ink",.1),{v:2.6}),M("M5.9 18.700H19.400V21H6C4.6 21 4.5 18.7 5.9 18.700Z","bone",{v:.8,w:.55}),R("M6.3 19.500H19M6.3 20.200H19","umber",.25),R("M6.6 3.100V18",Y(e,"ink",.6),.5)},Bo=(e="bone")=>{M("M6 4.500H18.500V19.500H6Z",e,{v:2}),M("M5.5 2.500H18.500a2 2 0 0 1 0 4H5.500a2 2 0 0 1 0-4Z",Y(e,"buff",.3),{v:1.2}),M("M5.5 17.500H18.500a2 2 0 0 1 0 4H5.500a2 2 0 0 1 0-4Z",Y(e,"buff",.3),{v:1.2})},Uo=(e,t,n,i,s,r,o=2.4)=>{let a=s*re;ue(rt(e,t,n,i,s),r,o),Ti(e+Ae(a+.12)*n,t+Me(a+.12)*n,a+ve/2+.22,o*.48,r)},fs=(e,t,n,i,s,r=1.4)=>ue(i>0?rt(e,t,n,-.12,.12):rt(e,t,n,.38,.62),s,r),wt={s:Un},tu={staff:(e)=>{if(e)M(Yt(16.6,7.3,7.3,4.6,12),"coral",{v:1.6});if(ue("M2.6 21.500C5 19.4 6.8 17.4 9.4 14.4","umber",e?2.4:2),oe(9.4,14.2,ve/4,1,()=>{Tt(0,0,4.9),dt(0,0,4.9,5,e?"ochre":"sky",wt)}),_i(17.4,6.4,e?3.8:3.9,7,e?"straw":"coral"),e)Pt(4.5,5.5,2.2),Pt(19.5,18.5,2.2);else he(20.6,13,1,"coral"),he(10.4,3.4,1,"coral")},bolt:(e)=>{if(e)_i(8.2,6.4,2.9,7,"slate",-ve*.36),_i(18,15.6,2.9,7,"slate",-ve*.14),_i(16.6,7.4,4.6,17,"slate");else _i(15.4,8.6,5.4,17,"slate"),he(5,7.5,1.3,"sky"),he(17.5,19,1.3,"sky")},puff:(e)=>{if(e){M(Yt(12,12,11,7.6,12),"ochre",{v:2});for(let i=0;i<6;i++){let s=i/6*re+.3;he(12+Ae(s)*8,12+Me(s)*8,2.5,"bone")}}else for(let[i,s,r]of[[8.5,4.6,2.3],[15.2,4,2.6],[12,5.8,2.6]])he(i,s,r,"buff");let t=e?12:15;he(12,t,e?5:7.2,"bone",e?4.8:6.7);let n=e?.7:1;for(let i=0;i<9;i++){let s=i*2.4,r=2+1.25*Math.sqrt(i)*n;R(rt(12+Ae(s)*r*n,t+1+Me(s)*r*n,.5,0,.5),"umber",.4,.8)}M(G(12,t-4.7*n,1.9*n,1.1*n),"bark",{v:.6,w:.6})},bonk:(e)=>{if(e)R(rt(12,12,10.2,.3,.74),"straw",1.3,.9);M(Yt(e?14.5:16.5,e?9.5:7.6,e?9:6.8,e?5:3.5,e?11:9),"straw",{v:1.6}),ue("M4 21.200C7 18 8.5 14.5 13.5 9.6","umber",e?2.6:2.2),oe(e?14:14.6,e?9:8,ve/4,e?1.15:.92,()=>{Tt(0,0,5.6),dt(0,0,5.6,5.6,"madder",wt)})},star:(e)=>{let t=(n,i,s)=>{he(n,i,s,"umber");for(let r=0;r<3;r++)oe(n,i,r/3*ve+.2,1,()=>M(`M${-s*.78} 0L0 ${-s*.15}L${s*.78} 0L0 ${s*.15}Z`,"bone",{v:.4,w:.35}))};if(e){for(let n=0;n<5;n++){let i=n/5*re-ve/2;R(`M12 12.500L${12+Ae(i)*9} ${12.5+Me(i)*9}`,"buff",1.1,.7)}for(let n=0;n<5;n++){let i=n/5*re-ve/2;t(12+Ae(i)*7.7,12.5+Me(i)*7.7,3.5)}}else R(rt(12,12,10.4,.02,.16),"buff",1.1),R(rt(12,12,10.4,.52,.66),"buff",1.1),t(12,12,8.2)},web:(e)=>{M(G(12,12,10.4),"moss",{v:3.4});let t=8;for(let n=0;n<t;n++){let i=n/t*re+.2,s=(o,a=0)=>12+Ae(i+a)*o,r=(o,a=0)=>12+Me(i+a)*o;R(`M12 12Q${s(4,.2)} ${r(4,.2)} ${s(6)} ${r(6)}L${s(9.2,.16)} ${r(9.2,.16)}M${s(6)} ${r(6)}L${s(9.2,-.26)} ${r(9.2,-.26)}`,"white",.75);for(let o of[3.8,6.7])R(`M${s(o)} ${r(o)}Q${s(o*.8,ve/t)} ${r(o*.8,ve/t)} ${s(o,re/t)} ${r(o,re/t)}`,"bone",.5);if(e)he(s(6.7),r(6.7),1.2,"straw")}if(e)bt(12,12,4.6,4.4,16.5,2.2,"madder",wt);else he(12,12,1.5,"bone")},ring:(e)=>{M(Mn(12,14.5,10.4,6.4,6.8,3.3),"moss",{v:1.6});let t=e?8:6,n=(s,r,o,a,l)=>({y:14+Me(s)*o,f:()=>{let c=12+Ae(s)*r,h=14+Me(s)*o,u=a*(.86+.14*Me(s));bt(c,h-1.5*u,3*u,3*u,h+2.2*u,1.5*u,l,{s:Un.slice(0,9)})}}),i=Array.from({length:t},(s,r)=>n(r/t*re+.5,8.4,5,e?.85:1.08,"madder"));if(e)for(let s=0;s<4;s++)i.push(n(s/4*re+.2,3.4,1.9,.7,"heather"));i.sort((s,r)=>s.y-r.y).forEach((s)=>s.f())},cap:(e)=>{if(e)R("M1.5 17.500C4 21.5 9 22.5 13 21M2 13.500C2.5 15 3 16 4 17","straw",1.2),oe(12.3,14.6,-.2,1,()=>{for(let t of[-1,1])M(`M${t*4} -6C${t*5} -8.5 ${t*7} -8.8 ${t*7.6} -10.800C${t*9.6} -7.5 ${t*8.5} -4.5 ${t*6.5} -3Z`,"bone",{v:1.4});Tt(0,0,9.4),dt(0,0,9.4,8.6,"madder",{...wt,s:[-.7,.2,.1,.7,.2,.1,0,.78,.13]}),M("M-5.2-4.800L-1.4-3.200C-1.8-1.2-4.4-1.2-5.2-4.800ZM5.2-4.800L1.4-3.200C1.8-1.2 4.4-1.2 5.2-4.800Z","straw",{v:.6,w:.6})});else R("M2 11.500C1.5 17 6 21.5 12 21.500M5.5 13C6 16 8.5 18.4 12 18.6","slate",1.2),Ti(13.5,21.4,0,.7,"slate"),oe(12.8,11.8,-.3,1,()=>{Tt(0,0,9.2),dt(0,0,9.2,8.4,"madder",wt)})},stink:(e)=>{if(e)M(Si(14,6.5,.62),"lichen",{v:1.8}),M("M7 12H14V9.500H7Z","ochre",{v:1}),ue("M7 10.700C4.5 10.5 3.5 12 3.6 13.5","umber",.8),he(3.8,15.3,2,"rose"),M("M7.5 12H13.500C18 13 19.5 21.8 16.5 21.800H4.500C1.5 21.8 4 13.6 7.5 12Z","ice",{v:1.6}),M("M5 16.500C8 15.5 13 17.6 17.3 16.300C18.2 19.5 17.7 21.1 16.3 21.100H4.900C3.9 21.1 4.2 18.4 5 16.500Z","moss",{v:1.8,w:.5}),R("M8 13.500C6.5 14.5 5.8 16 5.5 18","white",.9);else{M(Si(12,14.6,.98),"lichen",{v:3}),R("M6.5 15.500C8 13.5 10 13.8 10.5 15.200M13.5 16.800C15 15 17 15.3 17.5 16.6","fern",.7);for(let t of[7.5,12,16.5])R(`M${t} 7.500C${t-1.6} 6 ${t+1.6} 4.5 ${t} 2.5`,"moss",1.2);_e(G(20.4,5.3,.95,.75),"ink"),R("M20 4.700L18.9 3.600M20.7 4.700L21.6 3.5","steel",.6)}},zap:(e)=>{let t=(n,i,s,r)=>oe(n,i,0,s,()=>M("M2-10L-5 1.500L-.8 1.500L-3.2 10.500L5.6-2.600L1.2-2.600L5-10Z",r,{v:1.6,w:.8/s}));if(e)t(6,15.5,.6,"ice"),t(18,15.5,.6,"ice"),t(12,14.5,.82,"straw"),M(Si(12,7,.86),"night",{v:2.6});else ue("M6.5 21.500C6 17 6.8 14 5.2 9.500M18.5 21.500C18.8 18 17.8 15 19 12.5","bone",1.1),dt(5.2,9.3,2.5,2.6,"bone",{g:-.3}),dt(19,12.3,2.3,2.4,"bone",{g:-.3}),t(12,12,1.05,"straw")},grumble:(e)=>{for(let t of[-1,1]){if(e)fs(12+t*2.5,12,8.5,t,"heather",1.2);fs(12+t*2,12,e?6.3:8.2,t,"lilac",1.2)}if(e)M("M7 13C7 9 17 9 17 13C17 19.5 14.5 21.5 12 21.500C9.5 21.5 7 19.5 7 13Z","madder",{v:2}),M("M9 19C10 17.4 14 17.4 15 19C14 20.9 10 20.9 9 19Z","coral",{v:.8,w:.5}),No(12,10,.7);else No(12,11.5,.82),R("M9 18.500C10.5 16.7 13.5 16.7 15 18.5","ink",1.3);R("M7.5 5.500L11 7M16.5 5.500L13 7",e?"madder":"umber",1.5)},mine:(e)=>{if(e)R("M2.5 16C3.5 9.5 7 9.5 8 13M12 9C14 3.5 18 4.5 19 9","straw",1),wi(6.5,16.8,4.2),wi(16,14,5.2),ue("M17.5 9.500C18 7.5 19.5 7.5 20 6.3","bone",.7),M(Yt(20.5,5,2.9,1.3,7),"coral",{v:.8,w:.6}),yi(12,22.5,10.5,2.2);else ue("M14 7C14.5 4.5 17 5.5 17.5 3.8","bone",.8),M(Yt(18,3.8,3.2,1.4,8),"coral",{v:.8,w:.6}),wi(12,13.5,7),yi(12,22.5,11,4.5)},minion:(e)=>{let t=(n,i,s,r)=>oe(n,i,0,s,()=>{for(let o of[-1,1])ue(`M${o*1.8} 6.500L${o*2.2} 9`,"bone",1.1);Tt(0,0,7),M("M-3.2-1.600C-4.2 3-4.4 7.6 0 7.600C4.4 7.6 4.2 3 3.2-1.600Z","bone",{v:2}),dt(0,0,7.2,7.4,r,wt),gr(0,3.6,1.5,.68),R("M-1 5.500Q0 6.3 1 5.5","ink",.5)});if(e)ue("M12 12V3.5","umber",1.1),M("M5.5 1.500H18.500V8H5.500Z","bone",{v:1.4}),R("M7.5 3.700H16.500M7.5 5.800H14","madder",.9),t(5.8,15.5,.62,"slate"),t(18.2,15.5,.62,"slate"),t(12,14.2,.78,"madder");else t(12,11.5,1.1,"slate")},beam:(e)=>{let t=(i,s)=>oe(12,e?14:15,i,1,()=>{M(`M0-1L${s}-4.200L${s} 4.200L0 1Z`,"lilac",{v:1.6,w:.6}),M(`M1-.4L${s}-1.900L${s} 1.900L1 .4Z`,"white",{v:.6,w:0})});if(k.save(),k.beginPath(),k.arc(12,12,11.6,0,re),k.clip(),e)t(-ve*.2,16),t(-ve*.8,16);else oe(-4,2,0,1,()=>t(-ve*.22,22));k.restore();let n=e?12:7.5;Ai(n,14,22,2.4),M(`M${n-4.6} 18.500C${n-4.8} 12 ${n-3} 7.5 ${n} 7.500C${n+3} 7.5 ${n+4.8} 12 ${n+4.6} 18.500Q${n+3} 17.3 ${n+2} 18.800Q${n} 17.3 ${n-1.8} 18.800Q${n-3.3} 17.3 ${n-4.6} 18.500Z`,"night",{v:2.2}),R(`M${n-2.4} 17V12M${n} 17.500V11M${n+2.4} 17V12`,"lilac",.5,.8);for(let[i,s]of[[-3.2,20.5],[2.8,21]])he(n+i,s,.75,"night")},drop:(e)=>{if(e)R("M3 20C5 13 9 13 11 18.5","straw",1),oe(6.5,8,-.4,.62,()=>bt(0,0,8,8,9,4,"madder",wt));let t=e?15.5:12,n=e?.84:1;R(`M${t-6*n} 1.500V5M${t} .8V3M${t+6*n} 1.500V5`,"steel",1.1),oe(t,12.3,e?.12:0,n,()=>bt(0,0,8.6,8.2,7,5,"madder",wt));for(let[i,s]of[[-7,1.7],[-3.5,1.3],[3.5,1.3],[7,1.7]])he(t+i*n,21.3,s,"buff",s*.75)},sentry:(e)=>{let t=(n,i,s)=>oe(n,i,0,s,()=>{bt(0,0,6.6,6.6,8,4,"rose",{s:[-.5,.4,.15,0,.7,.14]}),M(G(.7,3.8,2,2.1),"white",{v:.6,w:.6}),_e(G(1.3,3.8,.95,1.2),"ink")});if(e){yi(12,22.5,11,3),t(5.5,13,.7),t(18.5,13,.7),t(12,11.5,.95);for(let n of[6,12,18])he(n,2.5,1.15,"ochre")}else yi(9.5,22.5,8.5,3.5),dn(5,20,-ve*.85,5),t(9.2,11.5,1.1),he(18.5,13.8,1.5,"ochre"),he(22,12.5,.95,"ochre"),R("M14.5 14.700L16 14.4","ochre",1)},spike:(e)=>{let t=(n,i,s,r)=>oe(n,i,r,s,()=>{Ai(0,-5,1,3),Tt(0,-4.5,4,{g:.2}),dt(0,-4.5,4.2,9.5,"heather",{g:.2,p:.9})});if(e){for(let n=0;n<5;n++){let i=n/5*re;t(12+Me(i)*2,12.8-Ae(i)*2,.68,i)}he(12,12.8,2.2,"soil")}else t(4.8,20,.62,-.16),t(17.3,20,1.12,.12),t(11,20,.9,0),M("M1.5 22.300L3.5 19.500L6 20.800L8.5 19L11.5 20.900L14.5 19L17.5 20.800L20.5 19.200L22.5 22.300Z","soil",{v:1.4})}},nu=(e,t)=>{M("M12 1.800C15 3.6 18 4.2 21 4.200C21.3 12.5 18.5 19 12 22.500C5.5 19 2.7 12.5 3 4.200C6 4.2 9 3.6 12 1.800Z",t,{v:2}),M("M12 4.400C14.4 5.8 16.6 6.3 18.7 6.400C18.7 12.5 16.7 17.2 12 20C7.3 17.2 5.3 12.5 5.3 6.400C7.4 6.3 9.6 5.8 12 4.400Z",e,{v:2.4,w:.55})},ko=(e="umber")=>{ue("M4 20L17 7",e,1.5),M("M22 2L19.7 10.300L17.3 6.700L13.7 4.300Z","steel",{v:1.2}),M("M2 18L6 14L8 15L6.8 17.200L9 16L10 18L6 22L5.5 18.500Z","coral",{v:1})},zo=(e)=>{M("M7 3.500H14C14.2 8 14.4 11 17 12.700C19.8 14.3 22 15 22 18V19.500H5.500C5.2 14 7.2 9 7 3.500Z",e,{v:2.6}),M("M5 18.700H22.200V20.300C22.2 21 21.8 21.4 21 21.400H6C5.3 21.4 5 21 5 20.300Z","bark",{v:.8,w:.6}),M("M6.4 2.300H14.600V5H6.400Z",Y(e,"white",.35),{v:.8,w:.6}),R("M12.5 9L15 8.300M13 11.300L15.4 10.300M14.6 13.200L16.6 11.8","bone",.7)},iu=()=>{M("M3.5 4.500L9 4.500L9 13C9 17 15 17 15 13L15 4.500L20.5 4.500L20.5 13C20.5 24 3.5 24 3.5 13Z","madder",{v:2.4});for(let e of[3.5,15])M(`M${e} 3H${e+5.5}V8H${e}Z`,"bone",{v:1})},Ho=(e,t,n)=>{he(e,t,n,"slate");let i=k.createRadialGradient(e,t,0,e,t,n*.86);i.addColorStop(0,gt("white",.95)),i.addColorStop(.3,gt("ice",.8)),i.addColorStop(1,gt("sky",0)),k.fillStyle=i,k.fill(si(G(e,t,n*.9))),R(rt(e,t,n*.68,.04,.3),"ice",n*.07,.7),R(rt(e,t,n*.68,.54,.8),"ice",n*.07,.7)},Go=()=>{for(let[e,t,n]of[[7.6,14.6,.5],[16.3,15.6,-.35],[12.2,7.2,-.1]])oe(e,t,n,1,()=>{M("M0-7C3.3-6.6 4.9-2.5 4.6 1C4.3 4 2.4 5.7 .7 5.900L.5 7.200H-.5L-.7 5.900C-2.4 5.7-4.3 4-4.6 1C-4.9-2.5-3.3-6.6 0-7Z","rose",{v:2.2}),he(.3,-.2,2,Y("rose","white",.45),2.3)})},su=()=>{ue("M12.5 12C12.8 16 14.5 19 17.5 21.5","fern",1);for(let e=0;e<4;e++)oe(12,10.5,e*ve/2+ve/4,1,()=>{M("M0 0C-5.5-3-4.8-9-2-9C-.8-9 0-8 0-7.200C0-8 .8-9 2-9C4.8-9 5.5-3 0 0Z","moss",{v:2}),R("M0-.8V-5.5","lichen",.7)})},ru=(e=0)=>{M(`M3 ${19+e}L1.8 ${7+e}L7.5 ${12+e}L12 ${4+e}L16.5 ${12+e}L22.2 ${7+e}L21 ${19+e}Q12 ${22+e} 3 ${19+e}Z`,"ochre",{v:2.4}),R(`M4 ${16.3+e}Q12 ${19+e} 20 ${16.3+e}`,"umber",.6);for(let[t,n]of[[1.8,6.5],[12,3.5],[22.2,6.5]])he(t,n+e,1.3,"madder")},Vo=()=>{ue("M12 4V2.5","ochre",1.6),M(Mn(12,3,2.3,1.2),"ochre",{v:.6,w:.6}),M(G(12,13.2,9.2),"ochre",{v:2.4}),M(G(12,13.2,6.9),"white",{v:1.6,w:.6});for(let e=0;e<12;e++){let t=e/12*re;R(`M${12+Ae(t)*5.9} ${13.2+Me(t)*5.9}L${12+Ae(t)*(e%3?5.3:4.7)} ${13.2+Me(t)*(e%3?5.3:4.7)}`,"umber",.5)}R("M12 13.200V8.8","ink",1.1),R("M12 13.200L15 15","madder",1.1),_e(G(12,13.2,.9),"ink")},us={maxHp:()=>{M(ds(12,12.5,9.2),"madder",{v:3}),R("M12 8.200V15.800M8.2 12H15.8","white",2.1)},regen:()=>{M(ds(12,14.5,7.8),"madder",{v:2.8}),ue("M12 10.500C12 8 12 6.5 12.5 5","fern",.9),dn(12.3,6.5,-ve*.2,8.5,"lichen"),dn(12.1,7.5,-ve*.86,7,"moss")},armor:()=>{nu("umber","steel");for(let[e,t]of[[12,7.5],[8,9],[16,9],[9,14.5],[15,14.5]])he(e,t,.9,"straw");R("M12 9.500V18.500M7 11.800H17","bark",.8)},dodge:()=>{for(let[e,t]of[[5.5,.3],[9.5,.55]])k.globalAlpha=t,bt(e,11,5.4,6.5,20,3,"sky",{lean:-1});k.globalAlpha=1,bt(15.2,11,6.4,7.4,21,3.6,"slate",{s:Un,lean:-1.5})},shield:()=>{M(G(12,12,10.2),"ice",{v:3}),M(G(12,12,8.3),"sky",{v:3.2,w:.5}),R(rt(12,12,6,.52,.72),"white",1.8),he(16,16.5,.9,"white")},dmg:()=>{M("M19.5 1.800L22.2 1.800L22.2 4.500L10.5 16.200L7.8 13.500Z","steel",{v:1.6}),R("M20.8 3.200L9.8 14.2","white",.6),M("M5 11.500L6.8 10L14 17.200L12.5 19Z","ochre",{v:1}),ue("M8.3 15.700L4.2 19.8","umber",2),he(3.5,20.5,1.7,"madder")},rate:()=>{R("M1 9.500H4.500M.8 13H3M1.5 16.500H4.5","slate",1.2),oe(2.2,.6,0,.92,Vo)},area:()=>{M(Mn(12,12,10.6,8.9),"ochre",{v:.8,w:.6});for(let e=0;e<4;e++){let t=e*ve/2+ve/4;Ti(12+Ae(t)*6,12+Me(t)*6,t,.62,"straw")}he(12,12,2.9,"madder")},pspeed:()=>{R("M2 10.500L6.5 6M5 5.500L7.5 3M17 20.500L20 17.5","slate",1.2),ko()},dur:()=>{M("M6.5 4C6.5 10 10.5 10.5 10.5 12C10.5 13.5 6.5 14 6.5 20H17.500C17.5 14 13.5 13.5 13.5 12C13.5 10.5 17.5 10 17.5 4Z","ice",{v:1.4}),_e("M8.5 7.500C9 9.5 11.5 10.2 12 11.200C12.5 10.2 15 9.5 15.5 7.500ZM7.6 19.300C8 16.5 10.5 16 12 14.800C13.5 16 16 16.5 16.4 19.300Z","ochre"),R("M12 11V15.5","ochre",.7);for(let e of[1.8,19.3])M(`M4.8 ${e}H19.200V${e+3}H4.800Z`,"umber",{v:1.1})},count:()=>{for(let[e,t,n]of[[12,6.5,4.9],[6.5,16,4.9],[17.5,16,4.9]])he(e,t,n,"ochre")},pierce:()=>{M(Mn(12,12,9,5.4,9.8,6.2),"moss",{v:2}),ko(),k.save(),k.beginPath(),k.rect(2,2,9.5,20),k.clip(),k.beginPath(),k.rect(2,2,7,11),k.clip(),M(Mn(12,12,9,5.4,9.8,6.2),"moss",{v:2}),k.restore()},crit:()=>{M(G(12,12,10),"bone",{v:2}),M(G(12,12,7),"madder",{v:1.8,w:.5}),M(G(12,12,4),"bone",{v:1,w:.5}),M(G(12,12,1.7),"madder",{v:.5,w:.5}),oe(5.5,5.5,0,1,()=>{ue("M6.5 6.500L13.5-.5","umber",1.2),M("M12-1.500L14.5-4L15 -2L17-1.500L14.5 1Z","straw",{v:.6,w:.6})})},critDmg:()=>{M(Yt(12,12,11.3,6.4,9),"ochre",{v:2}),M(Yt(12,12,8,4.6,9,-ve/2+.35),"madder",{v:1.6,w:.55}),M("M10.7 6.800H13.300L12.8 13.200H11.200Z","white",{v:.4,w:.35}),M(G(12,15.7,1.3),"white",{v:.4,w:.35})},kb:()=>{R("M1.2 8H4M.8 12H3M1.2 16H4","umber",1.2),M("M5 8.500C5 5.5 7 5 9 5H14.500C19.5 5 21.5 8 21.5 12C21.5 16.5 19 19.5 14 19.500H9.500C6.5 19.5 5 18 5 15.500Z","coral",{v:2.8}),R("M21 9.200C19 8.7 17 8.7 15 9.200M21.4 12.300C19 11.7 17 11.7 15 12.300M20.5 15.500C18.5 15 17 15 15 15.5","bark",.7),M("M7.5 9.500C10 8.5 13.5 9 14.5 10.500C15.5 12.5 14 13.5 12.5 13C11 12.6 10 13 9 14.5","coral",{v:1.2,w:.7})},speed:()=>{zo("ochre"),oe(6.8,9,0,1,()=>{for(let[e,t]of[[-2.5,8],[-2.85,7],[-3.25,5.5]])oe(0,0,e,t/10,()=>M("M0-1C3-3.5 8-3 10-1.500C8 1.5 3 2.5 0 1.500Z","white",{v:1.2,w:.9}))})},jump:()=>{Ti(12,4.5,-ve/2,1.05,"moss");for(let e=0;e<4;e++){let t=19.5-e*2.9;ue(`M6.5 ${t}C9 ${t+1.9} 15 ${t+1.2} 17.5 ${t-1.3}`,"steel",1.3)}M("M5 20.200H19V22.500H5Z","umber",{v:.8})},jumps:()=>{R("M3 21.500C3.5 14 9 14 10 20M10 20C11 8.5 17.5 8.5 18.5 13.5","moss",1.5),Ti(18.7,14.8,ve/2,.7,"moss");for(let e of[3,10])_e(G(e,21.5,2.2,.8),"umber");dt(13.5,8.3,4.6,5.3,"madder",{...wt,g:.25})},luck:su,xp:()=>Ho(12,12,9.6),gold:()=>ps.gold(),pickup:()=>{iu(),Pt(12,5.5,2.6)},thorns:()=>{for(let[t,n,i]of[[4.5,17,3.8],[9,16.5,1.3],[11.5,13,3.9],[15.5,10.5,1.2],[18.5,8,3.6],[20,6,.4]])oe(t,n,i,1,()=>M("M-1.5 0L.2-5.500L1.7 0Z","straw",{v:.8,w:.65}));ue("M3 21C6 13 9 19 12 12S18 11 21 3","fern",2.1)},leech:()=>{M("M12 1.800C16 8 19.5 11.5 19.5 15.500C19.5 19.8 16 22.3 12 22.300C8 22.3 4.5 19.8 4.5 15.500C4.5 11.5 8 8 12 1.800Z","madder",{v:3}),R(rt(12,15.5,5,.3,.5),"coral",1.2),M("M9 13.500H15C15 16 13.5 17.5 12 17.500C10.5 17.5 9 16 9 13.500Z","bark",{v:.4,w:.4}),_e("M9.6 13.500L10.6 16L11.5 13.500ZM12.5 13.500L13.4 16L14.4 13.500Z","white")},curse:()=>{Tt(12,12.5,9.8,{gill:"stone"}),Ai(12,12.5,22,5.2,"stone",.8),M("M2.2 12.500C1.9 6 6 2 12 2C18 2 22.1 6 21.8 12.500C21.8 15.5 20 16 19.6 13.300C19 11 17.5 11 17 12.800C16.8 17 14.5 17 14.3 12.300C13 10.3 11 10.3 9.7 12.300C9.5 14.5 7.5 14.8 7 12.600C5.5 11 4.9 12 4.4 14.500C4 17.5 2.2 16 2.2 12.500Z","heather",{v:2.6}),_e("M8.3 5.500a1.9 2.1 0 1 0 .01 0ZM15.7 5.500a1.9 2.1 0 1 0 .01 0Z","ink"),_e("M12 8.800l.9 1.600h-1.800Z","ink")},elite:()=>ru(1.5),revive:()=>{M("M5 21V10C5 1.5 19 1.5 19 10V21Z","stone",{v:2.8}),R("M8.8 11.500H15.200M12 8.300V16",Y("stone","ink",.55),1.2),yi(12,22.5,10.5,2.6,"soil"),ue("M17.5 20C17.5 17 17.5 16 17 14.5","fern",.8),dn(17.2,15.5,-ve*.22,5.5,"lichen"),dn(17.2,16.5,-ve*.85,5,"moss")}},ou=(e,t,n)=>{let i="";for(let s=0;s<n;s++)for(let[r,o]of[[-.29,t],[-.19,e],[.19,e],[.29,t]]){let a=(s+r)/n*re;i+=`${i?"L":"M"}${12+Ae(a)*o} ${12+Me(a)*o}`}return i+"Z"},ps={xp:()=>Ho(12,12,9.6),gold:()=>{wi(12,12,9.4,Y("umber","ochre",.55)),M("M8 7.500C12 3.5 20 6 19.7 12.500C19.5 18.5 12.5 20.5 8.5 17C5.5 14.3 5.5 10 8 7.500Z",Y("ochre","umber",.25),{v:2,w:.45}),R("M7.2 10.500C9.5 8.5 10.5 11.5 12.8 9.800S14 6.8 15.5 6.300M12.8 9.800C14.5 9 16.5 10.5 19 9.500M7 13.500C9.5 12 11 14.5 13 13S17 12.5 19.3 13.800M13 13C13 15.5 15.5 15.5 16.3 17.500M9 16.800C10.5 15.5 11.5 16.8 12.2 18.5","white",.85)},spore:Go,kills:()=>{oe(12,13.5,.16,1,()=>{Tt(0,0,9.6),M("M-4.4-2.200C-5.4 3-5.6 7.8 0 7.800C5.6 7.8 5.4 3 4.4-2.200Z","bone",{v:2}),dt(0,0,9.8,9.6,"madder",wt),R("M-3.4 2.600L-1.2 5M-1.2 2.600L-3.4 5M1.2 2.600L3.4 5M3.4 2.600L1.2 5","ink",.95)})},time:Vo,heart:()=>M(ds(12,12.8,9.6),"madder",{v:3.2}),shield:()=>us.shield(),lock:()=>{M("M6 12V8C6 0 18 0 18 8V12H14.800V8C14.8 4 9.2 4 9.2 8V12Z","steel",{v:1.2}),M("M4 11H20V20C20 21.5 19.5 22 18 22H6C4.5 22 4 21.5 4 20Z","ochre",{v:2.4}),_e("M12 13.500a2 2 0 0 1 1.1 3.600L13.6 20H10.400L10.9 17.100A2 2 0 0 1 12 13.500Z","ink")},check:()=>M("M2.5 13L6.5 9.500L10 13.500C12.5 9 16 5 20.5 2.500L22 5.500C17.5 9.5 14 14.5 11 21.500Z","moss",{v:1.6}),star:()=>M("M12 1.800L15.2 8.500L22.5 9.400L17.1 14.400L18.5 21.700L12 18.100L5.5 21.700L6.9 14.400L1.5 9.400L8.8 8.500Z","straw",{v:2.2}),skull:()=>br(12,12.3,1.16),map:()=>{M("M2 5.500L8.5 3V19L2 21.500Z","bone",{v:1.4}),M("M8.5 3L15.5 5.500V21.500L8.5 19Z",Y("bone","buff",.4),{v:1.4}),M("M15.5 5.500L22 3V19L15.5 21.500Z","bone",{v:1.4}),k.save(),k.setLineDash([1.5,1.5]),R("M4.5 17.500C7 10 11 17 13.5 11.5","umber",.9),k.restore(),R("M16.7 7.600L20 11M20 7.300L16.7 11.3","madder",1.3)},reroll:()=>{Uo(12,12,8,.56,.92,"slate",2.3),Uo(12,12,8,.06,.42,"slate",2.3)},banish:()=>{M(Mn(12,12,10,7),"madder",{v:1.6}),M("M5.7 7.700L7.7 5.700L18.3 16.300L16.3 18.300Z","madder",{v:1,w:.6})},skip:()=>{for(let e of[2.5,11])M(`M${e} 4L${e+9.5} 12L${e} 20L${e+2.5} 12Z`,"slate",{v:1.6})},chest:()=>{M("M2.5 11C2.5 5 5 3.5 8 3.500H16C19 3.5 21.5 5 21.5 11Z","umber",{v:2.2}),M("M2.5 11H21.500V20.500H2.500Z",Y("umber","buff",.25),{v:2.2}),R("M3 14.200H21M3 17.300H21","bark",.5);for(let e of[5,16.5])M(`M${e} 4.200H${e+2.5}V20.500H${e}Z`,"steel",{v:.8,w:.5});M("M9.7 9H14.300V14.500L12 15.800L9.7 14.500Z","ochre",{v:1}),_e(G(12,11.7,.9),"ink")},shrine:()=>{M("M4 22.300L5.5 18.500H18.500L20 22.300Z","stone",{v:1.4}),M("M7.5 18.500V16H16.500V18.500Z","stone",{v:1}),bt(12,9.5,7,8,16.5,3.2,"heather",wt),Pt(3.5,6,2.2),Pt(20.5,13,2)},totem:()=>{for(let[e,t]of[[16,6.2],[10,5.7]])M(`M${12-t} ${e}H${12+t}V${e+6}H${12-t}Z`,"stone",{v:1.6}),_e(`M${12-t*.62} ${e+1.8}L${12-t*.12} ${e+2.8}L${12-t*.2} ${e+3.7}L${12-t*.6} ${e+3.4}ZM${12+t*.62} ${e+1.8}L${12+t*.12} ${e+2.8}L${12+t*.2} ${e+3.7}L${12+t*.6} ${e+3.4}Z`,"straw"),R(`M${12-t*.4} ${e+5.3}H${12+t*.4}`,"ink",.9);Tt(12,9,8.6,{gill:"steel"}),dt(12,9,8.8,7.3,Y("stone","moss",.35),{s:[-.45,.42,.13,.1,.7,.14,.5,.3,.12]})},merchant:()=>{ue("M4 9V22M20 9V22","umber",1.2),_e("M5 9H19V16H5Z","bark"),M("M2 15.500H22V21H2Z","buff",{v:1.6});for(let e=0;e<5;e++)M(`M${1.5+e*4.2} 9L${4+e*3.2} 2.500H${7.2+e*3.2}L${5.7+e*4.2} 9C${5.7+e*4.2} 11.8 ${1.5+e*4.2} 11.8 ${1.5+e*4.2} 9Z`,e%2?"bone":"madder",{v:1.1,w:.55});he(8,14,1.7,"ochre"),he(12,13.8,1.9,"moss"),he(16,14,1.7,"heather")},portal:()=>{M(Mn(12,12,9.6,7,11,8.3),"stone",{v:1.6}),M(G(12,12,7,8.3),"heather",{v:2.4,w:.5}),R("M12 12C12 10.5 14.5 10.5 14.5 13C14.5 16 9 16.5 8.5 12.500C8 8 14 6.5 16.5 9.500M12 12C10.5 12 10.5 9.5 12.5 9.5","white",1),he(12,12,1.1,"straw");for(let e of[.05,.22,.4,.55,.72,.9])R(`M${12+Ae(e*re)*7.2} ${12+Me(e*re)*8.6}L${12+Ae(e*re)*9.3} ${12+Me(e*re)*10.7}`,Y("stone","ink",.6),.6)},statue:()=>{M("M4 18.500H20V22.300H4Z","stone",{v:1.1}),bt(12,11,9.2,8.5,18.5,5,Y("stone","steel",.6),{gill:"stone",stem:"steel"}),R("M7 6.500L9 8L8.3 9.500L10 10.500M15.5 4.500L14.5 6.2",Y("stone","ink",.65),.6),_e(G(17.5,9.3,1.8,1)+G(5.5,19,1.4,.8),"moss")},landmark:()=>{for(let e of[3.5,15.5])M(`M${e} 8H${e+5}V22H${e}Z`,"stone",{v:1.6});M("M1.2 3.500L22 2.500L22.8 8H1.200Z","stone",{v:1.8}),_e(G(5,3.7,2.6,1)+G(17.5,7.8,2,.9),"moss"),R("M5 12.500L6.3 14L5.5 16M18.5 11L17.5 13.2",Y("stone","ink",.6),.6)},boss:()=>{for(let e of[-1,1])M(`M${12+e*5.5} 8C${12+e*10} 7.5 ${12+e*11} 4 ${12+e*9.5} 1C${12+e*8.5} 3.5 ${12+e*6.5} 4 ${12+e*3.5} 4.500Z`,"umber",{v:1.4});br(12,13.5,1.04,Y("bone","coral",.18)),_e(G(8.3,13.7,.9)+G(15.7,13.7,.9),"coral")},arrow:()=>M("M12.5 3.500L22 12L12.5 20.500V15H2V9H12.500Z","slate",{v:1.8}),settings:()=>{M(ou(10.6,7.9,8)+G(12,12,3.3),"steel",{v:2}),R(rt(12,12,5.4,.05,.4),Y("steel","ink",.5),.6)},book:()=>{M("M1.5 5.500V20.500C6 18.7 10 19 12 20.800C14 19 18 18.7 22.5 20.500V5.500C18 3.7 14 4 12 5.800C10 4 6 3.7 1.5 5.500Z","umber",{v:1.4}),M("M3 4.500V18.500C7 17 10.5 17.5 12 19V5.500C10 3.7 6 3.3 3 4.500Z","bone",{v:1.4,w:.55}),M("M21 4.500V18.500C17 17 13.5 17.5 12 19V5.500C14 3.7 18 3.3 21 4.500Z","bone",{v:1.4,w:.55}),R("M5 8C7 7.5 9 7.8 10.3 8.600M5 11C7 10.5 9 10.8 10.3 11.600M5 14C7 13.5 9 13.8 10.3 14.600M13.7 14.600C15 13.8 17 13.5 19 14","umber",.6),oe(16.4,9.5,0,.36,()=>bt(0,0,7,7,8,4,"madder",{g:.2}))},cap:()=>{Tt(12,14.5,10.3,{g:.3}),dt(12,14.5,10.5,11.5,"madder",{...wt,g:.3})},quest:()=>{Bo(),M("M10.7 8H13.300L12.8 13H11.200Z","madder",{v:.5,w:.4}),M(G(12,15,1.2),"madder",{v:.4,w:.4})},play:()=>M("M5 3.500C5 2.3 6.2 1.8 7.2 2.400L20.5 10.700C21.5 11.3 21.5 12.7 20.5 13.300L7.2 21.600C6.2 22.2 5 21.7 5 20.500Z","moss",{v:2.6}),quit:()=>{M("M3 2H15V22.300H3Z","umber",{v:1.2}),_e("M5 4H13.300V22H5Z","ink"),M("M5 4L11.5 6.500V22.300L5 22Z","buff",{v:1.4,w:.55}),he(10,14,.8,"straw"),M("M17 8.500L22.5 13L17 17.500V14.700H12.500V11.300H17Z","coral",{v:1.2})},sound:()=>{M("M2 9H6.500L13 3.500V20.500L6.5 15H2Z","ochre",{v:1.8}),R("M6.5 9V15","umber",.6),fs(12,12,4.5,1,"slate",1.2),fs(12,12,8.5,1,"slate",1.2)}},au={reroll:()=>ps.reroll(),banish:()=>ps.banish(),shelf:()=>{for(let[e,t,n,i]of[[3.5,13,"madder",0],[7.5,15,"slate",0],[11.5,12,"ochre",0],[16.5,13.5,"heather",.2]])oe(e,18.5,i,1,()=>{M(`M0 0V${-t}H3.800V0Z`,n,{v:1.2}),R(`M.6 ${-t+2.5}H3.200M.6 ${-t+3.7}H3.2`,"straw",.5)});M("M1.5 18.500H22.500V21.500H1.500Z","umber",{v:1})},sleeve:()=>{M("M4 2.500H14L15.5 9L22 14.500L16.5 21L6.5 14Z","heather",{v:2.6}),M("M22 13L23 15.500L17 22.300L14.8 20.700Z","straw",{v:1}),R("M8 5C9 9 11 12 15 15.500M11.5 4.500C12.5 8 14 10.5 17 13",Y("heather","ink",.5),.6)}},lu=(e,t,n,i)=>M(`M${e} ${t}H${n}V${i}L${n-2} ${i-1.6}L${n-4} ${i}L${n-6} ${i-1.6}L${n-8} ${i}L${n-10} ${i-1.6}L${n-12} ${i}L${e} ${i-1.2}Z`,"bone",{v:1.6}),xi=(e,t,n,i="sky")=>oe(e,t,0,n,()=>M("M0-2.600C1.2-.8 2 .2 2 1.300A2 2 0 0 1-2 1.300C-2 .2-1.2-.8 0-2.600Z",i,{v:1,w:.6})),cs=(e,t,n,i="ink")=>oe(e,t,0,n,()=>{R("M-4.4-2.600L-1.2-1.100M4.4-2.600L1.2-1.1",i,1.15),_e(G(-2.4,.5,.95)+G(2.4,.5,.95),i),R("M-2 4.200Q0 2.5 2 4.2",i,.95)}),cu={badge:()=>{Tt(12,13,9.2),Ai(12,11.5,21.5,6),dt(12,13,9.6,10,"buff");for(let[e,t]of[[10,6.8],[14,6.8],[10,10],[14,10]])_e(G(e,t,.95),"bark");R("M10 6.800L14 10M14 6.800L10 10","madder",.8)},socks:()=>{let e=(t,n,i)=>oe(t,n,0,1,()=>{M("M0 0H6.200V8.500C6.6 10.5 10 11.5 10 14C10 16.4 8 17 6 16.600C2.5 16 0 13.5 0 10.500Z",i,{v:1.8}),k.save(),k.clip(si("M0 0H6.200V8.500C6.6 10.5 10 11.5 10 14C10 16.4 8 17 6 16.600C2.5 16 0 13.5 0 10.500Z")),_e("M-1 2.500H7V4H-1ZM-1 5.300H7V6.800H-1Z","madder",.85),k.restore()});e(11.5,2.5,Y("steel","sky",.4)),e(3,3.5,"steel"),xi(6,22,.55),xi(15,21.5,.7)},poultice:()=>{M(G(12,12.5,9.8,9),"moss",{v:3});for(let e=0;e<34;e++){let t=e*2.4,n=1.55*Math.sqrt(e);R(`M${12+Ae(t)*n} ${12.5+Me(t)*n*.9}l.5-1.1`,e%2?"lichen":"fern",.65)}M("M3 9.200C8 12.5 14 16.5 19.5 18.500L17.5 20.300C12 18.5 6 14.8 2.3 12Z","bone",{v:1.2}),M("M15.5 4.200C13 9.5 9.5 16 6.5 20L9 21.200C12.5 17 16 10.5 18 5.500Z","bone",{v:1.2}),R("M4 11L18 19M16.5 5.500L8 20","buff",.35)},stem:()=>oe(12,12,.78,1,()=>{M("M-3.3-10.500C-1.5-11.5 1.5-11.5 3.3-10.500C3.6-7 3.2-5 3-3C1.5-3.6 .6-2.2 1.4-1C.2-.6 .6 1.2 2 1.200C1.4 2.6 2.6 3.6 3.6 3.200C3.8 6 4.2 8 4.6 9.500C3 11.8-3 11.8-4.6 9.500C-3.8 4-3.3-4-3.3-10.500Z","bone",{v:2}),R("M-1.7-8.500C-1.5-3-2 4-2.6 8.500M.2-9C.2-6.5 0-5 0-3.500M-.4 2.500C-.4 5 0 7 .2 9.5","buff",.6),M(G(0,-10.4,3.1,1.1),"white",{v:.5,w:.4})}),lint:()=>{let e="";for(let t=0;t<=26;t++){let n=t/26*re,i=8.3+(t%2?1.5:-.4)+Me(t*3.1)*.8;e+=`${t?"L":"M"}${12+Ae(n)*i} ${12+Me(n)*i}`}M(e+"Z","steel",{v:3});for(let t=0;t<16;t++){let n=t*2.4,i=1.9*Math.sqrt(t);R(rt(12+Ae(n)*i,12+Me(n)*i,1.9,t*.37%1,t*.37%1+.4),t%2?"white":Y("steel","ink",.4),.45)}M(G(8.5,9.5,2.5),"rose",{v:.8}),_e(G(7.8,9.5,.5)+G(9.3,9.5,.5),"ink"),R("M13 17C16 13 14 9 19 6.5","madder",.8),dn(13,15.5,.3,5,"moss")},monocle:()=>{R("M15.5 16.500C19.5 17 21.5 19 19 20.800S14 19.8 14.5 22.5","ochre",1.15),M(G(10.5,10.5,8.9),"ochre",{v:1.8}),M(G(10.5,10.5,6.9),"ice",{v:2,w:.45}),R(rt(10.5,10.5,5,.52,.7),"white",1.3),R("M8 14L13 8.500M10.5 14.500L13.5 11","slate",.6)},comb:()=>{M("M2 5.500C6 2.5 18 2.5 22 5.500V11H2Z","ochre",{v:2});for(let e=0;e<9;e++)if(e!==6)M(`M${2.3+e*2.2} 10.500H${3.9+e*2.2}L${3.5+e*2.2} ${20.5-vi(e-4)*.35}H${2.7+e*2.2}Z`,"ochre",{v:.7,w:.4});R("M4.5 7.300C9 5.8 15 5.8 19.5 7.3","umber",.7),R("M3 15C7 13 9 18 12 15S17 13 20 17","coral",.6)},umbrella:()=>{ue("M12.5 11C13.5 14 11.5 16 12.5 19C13.5 22.5 17.8 22 17.3 18.8","umber",1.2),M("M1.8 12C2 5 7 2 12 2C17 2 22 5 22.2 12C20.8 10.3 18.3 10.3 17 12C15.5 10.3 13.5 10.3 12 12C10.5 10.3 8.5 10.3 7 12C5.7 10.3 3.2 10.3 1.8 12Z","madder",{v:2.4}),R("M12 2.300C9.5 4.5 7.5 8 7 11.700M12 2.300C14.5 4.5 16.5 8 17 11.700M12 2.300V11.7",Y("madder","ink",.45),.5),_e(G(5.7,7.5,1.2)+G(9.7,5.8,1.1)+G(14.6,7.7,1.3)+G(18.6,8.3,.9),"white"),ue("M12 2V.900","bone",.8)},boots:()=>{for(let e=0;e<3;e++)ue(`M7 ${22.3-e*1.9}C10 ${23.1-e*1.9} 16 ${22.3-e*1.9} 19 ${20.8-e*1.9}`,"steel",.9);oe(.5,-2,0,.94,()=>zo("buff"))},dung:()=>{M("M3 21.500C1 19 2.5 16.5 5 16.300C3.5 13.5 5.5 11.5 8 11.500C7 8.5 9 7 11 6.500C12 5.5 12 4 11 2.500C15 3 16.5 6 15.5 8.500C18 9 18.5 11 17.5 12.800C20 13 21 15 19.5 16.800C22.5 17.5 23 20 21 21.500Z","umber",{v:2.6}),R("M5.5 16.300C10 17.8 14 17.5 17.5 16.300M8.3 11.500C11 12.7 14 12.5 16 11.500M11 6.500C12.5 7.3 14 7.2 15 6.8",Y("umber","ink",.55),.7),Pt(4.5,7,2.3),Pt(20.5,5,1.9)},invoice:()=>{lu(4.5,1.8,19,22),R("M7 5.500H13M7 8.300H16.500M7 11H16.500M7 13.700H11","umber",.85),oe(14.5,15.8,-.25,1,()=>{R(G(0,0,4),"madder",1),R("M-2.2-1.300L2.2 1.300M2.2-1.300L-2.2 1.3","madder",1)})},sleeves:()=>{M("M7.5 4C2.5 3 .8 8 1.5 11.500C2 14 5 14.8 7 13.500ZM16.5 4C21.5 3 23.2 8 22.5 11.500C22 14 19 14.8 17 13.500Z","lilac",{v:2.4}),M("M2.3 13C4 14.3 5.5 14.3 7 13.300L6.8 16.200C5.3 17 3.5 16.8 2.3 15.800ZM21.7 13C20 14.3 18.5 14.3 17 13.300L17.2 16.200C18.7 17 20.5 16.8 21.7 15.800Z","straw",{v:.8}),M("M7 3.800L9.5 2.800C10.5 5 13.5 5 14.5 2.800L17 3.800L17.3 21.500H6.700Z","heather",{v:2.4}),R("M12 6V21",Y("heather","ink",.5),.5);for(let e of[8,12,16])he(12,e,.8,"straw");R("M3.2 6.500C4.3 8 4.5 10 4 12M20.8 6.500C19.7 8 19.5 10 20 12",Y("lilac","ink",.4),.55)},letter:()=>{M("M1.8 5H22.200V20H1.800Z","bone",{v:1.8}),R("M2.2 19.600L9.8 12.500M21.8 19.600L14.2 12.5","buff",.6),M("M1.8 5H22.200L13.2 13.500Q12 14.5 10.8 13.500Z",Y("bone","buff",.25),{v:1.2}),M(G(12,13,4.4,4.2),"madder",{v:1.3}),cs(12,12.8,.56,"bone"),R("M6 1L7.5 3.300M12 .5V3M18 1L16.5 3.3","madder",1)},match:()=>{ue("M4 21L15 8","buff",1.7),M("M13 7.500C12.5 4 15 1.5 18 1.800C21 2 22 5 20.3 7.500C18.5 10 14.5 11 13 7.500Z","madder",{v:1.8}),R("M15.5 5C16 4 17 3.5 18 3.7","coral",.8),xi(19,13.5,1.15),xi(14,17.5,.75),R("M4 5C5.5 4 4 2.5 5.5 1.500M8 6.500C9.5 5.5 8 4 9.5 3","steel",.8)},spare:()=>{for(let e of[-1,1])k.save(),k.translate(12,0),k.scale(e,1),M("M6 14C9 13.5 11.5 10.5 11.7 5.500C9.5 6 8 6.7 7 8C6.5 6.5 6.3 5.5 5 4.500C4 8 4 12 6 14Z","white",{v:1.4}),R("M6.5 12.500C8.5 11.5 10 9.5 10.7 7M6 11.500C6.7 10 7 9 7 8","steel",.45),k.restore();Tt(12,16.5,7.4),dt(12,16.5,7.6,8.2,"heather",wt),R("M9 21V22.500M12 20.500V23M15 21V22.5","slate",.8)},vest:()=>{M("M5 2.500L9 1.800C9.5 6 14.5 6 15 1.800L19 2.500C18.5 6 19.3 8 21 9.500V21.800H3V9.500C4.7 8 5.5 6 5 2.500Z","moss",{v:2.6}),R("M12 5.500V21.5","bark",1.3),R("M12 6V21.5","straw",.7);for(let e of[12,16.5])R(`M3.5 ${e}H11M13 ${e}H20.5`,"fern",.8);M("M4.5 13.300H9.500V17.500H4.500Z",Y("moss","white",.2),{v:.8,w:.4}),he(17,9,1.7,"sky")},toupee:()=>{M("M2 18C1.5 10 6 5 12 5C18 5 22.5 10 22 18C20.5 16.5 20 18.5 19 20C17.8 17.5 16.5 18 15.5 20.300C14 17.8 13 18 12 20.300C11 18 9.5 18 8.5 20.300C7.5 18 6 17.8 5 20C4 18.5 3.5 16.5 2 18Z","ochre",{v:2.6}),R("M12 5.500C8 8 5.5 12 5 18M12 5.500C10.5 9 9 13 8.5 18.500M12 5.500C12.3 9 12.3 13 12 18.500M12 5.500C14.5 9 15.5 13 15.5 18.500M12 5.500C16.5 8 18.8 12 19 18",Y("ochre","ink",.45),.55),ue("M13 5.500C13.5 3 16.5 4.5 17.5 3","bone",.7),M(Yt(18.8,3,2.9,1.3,7),"coral",{v:.7})},beads:()=>{R(G(12,11,7.6),"umber",.8);for(let e=0;e<12;e++){let t=e/12*re+ve/2;if(e)he(12+Ae(t)*7.6,11+Me(t)*7.6,e%3?2.1:2.4,e%3?"night":"slate")}he(12,18.6,2.5,"ochre"),R("M11 20.800V23.300M12 21V23.600M13 20.800V23.3","madder",.7)},kombucha:()=>{M("M5 6.500H19C20.5 8 20.8 9.5 20.8 11.500V19.500C20.8 21.3 19.7 22.3 18 22.300H6C4.3 22.3 3.2 21.3 3.2 19.500V11.500C3.2 9.5 3.5 8 5 6.500Z","ice",{v:1.4}),_e("M4 11.500H20V19.500C20 21 19.2 21.6 18 21.600H6C4.8 21.6 4 21 4 19.500Z",Y("ochre","coral",.3)),M("M4 10.800C8 9.3 16 9.3 20 10.800C20 13.3 16 14 12 14C8 14 4 13.3 4 10.800Z","bone",{v:1,w:.4});for(let[e,t,n]of[[8,17,.7],[14,16,.5],[16,19,.8],[11,19.5,.5]])R(G(e,t,n),"white",.35);R("M5.3 12.500V19","white",.9,.8),M("M4.5 2.500H19.500V6.500H4.500Z","madder",{v:1.2})},pill:()=>oe(12,12,ve/4,1,()=>{M("M-5.2 0V-5.500A5.2 5.2 0 0 1 5.2-5.500V0Z","moss",{v:2}),M("M-5.2 0V5.500A5.2 5.2 0 0 0 5.2 5.500V0Z","bone",{v:2}),R("M-2.8-6.500V-2","white",1,.7),oe(0,5,-ve/4,.62,()=>cs(0,0,1))}),cauldron:()=>{M(Si(12,6.5,.72),"lichen",{v:1.8});for(let e of[6,18])ue(`M${e} 19.500L${e+(e<12?-1:1)} 22.3`,"night",1.2);M("M3.5 9.500H20.500C23 14.5 20.5 21 12 21C3.5 21 1 14.5 3.5 9.500Z","night",{v:3}),M("M2.3 7.500H21.700V10.300H2.300Z",Y("night","steel",.35),{v:.9}),M("M15.5 9.500H18.500C18.3 12 18.8 14 18.3 16.500C18 18 16.4 18 16.2 16.500C15.7 14 15.9 12 15.5 9.500Z","lichen",{v:.8}),xi(17.3,21,.7,"lichen")},hook:()=>{ue("M15.5 5V14.500C15.5 23 4.8 23 4.8 14.5","steel",1.7),M("M4.8 9.500L8.3 15H2.800Z","steel",{v:.8}),M(Mn(15.5,3.8,2.5,1.1),"steel",{v:.7}),R("M17.5 2.500C20 1.5 21 3 22.5 1.5","bone",.8),oe(13.8,11.5,0,.4,Go)},snack:()=>{M("M4.5 5.500C8 3.5 16 3.5 19.5 5.500C18.5 8 15 8.5 15 12.500C15 16.5 18.5 17.5 19.5 20C16 22.5 8 22.5 4.5 20C5.5 17.5 9 16.5 9 12.500C9 8.5 5.5 8 4.5 5.500Z","bone",{v:2}),M("M4.5 5.500C8 3.5 16 3.5 19.5 5.500C19 6.7 18 7.2 17 7.800C14 6.8 10 6.8 7 7.800C6 7.2 5 6.7 4.5 5.500ZM4.5 20C8 22.5 16 22.5 19.5 20C19 18.8 18.2 18.2 17.2 17.500C14 18.7 10 18.7 6.8 17.500C5.8 18.2 5 18.8 4.5 20Z","madder",{v:1.2}),_e("M11 11C10.2 12.5 10.5 13.5 11.2 14.200C12 13.3 11.9 12 11 11ZM13.2 10.800C12.5 12 12.7 13 13.3 13.800C14 13 14 11.8 13.2 10.800Z","bark"),ue("M12 5C12 3.5 12.5 2.5 13.5 1.5","umber",.8)},grudge:()=>{Oo("madder"),cs(12.7,10.5,1.05,"straw")},twig:()=>{ue("M2.5 21L10 14","umber",2.1),ue("M13 12.500L21.5 3.5","umber",1.9),M("M8.7 13L11.5 11.300L11 13.200L13.2 12.700L11.3 15.500Z","buff",{v:.6,w:.4}),ue("M16.5 8.500L15.5 3.5","umber",1),dn(15.5,4,-ve*.72,5.5,"moss"),ue("M6 17.500L4.5 13.5","umber",.9),dn(18,7,.35,5,"lichen"),R("M10 9L8.8 7.200M13.5 16.500L15 18M8 11L6 10","straw",.8)},flask:()=>{M("M9 2.500V9L2.8 18.800C1.8 20.6 2.8 22 4.8 22H19.200C21.2 22 22.2 20.6 21.2 18.800L15 9V2.500Z","ice",{v:1.8}),M("M6.2 14.700C9 13.7 14.5 15.7 17.8 14.700L20.3 18.900C21 20.2 20.4 21.2 19 21.200H5C3.6 21.2 3 20.2 3.7 18.900Z","slate",{v:1.6,w:.4}),M("M8 1.500H16V3.800H8Z","umber",{v:.7});for(let e=0;e<3;e++)oe(12,17.8,e*ve/3,1,()=>R("M0-2.600V2.600M-.9-2.200L0-1.300L.9-2.200M-.9 2.200L0 1.300L.9 2.2","white",.55))},brunch:()=>{ue("M4.5 7.500L1.5 4.5","umber",2),M(G(13,13,9.7,9),"night",{v:1.4}),M(G(13,13,8,7.3),Y("night","steel",.25),{v:2,w:.4}),M("M7 11C7 8 10.5 7.5 12 9C14 7 18.5 8 18.5 11.500C18.5 14.5 15.5 14 14 15.500C12 17.5 7 15.5 7 11Z","white",{v:1.4,w:.4}),he(10.5,11.5,1.9,"ochre"),he(15,11,1.9,"ochre"),ue("M9.5 17.800C12 19 15.5 18.5 18 16.2","coral",1.7),R("M9 2.500C10 1.5 8.5 .800 9.5 0M14 2.500C15 1.5 13.5 .800 14.5 0","steel",.7)},violin:()=>{oe(10,13.5,ve/4,1,()=>{M("M-1.1-14.500H1.100V-3H-1.100Z","bark",{v:.6}),M("M0-7C3-7 4.2-5 3.7-2.700C3.4-1.5 3.3-.8 4 .4C6 3.5 4.5 8.5 0 8.500C-4.5 8.5-6 3.5-4 .4C-3.3-.8-3.4-1.5-3.7-2.700C-4.2-5-3-7 0-7Z",Y("ochre","madder",.35),{v:2.2}),R("M-.5-13V6M.5-13V6","bone",.3),R("M-2.2 .500C-3 1.5-1.8 2.5-2.6 3.500M2.2 .500C3 1.5 1.8 2.5 2.6 3.5","ink",.6),M("M-1.9 4H1.900V4.900H-1.900Z","bone",{v:.3,w:.35})}),ue("M14.5 22L22.3 12.5","umber",.7),R("M13.7 20.600L21 11.7","bone",.5)},slippers:()=>{let e=(t,n)=>oe(t,n,0,1,()=>{M("M0 5C0 1 2 0 4.5 .500C8 1 12.5 3.5 13 6.200C13 7.7 12 8 10.5 8H1.500C.5 8 0 7 0 5Z","heather",{v:1.8}),M("M.8 3C1.5 .800 4 .600 5.5 1.300C5.5 3.3 3 4.6 .800 4.200Z","bark",{v:.4,w:.4}),M("M-.3 7H13.300V8.600H-.3Z","bone",{v:.5,w:.4}),he(8.5,3,1.3,"white")});e(8,5.5),e(2,13);for(let[t,n,i]of[[4,7,.34],[19.5,18,.42],[21,3,.26]])oe(t,n,.1,i,()=>M("M2-10L-5 1.500L-.8 1.500L-3.2 10.500L5.6-2.600L1.2-2.600L5-10Z","straw",{v:1.4,w:1}))},echo:()=>{M("M21.5 14.500C21.5 20 17 22 12 22C5.5 22 2 17.5 2 12C2 6.5 6 2.5 11.5 2.500C16.5 2.5 19.5 6 19.5 10C19.5 11.5 19 13 21.5 14.500Z",Y("bone","coral",.35),{v:3}),R("M19 13.500C18 18 13 19 9.5 17C6 15 5.5 10 8.5 7.700C11.5 5.5 15.5 7.5 15.5 11C15.5 14 12 15 10.5 13.200C9.3 11.7 10.5 10 12 10.5","bark",1),R("M3 15L6.3 13.700M4.5 6.500L7.6 8.700M11 2.800L11.3 6.500M17.3 5L14.8 7.700M8 21L9 17.300M15.5 21.500L14.7 17.8",Y("bark","coral",.4),.5)},hog:()=>{for(let e of[-1,1])M(`M${12+e*4} 5.500L${12+e*9.5} 1.800C${12+e*10.8} 5 ${12+e*10} 8.5 ${12+e*8} 10Z`,Y("rose","madder",.2),{v:1.2});M(G(12,12.5,9.3,9),Y("rose","coral",.4),{v:3}),gr(12,10,4,.95),M(G(12,14.5,4.3,3.2),"rose",{v:1.2}),_e(G(10.4,14.5,.75,1.1)+G(13.6,14.5,.75,1.1),"bark"),wi(17.5,19.8,3)},mirror:()=>{ue("M15.5 15.500L21 21","ochre",2.2),M(G(10,9.7,8.6),"ochre",{v:1.8}),M(G(10,9.7,6.7),"ice",{v:2,w:.4}),oe(10.3,10.2,0,.44,()=>bt(0,0,8,8,9.5,4.5,Y("madder","ice",.4),{s:Un})),R(rt(10,9.7,5.4,.53,.68),"white",1.2)},knife:()=>{M("M9.5 12.800C14 9.5 18 5.5 20 1.800C22.5 4.5 21 9.5 12.7 16.300Z","steel",{v:1.6}),R("M12.5 15.500C18 11 20.5 7 20.7 4","white",.5),ue("M10.3 15.300L4 20.7","umber",2.5),_e(G(8.3,17,.5)+G(6,19,.5),"straw"),ue("M15 15C20.5 14 22 18 18.5 19.500C15.5 20.7 14.5 17.7 17 17.5","madder",1.2)},brows:()=>{for(let e of[-1,1])k.save(),k.translate(12,0),k.scale(e,1),M("M.8 10C1 6.5 4 3 8 2.500C9 1.5 11 1.5 11.8 3C10.8 3 10.8 4 11.5 5C10 5 9.8 6 10 7.500C8.5 6.5 7.5 7.5 7.3 9C5.5 8 4.5 9 4 10.800C2.8 9.5 1.8 9.8 .8 10Z","bone",{v:1.6}),R("M2 8.700C3.5 6.2 6 4.5 9 3.700M4 9C5 7.5 6.5 6.3 8.5 5.5","steel",.5),M(G(5.5,14.5,3.7,3.5),"white",{v:1.2}),_e(G(4.7,14.8,1.7,2),"ink"),_e(G(4.2,14,.55),"white"),k.restore();R("M8.5 21.300Q12 19.3 15.5 21.3","ink",1.15)},leech:()=>{M("M8 3.500C11 1.5 15.5 3 15.5 7C15.5 11 10.5 11.5 10.5 15C10.5 17.5 14.5 18 18.5 16.500C21.5 15.5 23 18.5 20.5 20.500C15 24 4.5 22.5 4.5 14.500C4.5 10 8 9.5 8 7.500C6.5 7.5 5.8 4.9 8 3.500Z",Y("madder","bark",.4),{v:2.4}),R("M6.3 12.500L10.8 13.200M5 16L10.7 15.800M7 19.500L11.5 17.500M11 21.700L13.7 18.200M15.8 21.800L16.3 17.7",Y("madder","ink",.7),.5),gr(11.5,5.7,1.7,.7),M(ds(19.5,6.5,2.6),"rose",{v:.8})},straw:()=>{ue("M12 21L15.5 5L20.5 2.5","white",1.9),k.save(),k.setLineDash([1.2,1.4]),R("M12 21L15.5 5L20.5 2.5","madder",1.9),k.restore(),M("M4.5 9H18.500L17 22H6Z","ice",{v:1.2,w:.5}),_e("M5.3 14C9 13 13.5 15 17.5 14L16.5 21.300H6.500Z","coral",.9),R("M12.2 20L13.2 15.5","white",1.5,.6),R("M6.5 11L7.2 17","white",.8,.8)},liqueur:()=>{M("M9.5 5.500H14.500V8.500C18 9.5 19.5 11.5 19.5 14V20C19.5 21.5 18.7 22.3 17 22.300H7C5.3 22.3 4.5 21.5 4.5 20V14C4.5 11.5 6 9.5 9.5 8.500Z","fern",{v:2.4}),M("M9 3.500H15V6H9Z","bone",{v:.6}),M("M9.8 1H14.200V3.700H9.800Z","buff",{v:.7}),M("M6.2 12.500H17.800V20.300H6.200Z","bone",{v:.8,w:.4}),br(12,16.3,.38,"white"),R("M6 11.500C6.5 10.7 7.5 10.2 8.5 9.9","lichen",.8)},scroll:()=>{Bo(),R("M12 12C10 8.5 7.3 9.5 7.3 12C7.3 14.5 10 15.5 12 12C14 8.5 16.7 9.5 16.7 12C16.7 14.5 14 15.5 12 12Z","madder",1.2)},cloud:()=>{M("M9.5 10C10.3 14 9.5 18 6.5 20.500H17.500C14.5 18 13.7 14 14.5 10Z","coral",{v:1.8}),M(Si(12,7.5,.94),"ochre",{v:2.8}),M(G(12,14,5,1.5),"straw",{v:.7});for(let[e,t,n]of[[4,20.5,2.3],[20,20.5,2.3],[8,21.3,2],[16,21.3,2],[12,21.3,2.3]])he(e,t,n,"buff",n*.8);R("M7.5 6.500C9 5 10.5 5.5 11 7M13.5 5.500C15 4.5 16.5 5.3 16.8 6.8",Y("ochre","ink",.45),.55)},sign:()=>{M("M7 1.500H17C18 1.5 18.7 2.2 18.7 3.200V20.800C18.7 21.8 18 22.5 17 22.500H7C6 22.5 5.3 21.8 5.3 20.800V9.800L9.5 9A4 3.7 0 1 0 8.3 5.200L5.3 5.500V3.200C5.3 2.2 6 1.5 7 1.500Z","madder",{v:2}),R("M8 13H16M9.5 15.500H14.5","bone",1.15),cs(12,19,.48,"bone")},compost:()=>{M("M1.5 22C3.5 16 7.5 11.5 12 11.500C16.5 11.5 20.5 16 22.5 22Z","soil",{v:2.6});for(let[e,t]of[[6,19.5],[9,16],[15.5,17],[18.5,20],[12,20]])R(`M${e} ${t}l1.5-.6`,"buff",.7);dn(5.5,18,-.5,4.5,"moss"),M("M12 2L16.3 5.500L15 11.500H9L7.7 5.500Z","madder",{v:1.8}),R("M7.9 5.600L10.5 6.800L12 2.300M16.1 5.600L13.5 6.800L12 2.300M10.5 6.800H13.500M10.5 6.800L9.3 11.200M13.5 6.800L14.7 11.2",Y("madder","white",.5),.45),Pt(4,7,2.2),Pt(20.3,9,1.9)},clock:()=>{for(let[e,t]of[[8,21],[16,20]])R(`M${e} 16V${t-1}`,"ochre",.6),M(`M${e-1} ${t-2}H${e+1}L${e+.7} ${t+1.8}H${e-.7}Z`,"umber",{v:.6,w:.4});M("M5 8.500H19V17.500H5Z","umber",{v:1.6}),M("M12 1L22.3 9L20.5 11L12 5L3.5 11L1.7 9Z","moss",{v:1.4}),_e("M10.3 8.300V6.600L12 5.300L13.7 6.600V8.300Z","ink"),he(12,7.2,1,"sky"),M(G(12,13,3.9),"white",{v:1,w:.45}),R("M12 13V10.500M12 13L13.8 13.8","ink",.75),R("M9.5 15.700L14.5 10.3","madder",.7)}};function hu(e,t){let n=HTMLCanvasElement.prototype,i=n.toDataURL,s;n.toDataURL=function(...r){return s=this.getContext("2d").getImageData(0,0,this.width,this.height),i.apply(this,r)};try{Dr(e,t)}finally{n.toDataURL=i}return s}function uu(e){let{width:t,data:n}=e,i=Math.round($e/t),s=t*i,r=new Int16Array(t*t),o=[],a=(_,v)=>_<0||v<0||_>=t||v>=t?-1:v*t+_,l=(_)=>_>=0&&n[_*4+3]>0,c=(_)=>n[_*4]+n[_*4+1]+n[_*4+2]<60,h=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];for(let _=0;_<t*t;_++)o[_]=ur(n[_*4],n[_*4+1],n[_*4+2]),r[_]=!l(_)?0:!c(_)?-1:h.slice(0,4).some(([v,w])=>!l(a(_%t+v,(_/t|0)+w)))?0:1;let u=(_,v)=>{let w=Math.hypot(_[1],_[2]),S=Math.hypot(v[1],v[2]),T=vi(_[0]-v[0]);if(w<.045||S<.045)return vi(w-S)<.05&&T<.28;let C=vi(Math.atan2(_[2],_[1])-Math.atan2(v[2],v[1]));return xr(C,re-C)<.62&&T<.42},f=2;for(let _=0;_<t*t;_++)if(r[_]===-1){let v=[_];r[_]=f;while(v.length){let w=v.pop();for(let[S,T]of h){let C=a(w%t+S,(w/t|0)+T);if(C>=0&&r[C]===-1&&u(o[w],o[C]))r[C]=f,v.push(C)}}f++}let d=k.createImageData(s,s),p=new Float32Array(f),g=Array.from({length:i},(_,v)=>Array.from({length:7},(w,S)=>Math.exp(-((S-3-((v+.5)/i-.5))**2)/.95))),m=Array.from({length:i},(_,v)=>Array.from({length:7},(w,S)=>Math.exp(-((S-3-((v+.5)/i-.5))**2)/2.3)));for(let _=0;_<s;_++)for(let v=0;v<s;v++){let w=v/i|0,S=_/i|0,T=g[v%i],C=g[_%i],N=m[v%i],E=m[_%i],D=3+(v%i+.5)/i-.5,z=3+(_%i+.5)/i-.5;p.fill(0);let L=0;for(let Ne=0;Ne<7;Ne++)for(let xt=0;xt<7;xt++){let Dt=a(w+xt-3,S+Ne-3),U=T[xt]*C[Ne];p[Dt<0?0:r[Dt]]+=U,L+=U}let B=0,Z=-1;for(let Ne=1;Ne<f;Ne++)if(p[Ne]>p[B])B=Ne;for(let Ne=0;Ne<f;Ne++)if(Ne!==B&&(Z<0||p[Ne]>p[Z]))Z=Ne;let j=1-p[0]/L,ye=Cn(.42,.5,j);if(ye<=0)continue;if(!B)B=Z;let pe=0,Ke=0,we=0,Ge=0,et=0,xe=0,Ce=0;for(let Ne=0;Ne<7;Ne++)for(let xt=0;xt<7;xt++){let Dt=a(w+xt-3,S+Ne-3),U=N[xt]*E[Ne];if(Ke+=U,Dt<0||r[Dt]!==B)continue;pe+=U,we+=U*(xt-D),Ge+=U*(Ne-z),et+=o[Dt][0]*U,xe+=o[Dt][1]*U,Ce+=o[Dt][2]*U}let tt=B===1?0:Cn(0,.16,(p[B]-_r(p[Z],0))/L)*Cn(.5,.66,j),qe=En((we*.55+Ge*.83)/Ke*.7+.5)-.5,[mn,An,Jt]=B===1?[.27,.012,.022]:fr([et/(pe||1),xe/(pe||1),Ce/(pe||1)]),Fn=B===1?1:.4+.6*tt,[Ni,Ui,_s]=dr([(mn+qe*.34)*Fn,An*Fn*.86,Jt*Fn*.86+.01]);d.data.set([Ni,Ui,_s,ye*255],(_*s+v)*4)}k.setTransform(1,0,0,1,0,0),k.putImageData(d,$e-s>>1,$e-s>>1)}var du={hollow:()=>{for(let[e,t]of[[3,8],[7,4],[17,4],[21,8]])R(`M${e} 1V${t}`,"ochre",1.1);bt(12,13.5,10,9,20.5,5.5,"madder",{s:Un}),R("M1.5 22.500L5.5 19.500M22.5 22.500L18.5 19.5","ochre",1.1)},fen:()=>{R("M5.5 18.500L22 2","moss",6.2),R("M5.5 18.500L22 2","lichen",3.6),R("M6 18L21.5 2.5","white",1.3),he(6,17.8,5,"lichen"),he(4.9,16.4,1.5,"white"),Pt(4,6,2.6),Pt(18.5,19.5,2.8)},under:()=>{M(G(12,12,10.4),"heather",{v:3}),M(G(12,12,7.8),"bone",{v:1.6,w:.5});for(let e=0;e<12;e++){let t=e/12*re;R(`M${12+Ae(t)*5.6} ${12+Me(t)*5.6}L${12+Ae(t)*6.8} ${12+Me(t)*6.8}`,"umber",.7)}ue("M12 12V6.8","ink",1.1),ue("M12 12L15.8 14","madder",1),_e(G(12,12,1),"ink")},reach:()=>{for(let e=0;e<6;e++){let t=e/6*re+.5;oe(12+Ae(t)*7.8,12.6+Me(t)*7.8,0,.34,()=>bt(0,0,8,8,9.5,4.5,e%2?"ice":"madder",{s:Un}))}Pt(12,12,4.2,"white")},heart:()=>{M(Yt(12,12,11.4,8.2,12),"ochre",{v:2}),bt(12,12.5,7.4,7,18.5,4.2,"madder",{s:Un})}},Zt=(e,t)=>Object.hasOwn(e,t)?e[t]:void 0;function fu(e,t){if(e==="spell"||e==="evo"){let n=Zt(tu,t);return n&&(()=>n(e==="evo"))}if(e==="stat")return Zt(us,t);if(e==="ui")return Zt(ps,t);if(e==="big")return Zt(du,t);if(e==="item")return Zt(cu,t);if(e==="plot")return Zt(au,t)??Zt(us,Zt(ys,t)?.stat??"");if(e==="tome"){let n=Zt(ci,t),i=n&&Zt(us,n.stat);return i&&(()=>{Oo(Lo(n.color)),M(G(12.7,10.7,5.7),"bone",{v:1.2,w:.55}),oe(7.9,5.9,0,.4,i)})}return}var Fo=new Map,[pu,Nn]=qt($e,$e),mu=(e)=>{k.globalCompositeOperation="source-atop",k.globalAlpha=.5,k.drawImage(jh,0,0),k.globalAlpha=1;let t=pr(hs,1.6),n=(i,s,r,o)=>{Nn.globalCompositeOperation="copy",Nn.drawImage(hs,0,0),Nn.globalCompositeOperation="destination-out",Nn.drawImage(t,i,s),Nn.globalCompositeOperation="source-in",Nn.fillStyle=r,Nn.fillRect(0,0,$e,$e),k.globalCompositeOperation="source-atop",k.globalAlpha=o,k.drawImage(pu,0,0),k.globalAlpha=1};if(n(-5,-4,"#7fe0ff",.62),n(3,4,"#fff0cc",.4),/spell|evo|big/.test(e)){let i=pr(hs,e==="spell"?7:9,!0);k.globalCompositeOperation="destination-over",k.globalAlpha=e==="spell"?.55:.9,k.drawImage(i,0,0),k.globalAlpha=1}k.globalCompositeOperation="source-over"};function Wo(e,t){k.setTransform(1,0,0,1,0,0),k.globalAlpha=1,k.clearRect(0,0,$e,$e),k.setTransform(Mi,0,0,Mi,0,0);let n=fu(e,t);if(n)k.translate(12,12),k.scale(.95,.95),k.translate(-12,-12),k.save(),n(),k.restore();else{let i=hu(e,t);if(!i)return null;uu(i)}return k.setTransform(1,0,0,1,0,0),mu(e),hs}for(let[e,t]of Hi)Dn("icon"+e+t).then((n)=>{if(n&&!Fo.has(e+t))Fo.set(e+t,URL.createObjectURL(n))});var Se=(e,t,n,i,s=0)=>({lip:e,dome:t,stem:n,top:i,glow:s}),Le={broad:Se(1.5,.62,.12,.96,1),bell:Se(2.3,1.35,.16,.7,1),dome:Se(1.3,.86,.2,.9,1),flat:Se(2,.24,.1,.96,1),button:Se(.8,.72,.32,.9,1),morel:Se(.9,2.1,.38,0,.8),enoki:Se(2.6,.5,.16,0,.8),coral:Se(.6,1.4,.3,0,.8),bounce:Se(.62,.5,.42,.98,1),tree:Se(2.6,0,.11,0),pine:Se(3,0,.09,0),willow:Se(2,0,.13,0,.35),rock:Se(.86,.36,.78,.86),crystal:Se(1.2,0,.42,0,1),fern:Se(.5,0,0,0),flower:Se(1,0,0,0,.7),tulip:Se(1,0,0,0,.7),bush:Se(.6,0,0,0),reed:Se(1,0,0,0),lily:Se(.05,0,0,.95),log:Se(.55,0,0,0),stump:Se(.5,.03,.44,.5),column:Se(2.4,0,.27,.32),arch:Se(3,0,0,0),lantern:Se(1.6,0,.1,0,1.6),ribs:Se(2,0,0,0),skull:Se(.7,.35,.7,.7),hut:Se(1.12,.85,.52,.95,1.2),gnomehouse:Se(.9,.5,.5,0),spire:Se(3,0,.5,0,1.6),solid:Se(.5,.05,1,1)};var ri={broad:(e)=>(.62-.2*e+.38*Math.exp(-((e/.42)**2)))*(1-e**12)**.5,bell:(e)=>(1-e**2.2)**.75,dome:(e)=>Math.sqrt(1-e*e),flat:(e)=>(1-e**4)**.5*(.75+.25*(1-e)),button:(e)=>(1-e**2.4)**.5,bounce:(e)=>(1-e**4)**.5};ri.hut=ri.broad;var yr=(e,t,n=.045)=>e==="broad"||e==="hut"?Math.sin(t)*.072+Math.sin(t*2+1)*.05+Math.sin(t*3+2.4)*.04:(Math.sin(t*2+1)*.7+Math.sin(t*3+2.4)*.5)*n,S1=Object.keys(Le);var Ei=1536,gu=2;var w1=Ei/gu+1,bu=8,T1=Ei/bu,A1=Ei/2;var _u=8,E1=Ei/_u+1,C1=Ei/4;var Ci={BODY:0,FOOT_L:1,FOOT_R:2,ARM_L:3,ARM_R:4,CAP:5,SWAY:6,WING_L:7,WING_R:8};var D1={...ri,enoki:(e)=>Math.sqrt(1-e*e),witch:(e)=>.62*(1-e)**2.6+.38*(1-e**2)**.6,trumpet:(e)=>.25+.75*e**1.6};var N1=li.face;var ne={SKIN:0,CAP:1,GILL:2,STEM:3,FUR:4,CHITIN:5,CLOTH:6,WOOD:7,ROCK:8,LEAF:9,METAL:10,EYE:11,GLOW:12,BONE:13,CRYSTAL:14,MOSS:15},Ee={CAP:0,RIM:1,GILL:2,STEM:3,STEM_LOW:4,SKIN:5,ACCENT:6,GLOW:7},Xo=255;var{abs:xu,cos:ms,floor:fn,hypot:kn,max:Ht,min:Sn,sin:Ri,sqrt:$o,PI:yu}=Math,q=yu*2,Ie=(e,t=0,n=1)=>e<t?t:e>n?n:e,ae=(e,t,n)=>e+(t-e)*n,le=(e,t,n)=>{let i=Ie((n-e)/(t-e));return i*i*(3-2*i)},Q=(e)=>{let t=Ri(e*127.1+11.7)*43758.5453;return t-fn(t)},Gt=(e,t,n)=>{let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/2147483648-1};function de(e,t,n){let i=fn(e),s=fn(t),r=fn(n),o=e-i,a=t-s,l=n-r,c=o*o*o*(o*(o*6-15)+10),h=a*a*a*(a*(a*6-15)+10),u=l*l*l*(l*(l*6-15)+10),f=ae(ae(Gt(i,s,r),Gt(i+1,s,r),c),ae(Gt(i,s+1,r),Gt(i+1,s+1,r),c),h),d=ae(ae(Gt(i,s,r+1),Gt(i+1,s,r+1),c),ae(Gt(i,s+1,r+1),Gt(i+1,s+1,r+1),c),h);return ae(f,d,u)}var He=(e,t,n,i=4)=>{let s=.5,r=0;for(let o=0;o<i;o++)r+=s*de(e,t,n),e=e*2.03+7.1,t=t*2.03+3.3,n=n*2.03+5.7,s*=.5;return r};function Zo(e,t,n,i=.8){let s=fn(e),r=fn(t),o=fn(n),a=9,l=9;for(let c=-1;c<2;c++)for(let h=-1;h<2;h++)for(let u=-1;u<2;u++){let f=s+c,d=r+h,p=o+u,g=(f+.5+Gt(f,d,p)*.5*i-e)**2+(d+.5+Gt(f+57,d,p)*.5*i-t)**2+(p+.5+Gt(f,d+91,p)*.5*i-n)**2;if(g<a)l=a,a=g;else if(g<l)l=g}return $o(l)-$o(a)}function Li(e,t=6){let n=[];for(let i=0;i<e.length-1;i++){let s=e[Ht(0,i-1)],r=e[i],o=e[i+1],a=e[Sn(e.length-1,i+2)];for(let l=0;l<t;l++){let c=l/t,h=c*c,u=h*c;n.push([0,1,2].map((f)=>.5*(2*r[f]+(o[f]-s[f])*c+(2*s[f]-5*r[f]+4*o[f]-a[f])*h+(3*r[f]-s[f]-3*o[f]+a[f])*u)))}}return n.push([...e[e.length-1]]),n}class Yo{pos=[];nor=[];col=[];mat=[];bone=[];q=[];idx=[];get n(){return this.pos.length/3}vert(e,t,n,i,s,r,o,a=1,l=1,c){this.pos.push(e,t,n),this.nor.push(i,s,r);let[h,u,f]=c??vu(o.col??"#808080"),d=o.tint?.(e,t,n,i,s,r);if(d!==void 0)if(typeof d==="number")h*=d,u*=d,f*=d;else h*=d[0],u*=d[1],f*=d[2];if(this.col.push(Ie(h)*255,Ie(u)*255,Ie(f)*255,o.slot??Xo),this.mat.push(o.mat,Ie(o.rough??.7)*255,Ie(o.glow??0)*255,Ie(a)*255),this.bone.push(o.bone??0,o.bone?l*255:0,Ie((o.fur??0)*4)*255,0),o.cap){let p=o.cap;this.q.push((e-p.at[0])/p.r,(t-p.at[1])/p.dome,(n-p.at[2])/p.r)}else this.q.push(e,t,n)}}var qo=new Map,vu=(e)=>{let t=qo.get(e);if(!t){let n=parseInt(e.slice(1),16);qo.set(e,t=[(n>>16)/255,(n>>8&255)/255,(n&255)/255])}return[t[0],t[1],t[2]]};function Jo(...e){let t=new yn,n=e.reduce((d,p)=>d+p.n,0),i=e.reduce((d,p)=>d+p.idx.length,0),s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n*3),a=new Uint8Array(n*4),l=new Uint8Array(n*4),c=new Uint8Array(n*4),h=n>65535?new Uint32Array(i):new Uint16Array(i),u=0,f=0;for(let d of e){s.set(d.pos,u*3),r.set(d.nor,u*3),o.set(d.q,u*3),a.set(d.col.map(Math.round),u*4),l.set(d.mat.map(Math.round),u*4),c.set(d.bone.map(Math.round),u*4);for(let p of d.idx)h[f++]=p+u;u+=d.n}return t.setAttribute("position",new Je(s,3)),t.setAttribute("normal",new Je(r,3)),t.setAttribute("aQ",new Je(o,3)),t.setAttribute("aCol",new Je(a,4,!0)),t.setAttribute("aMat",new Je(l,4,!0)),t.setAttribute("aBone",new Je(c,4,!0)),t.setIndex(new Je(h,1)),t}function Ko(e){let t=new yn,n=[];return t.userData.lod=(i)=>n[i]??=e([1,.5,.25,.09,.17][i],Math.min(i,2)),t.userData.put=(i,s)=>void(n[i]??=s),t}class vr extends Yo{sheet(e,t,n,i,s={}){t=Ht(1,Math.round(t)),n=Ht(1,Math.round(n));let r=this.n,o=.001,a=s.flip?-1:1;for(let l=0;l<=n;l++)for(let c=0;c<=t;c++){let h=c/t,u=l/n,f=e(h,u),d=e(s.closed?h-o:Ht(0,h-o),u),p=e(s.closed?h+o:Sn(1,h+o),u),g=e(h,Ht(0,u-o)),m=e(h,Sn(1,u+o)),[_,v,w]=[p[0]-d[0],p[1]-d[1],p[2]-d[2]],[S,T,C]=[m[0]-g[0],m[1]-g[1],m[2]-g[2]];if(kn(_,v,w)<1e-9){let L=u<.5?u+4*o:u-4*o,B=e(h-o,L),Z=e(h+o,L);_=Z[0]-B[0],v=Z[1]-B[1],w=Z[2]-B[2]}let N=v*C-w*T,E=w*S-_*C,D=_*T-v*S,z=(kn(N,E,D)||1)*a;N/=z,E/=z,D/=z,this.vert(f[0],f[1],f[2],N,E,D,i,s.ao?.(h,u)??1,s.weight?.(h,u)??1)}for(let l=0;l<n;l++)for(let c=0;c<t;c++){let h=r+l*(t+1)+c,u=h+t+1;if(s.flip)this.idx.push(h,u,h+1,h+1,u,u+1);else this.idx.push(h,h+1,u,h+1,u+1,u)}return this}skin(e,t,n,i,s={}){t=Ht(3,Math.round(t)),n=Ht(1,Math.round(n));let r=this.n,o=t+1,a=new Float32Array(o*(n+1)*3),l=s.flip?-1:1,c=[0,0,0,0,0,0];for(let u=0;u<=n;u++)for(let f=0;f<=t;f++)a.set(e(f/t,u/n),(u*o+f)*3);let h=(u,f)=>(Sn(n,Ht(0,f))*o+(s.closed?(u+t)%t:Sn(t,Ht(0,u))))*3;for(let u=0;u<=n;u++)for(let f=0;f<=t;f++){let d=h(f-1,u),p=h(f+1,u),g=h(f,u-1),m=h(f,u+1),_=(u*o+f)*3,v=f/t,w=u/n;if(kn(a[p]-a[d],a[p+1]-a[d+1],a[p+2]-a[d+2])<1e-6){let E=u?u-1:1;d=h(f-1,E),p=h(f+1,E)}for(let E=0;E<3;E++)c[E]=a[p+E]-a[d+E],c[E+3]=a[m+E]-a[g+E];let S=c[1]*c[5]-c[2]*c[4],T=c[0]*c[4]-c[1]*c[3],C=c[2]*c[3]-c[0]*c[5];if(kn(S,C,T)<1e-12)C=l;let N=kn(S,C,T)*l;if(this.vert(a[_],a[_+1],a[_+2],S/N,C/N,T/N,i,s.ao?.(v,w)??1),s.q){let E=s.q(v,w),D=this.q.length;this.q[D-3]=E[0],this.q[D-2]=E[1],this.q[D-1]=E[2],this.bone[this.bone.length-2]=Ie(E[3])*255}}for(let u=0;u<n;u++)for(let f=0;f<t;f++){let d=r+u*o+f,p=d+o;if(s.flip)this.idx.push(d,p,d+1,d+1,p,p+1);else this.idx.push(d,d+1,p,d+1,p+1,p)}return this}tip(e,t,n,i){let s=ms(n),r=Ri(n),o=ms(i),a=Ri(i),l=(c,h,u)=>{let f=c[h]-u[0],d=c[h+1]-u[1],p=c[h+2]-u[2],g=f*s+p*r,m=g*o+d*a-g;c[h]=u[0]+f+s*m,c[h+1]=u[1]+d*o-g*a,c[h+2]=u[2]+p+r*m};for(let c=e*3;c<this.pos.length;c+=3)l(this.pos,c,t),l(this.nor,c,[0,0,0]);return this}tube(e,t,n,i,s={}){let r=e.length>2&&(s.smooth??4)>1?Li(e,Math.round(s.smooth??4)):e,o=r.length,a=this.n;n=Ht(3,Math.round(n));let l=(h)=>typeof t==="function"?t(h):t.length===1?t[0]:(()=>{let u=h*(t.length-1),f=Sn(t.length-2,fn(u));return ae(t[f],t[f+1],u-f)})(),c=[1,0,0];for(let h=0;h<o;h++){let u=r[Ht(0,h-1)],f=r[Sn(o-1,h+1)],d=[f[0]-u[0],f[1]-u[1],f[2]-u[2]],p=kn(...d)||1;if(d=[d[0]/p,d[1]/p,d[2]/p],!h&&xu(d[0])>.9)c=[0,0,1];let g=c[0]*d[0]+c[1]*d[1]+c[2]*d[2],m=[c[0]-d[0]*g,c[1]-d[1]*g,c[2]-d[2]*g],_=kn(...m)||1;m=[m[0]/_,m[1]/_,m[2]/_],c=m;let v=[d[1]*m[2]-d[2]*m[1],d[2]*m[0]-d[0]*m[2],d[0]*m[1]-d[1]*m[0]],w=h/(o-1),S=l(w);for(let T=0;T<=n;T++){let C=T/n*q,N=ms(C),E=Ri(C),D=m[0]*N+v[0]*E,z=m[1]*N+v[1]*E,L=m[2]*N+v[2]*E;this.vert(r[h][0]+D*S,r[h][1]+z*S,r[h][2]+L*S,D,z,L,i,s.ao?.(w)??1,s.weight?.(w)??1)}}for(let h=0;h<o-1;h++)for(let u=0;u<n;u++){let f=a+h*(n+1)+u,d=f+n+1;this.idx.push(f,f+1,d,f+1,d+1,d)}return this}lathe(e,t,n,i,s={}){let r=Li(t.map(([l,c])=>[l,c,0]),8),o=r.length-1,a=(l,c)=>{let h=Ie(c)*o,u=Sn(o-1,fn(h)),f=ae(r[u][0],r[u+1][0],h-u),d=ae(r[u][1],r[u+1][1],h-u),p=l*q,g=[Ri(p)*f,d,ms(p)*f];if(s.warp)g=s.warp(g,p,c);return[g[0]+e[0],g[1]+e[1],g[2]+e[2]]};return this.sheet(a,n,s.rows??t.length*3,i,{flip:!s.flip,closed:!0,ao:s.ao})}}function jo(e,t,n=16){if(!e||e.name==="tight"||e.array.length>3e5)return;e.name="tight";let i=e.array,s=i.length,r=i.slice(),o=new Uint32Array(t),a=new Uint32Array(t+1),l=new Uint32Array(s),c=new Uint8Array(s/3),h=new Int32Array(t),u=[];for(let m of r)o[m]++;for(let m=0;m<t;m++)a[m+1]=a[m]+o[m];let f=a.slice();for(let m=0;m<s;m++)l[f[r[m]]++]=Math.floor(m/3);let d=n+1,p=0,g=0;for(let m=0;m>=0;){let _=[];for(let S=a[m];S<a[m+1];S++){let T=l[S];if(c[T])continue;c[T]=1;for(let C=0;C<3;C++){let N=r[T*3+C];if(i[g++]=N,u.push(N),_.push(N),o[N]--,d-h[N]>n)h[N]=d++}}let v=-1,w=-1;for(let S of _)if(o[S]){let T=d-h[S],C=T+2*o[S]<=n?T:0;if(C>w)w=C,v=S}while(v<0&&u.length){let S=u.pop();if(o[S])v=S}while(v<0&&p<t){if(o[p])v=p;p++}m=v}}var{sin:A,cos:F,abs:Oe,max:ie,min:Be,exp:_t,sqrt:ft,PI:ke}=Math,sa={...ri,enoki:(e)=>ft(ie(0,1-e*e))},Ii=(e,t)=>(e-t+ke*5)%q-ke,Qo=27;function ct(e,t){let{r:n,dome:i,y:s,rings:r,gill:o=.22,stem:a=.14,lobes:l=.05,splits:c=0,seed:h=1,droop:u=.02,age:f=.5,bites:d=0,meat:p=.5,blades:g=0,down:m=0,hollow:_=.5}=t,[v,,w]=t.at??[0,0,0],S=sa[t.shape],T=t.seg>60&&t.seg<150?t.seg*2:t.seg,C=n===1,N=T>150,E=n*ae(.055,.02,f),D=(U)=>Q(h*7.3+U),z=(U,I,X)=>de(F(U)*I+h*1.7,A(U)*I+X*5.3,h*2.9+X),L=[],B=(U,I,X)=>{if(!N)return z(U,I,X);let ee=L[X]??=Float32Array.from({length:1025},(nt,Nt)=>z(Nt/1024*q,I,X)),me=(U/q%1+1)%1*1024,Fe=me|0;return ee[Fe]+(ee[Fe+1]-ee[Fe])*(me-Fe)},Z=Array.from({length:c},(U,I)=>[D(I)*q,I%4?.02+.06*D(I+20):.08+.15*D(I+20),.012+.035*D(I+40)**2]),j=Array.from({length:d},(U,I)=>{let X=.05+.12*D(I+70);return[D(I+60)*q,X/Math.hypot(1,i*(S(1-X)-S(1))/n/X),.05+.13*D(I+80)]}),ye=(U,I)=>{let X=0;for(let[ee]of Z){let me=Ii(U,ee);if(Oe(me)<.3)X+=_t(-((me/.13)**2))*(.05*de(I*6,ee*9,h)+.016*de(I*21,ee*9,h+3))}return X},pe=(U)=>{let I=0;for(let[X,ee,me]of Z){let Fe=Oe(Ii(U,X))/me;if(Fe<1.5)I=ie(I,ee*(1-Fe/1.5)**1.7)}for(let[X,ee,me]of j){let Fe=Oe(Ii(U,X))/me;if(Fe<1)I=ie(I,ee*(1-Fe*Fe)**.72*(.9+.75*de(U*11,X*5,h)+.22*de(U*37,X,h)))}return I},Ke=720,we=[0];if(N)for(let U=0;U<720;U++){let I=(U+.5)/720*q,X=1;for(let[ee,,me]of[...Z,...j])X+=3.5*_t(-((Ii(I,ee)/me/1.3)**2));we.push(we[U]+X)}let Ge=(U)=>{if(!N)return U*q;let I=U*we[720],X=0,ee=720;while(ee-X>1){let me=X+ee>>1;if(we[me]<=I)X=me;else ee=me}return(X+(I-we[X])/(we[ee]-we[X]))/720*q},et=Array.from({length:C?9:3},(U,I)=>[D(I+90)*q,.2+.72*ft(D(I+100)),.06+.13*D(I+110),(.012+.02*D(I+120))*(I%4?1:-1)]),xe=Array.from({length:C?bs(f*9):0},(U,I)=>[D(I+130)*q,.25+.68*ft(D(I+140)),.03+.07*D(I+150)**2]),Ce=(U,I,X,ee)=>ft(ie(0,I*I+ee*ee-2*I*ee*F(U-X))),tt=(U,I)=>{let X=0;for(let[ee,me,Fe]of xe){let nt=Ce(U,I,ee,me)/Fe;if(nt<1.7)X=ie(X,le(1.05,.85,nt+.55*de(A(U)*I*17,F(U)*I*17,ee)))}return X},qe=(U,I,X=0)=>{let ee=Be(1,I),me=C?yr(t.shape,U)*I*I:(.9*B(U,.8,4)+.45*B(U,2.1,5))*l*2.4*n*I**3,Fe=ae(1,1+l*(1.7*B(U,1.1,1)+1.1*B(U,2.6,2)+.5*B(U,6.5,3)),I*I)*I*n*(1-X),nt=He(F(U)*I*1.7+h,A(U)*I*1.7,h*3,3)*(t.walk?.005:C?.024:.07*n)*(1-.4*I);if(!t.walk)for(let[Bn,Ut,Vt,Kt]of et){let jt=Ce(U,I,Bn,Ut)/Vt;if(jt<2.2)nt-=Kt*n*_t(-jt*jt)}if(xe.length)nt-=.01*n*tt(U,ee);let Nt=le(.8,1.02,I),On=ie(0,f-.45);nt+=n*Nt*Nt*(On*(.1+.55*B(U,1.4,6))-u*(.8+2.2*B(U,1.9,7)))+n*Nt*(1+f)*.055*l/.05*B(U,4.2,8)*.55;for(let[Bn,Ut,Vt]of Z){let Kt=Ii(U,Bn)/Vt/3;if(Oe(Kt)<2)nt+=Ut*.3*n*_t(-Kt*Kt)*ee**6*(Bn>ke?1:-.6)}if(N)nt+=n*(t.walk?.3:1)*le(.42,1,I)*(.012*(1-2.4*Oe(B(U,13,9)))*(.6+1.6*B(U,1.7,10))+.0045*B(U,34,11));if(f<.4)Fe*=1-(.4-f)*.16*Nt;let ki=c?U+ye(U,I):U;return[v+A(ki)*Fe,s+i*S(ee)+me+nt,w+F(ki)*Fe]},mn=(U,I)=>I*(1-pe(U)*I*I),An=(U)=>(1-le(.05,1,U))**1.25,Jt=(U,I,X)=>[A(U)*I,S(Be(1,I)),F(U)*I,X],Fn=E/n*(1+(1-f)*1.6),Ni=(U,I,X)=>{let ee=qe(U,I,X);if(C&&I>.6)ee[1]=Be(ee[1],qe(U,I*(1-X))[1]);return ee},Ui=(U,I)=>{let X=(S(ie(0,I-.02))-S(Be(1,I+.02)))/.04*i/n,ee=Ni(U,mn(U,I),Fn*ie(le(.5,1,I),X/Math.hypot(1,X)));return ee[1]-=E+p*i*An(I),ee};if(e.skin((U,I)=>{let X=Ge(U);if(I<=.88)return qe(X,mn(X,1-(1-I/.88)**1.45));let ee=(I-.88)/.12*ke,me=Ni(X,mn(X,1),Fn*.5*(1-F(ee)));return[me[0],me[1]-A(ee*.5)*E-A(ee)*E*.25,me[2]]},T,r,{mat:ne.CAP,slot:Ee.CAP,rough:.5},{closed:!0,ao:(U,I)=>1-.1*le(.93,1,I),q:(U,I)=>{let X=Ge(U),ee=I<=.88?1-(1-I/.88)**1.45:1+(I-.88)*.3;return Jt(X,ee,An(Be(1,ee))*Be(1,p*1.5)+.1*B(X,2.4,12)*ee-(C?.5*tt(X,ee):0))}}),o<=0)return qe;let _s=(U)=>{let I=1-U;return o*n*(.1+.72*le(0,.42,I)-.22*le(.55,.95,I)+m*le(.62,.88,I)**2)},Ne=Be(.9,a/n*1.02),xt=(U,I,X,ee=1)=>{let me=Ui(U,I);if(X){let Fe=X*ee*_s(I)*_,nt=(S(ie(0,I-.02))-S(Be(1,I+.02)))/.04*i/n,Nt=Math.hypot(1,nt),On=1-Be(.6,Fe*nt/Nt/ie(.1,I*n));me[1]-=Fe/Nt+X*ee*(1-_)*le(.99,.8,I)*ie(.012*n,me[1]-ae(s,Ui(U,1)[1],I*I)+o*n*.4*A(ke*I)),me[0]=v+(me[0]-v)*On,me[2]=w+(me[2]-w)*On}return me},Dt=(U)=>ae(1,Ne,g?U:U**1.6);e.skin((U,I)=>xt(Ge(U),Dt(I),g?0:.8),T,ie(5,r*(g?.3:.6)),{mat:g?Qo:ne.GILL,slot:Ee.GILL,rough:.75},{closed:!0,flip:!0,ao:(U,I)=>g?.5-.25*I:ae(.95,.4,I),q:(U,I)=>Jt(Ge(U),Dt(I),0)});for(let U=0,I=g*6;U<I;U++){let X=(Ut)=>Q(U*1.37+Ut*17.1+h),ee=U%4===0?0:U%4===2?1:2,me=q/I;if(X(1)<.03)continue;let Fe=(U+(X(2)-.5)*.55)*me,nt=[Ne,ae(.36,.58,X(3)),ae(.58,.86,X(3))][ee],Nt=ee&&X(4)<.45?(ee===1?2:1)*me*(X(5)<.5?-1:1):0,On=X(6)<.1?ae(nt,1,X(7)):9,ki=[1,.74,.46][ee]*(.85+.25*X(8)),Bn=(X(9)-.5)*.5*me;e.skin((Ut,Vt)=>{let Kt=1-(1-Ut)**1.5,jt=ae(nt,.99,Kt),ha=Fe+Nt*(1-le(0,.3,Kt))+me*(1.1*de(jt*3.1,U*.09,h)+Vt*(Bn+.22*de(jt*6,U*2.7,h+4))),ua=ki*(ee?le(0,.22,Kt+.02):1)*(1-.45*_t(-(((jt-On)/.04)**2)))*(1+.06*de(jt*6,U*1.9,3));return xt(ha,jt,Vt,ua)},[26,17,12][ee],2,{mat:Qo,slot:Ee.GILL,rough:.7},{ao:(Ut,Vt)=>ae(.3,1,Vt)*(ee?1:.55+.45*le(0,.2,Ut)),q:(Ut,Vt)=>Jt(Fe,ae(nt,.99,1-(1-Ut)**1.5),.12+.88*Vt)})}return qe}function Mu(e,t=!0){let{r:n,h:i,bow:s=.3,bulb:r=.6,roots:o=0,seed:a=1,flare:l=.5,lean:c=[0,0]}=e,[h,,u]=e.at??[0,0,0],f=(Q(a*3)-.5)*1.6,d=i/n*.1;return{mid:(m)=>{let _=A(m*ke)*n,v=1-(1-m)**2.2;return[h+_*(.48+s*.8*de(m*2.6,a,1))+c[0]*v,u+_*s*1.5*de(m*2.2,a,7)+c[1]*v]},wide:(m,_)=>{let v=m+f*_,w=F(v),S=A(v),T=1+r*_t(-((_/.13)**2))+l*le(.84,1,_)**2-.1*A(_*ke)+.13*de(_*d*6,a,2)*A(Be(1,_*1.6)*ke/2);if(o)T+=o*_t(-((_/.075)**2))*ie(-.25,2.2*de(F(m)*1.5+a,a,A(m)*1.5)+.25);if(T*=1+.15*de(w*1.7+a,_*d*1.6,S*1.7),t){let C=de(w*4.2,_*d*1.5+a,S*4.2),N=de(w*11,_*d*3+a,S*11);T*=1+.05*(1-3*Oe(C))+.018*(1-3*Oe(N))}return T*n}}}function At(e,t){let{r:n,h:i,rows:s,seed:r=1,shreds:o=0}=t,a=t.seg>25?t.seg*1.7:t.seg,[,l]=t.at??[0,0,0],{mid:c,wide:h}=Mu(t,a>60),u=1/(s+1);e.skin((f,d)=>{let p=f*q,g=ie(0,(d-u)/(1-u)),m=h(p,g),[_,v]=c(g);return[_+A(p)*m,l+(d<u*.5?-n*1.6:g*i-.1*(1-g)**6),v+F(p)*m]},a,s+1,{mat:ne.STEM,slot:Ee.STEM,rough:.8},{closed:!0,flip:!0,ao:(f,d)=>.45+.55*le(0,.14,d)-.45*le(.9,1,d),q:(f,d)=>{let p=ie(0,(d-u)/(1-u)),g=f*q,m=n;return[A(g)*m,p*i,F(g)*m,p]}});for(let f=0;f<o;f++){let d=(S)=>Q(f*2.3+S*11+r),p=d(1)*q,g=.14+.72*d(2),m=d(3)<.6?-1:1,_=n*(.5+1.5*d(4)),v=.1+.2*d(5),w=.7+2.2*d(6)**2;e.skin((S,T)=>{let C=w*T,N=_/w,E=g+m*N*A(C)/i,D=p+(S-.5)*v*(1-.85*T**1.6)+.12*de(T*3,f,r),z=h(D,E)+n*.015+N*(1-F(C))-n*.05*(1-T)**8+n*.05*(S*2-1)**2*T,[L,B]=c(Ie(E));return[L+A(D)*z,l+E*i,B+F(D)*z]},3,7,{mat:ne.STEM,slot:Ee.STEM,rough:.8},{ao:(S,T)=>.6+.4*T,q:(S,T)=>[A(p+(S-.5)*v)*n,(g+T*.1)*i,F(p+(S-.5)*v)*n,Be(.92,g+.35*T)]})}return c}var oi=(e,t,n,i,s,r)=>e.skin((o,a)=>{let l=o*q,c=(g,m)=>de(F(l)*g+r,A(l)*g+m,r*1.3),h=a*a,u=l+.1*c(4,7)*h,f=1-2*Oe(A(l*11+2.6*c(1.6,2)))+.45*A(l*31+5*c(2.3,4)),d=.62+.3*c(1.3,3)+.12*c(4.5,6)-.3*le(.22,.42,c(3.1,9))+.05*c(10,8)+.03*c(37,12),p=n*(1.02-.2*_t(-a*12)+.2*A(Be(1,a*1.7)*ke/2)*(1+.7*c(1.1,1))+.13*h+.075*a*(1+.8*c(2.2,11))*f);return[t[0]+A(u)*p,t[1]+i*(.3*c(1.4,13)+.12*c(5.5,15))*(1-a)-i*(a**1.35*ie(.14,d)*1.15+.07*a*c(2.2,5)),t[2]+F(u)*p]},s*7,s>30?16:7,{mat:ne.CAP,slot:Ee.RIM,rough:.55},{closed:!0,ao:(o,a)=>.55+.45*a,q:(o,a)=>{let l=ae(.42,.98,a);return[A(o*q)*l,.3-.2*a,F(o*q)*l,.5-.35*a]}});function ra(e,t,n){let i=e(t,n),r=e(t+.02/ie(n,.1),n),o=e(t,Be(1,n+.02)),a=Tn([r[0]-i[0],r[1]-i[1],r[2]-i[2]]),l=Tn([o[0]-i[0],o[1]-i[1],o[2]-i[2]]),c=Tn([l[1]*a[2]-l[2]*a[1],l[2]*a[0]-l[0]*a[2],l[0]*a[1]-l[1]*a[0]]);return[i,a,l,c[1]<0?[-c[0],-c[1],-c[2]]:c]}function wn(e,t,n,i,s,r){for(let o=0;o<n;o++){let a=(_)=>Q(o*3.1+_*7+r);if(a(1)<.12)continue;let l=ft((o+.6)/n)*.95+.05*(a(2)-.5),c=o*2.39996+(a(3)-.5)*1.1,h=i*(.3+1.25*a(4)**1.6)*(1.15-.55*l),[u,f,d,p]=ra(t,c,l),g=h*(.4+.5*a(5)),m=.35*(a(6)-.5);e.skin((_,v)=>{let w=_*q,S=de(F(w)*1.4+o,A(w)*1.4,2),T=1-v,C=h*(1-v**2.4)**.5*(1+.42*S+.1*de(F(w)*3.1,A(w)*3.1,o)),N=A(w)*C,E=F(w)*C*.8,D=g*.8*(1-(1-v)**2.2-.15)*(1+.45*de(N/h*1.9,E/h*1.9,o+5))+N*m*v;return[0,1,2].map((z)=>u[z]+f[z]*N+d[z]*E+p[z]*D)},s>9?18:s,s>9?7:4,{mat:ne.STEM,slot:Ee.GILL,rough:.85},{closed:!0,flip:!0,ao:(_,v)=>.45+.55*le(0,.5,v),q:(_,v)=>[u[0],u[1],u[2],.35+.2*a(7)+.2*(1-v)]})}}function ai(e,t,n,i,s){for(let r=0;r<n;r++){let o=(S)=>Q(r*4.7+S*5+s),a=o(9)*5|0,l=Q(a+s)*q+(o(1)-.5)*1.6,c=.15+.78*ft(o(2)),[h,u,f,d]=ra(t,l,c),p=i*(.55+.8*o(3)),g=o(4)*q,m=F(g),_=A(g),v=.15+.7*o(5),w=.25*o(6);e.skin((S,T)=>{let C=.4*A(ke*Be(1,T*.97+.03)**.8)**.8*(1+.16*A(T*34)),N=(S*2-1)*C,E=T*2-1,D=.1+v*(N*N*2.2+E*E*.35)+w*E+.04*A(E*9+r);return[0,1,2].map((z)=>h[z]+p*(u[z]*(N*m-E*_)+f[z]*(N*_+E*m)+d[z]*D))},4,7,{mat:ne.LEAF,col:["#6d4a26","#7d5230","#4c3b24","#75632f","#5a3420"][o(7)*5|0],rough:.8,tint:(S,T,C)=>.7+.6*Oe(de(S*60,C*60,r))},{})}}function pn(e,t,n,i,s,r,o=.017,a={mat:ne.STEM,slot:Ee.STEM,rough:.75}){let l=o>.05?1.5:1,c=(h,u,f,d,p,g,m,_,v=0)=>{let w=[40,26,16][g]*l,S=(D)=>Q(m*1.7+D*5.1),T=[],C=g>1||s<.6&&g?[]:[.16,.36,.6].slice(g).map((D,z)=>bs((D+.14*S(z))*w)),N=n*1.5,E=1;for(let D=0;D<=w;D++){let z=D/w,L=z*d,B=p*E*(1-z)**.8*(1+1.5*_t(-L/N*2.2)*+!g)*(1+.35*de(L/p*.16,m,2))*(g?.6+.4*le(0,.15,z):1),j=B*.05-(p*1.6+.16*n)*le(.6,1,z)**1.5+B*1.5*de(L/p*.07,m,5)*Be(1,z*6)+(g?v*_t(-((z*3.5)**2)):.55*n*_t(-((L/N)**2)*1.6));T.push([u,j,f,B,h,L]),h+=d/i/w*(2*de(L/i*2.3,m,1)+5.2*de(L/i*8.2,m,3))+_*.95*(_t(-z*7)-_t(-(z+1/w)*7)),u+=F(h)*d/w,f+=A(h)*d/w;let ye=C.indexOf(D);if(ye>=0){let pe=(ye+(S(9)<.5?1:0))%2?1:-1;c(h,u,f,d*(1-z)*(.55+.4*S(ye+20)),B*.88,g+1,m*3+ye+1,pe,j),h-=pe*.16,E*=.86}}e.skin((D,z)=>{let L=bs(z*w),[B,Z,j,ye,pe,Ke]=T[L],we=T[ie(0,L-1)],Ge=T[Be(w,L+1)],et=(Ge[1]-we[1])/(Math.hypot(Ge[0]-we[0],Ge[2]-we[2])||1),xe=1/Math.hypot(1,et),Ce=D*q,tt=F(Ce),qe=A(Ce),mn=ye*(1+.42*de(tt*1.2+m,qe*1.2,Ke/p*.13)+.16*de(tt*3.4,qe*3.4+m,Ke/p*.2)),An=tt*mn*(1+.45*le(.45,-.4,qe)),Jt=qe*mn;return[B-A(pe)*An-F(pe)*Jt*et*xe,Z+Jt*xe,j+F(pe)*An-A(pe)*Jt*et*xe]},ie(4,[12,9,7][g]*s*l),ie(5,w*s),a,{closed:!0,flip:!0,ao:(D,z)=>(.5+.5*le(-.3,.7,A(D*q)))*(g?1:.6+.4*le(0,.25,z)),q:(D,z)=>[A(D*q)*p,z*d,F(D*q)*p,.05+.13*g+.28*z]})};for(let h=0;h<t;h++){let u=(h+.7*Q(r+h))/t*q;c(u,F(u)*n*.4,A(u)*n*.4,i*(.6+.65*Q(r+h*5)),o*(.65+.7*Q(r+h*9)),0,r+h*13,0)}}var ea=(e,t,n,i,s)=>e.skin((r,o)=>{let a=r*q,l=de(F(a)*1.6+s,A(a)*1.6,2),c=de(F(a)*5,A(a)*5+s,4),h=n*ie(.12,.75+.9*l+.5*c),u=t*(1.18+.32*A(o*2.4)+.3*o**3*(.6+l)+.12*c*o);return[A(a)*u+.1*t,o*h-.06,F(a)*u]},i,7,{mat:ne.STEM,slot:Ee.STEM,rough:.8},{closed:!0,flip:!0,ao:(r,o)=>.4+.6*o,q:(r,o)=>[A(r*q)*t,o*n,F(r*q)*t,.15+.3*o]}),Tn=(e)=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},{round:bs}=Math,oa=(e,t,n)=>{for(let i=t;i<e.n;i++)e.bone[i*4+1]=ie(1,Ie(n)*255)};function ta(e,t){let n=0;if(Math.hypot(e.x-t.x,e.z-t.z)>e.s+t.s)return 0;for(let i of[0,.4,.7,1])for(let s=0;s<(i?12:1);s++){let r=Math.hypot(e.x+F(s*q/12)*i*e.s-t.x,e.z+A(s*q/12)*i*e.s-t.z)/t.s,o=e.lo+e.up*e.f(i);if(r<.98&&o>t.lo-.1*t.s&&o<t.lo+t.up*t.f(r)+.03*t.s)n++}return n}function Su(e,t,n,i){let s=Q(i+207)*q,r=[];for(let o=0;o<e;o++)for(let a=0;a<24;a++){let l=(C)=>Q(i+o*3.7+C*23+a*51.3),c=o%5<3?0:1+(o%5-3),h=s+c*2.1+(l(1)-.5)*(1+a*.2),u=t*(1.1+.45*l(2)),f=n*(.3+.95*Q(i+o*3.7+69)**1.7),d=Ie(.1+.9*Q(i+o*3.7+92)*(.5+f/n)),p=f*(1.6+2.2*l(5)),g=f*(.5+1.7*l(6)),m=h+(l(7)-.5)*(1.4+a*.1),_=F(h)*u,v=A(h)*u,w=[F(m)*g,A(m)*g],S=d<.35?"enoki":d<.7?o%2?"dome":"bell":"broad",T={x:_+w[0],z:v+w[1],s:f*ae(.72,1.05,d),lo:p-f*.12,up:f*ae(.95,.42,d),f:sa[S]};if(a<23&&r.some((C)=>ta(C.cap,T)+ta(T,C.cap)))continue;r.push({x:_,z:v,l:w,s:f,r:f*(.13+.08*(1-d)),age:d,H:p,dir:m,tip:.1+.42*l(8)*Be(1,g/f),shape:S,cap:T});break}return r}function Di(e,t,n,i,s,r){Su(t,n,i,r).forEach(({x:o,z:a,l,s:c,r:h,age:u,H:f,dir:d,tip:p,shape:g,cap:m},_)=>{let v=s>.6?ae(1,1.8,Ie(c/i)):1,w=e.n;At(e,{at:[o,-c*.2,a],r:h,h:f+c*.3,bow:.9,lean:l,seg:11*s*v,rows:11*s*v,seed:r+_,flare:.4});let S=e.n;ct(e,{at:[m.x,0,m.z],r:m.s,dome:m.up,y:m.lo,shape:g,gill:.24,stem:h,lobes:.03+.09*u,splits:s>.6?u*5|0:0,age:u,seg:33*s*v,rings:13*s*v,seed:r+_*1.7,droop:.05}),e.tip(S,[m.x,f,m.z],d,p),oa(e,w,c)})}var wu={broad:(e)=>[[7,5,13,9][e],Le.broad.stem,[.1,.08,.15,.09][e],21+e*9],bell:(e)=>[[5,4,9][e],Le.bell.stem,[.11,.09,.17][e],31+e*9],dome:(e)=>[[5,7,4,6][e],Le.dome.stem*1.2,.12,51+e*9],flat:(e)=>[[6,4,11,8][e],Le.flat.stem,[.09,.07,.14,.09][e],41+e*9]},gs=(e,t,n,i,s)=>{let[r,o,a,l]=wu[t](n);Di(e,s?.[n]??r,o,a,i,l)},aa={broad:4,bell:3,dome:4,flat:4,button:3,coral:3},Pi={broad:(e)=>({r:Le.broad.stem,h:Le.broad.lip+.16,bow:.55,bulb:.75,roots:.5,seed:3+e*7}),bell:(e)=>({r:Le.bell.stem*.92,h:Le.bell.lip+.62,bow:.5,bulb:.5,roots:.4,seed:5+e*7}),dome:(e)=>({r:Le.dome.stem,h:Le.dome.lip+.28,bow:.3,bulb:.7,roots:.4,seed:7+e*7}),flat:(e)=>({r:Le.flat.stem*1.05,h:Le.flat.lip+.04,bow:.9,bulb:.6,roots:.6,seed:9+e*7,flare:1.1}),button:(e)=>({r:Le.button.stem*.92,h:Le.button.lip+.16,bow:.1,bulb:.35,roots:.12,seed:11+e*7,flare:.1})};function Tu(e,t,n,i){let s=t.map((h)=>{let u=Math.max(...h.R)*1.6,f=[0,1,2].map((p)=>Math.min(...h.P.map((g)=>g[p]))-u),d=[0,1,2].map((p)=>Math.max(...h.P.map((g)=>g[p]))+u);return[...f,...d]}),r=[],o=0,a=0,l=0,c=(h,u,f)=>{let d=9e9;for(let p of r){let{P:g,R:m,on:_}=t[p],v=9e9,w=0,S=0;for(let N=0;N<g.length-1;N++){let E=g[N],D=g[N+1],z=D[0]-E[0],L=D[1]-E[1],B=D[2]-E[2],Z=h-E[0],j=u-E[1],ye=f-E[2],pe=Ie((Z*z+j*L+ye*B)/(z*z+L*L+B*B)),Ke=ae(m[N],m[N+1],pe),we=ft((Z-z*pe)**2+(j-L*pe)**2+(ye-B*pe)**2)-Ke;if(we<v)v=we,w=(N+pe)/(g.length-1),S=Ke}let T=(_+w)/(n+1);if(d>8e9){d=v,a=T,l=S;continue}let C=Ie(.5+.5*(d-v)/o);d=ae(d,v,C)-o*C*(1-C),a=ae(a,T,C),l=ae(l,S,C)}return d};t.forEach((h,u)=>{for(let f=h.n0;f<h.n1;f++){let d=f*3,p=e.pos[d],g=e.pos[d+1],m=e.pos[d+2],_=[0,1,0],v=Math.max(...h.R);o=v*.85,r=[u,...h.near.filter((T)=>{let C=s[T];return p>C[0]&&g>C[1]&&m>C[2]&&p<C[3]&&g<C[4]&&m<C[5]})];for(let T=0;T<(i?1:3);T++){let C=v*.06,N=c(p,g,m);if(_=Tn([c(p+C,g,m)-N,c(p,g+C,m)-N,c(p,g,m+C)-N]),T<2){let E=Ie(N,-v,v);p-=_[0]*E,g-=_[1]*E,m-=_[2]*E}}let w=i?1:Ie(c(p+_[0]*v*1.1,g+_[1]*v*1.1,m+_[2]*v*1.1)/(v*1.1));c(p,g,m);let S=l*(.24*He(p*7,g*4,m*7,2)+.17*de(p*24,g*3.5,m*24));e.pos[d]=e.q[d]=p+_[0]*S,e.pos[d+1]=e.q[d+1]=g+_[1]*S,e.pos[d+2]=e.q[d+2]=m+_[2]*S,e.nor[d]=_[0],e.nor[d+1]=_[1],e.nor[d+2]=_[2],e.mat[f*4+1]=255*Ie(a),e.mat[f*4+3]=255*ae(.32,1,Ie(a*1.5))*ae(.45,1,w)}})}var la={broad(e,t,n,i){let s=Le.broad;At(e,{...Pi.broad(i),seg:60*t,rows:60*t,shreds:n?0:[12,26,5,20][i]});let r=ct(e,{r:1,dome:s.dome,y:s.lip,shape:"broad",hollow:.55,gill:.2,stem:s.stem,lobes:[.06,.1,.04,.05][i],splits:[5,8,3,6][i],bites:[0,1,0,1][i],age:[.55,1,.2,.5][i],meat:.5,down:.5,blades:n?0:66,walk:i>2,seg:(i>2?760:300)*t,rings:(i>2?130:58)*t,seed:3+i*5,droop:.05});if(!n)ai(e,r,[16,34,9,110][i],i>2?.007:.03,i+3),pn(e,6,s.stem*1.3,.75,t,i);if(n<2)gs(e,"broad",i,t,n?[3,2,5,4]:void 0)},bell(e,t,n,i){let s=Le.bell;At(e,{...Pi.bell(i),seg:56*t,rows:70*t,shreds:n?0:[16,30,8][i]});let r=ct(e,{r:1,dome:s.dome,y:s.lip,shape:"bell",hollow:.7,gill:.22,stem:s.stem,lobes:[.05,.09,.03][i],splits:[5,8,3][i],bites:[0,1,0][i],age:[.5,.95,.15][i],meat:.45,blades:n?0:60,seg:300*t,rings:66*t,seed:5+i*5,droop:.06});if(n<2){if(i!==1)oi(e,[.02,1.42,0],s.stem*.95,.3,40*t,5+i);gs(e,"bell",i,t,n?[2,1,3]:void 0)}if(!n)ai(e,r,[5,14,4][i],.03,i+13),pn(e,6,s.stem*1.3,.75,t,i+5)},dome(e,t,n,i){let s=Le.dome;At(e,{...Pi.dome(i),seg:60*t,rows:54*t,shreds:n?0:[10,24,6,16][i]});let r=ct(e,{r:1,dome:s.dome,y:s.lip,shape:"dome",hollow:.3,gill:.2,stem:s.stem,lobes:[.035,.08,.025,.03][i],splits:[3,7,2,4][i],bites:[0,1,0,1][i],age:[.45,.95,.1,.4][i],meat:.5,blades:n?0:64,walk:i>2,seg:(i>2?760:300)*t,rings:(i>2?130:60)*t,seed:7+i*5});if(n<2){if(oi(e,[.03,.98,0],s.stem*.96,[.28,.2,.34,.26][i],44*t,7+i),i!==1)ea(e,s.stem,.17,90*t,i);wn(e,r,(n?[24,12,40,60]:[64,26,120,160])[i],i>2?.022:.036,n?9:15,4+i),gs(e,"dome",i,t,n?[2,2,2,2]:void 0)}if(!n)ai(e,r,[10,26,6,110][i],i>2?.007:.03,i+23),pn(e,6,s.stem*1.4,.7,t,i+9)},flat(e,t,n,i){let s=Le.flat;At(e,{...Pi.flat(i),seg:56*t,rows:70*t,shreds:n?0:[10,22,6,16][i]});let r=ct(e,{r:1,dome:s.dome,y:s.lip,shape:"flat",hollow:.95,gill:.22,stem:s.stem*1.5,lobes:[.08,.13,.05,.06][i],splits:[7,11,5,9][i],bites:[0,1,1,1][i],age:[.7,1,.35,.6][i],meat:.55,down:.8,blades:n?0:72,walk:i>2,seg:(i>2?760:320)*t,rings:(i>2?120:50)*t,seed:9+i*5,droop:.01});if(n<2)gs(e,"flat",i,t,n?[2,1,4,3]:void 0);if(!n)ai(e,r,[20,40,12,110][i],i>2?.008:.028,i+33),pn(e,6,s.stem*1.4,.75,t,i+3)},button(e,t,n,i){let s=Le.button;At(e,{...Pi.button(i),seg:56*t,rows:36*t,shreds:n?0:7});let r=ct(e,{r:1,dome:s.dome,y:s.lip,shape:"button",hollow:.15,gill:.16,stem:s.stem,lobes:[.025,.06,.015][i],splits:[1,8,0][i],bites:[1,3,0][i],age:[.3,.85,.05][i],meat:.6,blades:n?0:56,seg:260*t,rings:52*t,seed:11+i*5,droop:.05});if(n<2)wn(e,r,(n?[30,14,44]:[90,40,150])[i],.055,n?9:15,6+i),oi(e,[0,.62,0],s.stem*.92,.2,44*t,11+i),ea(e,s.stem*.95,.12,90*t,i+6);if(!n)ai(e,r,6,.035,i+43)},bounce(e,t,n){let i=Le.bounce;At(e,{r:i.stem*.92,h:i.lip+.08,bow:0,bulb:.25,roots:.2,seg:60*t,rows:30*t,seed:13,flare:.2});let s=ct(e,{r:1,dome:i.dome,y:i.lip,shape:"bounce",hollow:.1,gill:.14,stem:i.stem,lobes:.035,bites:2,age:.35,meat:.6,blades:n?0:56,seg:260*t,rings:52*t,seed:13});if(n<2)wn(e,s,n?26:70,.06,n?9:15,8);if(!n)ai(e,s,9,.035,53),Di(e,4,i.stem*1.1,.13,t,71),pn(e,7,i.stem*1.2,.8,t,7)},morel(e,t,n){let i=Le.morel;At(e,{r:i.stem*.86,h:i.lip+.4,bow:.12,bulb:.4,flare:-.2,roots:.2,seg:56*t,rows:30*t,seed:15});let s=2.12,r=.86,o=(p,g,m=!0,_)=>{let v=p*q,w=Ie(g),S=.8*A(ke*w**.72)**.62*(1-.18*w)*(1+.14*de(F(v)*1.1,w*2.4,A(v)*1.1))+.02,T=r+s*(1-w),C=.05*A(T*1.7);if(!m)return[A(v)*S,T,F(v)*S];let N=.5*de(F(v)*3,T*3,A(v)*3),E=Zo(F(v)*S*4.6+N,T*2.3+N,A(v)*S*4.6,.95),D=1-.27*le(.07,.36,E)+.05*He(F(v)*3,T*3,A(v)*3,3);return _?.(E),[A(v)*S*D+C,T-.1*(1-D),F(v)*S*D]},a=!n?1:n<2||t<.1?1.35:t<.2?1.6:1.9,l=Math.round(360*t*a),c=Math.round(260*t*a),h=e.n,u=l+1,f=new Float32Array(u*(c+1));for(let p=0;p<f.length;p++)o(p%u/l,(p/u|0)/c,!0,(g)=>{f[p]=1-le(.02,.34,g)});let d=(p,g)=>f[Math.round(g*c)*u+Math.round(p*l)];e.skin((p,g)=>o(p,g),l,c,{mat:26,slot:Ee.CAP},{closed:!0,ao:(p,g)=>ae(.12,1,d(p,g))});for(let p=0;p<f.length;p++)e.mat[(h+p)*4+1]=255*(.12+.8*f[p]);if(!n)Di(e,4,i.stem,.1,t,81),pn(e,6,i.stem*1.2,.7,t,4)},enoki(e,t,n){let i=Le.enoki;for(let s=0;s<(n>1?7:15);s++){let r=(_)=>Q(s*3.3+_*9),o=s*2.39996+.5*r(1),a=.05*ft(s),l=s?.17*ft(s)*(.8+.5*r(2)):0,c=i.lip*(1-.055*s)*(.86+.28*r(3)),h=F(o)*a,u=A(o)*a,f=(.34-s*.012)*(.75+.45*r(4)),d=[F(o)*l,A(o)*l],p=Ie(.2+.6*r(5));At(e,{at:[h,0,u],r:.075,h:c+f*.2,bow:.9,bulb:.4,seg:18*t,rows:30*t,seed:s+2,flare:.8,lean:d});let g=e.n,m=[h+d[0],0,u+d[1]];ct(e,{at:m,r:f,dome:f*ae(1,.5,p),y:c-.03,shape:p<.5?"enoki":"dome",gill:.2,stem:.08,lobes:.03+.06*p,splits:t>.6?p*5|0:0,age:p,seg:60*t,rings:20*t,seed:s}),e.tip(g,[m[0],c,m[2]],o,.08+.35*r(6)*Be(1,l*3)),oa(e,g,f)}if(!n)pn(e,6,.3,.9,t,6)},coral(e,t,n,i){let s=Le.coral,r=s.lip+s.dome,[o,a,l,c,h]=[[8,4,1,1,.42],[13,4,.78,.86,.5],[6,3,1.05,1.2,.3]][i],u=t<.1,f=u?a-2:a,d=[],p=(m,_,v,w,S,T,C=-1)=>{let N=(xe)=>Q(T+xe)-.5,E=f-S,D=S===0,z=(xe,Ce)=>[N(xe)*Ce,0,N(xe+1)*Ce],L=(xe,Ce,tt,qe)=>[xe[0]+Ce[0]*tt+qe[0],xe[1]+Ce[1]*tt+qe[1],xe[2]+Ce[2]*tt+qe[2]],B=Tn([_[0]*.72+N(3)*.36,_[1]+.34,_[2]*.72+N(5)*.36]),Z=L(m,_,v*.42,z(7,w*.7)),j=L(Z,B,v*.6,[0,0,0]),ye=L(Z,B,v*.34,z(9,w*.6)),pe=e.n,Ke=Q(T+12)*q,we=(xe)=>w*(D?(1-xe)**.62*(1+.5*xe)+.004:ae(1,.7,xe)*(1+.24*le(.6,.95,xe)))*(1+.1*de(xe*4,T,1)),Ge=d.length;e.tube([m,Z,ye,j],(xe)=>we(xe)*(D?1:ft(ie(.01,1-(ie(0,xe-.88)/.12)**2))),ie(u?3:n>1?4:6,[38,30,22,15,10][E+a-f]*t),{mat:26,slot:Ee.CAP},{smooth:n>1?1:n?3:[9,8,7,5,4][E+a-f]});let et=Li([m,Z,ye,j],4);d.push({P:et,R:et.map((xe,Ce)=>we(Ce/(et.length-1))),on:E,n0:pe,n1:e.n,near:C<0?[]:[C,...d[C].near.filter((xe)=>d[xe].on===E)]});for(let xe of d[Ge].near)d[xe].near.push(Ge);if(S){let xe=2+ +(Q(T+31)<(S<2?.6:.3));for(let Ce=0;Ce<xe;Ce++){let tt=Ke+Ce/xe*q+N(Ce+20)*.7,qe=h*(.75+.6*Q(T+Ce*5+2));p(L(j,B,-w*.55,[F(tt)*w*.22,0,A(tt)*w*.22]),Tn([B[0]*.9+F(tt)*qe,B[1]*.9,B[2]*.9+A(tt)*qe]),v*(S<2?.52:.86)*(.72+.5*Q(T+Ce+40)),w*.65*(.84+.3*Q(T+Ce+8)),S-1,(T*3.1+Ce*7+1)%977,Ge)}}};for(let m=0;m<o;m++){let _=m*2.39996+.6*Q(m+i*7),v=.105*ft(m);p([F(_)*v,-.06,A(_)*v],Tn([F(_)*v*2.1,1,A(_)*v*2.1]),r*.27*c*(.8+.4*Q(m*5+i))*(1-.018*m),(.105-m*.003)*l,f,m*17+3+i*101)}let g=d.flatMap((m,_)=>m.on?[]:[_]);for(let m of g)d[m].near.push(...g.filter((_)=>_!==m));if(Tu(e,d,f,n>1),!n)pn(e,6,.25,.7,t,i+11)},root(e,t,n){let i=(r,o,a)=>[F(r)*o,a,A(r)*o],s={mat:ne.WOOD,col:"#5a4632",rough:.9};pn(e,9,.95,3,t,4,.12,s);for(let r=0;r<12;r++){let o=r%3,a=(r-o)/12*q,l=(d)=>Q(r*3.3+d*7),c=Li([i(a-.1,.98,-.5),i(a+.1,.84,.05),i(a+.6,.68,.8),i(a+1.4,.74,1.7),i(a+2.2,.5,2.6),i(a+2.8,.72,3.2),i(a+3.1,1.2,3.6),i(a+3.5,1.65,3.5+.5*l(1))],8),h=[1,.87,.76][o]*(c.length-1),u=n>1?12:n?24:48,f=(d)=>ae(.36,.09,d**.8);e.tube(Array.from({length:u+1},(d,p)=>{let g=p/u,m=g*h,_=c[Be(c.length-1,bs(m))],v=c[Be(c.length-1,Math.floor(m)+1)],w=c[Math.floor(m)],S=m-Math.floor(m),T=m/(c.length-1),C=o/3*q+T*5.5+r+.5*de(T*5,r,1),N=f(T)*(.56+1.5*le(.16,0,T)+3.2*le(.62,1,T)*l(2)),E=Math.atan2(_[2],_[0]),D=F(C)*N,z=A(C)*N*.75;return[ae(w[0],v[0],S)-A(E)*D+F(E)*z,ae(w[1],v[1],S)+z*.6,ae(w[2],v[2],S)+F(E)*D+A(E)*z]}),(d)=>f(d*h/(c.length-1))*(.62+.1*l(3))*(1-d**4)**.8*(1+.3*de(d*9,r,2)+.12*de(d*31,r,4))+.002,ie(5,15*t),s,{smooth:1,ao:(d)=>.6+.4*le(.02,.2,d)})}e.sheet((r,o)=>{let a=r*q,l=o*ke,c=[A(l)*F(a),F(l),A(l)*A(a)],h=.55*(1+.3*He(c[0]*2,c[1]*2,c[2]*2,3));return[c[0]*h,1.55+c[1]*h,c[2]*h]},72*t,44*t,{mat:ne.GLOW,slot:Ee.GLOW,rough:.5},{closed:!0,flip:!0}),Di(e,n>1?5:11,1.15,.34,t,97)},ringshroom(e,t,n){At(e,{r:.17,h:.6,bow:.25,bulb:.7,roots:.25,seg:28*t,rows:20*t,seed:17,flare:.2});let i=ct(e,{r:.62,dome:.5,y:.6,shape:"dome",gill:.2,stem:.17,lobes:.05,splits:5,seg:64*t,rings:22*t,seed:17,droop:.04});if(n<2)wn(e,i,n?18:44,.045,n?9:8,9),oi(e,[0,.43,0],.17,.12,36*t,17)},shrine(e,t,n){for(let s=0;s<9;s++){let r=s/9*q+.12*(Q(s)-.5),o=2.6+.18*(Q(s+5)-.5),a=[F(r)*o,0,A(r)*o],l=.3+.14*Q(s*3+1),c=l*1.5;At(e,{at:a,r:l*.24,h:c,bow:.5,bulb:.8,roots:.2,seg:16*t,rows:12*t,seed:s+3,flare:.3});let h=ct(e,{at:a,r:l,dome:l*.8,y:c-l*.1,shape:s%3?"dome":"bell",gill:.25,stem:l*.24,lobes:.07,splits:3,seg:34*t,rings:14*t,seed:s+3,droop:.05});if(n<2)wn(e,h,n?7:16,l*.11,n?9:7,s)}for(let s=0;s<3;s++){let r=.84-s*.17,o=s*.12,a=.09*(Q(s+8)-.5),l=.09*(Q(s+18)-.5),c=5+s;e.sheet((h,u)=>{let f=h*q,d=Be(1,u*1.7),p=r*(1-.16*Oe(A(f*c/2+s*2)))*(1+.14*(He(F(f)*2+s*7,o*3,A(f)*2,4)-.5))*(u<.59?1-.09*d**5:(1-u)/.41*.91);return[a+F(f)*p,o-.03+.15*Be(1,d*1.15)+.045*He(F(f)*p*4,s*5,A(f)*p*4,4)*d,l+A(f)*p]},54*t,18*t,{mat:ne.ROCK,col:"#57534f",rough:.88},{closed:!0,flip:!0,ao:(h,u)=>.5+.5*le(0,.4,u)})}At(e,{r:.115,h:1.42,bow:.4,bulb:1.1,roots:.5,seg:30*t,rows:30*t,seed:23,flare:.35});let i=ct(e,{r:.54,dome:.6,y:1.36,shape:"bell",gill:.26,stem:.115,lobes:.08,splits:7,seg:72*t,rings:26*t,seed:23,droop:.07});if(n<2)wn(e,i,n?20:52,.042,n?9:8,23),oi(e,[0,1.12,0],.12,.13,36*t,23);Di(e,n>1?3:8,.3,.075,t,61)},letter(e,t){let n=(s,r)=>.035*(1-(s/.39)**4)*(1-((r-.35)/.25)**4)+.008*He(s*9,r*9,2,3),i=(s)=>({mat:ne.BONE,col:"#cdb98d",rough:.88,tint:(r,o)=>{let a=Be((.39-Oe(r))/.05,(.25-Oe(o-.35))/.05),l=Oe(Oe(r)*.62-(.36-o)*.98)<.008&&o<.36?.55:1;return s*ae(.72,1,Ie(a))*(.86+.24*He(r*7,o*7,5,3))*l}});for(let s of[1,-1])e.sheet((r,o)=>{let a=(r-.5)*.78,l=.1+o*.5;return[a,l,s*(.004+n(a,l))]},44*t,30*t,i(1),{flip:s<0});e.sheet((s,r)=>{let o=(s-.5)*.78*(1-r),a=.6-r*.29;return[o,a,.012+n(o,a)+.012*r]},30*t,18*t,i(1.12),{flip:!0,ao:(s,r)=>1-.55*le(.9,1,r)-.4*le(.9,1,Oe(s*2-1))}),e.sheet((s,r)=>{let o=s*q,a=.092*(1+.1*A(o*5+1)+.07*A(o*3))*(1-r),l=a/.092;return[F(o)*a,.33+A(o)*a,.05+.03*(le(1.12,.92,l)-.45*le(.72,.6,l)+.4*le(.36,.22,Oe(l*F(o*2))+l*.3))]},40*t,22*t,{mat:ne.SKIN,col:"#7d1512",rough:.28},{closed:!0})},parcel(e,t){let n=[.31,.23,.25],i=(r,o=0)=>{let a=(Oe(r[0]/n[0])**9+Oe(r[1]/n[1])**9+Oe(r[2]/n[2])**9)**-.1111111111111111+o,l=o?0:.02*He(r[0]*5,r[1]*5,r[2]*5,3);return[r[0]*(a+l),.53+r[1]*(a+l),r[2]*(a+l)]},s={mat:ne.CLOTH,slot:Ee.CAP,rough:.9,tint:(r,o,a)=>.8+.35*A((r+o*1.3+a)*190)};e.sheet((r,o)=>{let a=r*q,l=Ie(o)*ke;return i([A(l)*F(a),F(l),A(l)*A(a)])},90*t,60*t,{mat:ne.BONE,col:"#7d5c38",rough:.9,tint:(r,o,a)=>.72+.5*He(r*11,o*11,a*11,4)},{closed:!0,flip:!0});for(let r of[0,1])for(let o of[-1,1])e.tube(Array.from({length:49},(a,l)=>{let c=l/48*q,h=i(r?[F(c),A(c),0]:[0,A(c),F(c)],.012),u=.014*o;return r?[h[0],h[1],u]:[u,h[1],h[2]]}),[.013],ie(4,7*t),s,{smooth:1});for(let r of[-1,1])e.tube([[0,.775,0],[r*.08,.86,.03],[r*.17,.85,.05],[r*.15,.79,.03],[0,.778,0]],[.013],ie(4,7*t),s,{smooth:5}),e.tube([[0,.775,0],[r*.05,.79,.08],[r*.1,.778,.15],[r*.11,.79,.2]],[.013,.013,.016],ie(4,7*t),s,{smooth:4})},crest(e,t){let n={mat:ne.WOOD,col:"#5a4330",rough:.85},i={mat:ne.METAL,col:"#a47c34",rough:.4},s=(r,o)=>{let a=(r-.5)*.72,l=.86-.2*Oe(r*2-1)-.09*Oe(A(r*15.7+.6))-.05*Q(Math.floor(r*40));return[a*(1-.06*A(o*3)),1.97-o*l,-.625+(.012+.03*o)*A(r*21+o*2)+.02*He(r*6,o*6,3,2)]};e.tube([[0,.3,-.41],[.015,.9,-.48],[-.01,1.5,-.56],[0,2.12,-.64]],(r)=>.036*(1-.2*r)*(1+.12*A(r*40)),12*t,n,{smooth:6}),e.tube([[-.42,1.965,-.62],[0,1.99,-.62],[.42,1.97,-.62]],(r)=>.027*(1+.14*A(r*33)),10*t,n,{smooth:6});for(let r of[-1,1])e.lathe([r*.43,1.965,-.62],[[.001,.045],[.035,.03],[.045,0],[.035,-.03],[.001,-.045]],14*t,i);e.lathe([0,2.12,-.64],[[.001,.3],[.03,.2],[.062,.1],[.03,.04],[.05,.02],[.045,-.02],[.03,-.05]],16*t,i),e.sheet(s,64*t,34*t,{mat:ne.CLOTH,slot:Ee.CAP,rough:.9,bone:Ci.SWAY,tint:(r,o)=>(.62+.5*He(r*9,o*9,1,3))*(o<1.3?.8:1)},{weight:(r,o)=>o});for(let r of[-1,1]){let o=(l,c,h)=>{let u=s(l/.72+.5,(1.97-c)/.86);return[l,c,u[2]+r*h]},a=(l,c,h,u,f,d)=>e.sheet((p,g)=>{let m=p*q,_=h(m)*(1-g);return o(l+F(m)*_,c+A(m)*_*u,f+.006*g)},34*t,6,{mat:ne.CLOTH,col:d,rough:.92,bone:Ci.SWAY},{closed:!0,flip:r<0,weight:()=>.35});a(0,1.66,(l)=>.17*(1+.1*A(l))*(A(l)<-.55?.86+.1*A(l*9):1),1.05,.012,"#c9bb97");for(let l of[-1,1])a(l*.066,1.685,(c)=>.043*(1+.15*A(c*2+l)),1.2,.024,"#17110d");a(0,1.6,()=>.018,1.5,.024,"#17110d")}},shuriken(e,t){for(let n=0;n<4;n++){let i=n*ke/2,s=(r,o,a)=>{let l=i+.5*r*r,c=.3*(1-r)**.8*(.55+.45*le(0,.25,r))*o,h=.12+.9*r;return[F(l)*h-A(l)*c,A(l)*h+F(l)*c,a*.085*(1-.85*r)*(1-Oe(o))**.8]};for(let r of[-1,1])e.sheet((o,a)=>s(o,a*2-1,r),18*t,12*t,{mat:ne.CHITIN,slot:Ee.CAP,rough:.3,tint:(o,a)=>.75+.5*He(o*8,a*8,4,3)},{flip:r<0});e.tube([s(.05,0,1.02),s(.4,0,1.03),s(.8,0,1.05)],[.016,.011,.003],ie(3,6*t),{mat:ne.GLOW,slot:Ee.GLOW,rough:.5},{smooth:4}),e.tube([s(.05,0,-1.02),s(.4,0,-1.03),s(.8,0,-1.05)],[.016,.011,.003],ie(3,6*t),{mat:ne.GLOW,slot:Ee.GLOW,rough:.5},{smooth:4})}e.lathe([0,0,0],[[.001,.13],[.13,.1],[.2,0],[.13,-.1],[.001,-.13]],22*t,{mat:ne.GLOW,slot:Ee.GLOW,rough:.5},{warp:(n)=>[n[0],n[2],n[1]]})},bolt(e,t,n){e.tube([[0,.12,0],[.03,-.25,.02],[-.03,-.62,-.02],[.05,-1,.03]],(s)=>.12*(1+.35*le(.6,.9,s))*(1-le(.88,1,s)*.8)*(1+.06*A(s*31)),14*t,{mat:ne.STEM,slot:Ee.STEM,rough:.7},{smooth:6});let i=ct(e,{r:.5,dome:.56,y:0,shape:"bell",gill:.22,stem:.12,lobes:.06,splits:4,seg:48*t,rings:18*t,seed:23,droop:.05});if(n<2)wn(e,i,22,.045,n?9:7,5),oi(e,[0,-.3,0],.12,.13,26*t,23)},capdisc(e,t,n){let i=ct(e,{r:1,dome:.5,y:0,shape:"broad",gill:.16,stem:.13,lobes:.06,splits:6,seg:72*t,rings:22*t,seed:29,droop:.05});if(n<2)wn(e,i,n?18:46,.055,n?9:8,13);e.lathe([0,0,0],[[.001,-.3],[.09,-.29],[.12,-.24],[.13,-.1],[.14,.05]],18*t,{mat:ne.STEM,slot:Ee.STEM,rough:.8})},seed(e,t){e.sheet((n,i)=>{let s=n*q,r=i*ke,o=[A(r)*F(s),F(r),A(r)*A(s)],a=.86+.14*He(o[0]*3,o[1]*3,o[2]*3,3);return[o[0]*a,o[1]*a,o[2]*a]},28*t,18*t,{mat:ne.GLOW,slot:Ee.GLOW,rough:.4},{closed:!0,flip:!0});for(let n=0;n<40;n++){let i=1-(n+.5)/20,s=ft(1-i*i),r=n*2.39996,o=[F(r)*s,i,A(r)*s],a=Tn([-o[2],0,o[0]]),l=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],c=.105+.07*Q(n);e.sheet((h,u)=>{let f=h*q,d=c*(1-u)**.6,p=.8+.42*u**.7;return[0,1,2].map((g)=>o[g]*p+a[g]*F(f)*d+l[g]*A(f)*d)},7,3,{mat:ne.CAP,slot:Ee.CAP,rough:.45,cap:{at:[0,0,0],r:1,dome:1}},{closed:!0,ao:(h,u)=>.5+.5*u})}},cage(e,t,n){let i=(l)=>({mat:ne.WOOD,col:l,rough:.9}),s={mat:ne.CLOTH,col:"#8d7650",rough:.95,tint:(l,c,h)=>.8+.35*A((l+c*1.4+h)*160)},r={mat:ne.STEM,slot:Ee.STEM,rough:.65},o=(l)=>Math.sign(l)*Oe(l)**.35;for(let l=0;l<7;l++){let c=(l-3)*.222,h=.78+.06*Q(l),u=(Q(l+20)-.5)*.05;e.sheet((f,d)=>{let p=d<.05||d>.95?.05:1,g=Ie((d-.1)/.8),m=f*q;return[u+ae(-h,h,g),.115+.012*A(g*7+l)+o(A(m))*.035*p,c+o(F(m))*.103*p]},20*t,10,i(l%2?"#5d4833":"#6d563c"),{closed:!0})}for(let l of[-.56,.56])e.tube([[l,.045,-.92],[l,.03,.3],[l,.06,.85],[l,.22,1.08],[l,.36,1.06]],(c)=>.062*(1-.4*le(.7,1,c))*(1+.08*A(c*30)),ie(5,12*t),i("#4c3a29"),{smooth:4});for(let l=0;l<4;l++){let c=l*ke/2,h=F(c),u=A(c),f=(d,p,g)=>[h*g-u*d,p,u*g+h*d];for(let d of[1.5])e.tube([f(-.86,d-.01,.68),f(0,d+.03,.69),f(.86,d,.68)],(p)=>.056*(1+.1*A(p*26+l)),ie(5,12*t),i("#574230"),{smooth:5});for(let d=0;d<4;d++){let p=-.68+d*.453,g=l*4+d,m=(Q(g)-.5)*.09,_=(Q(g+30)-.5)*.06;if(d<3||l<4)e.tube([f(p+_,.1,.68),f(p+m,.55,.68+_*.4),f(p-m*.6,1.05,.68+m*.3),f(p,1.6+.12*Q(g+9),.68)],(v)=>(.045-.012*v)*(1+.16*A(v*23+g)+.08*A(v*51)),ie(4,9*t),i("#77603f"),{smooth:5});if(!n)e.tube(Array.from({length:41},(v,w)=>{let S=w/40*q*4;return f(p+F(S)*.078,1.46+w/40*.09+.05*A(S*.5),.68+A(S)*.078)}),[.0125],5,s,{smooth:1})}}for(let l=0;l<6;l++){let c=-.6+l*.24;e.tube([[c,1.545,-.8+.1*Q(l)],[c+.03,1.57,0],[c-.02,1.545,.82]],(h)=>.036*(1+.14*A(h*31+l)),ie(4,9*t),i("#6a5338"),{smooth:4})}e.tube(Array.from({length:25},(l,c)=>[F(c/24*q)*.13,1.72+A(c/24*q)*.13,0]),[.02],ie(5,9*t),{mat:ne.METAL,col:"#4a443d",rough:.55},{smooth:1}),At(e,{r:.155,h:.68,bow:.12,bulb:.35,seg:30*t,rows:20*t,seed:4}),ct(e,{r:.4,dome:.31,y:.66,shape:"dome",gill:.2,stem:.15,lobes:.05,splits:2,seg:60*t,rings:20*t,seed:9,droop:.12});let a=(l,c,h,u=0,f=1)=>e.sheet((d,p)=>{let g=d*q,m=ae(u,f,p)*ke;return[l[0]+A(m)*F(g)*c[0],l[1]+F(m)*c[1],l[2]+A(m)*A(g)*c[2]]},16*t+4,10*t+3,h,{closed:!0,flip:!0});for(let l of[-1,1]){a([l*.066,.475,.142],[.03,.034,.024],{mat:ne.EYE,col:"#1a1410",rough:.06}),a([l*.066,.482,.14],[.041,.042,.032],r,0,.42),a([l*.066,.462,.138],[.042,.036,.031],r,.66,1),e.tube([[l*.13,.36,.05],[l*.21,.3,.28],[l*.225,.42,.6]],[.036,.028,.03],ie(5,10*t),r,{smooth:5});for(let c=0;c<3;c++)e.tube([[l*.2,.4+c*.034,.61],[l*.275,.405+c*.034,.66],[l*.27,.402+c*.034,.735],[l*.2,.4+c*.034,.745]],[.018,.016,.015,.01],ie(4,7*t),r,{smooth:4})}e.tube([[-.04,.372,.158],[0,.384,.166],[.04,.37,.158]],[.004,.008,.004],5,{mat:ne.SKIN,col:"#4a2a24",rough:.5},{smooth:3})},cauldron(e,t,n){let i={mat:ne.SKIN,col:"#3b3733",rough:.6,tint:(o,a,l)=>{let c=.5+.8*He(o*5,a*5,l*5,4),h=le(.52,.7,He(o*2.3+5,a*2.3,l*2.3,4));return[c*(1+.9*h),c*(1+.25*h),c*(1-.2*h)]}},s={mat:ne.SKIN,slot:Ee.GLOW,col:"#5c5c50",rough:.14,glow:.012,tint:(o,a,l)=>.55+.8*He(o*7,a*5,l*7,3)},r=(o)=>.012*A(o*5)+.01*A(o*3+1);e.lathe([0,0,0],[[.6,.95],[.63,1.11],[.7,1.15],[.79,1.135],[.8,1.09],[.735,1.05],[.725,.99],[.8,.86],[.862,.7],[.868,.665],[.852,.64],[.83,.47],[.7,.29],[.42,.18],[.001,.15]],84*t,i,{rows:60*t,warp:([o,a,l],c)=>{let h=1+.02*He(o*3,a*3,l*3,3)+(a>1?r(c)*.5:0);return[o*h,a,l*h]}}),e.sheet((o,a)=>{let l=o*q,c=a*.665;return[F(l)*c,1.045+.045*He(F(l)*c*4,A(l)*c*4,2,3)-.03*a*a,A(l)*c]},56*t,18*t,s,{closed:!0,flip:!0});for(let o=0;o<13;o++){let a=o*2.4,l=.58*ft((o+.5)/13),c=.035+.1*Q(o+3)**2;e.sheet((h,u)=>{let f=h*q,d=u*ke*.55;return[F(a)*l+A(d)*F(f)*c,1.045+F(d)*c*.9,A(a)*l+A(d)*A(f)*c]},16*t,8*t,{...s,rough:.06,bone:Ci.CAP},{closed:!0,flip:!0,weight:()=>.6})}for(let o=0;o<7;o++){let a=o*.92+Q(o)*.5,l=.18+.5*Q(o+8),c=(h,u)=>[F(a)*h,u,A(a)*h];e.tube([c(.62,1.09),c(.72,1.165),c(.81,1.12),c(.8,1.03),c(.815,.9),c(.86,1.03-l)],(h)=>(.055-.028*h)*(1+.5*_t(-(((h-.97)/.06)**2))),ie(5,10*t),s,{smooth:5})}for(let o=0;o<3;o++){let a=o/3*q+.5,l=(c,h)=>[F(a)*c,h,A(a)*c];e.tube([l(.55,.36),l(.74,.26),l(.78,.1),l(.83,0)],[.11,.085,.06,.075],ie(5,13*t),i,{smooth:5})}for(let o of[-1,1])e.tube([[o*.74,1,-.07],[o*.86,1.02,0],[o*.74,1,.07]],[.03],ie(5,9*t),i,{smooth:5}),e.tube(Array.from({length:29},(a,l)=>{let c=l/28*q;return[o*(.88+.03*F(c)),.86+.155*F(c),.155*A(c)]}),[.023],ie(5,9*t),{...i,rough:.4},{smooth:1});if(e.tube([[.22,.95,-.12],[.42,1.38,-.28],[.6,1.78,-.42]],(o)=>.032*(1+.1*A(o*30))+.02*le(.9,1,o),ie(5,10*t),{mat:ne.WOOD,col:"#7a5c3b",rough:.8,bone:Ci.CAP},{smooth:5,weight:()=>.5}),e.tube([[-.3,.98,.2],[-.42,1.2,.3],[-.5,1.36,.36]],(o)=>.03+.035*le(.75,.95,o)*(1+.3*A(o*40)),ie(5,10*t),{mat:ne.BONE,col:"#d8cdb0",rough:.6},{smooth:6}),n<2)for(let[o,a,l,c]of[[.3,.28,.15,3],[-.2,-.3,.12,5],[.05,.42,.08,7]])ct(e,{at:[o,0,a],r:l,dome:l*.6,y:1.06,shape:"dome",gill:0,seg:28*t,rings:12*t,seed:c});for(let o=0;o<6;o++){let a=o/6*q+.2,l=a+ke+(Q(o+40)-.5),c=.95+.15*Q(o);e.tube([[F(a)*c,.05,A(a)*c],[F(l)*.2,.09+.05*Q(o+6),A(l)*.2]],(h)=>.07*(1+.12*A(h*21+o)),ie(5,9*t),{mat:ne.WOOD,col:"#1b1512",rough:.95},{smooth:5})}for(let o=0;o<16;o++){let a=o*2.4,l=.62*ft(o/16),c=.05+.04*Q(o+70);e.sheet((h,u)=>{let f=h*q,d=u*ke;return[F(a)*l+A(d)*F(f)*c,.06+F(d)*c*.7,A(a)*l+A(d)*A(f)*c]},7,5,{mat:ne.GLOW,col:"#ff6a18",rough:.8},{closed:!0,flip:!0})}},hearth(e,t){for(let n=0;n<10;n++){let i=n/10*q+Q(n)*.3,s=.2+.1*Q(n+9),r=.95+.12*Q(n+4),o=F(i)*r,a=A(i)*r;e.sheet((l,c)=>{let h=l*q,u=c*ke,f=[A(u)*F(h),F(u),A(u)*A(h)],d=s*(.8+.5*He(f[0]*1.6+n*3,f[1]*1.6,f[2]*1.6,3));return[o+f[0]*d*1.15,.04+f[1]*d*.8,a+f[2]*d]},18*t,12*t,{mat:ne.ROCK,col:"#4a4744",rough:.9},{closed:!0,flip:!0})}for(let n=0;n<7;n++){let i=n/7*q+Q(n+30)*.5,s=i+ke+(Q(n+40)-.5)*.9,r=.62+.25*Q(n+50),o=.42+.3*Q(n+60);e.tube([[F(i)*r,0,A(i)*r],[F(i)*r*.4,o*.6,A(i)*r*.4],[F(s)*.14,o,A(s)*.14]],(a)=>.085*(1-.35*a)*(1+.14*A(a*19+n)),ie(6,11*t),{mat:ne.WOOD,col:"#1c1613",rough:.95},{smooth:4})}for(let n=0;n<26;n++){let i=n*2.4,s=.56*ft(n/26),r=.05+.05*Q(n+70),o=F(i)*s,a=A(i)*s;e.sheet((l,c)=>{let h=l*q,u=c*ke;return[o+A(u)*F(h)*r,.05+F(u)*r*.7,a+A(u)*A(h)*r]},7,5,n%3?{mat:ne.WOOD,col:"#0f0c0b",rough:1}:{mat:ne.GLOW,slot:Ee.GLOW,rough:.8},{closed:!0,flip:!0})}},gate(e,t,n){let s=n>1?32:80,r=(o,a,l)=>Array.from({length:s+1},(c,h)=>{let u=h/s*q,f=u*l+o*q/3,d=2.5+.07*A(u*3+1)+.05*A(u*7)+a*F(f);return[F(u)*d,2.3+A(u)*d,a*A(f)]});for(let o=0;o<3;o++)e.tube(r(o,.11,5),(a)=>.095*(1+.28*A(a*q*4+o*2)+.12*A(a*q*13+o)),ie(5,11*t),{mat:ne.WOOD,col:"#5a4632",rough:.9},{smooth:1});for(let o=0;o<2;o++)e.tube(r(o*1.5,.2,4),(a)=>.026*(1+.5*A(a*q*9+o)),ie(4,6*t),{mat:ne.GLOW,slot:Ee.GLOW,rough:.5},{smooth:1});for(let o=0;o<17;o++){let a=-.45+o/16*(ke+.9)+.1*(Q(o)-.5),l=.13+.2*Q(o*3+1),c=.16+l*(.7+Q(o*7)),u=F(a)*(2.62+.5*l),f=(Q(o*5)-.5)*.2,d=2.3+A(a)*2.62;e.tube([[F(a)*2.5,2.3+A(a)*2.5,f*.5],[ae(F(a)*2.5,u,.8),d+c*.4,f],[u,d+c,f]],[l*.2,l*.15,l*.17],ie(5,10*t),{mat:ne.STEM,slot:Ee.STEM,rough:.7},{smooth:2}),ct(e,{at:[u,0,f],r:l,dome:l*.6,y:d+c,shape:o%3?"dome":"flat",gill:.2,lobes:.07,seg:30*t,rings:12*t,seed:o+2})}}},na=new Map;function Mr(e,t=0){let n=la[e];if(!n)return null;let i=t%(aa[e]??1),s=e+i,r=na.get(s);if(!r)na.set(s,r=Ko((o,a)=>{let l=new vr;return n(l,o*(o===.25?.92:[1,.8,.7][a]),a,i),Jo(l)}));return r}var Sr=["coral","broad","dome","flat","bell","morel",...Object.keys(la)].filter((e,t,n)=>n.indexOf(e)===t).flatMap((e)=>[0,1,2,3,4].flatMap((t)=>Array.from({length:aa[e]??1},(n,i)=>[`${e}${i}/${t}`,e,i,t]))),$1=Promise.all(Sr.map(([e,t,n,i])=>Dn(e).then((s)=>{if(!s)return;let r=new yn;for(let[o,a,l,c]of s.a)r.setAttribute(o,new Je(a,l,c));r.setIndex(new Je(s.ix,1)),r.index.name="tight",Mr(t,n).userData.put(i,r)}))),ia=[];if("document"in globalThis){let e=globalThis.requestIdleCallback??((n)=>setTimeout(n,50)),t=()=>{if(ia.shift()?.(),ia.length)e(t);else setTimeout(t,500)};t()}var Au=[["noise",rr],["roots",ar],...Sr.map(([e,t,n,i])=>[e,()=>{let s=Mr(t,n).userData.lod(i);return jo(s.index,s.attributes.position.count),{a:Object.entries(s.attributes).map(([r,o])=>[r,o.array,o.itemSize,o.normalized]),ix:s.index.array}}]),...Hi.map(([e,t])=>["icon"+e+t,()=>Wo(e,t)?.convertToBlob()])],ca=(e)=>ArrayBuffer.isView(e)?[e.buffer]:e&&typeof e==="object"&&!(e instanceof Blob)?Object.values(e).flatMap(ca):[],[Eu,Cu]=self.name.split("/").map(Number);for(let[e,[t,n]]of Au.entries())if(e%Cu===Eu){let i=null;try{i=await n()??null}catch{}self.postMessage([t,i],[...new Set(ca(i))])}close();
