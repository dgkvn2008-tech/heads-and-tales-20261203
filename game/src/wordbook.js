// The word book: the English words Heads & Tales accepts, written out for this game, grouped by
// length. A word is accepted when it is in the book, or when it is a book word plus a plain -s
// (cat -> cats, run -> runs). Nothing here is fetched: the book ships with the game.

const THREE = `
ace act add ado aft age ago aid ail aim air ale all alp amp and ant any ape apt arc are ark arm art ash ask
asp ate awe awl axe aye bad bag ban bar bat bay bed bee beg bet bib bid big bin bit boa bob bog boo bow box
boy bra bud bug bum bun bus but buy bye cab cad cam can cap car cat caw cob cod cog con coo cop cot cow coy
cry cub cud cue cup cur cut dab dad dam day den dew did die dig dim din dip doe dog don dot dry dub dud due
dug dun duo dye ear eat ebb eel egg ego elf elk elm emu end eon era err eve ewe eye fad fan far fat fax fed
fee fen few fey fib fig fin fir fit fix flu fly foe fog fop for fox fry fun fur gab gag gal gap gas gay gel
gem get gig gin gnu gob god got gum gun gut guy gym had hag ham has hat haw hay hem hen her hew hex hey hid
him hip his hit hob hod hoe hog hop hot how hub hue hug hum hut ice icy ill imp ink inn ion ire irk its ivy
jab jam jar jaw jay jet jig job jog jot joy jug jut keg ken key kid kin kit lab lad lag lap law lax lay led
leg let lid lie lip lit lob log lot low lug mad man map mar mat maw may men met mew mid mix mob mod mom moo
mop mow mud mug mum nab nag nap nay net new nib nil nip nit nod nor not now nun nut oaf oak oar oat odd ode
off oft ohm oil old one opt orb ore our out owe owl own pad pal pan pap par pat paw pay pea peg pen pep per
pet pew pie pig pin pit ply pod pop pot pow pox pro pry pub pug pun pup pus put rag ram ran rap rat raw ray
red ref rib rid rig rim rip rob rod roe rot row rub rue rug rum run rut rye sac sad sag sap sat saw sax say
sea see set sew sex she shy sin sip sir sis sit six ski sky sly sob sod son sop sot sow soy spa spy sty sub
sue sum sun sup tab tad tag tan tap tar tat tax tea tee ten the thy tic tie tin tip toe tog tom ton too top
tot tow toy try tub tug tun tut two urn use van vat vet vex via vie vim vow wad wag wan war was wax way web
wed wee wet who why wig win wit woe wok won woo wow yak yam yap yaw yea yen yes yet yew yip you yow zap zed
zen zig zip zit zoo
`;

