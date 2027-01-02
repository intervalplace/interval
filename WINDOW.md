# Interval: The Window (`WINDOW.md`)

*Not part of the constitution. Not hashed. Binding on no node.*

## Why this file exists

`SPEC.md`, `LIFTED.md` and `HISTORY.md` are hashed together into the rules
hash, and that hash is in the genesis: a world founded under one cannot accept
another. That is correct for the rules, and it had an absurd consequence. A
note about which way a creature faces, or how fast an arm swings, or what
colour a bow is painted, was going into a hashed document, so **a drawing
change forced a refounding of the world**. The last round of window work moved
the rules hash three times for changes no node computes anything from.

The rules say what the world DOES. This file says what a window DRAWS and how
it answers a hand. Nothing here constrains the engine, the generator or the
protocol; nothing here is consensus; a node that disagrees with every word of
it is still a node in good standing. A second window could implement none of
this and be correct, only worse.

**The boundary is the subject, not the file the code lives in.** A rule about
what a client may SEND is protocol and stays in `SPEC.md`: that is why §0g,
which says a window must never send `spawn` on its own initiative, is not in
here, and why the ground-serving family at §7ec is not either, since it
defines an endpoint. What is in here is drawing, sound, and the interface.

## The numbers are the ones the code already cites

These sections keep the numbers they had in `SPEC.md`, because the window's own
comments cite them by number in several hundred places and renumbering them all
would be churn with a chance of error and no gain. A citation of §7ek resolves
here now. Two exceptions, corrected on the way out: §7f-iv and §7f-v were
written against a §7f that is a rule about market houses and has nothing to do
with bows, so they are **§7eq** and **§7er** here.

One known fault left standing. The window writes a bare **§7f** 57 times under
26 different headlines, and `SPEC.md`'s §7f is "One Trade To A House, And Never
In The Doorway", which is a rule about seating market stalls.

It was first recorded here as a mis-citation of the window's weapon-movement
rule. That was wrong, and reading the headlines is what showed it: they cover
the sound coming back on, the signposts, wall thickness, the edge of an empty
pack slot, landmark art, dragon bones, bows, gambits and what the world calls
`health`. **It is not a citation at all.** It is a tag from one round of window
work, reused for everything done in that round, and the same is true of the
§7f-ii, -iii, -vi, -viii and -ix beneath it.

So there is no single rule to author and point them at. Either they are struck
out as the markers they are, or each is given the section it actually belongs
to. Neither is done here.

## 7ef. The world does not label itself

**A creature says what it is when it is pointed at, when it is fighting, and
when it is wounded. Not otherwise.** Every creature carried its name, its
health and its maximum hit in a plate over its head at all times. Nine sheep
at the Sheepfolds put up a wall of text that overlapped itself into "sheep
40/40 hp hitsheep 40/40 hp hits 1" and covered more of the field than the
sheep did; three goblins at the High Delving took more screen in labels than
in goblins.

This is the same rule the menus already follow (§7y: a menu lists only what
is possible at that moment), applied to the picture. The interaction model
this window took from has no floating nameplates either: you hover and the
window tells you, and a health bar appears over a creature once it is in a
fight.

**A wound is an event with a tail, not a state.** Three rules were tried and
the first two were both wrong. "While wounded" put a permanent bar over a
citizen who took one blow and walked away: an hour of a fixture saying
something that stopped being news in the first second, which is the always-on
fault this section exists to end. "Only at the blow", the 320ms of the
flinch, is worse -- an exchange lands every tick or two, so the bar strobes
through a fight and is absent between the blows, exactly when it is wanted.

So it stays while the wound is RECENT: eight seconds, long enough that no
fight can gap it and short enough that walking away clears it. The same
number for citizens and creatures, so a fight does not have two clocks in
it.

**Nothing tracked the pointer at all.** The only thing the window knew about
the mouse was where it had been CLICKED, which is why everything labelled
itself: there was no other moment to say it in. A hovered tile is a
three-line addition and it is what lets the rest of the picture be the world.

**The health bar follows the name.** A sheep at full health standing in a
field is not in a fight and has nothing to report. Pointed at, fighting or
wounded, same as the words. The citizens' bar already worked this way; the
creatures' did not, in fourteen separate places, one per creature. It is one
decision now and all fourteen read it.

**And people are not an exception.** The first attempt at this kept a name
permanently over every citizen's head, on the argument that a crowd of
unnamed figures is a crowd you cannot speak to, and that the game this
window takes its interaction from does it that way.

The second half was false. It does not: what floats over a player's head
there is their CHAT, and the name is hover text, the right-click menu and the
line in the chat box. This window has had speech bubbles over heads, four
seconds, since long before any of this -- so the mechanism that puts a name
into the world was already present and already the right one. Somebody says
something; their words appear over them and their name appears in the chat
box beside the words.

**A person announces themselves by speaking.** That is what chat being the
centre (§1) actually means, and it is a better thing than a label saying
somebody is standing there. Hover for who they are; speak to be known. The
camera follows your own citizen, so you do not need a label to find yourself.

**The picture leans toward a foe who is past its edge.** A dragonbow reaches nine
tiles and the view does not, so a shot went off the screen and whoever it hit was
struck from nowhere. While you are fighting somebody beyond the edge, or they are
fighting you, the camera leans just far enough to show them, and settles back on
you when it is over. It shows nobody else's fight and widens nothing.

**A gambit that is ready stays ready through a spell.** A mend uses the arm, so
the gambit goes later, when the arm is back; it is not put down by it.


## 7eh. A creature faces the way it is going

**Fourteen of the window's twenty-two creature drawings never read their own
facing.** The window works one out for every creature on every frame --
`mobFacing`, from the direction it moved, or from whoever it is angry at --
and fourteen of them threw it away and drew a fixed side-on sprite.

The sheep's face was written at `X + 31`. So every sheep on the island faced
right, permanently, whichever way it was walking; and so did every boar,
goat, crow and adder, the shore crab, the great spider, the siren, the
lamprey, the barrow-wight, the scree imp and both gibbet creatures. They
wander. They simply never turned while doing it.

**This is what "the world looks generated" is actually made of.** Not the
scatter and not the shapes: a field of nine sheep standing in identical
poses pointing the same way is a thing nobody would ever draw and a thing a
table produces by default.

**One mirror, not fourteen fixes.** A horizontal flip about the tile's centre
when the facing is left, wrapped round the art, so a drawing does not have to
know it is being turned and the next creature somebody writes gets it for
free. The flip ends before anything that prints a WORD -- the siren's "taken",
the lamprey's "spent" -- or the word comes out back to front, and before the
health bar, or it would empty from the wrong end.


## 7ei. The right button belongs to the world

**Right-clicking anything in the flat window raised the browser's menu.**
Back, Reload, Save As, Inspect, over the game. The world had exactly one
pointer listener on its canvas, `click`, which is the left button, and
nothing ever called `preventDefault` on a `contextmenu` there. So the button
the interaction model is built on (§5t: left does the default thing, right
offers every option) reached the world nowhere except the pack, which
suppresses it on its own element.

**The handler is a named function and both buttons call it.** A listener body
cannot be called twice. The browser's menu is refused over the canvas always,
including on tiles where the world offers nothing: a right-click that
sometimes gives you Reload is worse than one that reliably gives you nothing.

**What it reaches, measured.** Thirty-one kinds of thing answer a press.
Thirteen build a list through `chooseAction` and now open it under the
pointer. The other eighteen have exactly one thing that can be done to them
-- a waystone is read, an anvil is worked, a guard nods -- so they do it, and
that is §7y rather than a gap: a menu of one option is worse than the option.

**And every menu over the world carries `walk here`.** It is the one option
the left button can never give you, because the left button's whole job is to
do the thing: a way onto a tile that has something on it without setting the
something off. It is appended in `chooseAction` rather than written into
twenty option lists, for the reason that function already gives -- one list
either way, or the two inputs drift into offering different verbs.

**So the eighteen offer their one action instead of performing it, when it is
the right button.** The word for each is the plain verb for what the branch
already does, taken from the sentence the window already feeds when it does
it: the bell "goes out over the whole town", so you ring it; the pell "takes
a BLOW", so you strike it; the sigil "is made". Nothing is invented.

**From a distance the right button opens the list where you stand.** A hearth, a
furnace, a hoard, a house, a pot and five others walked you up to them first on
either button, so from any distance the right button was the left one. The list
opens at once now; a row that needs you there walks you there and is done on
arrival, against what is true by then. `walk here` on something that fills its
own tile walks up beside it.

