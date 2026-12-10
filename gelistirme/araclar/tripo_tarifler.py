P="Full body game character, {who}, standing in T-pose with arms straight out to the sides, realistic MMORPG style. {gear} No helmet, empty hands, no weapon."
W={"war":"muscular male Turkic steppe warrior","nin":"slim athletic male steppe assassin","sura":"tall male dark spellblade warrior with pale skin and long black hair","sham":"male Turkic shaman priest with short beard"}
A={
"war":["Simple worn brown leather jerkin with rope belt, padded cloth trousers, plain leather boots, wool wraps on forearms.",
"Quilted grey gambeson with iron studs, leather belt, leather bracers, felt trousers, rough boots, sheepskin over one shoulder.",
"Iron scale shirt over red tunic, leather pauldrons, iron bracers, studded leather skirt, iron-capped boots.",
"Chainmail hauberk with blue surcoat, round iron shoulder plates, wide leather belt, mail leggings, steel shin guards.",
None,
"Bronze-plated lamellar armor with green cloth trim, tiger-face shoulder guards, bronze belt plaques, armored skirt, bronze greaves.",
"Heavy blackened steel plate armor with gold edging, wolf-head pauldrons, chain skirt, steel gauntlets, sabatons, short fur mantle.",
"Crimson and gold dragon-scale armor, layered dragon-wing pauldrons, gold dragon belt buckle, scaled tassets, armored boots with claws.",
"Icy white-blue frost steel plate armor with crystal shards on shoulders, silver fur cloak collar, glowing pale blue runes.",
"Legendary celestial golden armor with sun disk chest emblem, large ornate winged pauldrons, glowing gold runes, royal purple sash, majestic."],
"nin":["Plain dark cloth wraps and hood, rope belt, cloth leg wraps, soft sandals, bare forearms with bandages.",
"Brown leather vest with hood, belt pouches, leather arm guards, dark trousers, soft boots.",
"Dark green hooded leather armor with crossed straps, throwing knife bandolier, leather bracers, wrapped boots.",
"Grey studded leather coat with mask scarf and hood, shoulder cape, many belts, leather greaves.",
None,
"Deep blue lacquered plate and leather armor with silver trim, fox mask, layered shoulder plates, tabi boots.",
"Black shadow assassin armor with purple cloth, spiked shoulder guard, chain under-layer, crow feather collar.",
"Crimson and black serpent scale armor with snake-head pauldrons, red sash, gold accents, hooded mask.",
"White and silver ghost assassin armor, flowing pale cloth, crystal blue trims, silver face mask, glowing runes.",
"Legendary night-sky assassin armor with star patterns, dark gold filigree, starlight glowing runes, ornate hooded cowl, majestic."],
"sura":["Ragged dark robe with rope belt, iron chain around waist, cloth wraps, old boots.",
"Black leather coat with red trim, iron studs, leather bracers, dark trousers, buckled boots.",
"Dark iron scale vest over crimson shirt, leather spiked pauldron, belt with small skull, iron boots.",
"Rusted black plate chest with red rune engravings, chain sleeves, tattered red tabard, iron greaves.",
None,
"Obsidian plate armor with purple glowing veins, horned pauldrons, bone ornaments, dark violet cloak tabard.",
"Bloodsteel armor with crimson glowing cracks, demonic spiked pauldrons, chain skirt, clawed gauntlets.",
"Hellfire armor of dark bronze with orange lava glow seams, flame-shaped pauldrons, demon skull belt, burned tabard.",
"Void armor of black glass and deep blue energy lines, floating shard pauldrons, starless cloak, eerie glow.",
"Legendary dark lord armor with ornate black and gold plates, large horned crown-like pauldrons, glowing crimson runes, royal tabard, majestic."],
"sham":["Simple undyed wool robe with rope belt, small bone necklace, cloth wraps, felt boots.",
"Brown felt robe with fur trim, leather sash, wooden bead necklace, feathers on shoulders.",
"Green layered robe with embroidered hem, leather shoulder cape, bronze bells belt, amulet necklace.",
"Blue and white robe with cloud embroidery, fur mantle, bronze mirror on chest, talisman sash.",
None,
"Deep red and gold ceremonial robe with tiger fur mantle, bronze arm cuffs, sun disk necklace, bell sash.",
"Purple night robe with silver moon embroidery, owl feather mantle, crystal amulets, silver bracers.",
"White and gold sky priest robe with eagle feather mantle, gold embroidery, jade talismans, layered sleeves.",
"Emerald spirit robe with glowing green runes, antler-shaped shoulder ornaments, spirit bead necklaces.",
"Legendary celestial shaman robe of white silk and gold with radiant sun and moon emblems, glowing runes, majestic feather mantle."]}
J=[]
for c in A:
    for i,g in enumerate(A[c]):
        if g is None:continue
        J.append(('z_%s_%d'%(c,i+1),P.format(who=W[c],gear=g)))
WP="Single {d} game asset. Isolated object, {pose}, realistic MMORPG weapon, clean game-ready model."
WD={
"sword":["rusty iron short sword with simple crossguard and cloth grip","plain steel arming sword with leather grip","curved steppe sabre with brass guard","broad steel sword with wolf-head pommel","jagged black steel sword with red runes","emerald-bladed sword with gold vine guard","crimson dragon-fang sword","frost crystal sword with silver hilt","celestial golden sword with sun-disk guard and glowing runes"],
"big":["crude heavy iron greatsword","steel two-handed claymore with leather grip","huge curved steppe glaive-sword","serrated black greatsword with skull guard","flaming bronze greatsword with lava cracks","ice giant greatsword of blue crystal","legendary golden dragon greatsword with wing guard"],
"dagger":["rusty iron knife","simple steel dagger with bone handle","curved steppe kris dagger","black assassin stiletto with purple gem","twin-edged serpent dagger","crimson moon dagger","frost crystal dagger","shadow blade dagger with smoke-black edge","legendary starlight dagger with glowing blue runes"],
"fan":["simple paper fan with bamboo ribs","red silk fan with wooden ribs","crane-painted silk fan","iron war fan with steel blade tips","phoenix feather fan in orange and gold","moonlight fan in silver and pale blue","jade dragon fan","spirit fan with glowing green runes","legendary celestial golden fan with sun motif and glowing runes"]}
for s,L in WD.items():
    for i,d in enumerate(L):
        pose="fully open" if s=="fan" else "blade pointing up"
        J.append(('w_%s_%d'%(s,i+1),WP.format(d=d,pose=pose)))
import json;json.dump(J,open('/home/claude/tk/plan/jobs.json','w'),ensure_ascii=False,indent=0);print(len(J),sum(1 for j in J if j[0][0]=='z'),sum(1 for j in J if j[0][0]=='w'))