const FOUR = `
able ache acid acne acre aged aide airy ajar akin alas ale alien ally aloe also alto alum amid ammo anew
ankle anti apex aqua arch area aria arid army arty atom aunt aura auto avid away awed awry axis axle babe
baby back bade bail bait bake bald bale balm band bane bang bank bare bark barn base bash bask bass bath bead
beak beam bean bear beat beau beef been beer beet bell belt bend bent best beta bias bide bike bile bill bind
bird bite blab bled blew blip blob bloc blot blow blue blur boar boat body boil bold bolt bomb bond bone bony
book boom boon boor boot bore born boss both bout bowl brag bran brat bray bred brew brim brow buck bulb bulk
bull bump bunk buoy burn burp bury bush bust busy butt buzz byte cafe cage cake calf call calm came camp cane
cape card care cart case cash cask cast cave cede cell cent chap char chat chef chew chic chin chip chop chord
chow chum cite city clad clam clan clap claw clay clip clod clog clot club clue coal coat coax code coil coin
cola cold colt coma comb come cone cook cool coop cope copy cord core cork corn cost cosy coup cove crab crag
cram crew crib crop crow crud cube cued cuff cull cult curb curd cure curl curt cusp cute czar dais dale dame
damp dare dark darn dart dash data date daub dawn daze dead deaf deal dean dear debt deck deed deem deep deer
deft defy deli dell demo dent deny desk dial dice died diet dine ding dire dirt disc dish disk diva dive dock
dodo doer does dole doll dome done doom door dope dose dote dove down doze drab drag dram draw dray drew drip
drop drug drum dual duck duct dude duel duet duke dull duly dumb dump dune dung dunk dupe dusk dust duty dyed
each earl earn ease east easy echo edge edgy edit eels else emit envy epic even ever evil exam exit expo eyed
face fact fade fail fair fake fall fame fang fare farm fast fate faun fawn faze fear feat feed feel feet fell
felt fend fern feud fiat fife file fill film find fine fire firm fish fist five fizz flag flak flap flat flaw
flax flay flea fled flee flew flex flip flit flog flop flow flue flux foal foam foci foil fold folk fond font
food fool foot ford fore fork form fort foul four fowl foxy fray free fret frog from fuel full fume fund funk
fury fuse fuss fuzz gaff gain gait gala gale gall game gang gape garb gash gasp gate gave gawk gaze gear geek
gene gent germ ghee gift gild gill gilt gird girl gist give glad glee glen glib glob glow glue glum glut gnat
gnaw goad goal goat goes gold golf gone gong good goof goon gore gory gosh gout gown grab gram gray grew grey
grid grim grin grip grit grow grub gulf gull gulp guru gush gust guts hack hail hair hale half hall halo halt
hand hang hare harm harp hash hate haul have hawk haze hazy head heal heap hear heat heed heel heft heir held
helm help herb herd here hero hers hewn hide high hike hill hilt hind hint hire hive hoax hold hole holy home
hone hood hoof hook hoop hoot hope horn hose host hour howl huge hulk hull hump hung hunk hunt hurl hurt hush
husk hymn hype icon idea idle idly idol inch info into iota iris iron isle itch item jade jail jape jazz jean
jeer jest jilt jinx jive jobs jogs join joke jolt jowl judo jump junk jury just keel keen keep kelp kept
kick kill kiln kilt kind king kink kiss kite kiwi knee knelt knew knit knob knot know lace lack lacy lade lady
laid lain lair lake lamb lame lamp land lane lard lark lash lass last late laud lava lawn laze lazy lead leaf
leak lean leap leek leer left lend lens lent less lest levy lewd liar lice lick lied lien lieu life lift like
lilt lily limb lime limo limp line link lint lion lisp list live load loaf loam loan lobe loch lock lode loft
logo loin loll lone long look loom loon loop loot lord lore lose loss lost loud lout love lull lump lung lure
lurk lush lust lute lynx lyre mace made maid mail maim main make male mall malt mane many mare mark mart mash
mask mass mast mate math maze mead meal mean meat meek meet meld melt memo mend menu meow mere mesh mess mica
mice mild mile milk mill mime mind mine mink mint minx mire miss mist mite mitt moan moat mock mode mold mole
molt monk mood moon moor moot mope more moss most moth move much muck muff mule mull murk muse mush musk must
mute mutt myth nail name nape navy near neat neck need neon nerd nest news newt next nice nick nine node none
noon nope norm nose nosy note noun nova nude null numb oath obey odds odor ogle ogre oily okay omen omit once
only onto onus ooze opal open opus oral orca oval oven over owed owes owls oxen pace pack pact page paid pail
pain pair pale palm pane pang pant papa pare park part pass past pate path pave pawn peak peal pear peat peck
peek peel peep peer pelt pend pent perk perm pert pest pick pier pike pile pill pine ping pink pint pipe pith
pity plan play plea pled plod plop plot plow ploy plug plum plus pock poem poet poke poky pole poll polo pomp
pond pony pool poor pope pore pork port pose posh post posy pour pout pram pray prey prim prod prom prop prow
puck puff pull pulp puma pump punk puns punt puny pupa pure purr push putt quay quip quit quiz race rack racy
raft rage raid rail rain rake ramp rang rank rant rare rash rasp rate rave raze read real ream reap rear reed
reef reek reel rein rely rend rent rest rice rich ride rife rift rile rind ring rink riot ripe rise risk rite
road roam roar robe rock rode role roll romp roof rook room root rope rose rosy rote rout rove rude rued ruin
rule rump rune rung runt ruse rush rust sack safe saga sage said sail sake sale salt same sand sane sang sank
sash sate save scab scan scar seal seam sear seat sect seed seek seem seen seep self sell semi send sent sere
sewn shag sham shed shin ship shoe shoo shop shot show shun shut sick side sift sigh sign silk sill silo silt
sing sink sire site size skew skid skim skin skip slab slag slam slap slat slaw sled slew slid slim slip slit
slob slog slop slot slow slug slum slur smog snag snap snip snob snot snow snub snug soak soap soar sock soda
sofa soft soil sold sole solo some song soon soot sore sort soul soup sour sown spam span spar spat spec sped
spin spit spot spry spud spun spur stab stag star stay stem step stew stir stop stow stub stud stun such suck
suds suit sulk sung sunk sure surf swab swag swam swan swap swat sway swig swim swum tack taco tact tail take
tale talk tall tame tang tank tape tarp tart task taut taxi teak teal team tear teen tell tend tent term tern
test text than that thaw thee them then they thin this thou thud thug thus tick tide tidy tied tier tile till
tilt time tine tint tiny tire toad toga toil told toll tomb tome tone tong took tool toot tore torn tort toss
tour tout town tram trap tray tree trek trim trio trip trod trot true tsar tuba tube tuck tuft tuna tune turf
turn tusk tutu twig twin twit type tyre ugly undo unit unto upon urge used user vain vale vane vary vase vast
veal veer veil vein vend vent verb very vest veto vial vibe vice view vile vine visa vise void vole volt vote
wade waft wage waif wail wait wake walk wall wand wane want ward ware warm warn warp wart wary wash wasp watt
wave wavy waxy weak wean wear weed week weep weld well welt went wept were west wham what when whet whey whim
whip whir whit whiz whom wick wide wife wild will wilt wily wimp wind wine wing wink wipe wire wiry wise wish
wisp with wits woke wolf womb wont wood woof wool word wore work worm worn wove wrap wren writ yard yarn yawn
yeah year yell yelp yoga yoke yolk your yowl zany zeal zero zest zinc zone zoom
`;