**One mark, on the ground.** A ring under the feet of whatever was pressed:
gold for going, ember for a deed, quieter while the work goes on, larger for a
far place. It closes in at the press and then keeps still, and it is drawn
beneath everything that stands. No mark says how long the walk will take.

**A phone has no right button, so the long press is the right button.**
`contextmenu` is a desktop event. Android Chrome happens to fire it on a long
press, so the menu worked there by accident; iOS fires it never and raises
its own selection callout instead, which is the same fault as the browser
menu opening over the game, on the client that cannot work around it. The
packaged iOS app is a web view and inherits it exactly.

So the window times the press itself rather than waiting for an event the
platform may never send: 450ms, cancelled by a lift or by moving more than
ten pixels, which is a thumb's wobble rather than a drag. The canvas also has
to tell the system to keep its hands off the gesture -- `touch-action: none`,
`-webkit-touch-callout: none`, `user-select: none` -- or the browser gets
there first.

**And the tap that ends a long press is not a tap.** It arrives as an
ordinary `click`, so without refusing it the world would open the menu AND do
the thing the menu was offering. It is refused inside the handler rather than
by a listener that swallows the event: for a listener on the TARGET element
the capture flag changes nothing, the two run in registration order, and the
swallower would have fired second.

**The list of eighteen was wrong, and the test is what asks.** Written by
reading the handler for branches that ACT, it missed six: `bell` is the same
rope as `bellwork` under a second name, `butt` is the pell's archery twin,
and `signpost`, `crier`, `palisade` and `wall` are only ever READ, so a search
for branches that do something could not see them. The check asks the HANDLER
what types it answers and refuses any that neither build a list nor have a
word, which is the difference between a list somebody wrote and a list the
code agrees with.


## 7ej. Everything in the world reacts to being hit, and moves between ticks

**A struck creature is thrown back, the way a struck citizen is.** The window
has recoiled a wounded citizen for a long time: 320ms, along their own
facing. Nothing else in the world did, because the comparison that notices a
blow -- this tick's health against last tick's -- was only ever made over the
PLAYERS. You could hit a wolf and the wolf did not move. The number on its
health bar was the only thing that said the blow had landed, and while that
bar was always on (§7ef) a fight read as two figures standing in a field
while an arithmetic went on somewhere else.

The same two lines over the creatures, and the recoil applied ONCE around the
whole creature chain rather than in twenty-two drawings. Anything written per
creature is written twenty-two times, forgotten on the twenty-third, and the
twenty-third is the one somebody adds next year.

**And it lunges when it lands one.** A creature that flinches but never
strikes is being beaten rather than fought: every piece of motion in an
exchange belonged to the citizen. Nothing on the wire says "this beast hit
you", so the window reads the same two facts the engine used to decide it --
a citizen whose health just fell, and a beast that is angry at them BY NAME.
A beast merely standing near somebody who took a wound does not lunge.

The lunge is 260ms against the recoil's 320, deliberately, so an exchange
reads as two separate things happening rather than one wobble.

**No flash.** The first attempt lit the creature under the blow by painting a
tint through `source-atop`, which paints wherever the canvas is already
opaque -- and the GROUND is opaque, so it put a pale square on the grass. The
citizen has no flash either. A thing thrown backwards has visibly been hit.

**And they move between ticks, which is the whole job of this window.** Four
creatures animated off `world.tick`: a crow flapping once a second is not
flight, it is a shrug, and a hanged body twitching once a second is not a
sway. Three more had no motion written at all -- a boar, a goat and an adder
standing perfectly still in open country.

**Tick-aligned motion stays tick-aligned**, and the two are different things.
The gibbet-dead's arm winds back on the tick on purpose, because it matches
the interval at which the thing strikes. Its SWAY is not an action, it is a
body hanging in the wind, and that belongs to the frame clock.

**The training pell is the one thing allowed to stand still**, because that is
what it does. It flinches when struck like everything else.


## 7ek. Every deed the rules allow is reachable in the window

**A verb the engine accepts and the main window has no button for is, for
practical purposes, a rule that does not exist.** window-web is the window
almost everybody will ever use. Measured by pressing every kind of thing on
the island rather than by reading the source, six deeds the rules allow could
not be filed from it at all: `swear`, `teach`, `part`, `grave`, `setbuck` and
`sapling`. Swearing a calling is the centre of this world -- one mastery to a
citizen -- and the bar stopped at fifty, the skill guide said "until you
swear", and there was no way to swear.

**Three checks looked like they were asking this and none of them was.** Each
read the ACT LADDER, which has carried `swear`, `teach` and `part` since §5w,
and a grep of the ladder passes whether or not anything sends the word. That
is the same trap as a fallback that draws a real thing (§7f-ix) and a margin
note that says "generated" (§7f-viii): the evidence looked like the fact.

**So the question is asked of the HANDLER.** `check-window-reach.mjs` stands
the real window up with a fake document and a fake audio graph, presses every
one of the sixty-six node types and every one of the hundred and twenty-nine
things a citizen can hold, and reads what comes back. It asks four things:

1. every input type the engine has a schema for is either sent by the window
   or named as something no citizen presses, with the reason;
2. every node type answers the right button with a menu that SAYS WHAT IT IS
   and offers more than one thing;
3. every item answers both buttons: a left click does the first thing on the
   list, a right click shows the list;
4. every verb that goes out has a noise and a posture, or is named as
   deliberately silent or deliberately instant.

**And whether the deed is DONE is a third question.** A row can be offered, and
file something the engine accepts, and still leave a citizen with nothing.
`check-every-deed.mjs` sits a citizen on the founded island with what each deed
asks for, presses the window's own rows, and reads the world afterwards. Its
first run found a field whose inner rows could not be walked to, stall ground
refused on nine good tiles in ten, and powder with no row to mill it. A new
deed gets a case there.

**A right press must never do the left press's work.** Thirty-one node types
had no entry in §7ei's table and no branch of their own, so they fell through
everything to the gathering fallback: right-clicking a tree swung the axe, and
pressing a FENCE sent the engine `gather` on a fence, which it refuses in
silence. A cold furnace was lit on either button and a stranger's stall was
bought from on either button.

**A menu says what it is about.** Every menu over the world is headed with the
thing's own name and carries a way to ask what it is, written in
`chooseAction` for the same reason `walk here` is written there: one list
either way, or thirty option lists drift into offering different things. What
a look says is NAMES AND LEVELS, never yields, odds or tactics, by the rule
the skill guide already follows (§6bv).

**The pack had the two buttons the wrong way round.** A left click built the
menu and the right button called the same function, so the one place a citizen
spends most of their clicks taught the opposite of §5t. `invOptions` is now the
only place an item's verbs are written down and the first option in the list is
what a left click does: the obvious single act where there is one, and a look
where there are several real uses that cannot be ranked, because a left click
must not spend a thing on a guess.

**A window may not guess a constitutional number.** The stall-raising option
counted sixteen `logs` and eight `ore` against an engine that asks for ten
`planks` and two `iron-ore`, and printed a third pair of numbers on the
button: three copies and no two agreeing, with no door to compare against. The
house's brewpot option read a variable that was never declared, so standing
beside a house and pressing it threw, every time, and a brewpot could not be
built from this window at all. `MARKET_PLANKS`, `MARKET_ORE`, `MARKET_OWNED`,
`GROVE_PLANT_LEVEL`, `GROVE_SPECIES`, `BUCKS_AT`, `SMOKE_TICKS`,
`SMOKE_WINDOW`, `GRAVABLE` and `SWEAR_COUNTRIES` are exported and served with
the rest at `/api/tables`.

**And where the water is, which no window knew.** `groundKindAt` answers null
on a water tile on purpose, because water is not a surface you walk on, so
once the ground was served (§7ec) the flat window had no way to tell a wet
tile from a dry one: its `blockedAt` knows only nodes. The engine asks for
water BESIDE you before a willow buck may be set. `isWater` is in the
geography hash, so the water is told with the ground, run-length encoded by
row, and a window may only read it.

**A deed that is not mimed is named.** `DOING_ANIM` was a list of what IS
drawn, so a verb wired this session was silent and still and nothing noticed.
`ACTION_STILL` is the other half, each group with its reason, and a verb in
neither table is a gap the check reports. Burying was filed under the posture
for stirring a pot: a two pixel lean and an empty hand, which is why it was
reported as having no animation at all. A spade is its own posture and the
drawing already existed.

