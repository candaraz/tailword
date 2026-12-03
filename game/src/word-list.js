// TAILWORD's dictionary: common English words, lowercase a to z, three letters or more.
// It is plain data the game ships with: no fetch, no network, no external word service.
// Hand-written and deduplicated below; about two thousand everyday words, grouped by first letter.

const WORD_TEXT = `
able about above abuse acorn acre action actor adapt adder admit adult after again agent agile
agree ahead alarm album alert algae alien align alive alley alloy almond almost alone along aloud alpha
altar alter amber amble amend among ample anchor angle angry animal ankle annex annual answer ant anvil
apart apex apple apply apron arch arctic area arena argue arid arise armor army aroma arrow artist
ascend ash aside ask aspen assist atlas atom attic audio audit aunt auto autumn avail avenue average
avoid awake award aware away awful axis azure

baby back bacon badge badger bag bake baker balance bald ball ballet balloon bamboo banana band bandit
bang banjo bank banner bar barb bare bargain bark barn barrel base basic basin basket batch bath baton
battle bay beach beacon bead beak beam bean bear beard beast beat beauty beaver bed bee beef beetle
before begin behave behind being bell belly below belt bench bend berry beside best better between
beyond bicycle bid big bike bill bind bird birth biscuit bite bitter black blade blame blank blanket bonfire
blast blaze bleak blend bless blind blink bliss block blog blond blood bloom blossom blot blow blue bluff
blunt blush board boat body boil bold bolt bomb bond bone bonus book boom boot booth border bore born
borrow boss both bottle bottom bounce bound bow bowl box boy brace braid brain brake branch brand brass
brave bread break breast breath breeze brick bride bridge brief bright brim bring brisk broad brook broom
brother brown brush bubble bucket bud buddy budget buffalo bug build bulb bull bullet bump bun bunch
bundle bunny burrow burst bus bush bust busy butter button buy buzz

cabin cable cactus cage cake calf call calm camel camera camp canal candle candy cane cannon canoe canvas
canyon cap cape capital captain car card care cargo carpet carrot carry cart carve case cash castle cat
catch cattle cause cave cedar ceiling celery cell cellar cent cereal chain chair chalk champ chance change
channel chant chaos chapel charm chart chase chat cheap cheat check cheek cheer cheese chef cherry chess
chest chew chick chicken chief child chill chimney chin chip chirp chocolate choice choir choke choose
chop chorus cider cigar cinema circle circus city civic claim clam clamp clan clap class claw clay clean
clear clerk clever click cliff climb cling clip cloak clock close cloth cloud clover clown club clue
cluster coach coal coast coat cobra cocoa code coffee coin cold collar collect colony color colt column comb
come comet comic common compass cone cook cool copper copy coral cord core cork corn corner corral cost
cottage cotton couch cough could council count country couple courage course court cousin cove cover cow
coward cowboy coyote cozy crab crack cradle craft cram crane crash crate crawl crayon crazy cream create
creek creep crew cricket crime crisp critic crop cross crowd crown cruise crumb crush crust crystal cub
cube cucumber cuff cup cupboard curb cure curl current curse curve cushion custom cut cute cycle cymbal

dad daily dairy daisy dance dandy danger dare dark dart dash data date dawn day dead deaf deal dear
death debit decade decay deck decor deed deep deer defend degree delay delete delight deliver delta
demand den dense dent deny depart depot depth derby desert design desk detail detect devil dew dial
diamond diary dice diet differ dig digit dine dinner dinosaur dip direct dirt dish disk ditch dive diver
divide dock doctor dodge doe dog doll dollar dolphin dome donate done donkey donut doom door dose dot
double doubt dough dove down dozen draft drag dragon drain drama drank drape draw drawer dream dress
drift drill drink drip drive drizzle drop drove drown drum dry duck due duet dug dull dumb dune dunk
dusk dust duty dwarf dye dynamic

each eager eagle ear earl early earn earth ease east easy eat echo eclipse edge edit editor eel effort
egg eight either elbow elder elect electric elegant element elephant elevator elf elk elm else ember
emblem embrace emerge emerald empty enable enact end ending enemy energy engine enjoy enough enter entry
envelope equal equip era erase errand error erupt escape essay estate etch ether ethic eve even event
every evil exact exam excel except excess exchange excite excuse execute exile exist exit expand expect
expert explain explode export expose express extend extra eye eyebrow eyelash

fabric face fact factor fade fail faint fair fairy faith fake fall false fame family famous fan fancy
fang fantasy far fare farm farmer fashion fast fasten fat fate father fault favor fawn fear feast feather
feature fee feed feel fellow felt fence fern ferry festival fetch fever few fiber fiction fiddle field
fierce file fill film filter final find fine finger finish fir fire firm first fish fist fit five fix
flag flake flame flap flare flash flat flavor flaw flax flea flee fleet flesh flex flick flight fling
flamingo flip float flock flood floor flop floral flour flow flower fluent fluffy fluid flush flute fly foam focus
fog foil fold folk follow food fool foot force forest forge forget fork form formal fort forth fortune
forum forward fossil foster found fountain four fox fraction fragile frame free freeze fresh friend frog
from frost frown frozen fruit fry fuel full fun fund fungus funny fur furious furnace furniture future

gadget gain galaxy gallery game gap garage garden garlic gas gate gather gauge gaze gear geese gem
general gentle genuine germ gesture get ghost giant gift giggle ginger giraffe girl give glad glance
gland glare glass glaze gleam glide glimpse glitter globe gloom glory gloss glove glow glue goal goat goblet
gold golden golf gong good goose gorge gospel gossip govern gown grab grace grade grain grand grant
grape graph grasp grass grave gravel gray graze great green greet grid grief grill grim grin grind grip
grit groan grocery groom groove ground group grove grow growl grown guard guess guest guide guitar gulf
gum gun gust gutter guy gym

habit hack hair half hall halt hammer hammock hamster hand handle hang happen happy harbor hard harm harp
harvest hat hatch hate haul haven hawk hay hazard haze head heal health heap hear heart heat heaven heavy
hedge heel height held helicopter helm help hen herb herd here hero hidden hide high hike hill hint hip
hire history hit hobby hockey hold hole holiday hollow home honest honey honor hood hoof hook hop hope
horizon horn horse hose host hot hotel hour house hover how however howl huge human humble humid humor
hundred hunger hungry hunt hurdle hurry hurt husband hut hybrid hymn

ice icicle icon idea ideal idle idol igloo image imagine impact import improve inch include income index
indigo indoor infant infect infer inflate inform initial inject injure ink inland inlet inner input
insect inside insight insist install instant instead insult intact intend into invent invest invite iron
island issue itch item ivory ivy

jacket jade jail jam jar javelin jaw jazz jealous jeans jelly jet jewel jigsaw job jog join joint joke
jolly journey joy judge juice juicy jump junction jungle junior junk jury just justify

kale kangaroo kayak keen keep kennel kettle key kick kid kidney kill kilo kind king kiosk kiss kit
kitchen kite kitten kiwi knee kneel knife knight knit knob knock knot know koala

label labor lace lack ladder lady lagoon lake lamb lamp lance land lane language lantern lap lapse large
laser last latch late later laugh launch laundry lava law lawn lawyer layer lazy lead leaf league leak
lean leap learn lease least leather leave lecture ledge leek left leg legend lemon lend length lens
leopard less lesson let letter lettuce level lever liberty library license lid lie life lift light like
lily limb lime limit line linen link lion lip liquid list listen lit little live lively lizard load loaf
loan lobby lobster local lock log logic lonely long look loop loose lord lose loss lost lot loud lounge
love lovely low loyal luck lucky luggage lumber lunar lunch lung lure lush luxury lyric

machine mad magic magnet maid mail main major make male mall mammal man manage mango manor mansion manual
many map maple marble march mare margin marina mark market marsh mask mason mast master mat match mate
math matter mature maximum maybe mayor meadow meal mean measure meat medal media melody melon melt member
memory men mend menu mercy merge merit merry mesh mess message metal meter method middle midnight mild
mile milk mill mind mine mineral mint minute mirror miss mist mistake mix moat mobile model modern modest
moment money monkey month mood moon moose mop moral more morning moss most motel moth mother motion motor
mound mount mountain mouse mouth move movie much mud muffin mug mule muscle museum mushroom music must
mute mystery myth

nail name nap napkin narrow nation native nature navy near neat neck nectar need needle negative nest
net nettle never new news next nibble nice nickel night nine noble nod noise noisy noodle noon normal
north nose note nothing notice novel now nozzle nuclear number nurse nut nylon

oak oar oasis oat obey object oblige observe obtain obvious ocean octopus odd odor offer office often
oil okay old olive omen onion online only onward open opera opinion orange orbit orchard orchid order
organ origin other otter ounce out outer outfit outlet outline output outside oval oven over overall
owe owl own owner ox oxygen oyster

pace pack pact pad page pail pain paint pair palace pale palm pan pancake panda panel panic pant pants
paper parade parcel pardon parent park parrot part party pass past pasta paste patch path patient
patrol pattern pause pave paw pay pea peace peach peacock peak peanut pear pearl pebble pecan pedal peel
peep peer pelican pen pencil penguin penny people pepper perch perfect perform period permit person pet petal
pewter phase phone photo phrase piano pick picnic picture pie piece pier pig pigeon pile pill pilot pin
pinch pine pink pint pipe pirate pit pitch pity pizza place plain plan plane planet plank plant plastic
plate play plaza plea plead please pledge plenty plot plow plug plum plume plus pocket poem poet point
polar pole police polish pond pony pool poor pop popcorn poppy popular porch portal port pose position
positive possum post poster pot potato pottery pouch pound pour powder power praise pray precise prefer
prepare present press pretty prey price pride prime prince print prior prison prize problem process
produce profit program project promise prompt proof proper protect proud prove provide public pudding
puff pull pulp pulse pump pumpkin punch pupil puppy purchase pure purple purpose purse push put puzzle
pyramid

quack quail quake quantity quarry quart quarter queen quest question quick quiet quill quilt quince quit
quite quiz quota quote

rabbit race rack radar radio radish raft rag rage raid rail rain rainbow raise raisin rake rally ram
ramp ranch random range rank rapid rare rash rat rate rather raven raw ray razor reach read ready real
realm reap rear reason rebel recall recipe record recover red reduce reed reef refer reflect reform
refuse region regret reign relax relay release relief rely remain remark remedy remind remote remove
rent repair repeat replace reply report request rescue research reserve resist rest result retire return
reveal review reward rhino rhythm rib ribbon rice rich rid ride ridge rifle right rigid rim ring rinse
riot ripe ripple rise risk ritual rival river road roar roast rob robe robin robot rock rocket rocky rod
rogue role roll roof rook room root rope rose roster rotate rough round route routine row royal rub
rubber ruby rude rug ruin rule rumor run runner rural rush rust rusty

sack sacred sad saddle saffron safe safety sail sailor saint salad salmon salon salt same sample sand sandal
sandwich sandy sane sang sapphire sardine satin sauce sausage save saw say scale scan scarf scatter scene
scent school science scissors scooter scope score scorn scout scrap scrape scratch scream screen screw
script scrub sea seal seam search season seat second secret section secure seed seek seem seen seize
self sell send senior sense sentence serve session set settle seven several sew shade shadow shake shall
shallow shame shape share shark sharp shave shawl shed sheep sheet shelf shell shelter shepherd shield
shift shine shiny ship shirt shock shoe shoot shop shore short shot should shoulder shout show shower
shrimp shrine shrink shrug shut shy sick side sigh sight sign signal silent silk silly silver similar
simple since sing single sink sir siren sister sit site six size skate sketch ski skill skin skip skirt
skull sky slab slam slap slate slave sled sleep sleeve slender slice slide slight slim slip slope slow
small smart smash smell smile smoke smooth snack snail snake snap sneak sneeze sniff snow soap soccer
social sock soda sofa soft soil solar sold soldier sole solid solve some son song soon sort soul sound
soup sour source south space spade spare spark speak spear special speed spell spend sphere spice spider
spike spill spin spine spiral spirit spit splash split spoil spoke sponge spoon sport spot spray spread
spring sprint square squash squeeze squid stable stack stadium staff stage stair stake stale stalk stall
stamp stand star stare start state station statue stay steady steak steal steam steel steep steer stem
step stereo stick stiff still sting stir stitch stock stone stool stop store stork storm story stove
straight strand strange straw stream street strength stretch strict strike string strip stroke strong
student study stuff stump style subject submit sudden suffer sugar suit summer summit sun sunflower sunny sunset
super supper supply support sure surf surface surprise surround survey survive swallow swamp swan swap
swarm sweater sweep sweet swell swift swim swing switch sword symbol system

table tablet tackle tag tail tailor take tale talent talk tall tame tan tank tap tape target task taste
tax taxi tea teach team tear tease teaspoon teeth tell temper temple ten tender tennis tent term terrace
terrible test text than thank that theater theft their them theme then there thick thief thin thing
think third thirsty this thorn those though thought thread threat three threw thrill throat throne
through throw thumb thunder thus ticket tide tidy tie tiger tight tile till tilt timber time tiny tip trapeze
tire tissue title toad toast today toe together toilet token tomato tomb tomorrow tone tongue tonight
tool tooth top topic torch tornado total touch tough tour tourist toward towel tower town toy trace
track trade traffic trail train trait tram trap travel tray treat tree trek tremble trend trial triangle
tribe trick tried trim trip trophy tropic trouble truck true trumpet trunk trust truth try tube tuck tug
tulip tumble tune tunnel turkey turn turtle twelve twenty twice twin twist two type typical

udder ugly umbrella unable uncle under understand uniform union unique unit unite unity universe
unknown unless until unusual update upon upper upset urban urge urgent usage use useful usual utility
utter

vacation valley value valve van vanilla vanish vapor variety various vase vast vault vegetable vehicle
velvet vendor venture verse version very vessel veteran via vice video view village vine vinegar
vintage violet violin viper virtue visible vision visit visitor vital vivid vocal voice void volcano
volume vote vowel voyage

wagon waist wait wake walk wall wallet walnut walrus wander want war ward warm warn warrior wash wasp
waste watch water wave wax way weak wealth weapon wear weather weave web wedge weed week weekend weigh
weight weird welcome weld well west wet whale wharf what wheat wheel when where which while whisk whisper
whistle white who whole whom why wide widow width wife wild will willow win wind window wine wing wink
winner winter wire wisdom wise wish wit witch with within without witness wolf woman wonder wood wooden
wool word wore work worker world worm worry worse worst worth would wound wrap wreck wrist write writer
wrong wrote

xenon xylophone

yacht yak yam yard yarn yawn year yeast yell yellow yelp yes yesterday yet yield yodel yoga yogurt yolk
you young your youth

zebra zero zest zigzag zinc zip zipper zone zoo zoom
`;