const FIVE = `
abbey abide abode abort about above abuse acorn acted actor acute adage adapt adept admit adobe adopt adore
adorn adult aegis afoot after again agent agile aging agony agree ahead aided aisle alarm album alert algae
alibi alien align alike alive alley allot allow alloy aloft alone along aloof aloud alpha altar alter amass
amaze amber amble amend amino amiss amity among ample amuse angel anger angle angry angst anime ankle annex
annoy antic anvil apart apple apply apron aptly arbor ardor arena argue arise armor aroma arose array arrow
arson aside askew asset atone attic audio audit augur avail avert avoid await awake award aware awful awoke
axiom bacon badge badly bagel baggy baker balmy banal banjo barge baron basic basil basin basis batch bathe
baton batty bawdy bayou beach beady beard beast beech befit began begin begun beige being belch belie belly
below bench beret berry berth beset bible bicep bigot bilge binge bingo birch birth bison black blade blame
bland blank blare blast blaze bleak bleat bleed blend bless blimp blind blink bliss blitz bloat block bloke
blond blood bloom blown blues bluff blunt blurb blurt blush board boast bogus bonus boost booth booty booze
borax bored bosom bossy botch bough bound bowel boxer brace braid brain brake brand brash brass brave bravo
brawl brawn bread break breed briar bribe brick bride brief brine bring brink briny brisk broad broil broke
brood brook broom broth brown brunt brush brute buddy budge buggy bugle build built bulge bulky bully bumpy
bunch bunny burly burnt burst bushy butte buxom buyer cabin cable cacao cache cadet camel cameo canal candy
canny canoe canon caper carat cargo carol carry carve caste catch cater cause cavil cease cedar chafe chain
chair chalk champ chant chaos charm chart chase chasm cheap cheat check cheek cheer chess chest chick chide
chief child chili chill chime china chirp choir choke chord chore chose chunk churn cider cigar cinch circa
civic civil claim clamp clang clank clash clasp class clean clear cleat cleft clerk click cliff climb cling
clink cloak clock clone close cloth cloud clout clove clown cluck clump clung coach coast cobra cocoa colon
color comet comic comma conch condo coral corny couch cough could count coupe court cover covet crack craft
cramp crane crank crash crass crate crave crawl craze crazy creak cream credo creed creek creep crepe crept
crest crick cried crime crimp crisp croak crock crone crony crook cross crowd crown crude cruel crumb crush
crust crypt cubic cumin curio curly curry curse curve curvy cyber cycle cynic daddy daily dairy daisy dally
dance dandy datum daunt dealt death debit debut decal decay decor decoy decry deify deity delay delta delve
demon denim dense depot depth derby deter detox deuce devil diary dicey digit dimly diner dingo dingy dirty
disco ditch ditto ditty diver dizzy dodge doing dolly donor donut dopey doubt dough douse dowdy dowel downy
dowry dozen draft drain drake drama drank drape drawl drawn dread dream dress dried drier drift drill drink
drive droll drone drool droop dross drove drown druid dryer dryly duchy dully dummy dumpy dunce dusky dusty
dwarf dwell dying eager eagle early earth easel eaten eater ebony edict eerie eight eject elbow elder elect
elegy elfin elide elite elope elude email embed ember emcee empty enact endow enemy enjoy ennui ensue enter
entry envoy epoch equal equip erase erode error erupt essay ether ethic evade event every evict evoke exact
exalt excel exert exile exist expel extol extra exult fable facet faint fairy faith false fancy farce fatal
fatty fault fauna favor feast feign feint fella felon femur fence feral ferry fetch fetid fever fewer fiber
field fiend fiery fifth fifty fight filch filet filly filmy filth final finch first fishy fixer fizzy fjord
flail flair flake flaky flame flank flare flash flask fleck fleet flesh flick flier fling flint flirt float
flock flood floor flora floss flour flout flown fluff fluid fluke flung flunk flush flute foamy focal focus
foggy foist folly foray force forge forgo forte forth forty forum found fount foyer frail frame frank fraud
freak freed fresh friar fried frill frisk fritz frock frond front frost froth frown froze fruit fudge fully
fungi funky funny furor furry fussy fuzzy gaily gamer gamma gamut gassy gaudy gauge gaunt gauze gavel gawky
gecko geese genie genre ghost ghoul giant giddy girth given giver glade gland glare glass glaze gleam glean
glide glint gloat globe gloom glory gloss glove gnash gnome godly going golem golly goner goody gooey goofy
goose gorge gouge gourd grace grade graft grail grain grand grant grape graph grasp grass grate grave gravy
graze great greed green greet grief grill grime grimy grind gripe groan groin groom grope gross group grout
grove growl grown gruel gruff grunt guard guava guess guest guide guild guile guilt guise gulch gully gumbo
gummy guppy gusto gusty habit hairy halve handy happy hardy harem harpy harry harsh haste hasty hatch
hater haunt haven havoc hazel heady heard heart heath heave heavy hedge hefty heist helix hello hence heron
hilly hinge hippo hippy hitch hoard hobby hoist holly homer honey honor horde horse hotel hotly hound
house hovel hover howdy human humid humor humus hunch hunky hurry husky hutch hyena hyper icily
icing ideal idiom idiot idler igloo image imbue impel imply inane inbox incur index inept inert infer ingot
inlay inlet inner input inter intro ionic irate irony islet issue itchy ivory jaunt jazzy jelly jerky jetty
jewel jiffy joint joist joker jolly joust judge juice juicy jumbo jumpy juror karma kayak kebab khaki 
kiosk kitty knack knave knead kneel knelt knife knock knoll known koala label labor laden ladle lager lance
lanky lapel lapse large larva lasso latch later lathe latte laugh layer leafy leaky leant leapt learn lease
leash least leave ledge leech leery legal leggy lemon lemur lever libel light liken lilac limbo limit linen
liner lingo lipid lithe liver livid llama loamy loath lobby local locus lodge lofty logic loopy loose lorry
loser louse lousy lover lower lowly loyal lucid lucky lumen lumpy lunar lunch lunge lupus lurch lurid lusty
lying lymph lyric macaw macho madam madly mafia magic magma maize major maker mambo mamma mango mangy mania
manic manly manor maple march marry marsh mason match matey mauve maxim maybe mayor mealy meant meaty medal
media medic melee melon mercy merge merit merry messy metal meter metro micro midge midst might milky mimic
mince miner minor minty minus mirth miser missy misty miter mixer mocha modal model modem mogul moist molar
moldy money month moody moose moral moron morph mossy motel motif motor motto mould mound mount mourn mouse
mousy mouth mover movie mower mucky mucus muddy mulch mummy munch mural murky mushy music musky musty myrrh
nadir naive nanny nasal nasty natal naval navel needy neigh nerdy nerve never newer newly nicer niche niece
night ninja ninny ninth noble nobly noise noisy nomad noose north nosey notch novel nudge nurse nutty nylon
nymph oaken oasis occur ocean octal octet odder oddly offal offer often olden older olive ombre omega onion
onset opera opine opium optic orbit order organ other otter ought ounce outdo outer outgo ovary ovate overt
ovine owing owner oxide ozone paddy pagan paint paler palsy panel panic pansy papal paper parer parka parry
parse party pasta paste pasty patch patio patsy patty pause payee peace peach pearl pecan pedal penal pence
penny perch peril perky pesky pesto petal petty phase phone phony photo piano picky piece piety piggy pilot
pinch piney pinky pinto piper pique pitch pithy pivot pixel pixie pizza place plaid plain plait plane plank
plant plate plaza plead pleat plied plier pluck plumb plume plump plunk plush poesy point poise poker polar
polka polyp pooch poppy porch poser posit posse pouch pound pouty power prank prawn preen press price prick
pride pried prime primo print prior prism privy prize probe prone prong proof prose proud prove prowl proxy
prude prune psalm pudgy puffy pulpy pulse punch pupil puppy puree purer purge purse pushy putty 
quack quail quake qualm quark quart quash quasi queen queer quell query quest queue quick quiet quill quilt
quirk quite quota quote rabbi rabid racer radar radii radio rainy raise rajah rally ramen ranch randy
range rapid rarer raspy ratio ratty raven rayon razor reach react ready realm rearm rebar rebel rebus rebut
recap recur recut reedy refer refit regal rehab reign relax relay relic remit renal renew repay repel reply
rerun reset resin retch retro retry reuse revel revue rhino rhyme rider ridge rifle right rigid rigor rinse
ripen riper risen riser risky rival river rivet roach roast robin robot rocky rodeo roger rogue roomy roost
rotor rouge rough round rouse route rover rowdy rower royal ruddy ruder rugby ruler rumba rumor rupee rural
rusty sadly safer saint salad sally salon salsa salty salve salvo sandy saner sappy sassy satin satyr sauce
saucy sauna saute savor savoy savvy scald scale scalp scaly scamp scant scare scarf scary scene scent scion
scoff scold scone scoop scope score scorn scour scout scowl scram scrap scree screw scrub scrum scuba sedan
seedy segue seize sense sepia serif serum serve setup seven sever sewer shack shade shady shaft shake
shaky shale shall shame shank shape shard share shark sharp shave shawl shear sheen sheep sheer sheet sheik
shelf shell shied shift shine shiny shire shirk shirt shoal shock shone shook shoot shore shorn short shout
shove shown showy shrew shrub shrug shuck shunt shush shyly siege sieve sight sigma silky silly since sinew
singe siren sissy sixth sixty skate skier skiff skill skimp skirt skulk skull skunk slack slain slang slant
slash slate slave sleek sleep sleet slept slice slick slide slime slimy sling slink sloop slope slosh sloth
slump slung slunk slurp slush slyly smack small smart smash smear smell smelt smile smirk smite smith smock
smoke smoky snack snail snake snaky snare snarl sneak sneer snide sniff snipe snoop snore snort snout snowy
snuck snuff soapy sober soggy solar solid solve sonar sonic sooth sooty sorry sound south sower space spade
spank spare spark spasm spawn speak spear speck speed spell spend spent spice spicy spied spiel spike
spiky spill spilt spine spiny spire spite splat split spoil spoke spoof spook spool spoon spore sport spout
spray spree sprig spunk spurn spurt squad squat squib stack staff stage staid stain stair stake stale stalk
stall stamp stand stank stare stark start stash state stave stead steak steal steam steed steel steep steer
stein stern stick stiff still stilt sting stink stint stock stoic stoke stole stomp stone stony stood stool
stoop store stork storm story stout stove strap straw stray strip strut stuck study stuff stump stung stunk
stunt style suave sugar suing suite sulky sully sumac sunny super surer surge surly sushi swami swamp swarm
swash swath swear sweat sweep sweet swell swept swift swill swine swing swirl swish swoon swoop sword swore
sworn swung synod syrup tabby table taboo tacit tacky taffy taint taken taker tally talon tamer tango tangy
taper tapir tardy tarot taste tasty tatty taunt tawny teach teary tease teddy teeth tempo tenet tenor tense
tenth tepee tepid terra terse testy thank theft their theme there these thick thief thigh thing think third
thong thorn those three threw throb throw thrum thumb thump thyme tiara tibia tidal tiger tight tilde timer
timid tipsy titan tithe title toast today toddy token tonal tonic tooth topaz topic torch torso torus
total totem touch tough towel tower toxic toxin trace track tract trade trail train trait tramp trash trawl
tread treat trend triad trial tribe trice trick tried tripe trite troll troop trope trout trove truce truck
truer truly trump trunk truss trust truth tryst tubal tuber tulip tulle tumor tunic turbo tutor twang tweak
tweed tweet twice twine twirl twist twixt tying udder ulcer ultra umbra uncle uncut under undid undue unfed
unfit unify union unite unity unlit unmet unset untie until unwed unzip upper upset urban urine usage usher
using usual usurp utile utter vague valet valid valor value valve vapid vapor vault vaunt vegan venom venue
verge verse verso verve vicar video vigil vigor villa vinyl viola viper viral virus visit visor vista vital
vivid vixen vocal vodka vogue voice voila vomit voter vouch vowel vying wacky wafer wager wagon waist waive
waltz warty waste watch water waver waxen weary weave wedge weedy weigh weird wench whack whale
wharf wheat wheel whelp where which whiff while whine whiny whirl whisk white whole whoop whose widen wider
widow width wield wight willy wimpy wince winch windy wiser wispy witch witty woken woman women woody wooer
wooly woozy wordy world worry worse worst worth would wound woven wrack wrath wreak wreck wrest wring wrist
write wrong wrote wrung wryly yacht yearn yeast yield young youth zebra zesty zonal
`;