**And everybody's deed is seen, not only your own.** The window remembered what
it had just sent, so a smith beside you stood still. The world writes
`player.deed` on the interval a deed lands, and the window now draws it on
whoever did it. Each deed has the tool it is done with in the hand
(`DEED_PROP`), the citizen turns to the thing it is done at (`DEED_AT`), and a
hammer comes down on the anvil once an interval. Eating, drinking, picking up
and dressing are done with the off hand, so nobody puts a sword away to eat.
A stoop folds the legs and leaves the feet where they are.

**The horn and the bell are two things.** `sound` is the horn. It was wired to
the bell, and the horn itself had no button. The horn is sounded from its own
menu where it is worn; a finished bell has no verb in the world, so pulling it
rings in your own window and sends nothing.


## 7el. A blow sounds like the weapon that struck it, and a place sounds like itself

**The window had one combat sound and it played in one place: when your own
health fell.** So your blow landing on a wolf was silent, every weapon in the
world hit with the same noise, a gambit made no sound at all, and nothing in
the world made a sound when it hit you. Ten sounds for the whole game, and
`hit` was one of them.

**The families are the SWING's families.** The arm already moves five ways --
mell, spear, chain, blade, staff -- and the voices use that same
classification, plus the ranged and burning arms that are not swung. One
table, so a weapon cannot look like a spear and sound like a mell.

**And what it is made of, over the top.** Quickmetal rings where iron clanks;
the great arms land heavier. §6x's argument for quickmetal is that it should
feel different in the hand, and one clang for all of them takes that back.

**No gambit is like a blow, and no spell is like another.** A gambit used to
be the ordinary voice wound up and rung out, over the ordinary swing taken a
little further, under one ring shared by every weapon. Anybody watching
had to know what to look for. So every gambit and every spell has three things
of its own and shares none of them:

- what the body does (`GAMBIT_POSE`, `SPELL_POSE`)
- what is seen (`GAMBIT_LOOK`, `SPELL_LOOK`)
- what is heard (`GAMBIT_VOICE`, `SPELL_VOICE`)

A gambit also closes a ring round the feet until the instant it lands, in the
weapon's own colour. An ordinary blow never does. The ordinary clang and the
ordinary shaft are held back for it, or it would be both at once.

All of it runs on one clock, seconds from when it began, and a gambit lands on
`BLOW_LANDS` with the number and the flinch. That it WAS one is told by the
state: `lastSwing` has jumped past the tick, which no ordinary swing does. Who
somebody else's spell was spoken at is read off the mark it left on them. A
test holds the tables to the engine's gambits and to the book, so a new weapon
or a new word cannot arrive without all three.

**Every creature has a voice**, and it is played only for a blow landed on
YOU: a window that sounded every creature fighting every other would be a
field of noise. A generic snarl for everything is the health-bar fault again,
a noise that carries no information played constantly.

**The dragon is the exception, and is heard by everybody near it.** It had one
roar, under a second long, and only when it hit you. Now it growls somewhere
ahead before you have seen it, growls and then roars when you come inside its
senses, draws breath before the fire, bites, puts its feet down, cries out at a
heavy blow, roars again at each quarter of its life lost, and dies slowly. It
carries 34 tiles and loses its top past twelve. A roar is not repeated within
sixteen seconds, nor for having seen you until you have been gone from it for
twenty.

**A beast that strikes first is striking somebody.** The world names who a
beast is after only once they have hit it, so the first blow or breath at
somebody walking up had no lunge, no fire and no sound. Unnamed, it is taken
to be after whoever stands nearest, which is how the world chooses.

**The country you stand in is what you hear.** The ambience was one bird by
day and one cricket by night, identical on every acre, in a window that has
named the country under your feet since §7ec-ii. Frogs are the fens, gulls
are the shore, a curlew is the moor and nothing else. Every country the
window can NAME must have a voice, or the ambience falls back to the old bird
and nobody finds out.

**The Wilds are mostly silence with one far-off howl in them.** That is the
only way a window can say a place is dangerous without putting a label on it.

**And a citizen's working day is not mute.** Counted: the window sends
seventy-seven verbs and ELEVEN of them made a sound. Drinking, cooking,
smelting, smithing, burying, planting, sawing, fletching, grinding, brewing,
wielding, dropping, picking up, banking, sailing, sealing, founding,
surveying, ringing the bell, casting a spell -- silence, all of it.

They are grouped by what the HANDS are doing, not one effect per verb:
seventy-seven bespoke noises are seventy-seven chances to sound wrong, and a
smith smelting and a smith forging are the same forge. What matters is that
sawing does not sound like banking. Sorcery is the exception, and
every word of it gets its own: it is the one thing here that is not somebody's
hands and a tool.

**It is counted, not listed.** A verb the window learns to send either has a
voice or is named as deliberately silent, and the silent list is capped so it
cannot quietly become the answer. The combat verbs are on it because they are
heard off the blow LANDING instead, which is the honest moment.

**A footstep is decided by the ground.** Boards over a span, chalk on the
downs, sand on the shore, water in a fen and a floor indoors are five
different noises, and a window that plays one of them everywhere says the
island is all one place. Walking is most of what anybody does here, because
the distances between places ARE the design.

It is played off the citizen having MOVED, not off a `walk` being sent: one
input carries a citizen across many tiles, so the input is one event and the
footfalls are many.


## 7em. A gate may be shown; a yield is the player's to find

**"I do not think it should say that it takes two minutes to go around.
Discovery, you know. Things should not be spelled out like that, it should be
discovered by the player."** The keeper at the Millbrook bar priced the detour
for you, in minutes, in the same breath as he refused you.

**The window already had half of this rule and had been keeping it since the
skill guide was written: a look says names and levels, never yields, odds or
tactics (§6bv).** What it did not have was the other half. A DURATION, a
DISTANCE and a COUNT OF HOW MANY EXIST are the same kind of telling as a
yield, and they were everywhere. The well said how many seconds before it drew
again. The eel rack and the willow buck each counted minutes at you, twice:
once when you set them and once when you asked. Four spells printed how much
they take and how long it lasts. A fire announced that it would burn for a
minute. Raising a stall quoted twenty intervals. Six looks gave away a yield
or a tally: "two to a cast", "worth a quarter more", "there are seven on the
island", "there is one, and this is it". An item's look said how far a weapon
reached, which had already been struck from the spellbook for exactly this
reason, and how much a food mends and at what rate.

**Where the line falls.**

- **A GATE may be shown.** A gate is a door somebody would otherwise rattle in
  the dark: the level a deed wants, what it costs, which tool it needs, how
  many bucks you may have out at once, what a thing is FOR. Hiding a gate does
  not make it discoverable, it makes it a silent refusal, and this window has
  been burned by silent refusals before (§7ek).
- **A YIELD may not.** How much it gives, how long it takes, how far it
  reaches, how many of it there are. All of these a player learns by doing the
  thing once.
- **An item's stats stay.** Damage, accuracy, armour, two-handedness and
  whether it goes round armour are what somebody compares two swords with, and
  that comparison is the equipment screen of every game of this kind. Reach
  went, and what a food mends went, because those are discovery.
- **Feedback after the deed is not telling beforehand**, but it must not teach
  the mechanism either: eating says you ate, and the bar says the rest.

**The world may still tell you, in the world's own voice.** Cragfoot's
signpost says the anvil is at Thornbury. That is a sign somebody put up, which
a citizen finds by walking to Cragfoot, and it is worth more than the same
sentence in a right-click menu, because finding it is the game. The look on
the anvil now says only that anybody may stand at it.

**`check-window-reach.mjs` section 8k reads the window's own prose** for the
shapes a tell takes, and names its six exceptions with a reason each, in the
manner of section 1: the login page, the vigil before a new citizen may enter
(which nobody could discover by waiting, they would only think the window had
hung), and four false positives of the idiom "on the island". A line added
next year is caught the day it is added. `NODE_LOOK` and `MOB_LOOK` are held
to carrying no number at all.

**AND THE PRINTED BOOK KEEPS THE SAME LINE.** The handbook was still giving
the barrow spells' damage and how many intervals the rot and the withering
last, a far shot ending "at the end of its nine tiles", and the gibbet dead
"fought at four tiles or not at all". Its job is untouched by this: the clock
is still one interval a second, food is still a rate rather than a burst, a
smoked eel still ends the rot and nothing still mends a withering, because
none of those can be found out by playing. What went is what a single cast or
a single shot teaches anyway. `test/prose.test.mjs` holds it, with the same
kind of named exception list.