/** Every word the game accepts, in the order written above, deduplicated and checked. */
export const WORD_LIST = Object.freeze(
  [...new Set(WORD_TEXT.trim().toLowerCase().split(/\s+/))]
    .filter((word) => /^[a-z]{3,}$/.test(word))
    .sort(),
);

/** Membership set for the per-turn check: one lookup instead of a scan. */
export const WORD_SET = new Set(WORD_LIST);

/**
 * Opening words: nouns of five letters or more, chosen so their last letters are spread across
 * the alphabet. A round begins with one, and that final letter is the first letter asked for.
 */
export const START_WORDS = Object.freeze([
  'lantern', 'orchard', 'rocket', 'meadow', 'violin', 'marble', 'compass', 'thunder',
  'jigsaw', 'kettle', 'whisper', 'anchor', 'ember', 'fossil', 'goblet', 'hammock',
  'magnet', 'nectar', 'pelican', 'quarry', 'saffron', 'tunnel', 'velvet', 'walnut',
  'cactus', 'dragon', 'lagoon', 'pebble', 'bonfire', 'mushroom', 'peach', 'banjo',
  'igloo', 'trophy', 'plum', 'whisk', 'sunflower', 'village', 'trapeze', 'saddle',
  'panda', 'opera', 'cobra', 'quilt', 'jelly', 'flamingo', 'kayak', 'penguin',
]);

/**
 * Letters the Golden Tail can land on: the ones with plenty of words starting and ending with
 * them, so a golden turn is always playable. Letters with too few endings (i, u) and the rare
 * letters (j, q, x, z) stay out.
 */
export const GOLDEN_LETTERS = Object.freeze('aeortnsldcmpghbfwky'.split(''));