const LONG = `
abroad absent absorb accent accept access accuse across action active actual adjust admire advice advise
affair afford afraid agency agenda almost always amount animal annual answer anyone anyway appeal appear
around arrest arrive artist aspect assert assign assist assume attach attack attain attend august author
autumn avenue backed backup badger bakery ballet bamboo banana banner banter barely barrel basket battle
beacon beaker beauty became become before behalf behave behind belief belong beside better beware beyond
bitter blanket blazer bleach blouse bodily border borrow bottle bottom bought bounce branch breath breeze
bridge bright broken bronze bubble bucket budget buffet bundle burden bureau burger butter button cactus
camera candle cannon canvas canyon carbon career carpet carrot castle casual cattle caught causal cellar
cement center centre cereal chance change chapel charge cherry chosen church cinema circle circus clause
client climax closet cobalt coffee collar colony column combat comedy commit common copper cotton county
couple course cousin cradle create credit crisis critic cuddle custom dagger damage dancer danger daring
dealer debate decade decent decide decree defeat defend define degree demand denial depend deputy desert
design desire detail detect device devote dinner direct divide doctor dollar domain donkey double dragon
drawer driver duster during easily eating editor effect effort eighty either eleven elicit embark emerge
empire employ enable endure energy engage engine enough ensure entire equity escape estate ethnic evolve
exceed except excuse expand expect expert export expose extend extent fabric facial factor fairly fallen
family famous farmer father fellow female figure filter finger finish fiscal flavor flight flower flying
follow forest forget formal format former fossil foster fourth freeze friend frozen fulfil future galaxy
gallon garage garden garlic gather gender gentle giggle ginger glance global golden gospel govern ground
growth guilty guitar hammer handle happen harbor hardly hazard health heaven height helmet heroic hidden
hockey honest horror hunger hunter hurdle ignore impact import impose income indeed infant inform injury
inject insect inside insist intend intent invent invest island itself jacket jersey jigsaw jungle junior
kettle kidney kindly kitten ladder lagoon launch lawyer leader league legend lesson letter liquid listen
little lively living lizard locate locket lonely lovely loving magnet manage manner marble margin marine
market master matter meadow medium member memory mental mentor merely middle mighty minute mirror mobile
modern modest moment monkey mother motion murder muscle museum mutual myself narrow nation nature nearby
nearly needle nephew nickel nobody normal notice number object obtain occupy office online oppose option
orange orchid origin output oxygen paddle palace parade parent parrot pastel patrol peanut pencil people
pepper period permit person petrol phrase picnic pillow pirate planet plenty pocket poetry police policy
polish potato powder praise prayer prefer pretty prince prison profit prompt proper public puddle pumpkin
puppet purple pursue puzzle rabbit racket random rarely rather reader reason recall recent recipe record
reduce reform refuse regard region relate relief remain remedy remind remote remove render repair repeat
report rescue resort result retail retain retire return reveal review reward rhythm ribbon riddle ripple
robust rocket rubber saddle safety salary salmon sample savage scheme school scream screen script search
season second secret sector secure select seller senior series settle shadow shield shiver signal silent
silver simple singer single sister sketch slight smooth soccer social sodium solemn source spider spirit
splash spoken spread spring square stable statue steady stolen strain strand stream street stress strict
stride strike string stripe strong studio submit sudden suffer summer summit sunset supply surely survey
switch symbol system tablet tailor talent target temple tender tennis thanks theory thirty thread threat
throat ticket timber tissue toggle tomato tongue toward travel treaty tremor trophy tunnel turkey turtle
twelve twenty unique unless update useful valley velvet vendor versus vessel victim violin virtue vision
volume voyage waffle walnut wander wealth weapon weekly weight window winner winter wisdom within wizard
wonder wooden worker wrench writer yellow zipper
abandon ability absence academy account achieve acquire address advance adviser against airport alcohol
already amazing ancient another anxiety anybody anymore applied archive arrange article attempt attract
auction average balance balloon bandage bargain barrier battery bearing because bedroom believe beneath
benefit between bicycle billion biscuit blanket blessed blossom brother cabinet calcium capable capital
captain capture careful carrier cartoon central century certain chamber channel chapter charity charter
chicken circuit citizen classic climate closely clothes cluster coastal collect college combine comfort
command comment company compare compete complex concept concern concert conduct confirm connect consent
contact contain content contest context control convert correct cottage council counter country courage
crystal culture current cushion dancing dealing deliver density deposit desktop despite destroy develop
diamond digital dignity disease display distant dolphin drawing dynamic eastern economy edition elegant
element embrace emotion emperor endless enhance evening exactly example excited exhibit expense explain
explore express extreme factory failure fantasy fashion feature federal feeling fiction fifteen finance
finding fishing fitness foreign forever formula fortune forward freedom further gallery garment general
genuine gesture glacier glimpse gravity greater grocery habitat harmony harvest heading healthy hearing
heavily helpful herself highway himself history holiday horizon hostile housing however hundred hunting
husband imagine impress improve include inquiry insight inspire install instant instead intense interim
journey justice kingdom kitchen knowing landing lantern largely leading learned leather lecture legally
leisure library license lightly limited listing machine manager mansion marking massive maximum meaning
measure medical meeting mention message million mineral minimum miracle mission mistake mixture monitor
monster morning musical mystery natural neither nervous network neutral nothing nowhere nuclear nursery
obvious octopus offense officer opening operate opinion orbital organic outcome outdoor outside overall
package painter parking partner passage passion patient pattern payment penalty pending perfect perform
perhaps phantom pianist picture pilgrim pioneer plastic pleased poverty prairie predict premium prepare
present prevent primary printer privacy private problem proceed process produce product profile program
project promise protect protein proudly provide publish pulling purpose pyramid quality quarter quickly
radical rainbow reading reality realize receipt recover reflect refugee regular related release remains
removal replace request require reserve resolve respect respond restore revenue reverse rolling romance
roughly routine running sailing sandbox satisfy scatter scholar science scratch section segment serious
servant service session setting several shelter sheriff shortly silence similar sitting slender soldier
somehow speaker special sponsor station storage strange stretch student subject succeed success suggest
summary support suppose supreme surface surgeon surplus survive suspect sustain swallow teacher tension
theatre therapy thereby thought through thunder tonight totally tourist towards traffic tragedy trainer
transit trouble trumpet typical uniform unknown unusual upgrade upstairs utility variety various vehicle
venture version veteran victory village vintage violent visible visitor waiting walking warrior weather
website wedding weekend welcome welfare western whisper whistle willing without witness working writing
`;

/** Every accepted word, lower case. */
export const WORDS = new Set(`${THREE} ${FOUR} ${FIVE} ${LONG}`.split(/\s+/).filter(Boolean));

/** Is `word` (any case) a word the game accepts? A book word, or a book word plus a plain -s. */
export function isWord(word) {
  const w = word.toLowerCase();
  if (w.length < 3) return false;
  if (WORDS.has(w)) return true;
  return w.length >= 4 && w.endsWith('s') && !w.endsWith('ss') && WORDS.has(w.slice(0, -1));
}