**THE OTHER HALF OF THIS RULE IS THAT A GATE MUST ACTUALLY BE SAID.** This
founding is tool-gated: the engine refuses a gather unless the right tool is
WIELDED, and it refuses in SILENCE. The window went on saying "you swing your
axe at the tree" to a citizen holding nothing, every press, while the world
did not move. The level gate was worse: it was written out once, for
quick-rock alone, against a hand-typed 70 while the served table asks 78, so
one of thirteen gated grounds was checked and that one quoted the wrong
number. Both gates come from the pillar now (`gatherTools`, `nodeSkill`,
`NODE_GATE`), both are said before anything is filed, and the window names the
tool that is actually in the hand rather than the one the sentence assumed.
§6bd's distinction is the one that catches people out, so the refusal makes
it: carrying an axe and holding an axe are different, and the window says
which one you have.

**And §7q had never reached the window at all.** The Millbrook toll stopped
taking logs when the sawpit arrived and a deck became sawn boards. The window
still asked for `logs`, so a citizen carrying exactly what the engine wanted
was turned away and sent to the Greenwood for a thing that would not open the
bar. It had no copy of the cost to go stale, which is how it went unnoticed
for as long as it did: `TOLL_PLANKS` is served now. The engine's own margin
note beside the gate still said "why the toll is a log", three years after it
stopped being one.



## 7en. A living thing stands on ground that will hold it

**"I just saw rabbits walking on water."** The country's ambient life was put
down at a random offset from the citizen and hopped at a random offset again,
and neither asked what was underfoot. A hare on the downs was born on a beck
as readily as on the turf, and one born on good ground could hop out onto the
water a few seconds later.

A hare may not stand on water and a **frog must**, which is why this is a list
of waders rather than a ban: the fens are water, and a frog confined to dry
land would never be seen in the one country it belongs to. Neither may stand
inside a wall.

**And if there is nowhere near you that will hold it, nothing appears.** The
alternative is nudging a bad spot until it is legal, which walks every hare on
a shoreline to the same tile. A country is allowed to be empty; most wakings
nothing happens anyway, which is the whole design of this.


## 7eo. The chart shows what stops you

**"The barrow's mound was not visible on the minimap."** Measured: the mound is
**1,225 tiles, every one of them blocked, and `groundKindAt` answers null on
every one**, because a hill is not a surface. The chart was baked from
`terrainOf` alone, so it fell through to its meadow fallback and painted a
hill nobody can climb, in the middle of the heartlands, as a field.

The same was true of every cliff, of the Ridge, and of the wall round a town:
**3,049 tiles of dry land a citizen cannot cross, none of it on the chart.**

This is §7ec one layer out. The world drawing had exactly this fault until the
walls were served, and the fix there was the same: the window was not asking.
The chart goes back over the walled tiles in stone, drawn OVER the surface
rather than instead of it, because a town wall standing on flagstone is a wall
first.


### 7eo-ii. And stone on dry land only

The rule above says "dry land" and the code did not. `blockedAt` is true of
water as well, and on this island **99% of the blocked tiles are sea or lake**,
so the first cut painted the whole ocean as stone. Reported the same evening:
*"on the minimap, a lake now looks like a mountain or something."*

The check written for §7eo passed it without a murmur, because a ridge was
still a ridge. It asks about the water now, with a lake that is also blocked
ground, which is the shape the island actually has.

## 7ep. The shape of a blow, and when it lands

**"Combat animations should be more smooth, not so hacky. I know there is an
interval every second but animations still do not have to look hacky."**

Two faults wearing one face, and neither is about the tick rate.

**The swing was `sin(beat * PI)`:** a symmetric curve across the whole
interval, out and back at one speed. Nothing moves like that, and no amount of
smoothing fixes it, because the problem is the shape. A blow is three unequal
parts: it draws BACK slowly, goes THROUGH very fast, and settles over what is
left. It now begins and ends at the guard, so an exchange tick no longer opens
with the arm jumping from a quarter to nothing, and the step goes with it
INCLUDING the wind-up, which is negative: the weight shifts back before it
comes through. That is anticipation, and it is most of what makes a strike
read as a strike rather than an arm sliding forward.

**And everything else happened at the wrong time.** The damage, the creature's
flinch, the clang of the weapon and the citizen's recoil all fired the instant
the state arrived, which is **four hundred and sixty milliseconds before the
arm reaches the target**. Effect, then cause, on every hit in the game. They
are all on one constant now, `BLOW_LANDS`, which is where the arm is furthest
out: the check written for this rule measured the curve's own peak and found
the number still sixty milliseconds early.

**An exchange is two blows, not one jolt.** The engine resolves both sides on
the same tick and the window played both at once, so a fight was two figures
lurching at each other at the top of every interval and then standing still
for three quarters of a second. The answering blow lands later in the same
interval: you strike, it reels, it strikes back.

Everything timed forward has to be read with that in mind. Six places compared
`now - mark` against a window and every one of them was true, or above one,
for the whole stretch BEFORE the mark: a beast recoiled hardest before it had
been hit, and a citizen staggered first and was struck afterwards. A mark in
the future needs a floor at zero as well as a ceiling.


## 7eq. One table for the bows

*"The horn bow is identical to a normal bow when held and walking. Only in
combat does it change into the appearance it actually has."*

There were **three** drawings of a bow in this window: slung on the back, in
the fist, and in the archer's stance. Only the stance told the eight bows
apart, and it carried its own private table to do it, under a comment claiming
the carried drawing had told them apart for a long time. It never had: the
slung bow was one hardcoded brown for all eight, so the rarest arm in the
world looked like the first one anybody is given right up to the moment a
fight started.

**And two of the three drew at once.** `o.bow` is true for anything ranged, so
an archer standing still carried the slung bow AND a second, smaller one in
the fist, three pixels of rotation apart. Turning left puts the hand on the
near side of the body and sets them side by side, which is *"when I wield horn
bow and turn towards the left I am wielding two bows at the same time, one
smaller and one normal"*. An earlier note in the fight branch had photographed
an archer in both facings, found one bow every time, and recorded that the
reported fault was still out there. It was two drawings, not one drawing twice.

So: `BOW_LOOK`, one row per bow, read by every drawing of one. A bow is drawn
**once**, on the back, and the hand draws nothing. The three javelins and the
hand cannon are no longer drawn as bows: a javelin is a short shaft and a
spare, carried point-up, and a thrower walked about with a bow in his fist and
another on his back.


## 7er. The body shoots

*"When shooting with the bow the string goes backwards and the arrow goes
flying, that is good, but the citizen is standing completely still. It looks
weird."*

`striking` excludes a shot on purpose, because an archer must not swing, and
**nothing was put in its place**: the bow drew and loosed in front of a body
that never moved a muscle, which reads as a bow working by itself.

The shot is timed once and the body and the bow both read it, or the hands and
the string disagree by a frame and the arrow leaves before the fingers do. On
that one clock:

- **the feet**, which is where a stance starts. The two legs take `step` in
  opposite directions, so one steady negative value is a man stood square with
  his weight spread. The brace deepens as the string comes back and lets go on
  the loose.
- **the weight**, back onto the rear foot at full draw and forward as it is
  released. Two pixels.
- **the bow arm**, held a hair above level instead of hanging at the hip, and
  giving a little under load.
- **the draw hand**, which is the half anybody actually watches, because it is
  the half that moves. The rear arm comes across the body and the hand sits on
  the string wherever the string is.

A photograph is an instant and a stance is a motion, so `sweep.mjs --pull <ms>`
names a point in the draw: Chrome's virtual clock does not advance inside a
task but does between them, so settling a chosen number of milliseconds after
the fight state lands is exactly a chosen point in the draw. The sweep also
left `since` undefined, and the exchange flag wants an even number of ticks
since, so half the archer pictures ever taken were of a bow at rest and nobody
could tell which.

## 7ep-ii. A suspended sound is woken by any press

`wakeAudio` only ever CREATED the context, and it is called from two places:
the gate and the speaker button. A browser that has not seen a gesture starts
an AudioContext **suspended**, and nothing resumed one, so a window that came
up any way other than somebody pressing the gate was silent for the session
with no way back short of toggling the speaker twice.

Every press goes through `send`, and a press is a gesture, which is the one
moment a browser will start a suspended context. Resuming costs nothing when it
is already running and is refused harmlessly outside a gesture.

This is offered as the likely cause of *"there were no sounds at all, only the
music was playing, burying its bones did make a sound though"* and **not as a
confirmed one**: the sound path measures as working. A blow you land schedules
four things and firing them builds eight sounds, none of them at the top of the
interval, and six blows in a row leave six numbers. Burying plays from inside
the press; combat plays from the state arriving, which is the one difference
the window has, and a suspended context is the one thing that tells those apart.

## 7ep-iii. A boat says why it will not go

*"I click sail and it says in the log that I step aboard and it takes me
across. But I need a charter to enable that route. So it should say so, instead
of saying it takes me across when the game is actually rejecting me. That is a
silent failure."*

§7ek, exactly: the window announced the crossing on the way out and the pillar
threw the deed away in silence. `sail` has **eight** ways to refuse, and the
window knew none of them: no quay at the far end, armour at the Lists either
way, no charter, rooted, branded, having just swung, and an opponent who has.

The reasons are the world's own, served on `/api/tables` rather than copied,
because this is a rule that will change and a copy of it would go stale the way
every copied table in this project has. **A window that has not been told says
nothing new and still sends**: with nothing fetched, `far` and the Lists are
both null, `far === LISTS_FERRY` is TRUE, and the first cut told every quay on
the island that the boatman did not know you.

## 7ep-iv. One use means one default

*"When clicking lamprey spit it said every barb that will ever exist already
exists. But that is not true, it was rather because I did not have enough nor
did I have the skill requirement."*

Both halves were faults. The sentence was wrong: it counted the lampreys in
`world.mobs` and announced the end of the world whenever that count was zero,
which is also what an unloaded or stale state looks like, to somebody who had
just fought one. An ending that permanent may only be said when the world has
been seen to be in it.

And it was reached at all because the LOOK was first in the list and a left
press does the first thing. Dragon bones put the look first on purpose, because
burying and hafting are opposed and a mis-tap must not spend them. Spit has
exactly one use, so the default is that use, and the refusal names which of the
three things is missing.

## 7ep-v. The stamp has to move

`BUILD` sat at `b112` through four rounds of window work. Its own comment tells
somebody to hard-refresh if their screen shows an older build, and there was no
older build to show, so every report of *"I tried it and nothing happened"* was
unanswerable: neither of us could tell a fault in the window from a page the
browser had kept.

Bump it with any change a player could see. It is the only thing in the window
that can say WHICH window you are looking at.

## 7ep-vi. A shelf in the weather is a rack

*"Is it a little weird to have bookshelves outside by the boat?"*

Measured: **19 of the island's 43 shelves stand on something that is not a
floor**, four of them on the Fenmarch quay, and every one was drawn as the same
warm indoor bookcase with books on it.

§7dg settled the principle when the smokerack was drawn: joinery in warm brown
lives indoors, and a thing standing in the weather is grey, open and empty. The
same word is drawn as what it is where it is, so a yard gets the open stand
that everything in a yard is. The generator is left alone: a work yard having a
stand in it is right, and only the drawing was wrong.

## 7ep-vii. Midwinter is painted, and on the world's calendar

From the first of December to the tenth of January the island lies under
snow, snow falls over it (not indoors), and each region's theme plays its
winter version where one exists: `xmas-theme-<name>.m4a` beside
`theme-<name>.m4a`, and the ordinary theme where there is none. All eleven
themes have one.

It is a window's painting and no rule reads it. The date is the **world's**:
the founding's own anchor plus one second an interval, read in UTC. Not the
viewer's clock, so every window on the island turns white on the same
interval and nobody stands in snow beside somebody who is not.

Snow lies on what stands up as well as on the ground: on the tip of every
tier of a pointed tree and along each bough, on the top of every clump of a
round crown, in drifts along a hedge, and in one unbroken line along the top
of a wall or palisade with a cap on each corner post. Buildings are drawn
open from above, so the wall tops are the roofs' share of it.

Tracks are picked by whole name now. The picker matched a prefix, which was
harmless while each region had one theme and would have let a winter
version through in July.

The midwinter fire in Anchor's square (SPEC §64) is drawn cold, a ring of
stones round grey ash, outside midwinter, and burning inside it, bigger than
a campfire, with a green bough and a red ribbon on the stones. It lights the
night as a fire does.

A click on it gives this winter's keepsake when the world would, and walks
the citizen beside it first. When it would not, the click says which of the
world's conditions is missing: not midwinter, this
winter's is already taken, the standing it asks against the citizen's own,
or a full pack. The right-click menu offers the keepsake only when it can be
had. Which winter it is comes from the window's copy of `midwinterOf`, held
to the engine's by a test.

Looking at a keepsake says which of the world's winters it is from, read off
the citizen's own record. With two of a kind it names both. Looking at a
citizen names the keepsakes they have on, each with its winter.

The ten keepsakes each have a pack picture and are drawn on the citizen in
the slot they are worn in: the cap, the holly crown and the candle crown
over the hair, with four small flames on the last; the jumper and the cloak
in place of a plate, the cloak with no belt over it; the lantern and the
star held up on a pole in the off hand, the straw goat under the arm, the
bell on its ribbon at the hip, swinging more while walking; the boots as
striped stockings and grey felt, standing and riding.

## 7ep-viii. What lies on one tile is one bundle

Two or more piles on one tile are drawn as one thing: a tied sack where a
beast fell, a leather pack with its strap loose where a citizen did, and the
same pack for what a citizen put down themselves. No labels are written on
the grass under it. A single pile is still drawn as itself.

A left click walks the citizen onto the bundle and opens a short list over
the world, dearest first, a line for each thing with its picture, and "take
all". A line takes that one thing. The right-click menu has one line,
"search the sack" (or the pack, or your things), rather than a line for
every thing inside, with the staff's seal and unmake beside it when they
apply. The list closes when the bundle is empty or the citizen walks away.

The world is unchanged underneath. Every pile is still its own, takeable by
anyone, rotting on its own clock, and a pickup is still one pile per input,
so "take all" sends them one interval at a time and the list empties as
they come up. Another citizen's goods are asked about once, with the same
warning as before, and then taken with the deliberate yes the engine asks
for. A thing lifted off the ground is not announced as if it had been made.

## 7ep-ix. What a stranger's first hour found (v8)

- **A keeper is headed with their trade.** The right-click heading over a
  keeper reads "Aldric Edgewright, the fletcher", not the name alone, so a
  stranger looking for a stall in a town fifty tiles wide can find it without
  talking to every face in it.
- **The crossing button does not move between its two presses.** At the
  fountain the board keeps the room the warning will take from the first
  press, so arming the crossing does not slide the button out from under the
  pointer.
- **A world that was replaced says so.** When no node serves the world this
  browser remembers and nothing continues it, but a node answers with a
  different world, the door says the old world is gone and offers "enter the
  new world". It never moves anybody without that press.
- **The midwinter fire is half again a campfire's size**, ringed in a berried
  garland with a red bow at the front, so it reads as itself under its own
  glow.
- **Saving a copy explains the given name** when the name asked for at the
  door has not been earned yet.
- **An eel buck is offered only beside water.**

## 7ep-x. What a stranger's first evening found (v8)

- **A line in the feed is written when the thing has happened.** A purchase is
  said when the coin has left; a meal says once, at the end, what it mended;
  a deed that finds the interval full waits for the next one (up to four)
  rather than being thrown away with an apology.
- **A deed is offered where it can be done.** Raw fish and flour have "cook",
  "bake" or "salt" in the pack only beside a fire, a hearth, a burning
  watchfire or the salt pans. Everywhere else the look says where to take
  them. Every one of those fires cooks a whole catch from one press.
- **One press takes the right tool up and sets it to work**, out of the pack,
  for every kind of ground. With no such tool carried, the window says which
  is wanted. The rockfall goes the same way as any seam.
- **A look says what a thing is for**: what is made of it, and at what kind of
  place. It does not say how far off that place is. People will tell you that.
- **Fletching is one line that opens a page** of the shapes this wood, this
  level and this pack will really make.
- **A thing that repeats is asked for once**: "turn all into gold", "fletch all
  into arrows". Moving, or anything else pressed, ends it.
- **A bow with the beast already beside you is swung, not drawn**, and the
  window says so the first time in a visit. A loosed arrow is seen to fly.
- **The status line says what is being done** in words, not in the engine's.
- **The anvil's list closes** on Escape and when its reader walks away.
- **What is said is parchment**, `#f6ead0`, over the head and in the box alike.
  It was yellow over the head and the world's own colour in the box.
- **A blade is held by its grip, point outward**, and a rod in the hand is a
  fishing rod: bent, with a line and a float.
- **The boat lies in the water.** Five tiles by two, all ten of them water and
  none with a run of fish on it, as near the plank as can be had and alongside a
  pier where there is one. She is drawn on a layer of her own, so she may lie
  some way from the plank. Where no such berth is in sight of the plank, only
  the plank is drawn. Fish in the open sea are drawn as a darker patch with no
  bank, and a pier tile with a run of fish on it is drawn as the gap it is,
  since nobody can step there.
- **The map draws the Ridge**, unbroken. Its passes are not marked: finding
  them is the traveller's.
- **Times are reckoned at the interval's real length**, one second. Walks were
  told two fifths short.
- **Closing time is said to the citizen it belongs to**, in the feed and the
  banner: ten minutes out, when it comes, and at any press after it, with how
  long until the time starts to come back. When it comes they are also told what
  is waiting for them: the next thing their best trade opens, and how near a
  name is. Other citizens' closing times are
  not shown. The world refuses a spent citizen in silence, so the window must
  not.
- **Coming back within a few seconds is not a first waking.**
- **The fountain's own button saves the copy it speaks of.** It read "Save a
  copy of yourself before you cross" and could not be pressed.
- **A citizen who has saved their copy is not told to save it.** They are told
  what a fresh one is for.
- **A deed left out of a menu for a reason of place has its reason in the
  look.** Turning a thing to gold wants a bank within reach, or the Wilds; a
  town's wall reaches further than its bank does.
- **Head, body and leg armour is worn; a weapon or a shield is wielded.**
- **A survey flag stands on the little map**, and pulling one up is said.
- **Coming to a town or a named place for the first time is said, once**, for
  each citizen in each world: "You come to Thornbury." A town also says which
  stalls keep there, and whether it holds the island's anvil or its furnace.
  There is so little of each that walking past one unknowing is a real loss.
- **A death is said as a death**: the waking comes first, and neither the hurt
  it undid nor the border it crossed is announced beside it.
- **The feed ends at its last line**, however tall the panel is made, and the
  line a newcomer needs first is the last one said to them.
- **A citizen who has not earned a name speaks under the one their key gives**,
  the same one their panel and their nameplate use. The node signs such a line
  with six characters of the key, and a newcomer's first hello read as that.
- **A crop is drawn at the stage the engine has it at.** The window's own count
  ripened it late.
- **Beasts and wares are named with spaces** in the feed and the menus alike.
- **Snow lies in smooth drifts** and not in squares.
- **A refused unmaking says it was the place**, when it was the place, and one
  lost to another deed in the same interval is asked for again before the
  citizen is told anything.
- **"Put these on the string" is offered when there are two kinds to choose
  between**, and not to a citizen with one.
- **No line sends a citizen for a tool the world does not have.** Logs and bones
  are worked with the hands; two of the looks spoke of a knife.
- **The talk is never pushed off the screen by a table.** The pack's box gives
  up its empty board to a trade or an open vault first.
- **A coin box is picked up whole when pressed**, so typing 5 makes five.
- **A finished trade is told from both sides**: what was given and what came.
  A gift is a trade like any other.
- **Only a master is offered an apprentice.**
- **A follow that ends by itself is said.** The world ends it when the leader is
  out of sight; the one following is told whom they lost.
- **Speech over a head is broken into short lines, edged in ink and kept inside
  the glass**, and a longer line stays up longer. On a phone one long line began
  and ended off the screen.
- **A bite taken too soon after the last is answered.** The world refuses it in
  silence, and the window had said it was eaten.
- **Being asked to trade is said in the talk and heard**, not only drawn.
- **A finger hovers over nothing.** The name of the last thing touched is taken
  down when the finger is lifted.
- **A counter seals the goods or the whole pack**, whichever is asked. The only
  offer had been everything, bow and staff with the logs, and what is discharged
  at the far end is gone.

A HAND THAT IS FULL IS EMPTIED AND THEN FILLED, whatever the feet are doing.
Taking up a bow with a shield raised is two deeds, and the second waited for a
citizen standing idle: press the bow, walk to the butts, and they were shot at
with a hatchet. The second goes as soon as the hand is free.

A PRESS ON THE GROUND STOPS A FIGHT THAT HAD NOT BEGUN. Press a butt and then,
within the same interval, the ground: nobody was at work when the ground was
pressed, so nothing was stopped, and the walk waited behind a fight with a
thing that never falls. The walk is the later word and wins. The other way
round, a blow or an axe in reach ends the walk it interrupts, which used to be
taken up again when the goblin fell.

A LEG THAT COUNTS IS SAID, in the log and with a sound, as well as in the bar.

THE NAME UNDER THE PACK GOES WITH THE THING. A finger has no hover to leave,
so the last thing touched stayed named there after it was eaten or put down.

THE WALK IS ASKED FOR UNTIL IT IS GIVEN. The stop that frees the feet can be
lost: an interval takes one deed from a citizen, and the blow pressed before it
may be the one. So while a walk waits behind work the stop goes again every
second interval. In Nought the window queues one deed an interval as well: two
signed for the same one are a forked pair and both were being dropped, so a
butt pressed and then the ground did neither.

THE FIRST LINE SAYS WHO IS NEAREST. "Talk to them", it said, on an empty square:
the drover stood two tiles past the edge of the picture. It names the nearest
keeper now, and the way.

A HAULER STANDING BESIDE THE COUNTER IS COUNTED. A leg is counted on a deed, and
a citizen who had walked there and stopped had none to give. The window files
the smallest one for them. The goods are taken off in one press, "discharge
everything", and it is offered only where the road ends: offered at every
counter it was refused at all of them but the last.

THE CARD AT THE FOUNTAIN READS THE CLOCK. Once the wait is served it says "You
can cross now" and no longer counts five minutes that have passed.

A NEWCOMER WEARS THE FACE THEY WERE BORN WITH. The gate stopped asking for a
face and the window went on sending number nought, so two strangers who met at
the fountain were the same person twice. The face comes from the citizen's own
key until they choose another at the looking glass. The coats were eight near
blacks; they are dyes now: russet, madder, moss, plum, woad, weld, undyed wool
and slate.

ANY ERRAND ENDS A FOLLOW. A follower who pressed a stall, a beast or the little
map was dragged back by the one in front and told something was in the way. The
first step of any errand lets go and says so, and while a citizen follows, the
status line says who they are walking behind.

A PICKUP IS SAID WHEN IT IS IN THE PACK. Two citizens reaching for one sack
both read "You pick up the bones", and one of them had none. The loser is told
that somebody else had it first. A pile under somebody's feet is on their menu,
at the top, above trading with them. On a shared tile your own citizen is drawn
on top, so nobody loses themselves behind a stranger.

A TRADE WITH NOTHING ON EITHER SIDE CANNOT BE SETTLED, and a settled one says
how many of each thing changed hands.

THE NODE SAYS HOW MANY PEOPLE THERE ARE. A patch carries only the zones around
a citizen, so a window that counted its own copy was counting its neighbours.
The door, the strip over the practice world and the first line in Tallyholm
all read the node's `souls` message now, and fall back to the count of what
is held only when a node does not send it.

A PRESS ON A WALL IS A DIRECTION. A left press on a wall, a stake or ground
nobody can stand on walks to the open tile nearest it, as a press on the
little map does. The sentence about the wall is for a citizen already there.

A KEEPER IS NOT CALLED HE OR SHE. The world does not say, and the figure drawn
at the stall may be either, so a keeper's line is written without the word.

TALK CARRIES TWO TILES, SO A PRESS ON A KEEPER WALKS TO WITHIN TWO TILES. It
does not ask for a tile beside them: a keeper behind a stall may have none.

## 7ep-xi. The interval is one second, and it should not look it

THE WORLD MOVES ONCE A SECOND AND THE WINDOW DRAWS THE WAY BETWEEN. A citizen
who is walking on does not stop at each tile: the pace is carried from one
interval into the next, pushes off at the start of a walk and settles at the
end. Every thing that asks where a citizen is standing asks the same function,
so the camera, the talk over a head and the press of a mouse agree.

SOMEBODY ELSE'S ROAD IS NOT KNOWN, ONLY THE STRETCH THEY ARE ON. The world shows
a straight run and nothing of the next, so at every corner a stranger braked and
set off again. One who has been walking is taken to be walking still.

NOTHING CHANGES SHAPE ON ONE FRAME. A turn takes a seventh of a second, an arm
or a stoop goes from the last deed to this one, a felled tree goes over and
leaves its stump, one that has grown back comes up, and a thing put down drops
the last few inches. All of it is drawing and none of it delays a deed.

A PERSON TURNING KEEPS THEIR WIDTH. The turn was once drawn by narrowing the
whole figure to an edge and opening it the other way, and everybody looked cut
out of paper. `face` runs from 1 to -1 through the turn instead: the eye, the
arms, the cape and whatever is in the hands travel round a body that stays as
wide as it was. So a part's place is worked out from `face` and never picked by
asking which side of nought it is on. A beast is long and drawn side on, so it
does shorten as it comes round, though never to an edge.

WHAT IS HELD GOES WITH THE HAND. The arms swung as a citizen walked and the
sword and the shield hung still beside them. Both take the arm's own angle now.
A thing on the belt does not, and a pole is carried upright.

A MISS IS SAID WHOEVER MISSED. Only a beast's was, so a citizen whose arm went
through a goblin was told nothing. An arm that was spent on something whose
health did not fall is a miss, and a meal, which spends the arm too, is not.

THE VIEW OPENS WIDE, about eighteen tiles across. Somebody who has chosen
another keeps what they chose.

A BLOW IS ONE EVENT. The arm, the number, the flinch, the bar and the fall are
all timed to the moment the weapon lands. That includes the last one: the
engine clears the action in the interval the beast dies, so the window swings
the blow that ended the fight from the state before it. A beast stays on its
feet until then, and what it leaves lies there after it goes down.

NOTHING DIES IN ONE PIECE. A citizen goes down with their knees, their neck and
their arms each at its own time: struck onto the knees and then the face, or
thrown onto the back. Who it was and when decide which, so everybody watching
sees the same. The weapon leaves the hand and lands by itself, and the body lies
still before it goes. Each beast goes down the way its kind would: four legs
fold, the fore ones first; a goblin goes over backwards; a skeleton comes apart;
what was only robes empties; a spirit comes undone. `FALL_OF` in the window says
which. A beast's own drawing does not have to know how to die, save for two:
the dragon, which comes down fore end first and lays its neck along the ground
last, and the fen adder, which throws itself about and then lies turned over.

A BEAST SWINGS WHEN IT SWINGS. Its weapon is held at a guard through a fight
and moves once for each `lastSwing`, landed or missed, arriving at the moment
its blow does. Nothing with an arm waves it on the clock.

A PLAYER IS NEVER SHOWN THE MACHINERY. No line in the log, at the door or on
the ground names a node, an address, an interval's number, a hash or the
rules' own wording for a refusal. A dropped connection is said once: that it
is lost, to please wait, and when it is back. What a mender needs goes to the
console, or on screen with `?debug`; the address and the build are in the
tooltip of the dot in the top bar, which is still where another is chosen.

A HEALTH BAR is an inked pill with a gold edge, and what was just lost drains
away pale behind it. Every bar is drawn by one function. A name is set above
its bar and never under it, and no creature carries a name of its own besides.

A NUMBER IS CREAM WHEN YOU GAVE IT AND MADDER WHEN YOU TOOK IT, over the stroke
of the cut. A blow that takes more than was left still says what it was.

THE PRACTICE WORLD IS RUN BESIDE THE PAGE, NOT ON IT. Nought is worked out in
this browser rather than by a node, and working out an interval on the page's
own thread stopped the drawing and the music once a second while it was done.

## 7ep-xii. One drawing of each thing

THE PACK SHOWS THE THING THE HAND HOLDS. An arm or a tool is drawn once, and
that drawing is in the fist, in the blow, in the stroke at a tree or a rock, in
the pack and in the printed book. What differs is where it is put and how
large. A new arm needs a line in the pack's table and no second picture.

EVERYTHING IN THE PACK HAS THE SAME INK EDGE, whether it can be held or not. A
glow has none.

IRON IS ONE GREY, as the bar, as the tool, as the blade and as the plate. The
rust belongs to the ore.

MASTERY IS WORN AS A MANTLE: a short cloth over the shoulders in the colour of
the craft, pinned at one side, longer behind than before. It is the citizen's
standing and not a thing in the pack, so it lies over whatever they wear. A
shield, or whatever else the off arm carries, lies over the mantle.

A CITIZEN HAS TWO HANDS. An arm that is raised to cast is holding the staff it
casts with, and an arm that is wanted for work has put its weapon on its back,
unless the weapon is the tool of that work.

THE INTERFACE IS DRAWN LIKE THE THINGS IN IT. A board is flat and dark with one
line of ink round it and turned corners; one that floats over the world (the
door, a menu, the map, a banner) has a gold edge as well. No grain, no bevel.
What a thing lies in is lighter than the board (`--cell`), or the ink edge of
the thing is lost against it. The bar of health in the panel is the bar over a
head, drawn large. The door carries the tally and the name in the letter the
book and the front page use.

THE CITIZEN IN THE WORN TAB ONLY STANDS. They breathe, and do nothing else, while
the one in the world walks, works or fights: it is a picture of what is worn.

## A hood says whose it was

A wayfarer's hood and a fall stone are ids holding a key and a tick, not words.
Wherever the window names a thing it goes through `say1`, which says "hood of
bramble": the pack, the ground, a menu, a message. No id is ever shown.

A hood is drawn on whoever is WEARING it, which may be somebody who bought it.
One who earned a hood and sold it is bareheaded. Neither is a helm.

## One hand drew all of it

Everything that stands in the world has one dark line of ink round the whole of
it, a flat colour, one lit face and one shaded one. `edgeOf` lays the line for
the props, so a drawing there says only its shapes and must not add an outline of
its own. Paint thinner than six tenths gets no ink: mist, glow, shade and water
have no edge.

What stands has a shadow at its foot. What lies flat (`LIES_FLAT`) has none.

What a stall sells is on its board, and its awning is in the colour of the trade,
so the seven can be told apart from across a square.

A crown thins as one thing (`thinned`) when a citizen walks behind it.

Ground nobody can climb is drawn the same way: one mass with one line round it,
a face where it drops to the south, snow on it in winter, and no grass.

## The sandbox

`/play?sandbox` opens the practice world with everything in it for the asking:
all gear, every weapon with its gambit, every spell, any level, any calling, any
beast, a companion, any place, any hour. It is for trying the world out, and it
opens for a citizen as well as for somebody who is not one yet.

It is Nought, so it runs on the reader's own machine and nothing in it is saved.
It sends nothing to Tallyholm and nothing it gives can be carried there. Every
hand in it (`sandDo`) refuses unless the page is in Nought and was opened by that
address. No page links to it.

The sandbox sets the scene and the engine does the rest. Pressing a gambit or a
spell puts it in hand with what it needs and something to use it on; the blow is
the player's own press, on the same button it will be in the world.

An incursion is asked for by the body it comes in. It is sized to the player's own
prowess and comes for them, as one does in the world.

What it lists is read off the tables the window already plays by. Do not keep a
list for it by hand.

The companion can be set walking to and fro, or running off and stopping for
breath, so a weapon or a spell can be tried on somebody moving. They press a
step every interval, as a citizen walking away does, which is why being struck
does not turn them. Stood in the Wilds, and stood up again if they fall.

A duel is a fight to a finish with the companion, at a weapon, a level, a
distance and a style of fighting asked for. They begin when the player does.
They sign one deed an interval, chosen from what the engine will have, so they
can do nothing a citizen could not. Whoever falls is stood up again with what
they had, and the page keeps the count.

A deed done in Nought is heard and shown when it is pressed, as in the world.

## One fight, told once

Whether an arm swung is the world's to say: `lastSwing` is the tick, and
nothing was eaten or mended on it. The arm, the number, the flinch, the noise
and the arrow all go by that, and all of them are timed from when the interval
BEGAN and not from when its state arrived. A state later than its own blow
shows it at once.

- **Every swing is heard.** A blow that lands sounds like the weapon, one that
  finds nothing sounds like the air it went through, and the blow that kills is
  a blow.
- **You face whom you fight,** beast or citizen, and step or aim up and down as
  well as sideways.
- **An arrow leaves early enough to arrive with its number.**
- **A chain and a flail are thrown.** Each link takes the direction the hand
  had a moment ago (`LASH`), so it trails, comes over, cracks out straight on
  `BLOW_LANDS` and falls to the ground.
- **A gambit pressed in a fight is held** until the arm can spend it. The
  window sends it for the interval the next swing would land in, and it goes in
  that swing's place. An older world refuses that one, so the window then holds
  back a swing and sends it again.
- **A gambit is an attack.** With one set, `attack` opens with it and the fight
  goes on after, so there is one row in the menu and not two. One set while
  somebody is already at you is thrown at them.
- **Whoever hits you does not choose your fight.** The world has a citizen
  answer the one who struck them. An attack, a gambit or a spell the citizen
  pressed on somebody else is carried out all the same.
- **An attack walks into reach and no nearer.** The walk is planned to the nearest
  tile the blow can be struck from, so a bow stops at the end of its range and a
  sword beside its target. It is planned again when they move, and the blow is
  sent for the interval the feet arrive in. A gambit and a spell walk the same
  way. Fire arrows fall short of plain ones, and the walk knows it. One who steps
  off as the blow is sent is gone after, not forgotten.
- **A spell is held until it lands.** It walks into reach, is sent again if the
  world did not take it, and the fight it broke off is taken up again after.
- **The gambit is on the way from the pack to the fight.** Its button stands on
  the picture beside the pack's first row, and on a phone just above the panel.
  The space bar presses it too. It shows as soon as a swap is pressed and may be
  set then: it waits for the weapon to arrive. In a fight it goes at whoever you
  are fighting, so nobody has to be pressed again.
- **A left press on a citizen in the Wilds or the Lists is an attack,** as it is on
  a beast. It opened the list there unless a gambit was set, so the same press did
  two things. The right button, or a held finger, has the list. Two who are both
  hauling on a road outside the Wilds may strike each other as well, and there the
  left press still opens the list.
- **The gambit button is gold when one is set and at no other time.** It says
  `Gambit`, or `Gambit ready`, and no more. What the gambit does comes up when
  the pointer rests on it. On your own citizen the weapon's edge is lit in the
  same gold for as long as it is set, and nobody else is shown it.
- **A hand cannon that bursts is seen and heard to,** by everybody near, and its
  owner is told. Nothing says beforehand when it will.
- **A press that is refused says why over the citizen's head,** because a line
  said twice in the feed is one line. A meal given back shows as it comes.
- **A level is seen and heard by everybody near.** A ring is drawn once round
  whoever gained it and the mark of the skill comes up over their head. The
  banner is the citizen's own.
- **The skill guide is a list of things, not of sentences.** What a level opens is
  sorted by what is done with it, with its picture and its level. A new line in
  the engine's table needs a word in `GUIDE_WORD`, and a test says so.
- **Words over the world are written after the light.** Names, speech, damage and
  what was gained go on a canvas of their own, so night and glow do not soften
  them. In a cave they stay in the picture, and a name in the dark stays dark.

## A citizen's own stall

- **The list opens at the stall,** on either button. A left press from away walks
  there first. The heading says whose it is, what is on it and what it asks.
- **What was agreed is what is sent.** A purchase carries the stall and the price in
  the list. If either has changed by the time the citizen arrives, nothing is
  bought and they are told.
- **The first thing ever bought from another citizen is asked about,** because it
  ends an unaided record, as taking somebody's goods off the ground is.
- **The price is typed.** Goods go up a slot an interval until there are no more.
- **Pulling down a stall with goods on it is asked about.** The goods do not come
  back.
- **The price is drawn on a card on the stall,** and only while something is for sale.
- **The owner is told what sold, and that a stall has fallen,** when they next look.
  The world does not say, so the window keeps what it last saw in the browser and
  compares. On another device it starts from nothing.

## Somebody the world has put away

- **They are fetched before anything else.** The window asks its node, files the
  restore and says so at the gate. The button waits until they are back.
- **The window never sends `spawn` for them.** Born twice, the first one could never
  be fetched. If the node has no answer, a newcomer may still walk the practice
  world, and only the crossing waits.

## Looking at things

- **Everything has a sentence of its own.** Every landmark, every standing thing and
  every item. Nothing answers with a line that something else uses too.
- **It says what a thing is and what it is for,** and never how much, how long or how
  likely.

## The map

- **It opens over the view, not in another page.** The country's name under the
  little map opens it, and so does `map` in the top bar once you are in the world.
  Escape puts it away, and so does a press beside it or on its cross.
- **The talk stays in sight.** It covers the view and nothing else.
- **The land only.** The countries by name, the water and what cannot be climbed.
  No town, no road, no seam and no creature: what was built is painted as the
  country it stands in. The towns and the roads are for finding.
- **You, and where you are walking to.** Nobody else is on it.

## The work is drawn, not the word sent

Salting a fish goes to the world as `cook`, and an eel is hung and taken down as
`brew` and `collect`. What is drawn and heard goes by what the citizen is
standing at (`DEED_OF`), for the one playing and for everybody else alike. A
deed that goes out and comes back once (`ONCE`) starts again every time it is
done; one that is carried on with does not.

Somebody else's deed is seen and heard in every interval it is done, quieter
with distance.

A rockfall is broken with a pick, like any rock. A muck heap is dug with the
spade if one is in the hand and with bare hands if not. Eels are felt for in the
water. What a hand has picked up is drawn in the hand.

At a grove plot, an eel buck and a smoke rack the left button does the first
thing on the list, walking there first, and at an ossuary it turns the book. The
right button lists. Whoever builds a watchfire, a brewpot, an eel buck or a
stall of their own where they stand is walked off it, as the world does for a
fire.

The Drowning Span is a tile of the same decking as the other bridges and runs on
over both banks, with a rail along each side. While it is being laid the boards
go down from the west bank as far as the planks have gone. Whoever laid the first
plank is standing in the water, and until the bridge is finished the only way out
is back to the west bank, so every walk from there goes that way first.

## A walk does not stop to change hands

There is one deed to an interval, and the feet need one at every bend. So the
next leg of a walk is asked for while the last is still being walked, and a
change of gear made on the way goes in an interval the feet have no use for,
after at most three. In a fight it goes at once.

The figure is drawn in the new gear from the press on, and the slot it left goes
dim until the pack comes back changed. That is the picture alone. Every rule the
window asks goes by what is truly worn.

## The rich spot is shown and not announced

While a tree, rock or water is rich (section 6cy) flowers stand round it, gold
dust lifts off it, and a look says so. No line in the feed, no mark on a map and
no word of where. Somebody who has seen it may say so.

## The clock is one plate under the little map

What is left of the day, in words and to the nearest five minutes. The deep tide
has a line under it while it is up and in the hour before, and is not mentioned
otherwise: nothing waits for it, so it is news only when somebody could still
walk to it. The last ten minutes are written in orange. A day that is spent says
when it starts to come back. `Alt+C` puts the plate away, and hides the display
only: the notice at closing time comes either way.

It was a dial of two rings in the corner, and the constitution's section on
closing time still describes one. What a window draws is this file's business.

## A room is drawn whole

A floor goes up to its walls, and a doorway keeps a post on either side of it
when it stands beside a corner. A wall that steps gets a post at each turn. A
house wall and the town's palisade behind it are two walls and are drawn apart,
and so are two houses back to back.

The world does not name the boards in a mill, because a mill finds its seat
after the ground is named. The window knows one by its walls' ids
(`millhouse-`) and lays the floor itself. A mill is a room like any other.

## Paving is laid and not painted

Cobble, flag, a market square and a causey are drawn stone by stone, and a floor
board by board, on rows that belong to the world and not to the tile. Paving
ends at a kerb against grass. Dirt ends in a wave, because nobody set it. A
street of laid stone is swept in winter, so its stones show through the snow.

## Anchor has the one stone wall

Every town's outer work is a palisade to the rules and is drawn as stakes.
Anchor's, and its keep, are drawn as dressed stone with a walk along the top and
a tower at each turn, at each gate and along a long run. It is a picture and no
stronger than any other. Its flower beds stand all year and lie bare in winter.

## A dew pond is one pool

A dew pond is a well to the rules. The window knows one by its id (`dewpond-`)
and draws a pool, and calls it a pond wherever it is named.

## A bank and a store hang a board out

A shield on an iron arm, on the wall beside the door and never in the doorway:
blue with a coin for a bank, green with a barrel for a store. It stirs a little.
The south wall is asked first, since that is the face a citizen sees.

## The ferry is a ship, and lies where there is water

The ferry node is the plank. The ship is drawn in the nearest water that has
room for her, tied to the plank or to a pier. She is a picture: nobody walks on
her and she does not leave when somebody sails.
