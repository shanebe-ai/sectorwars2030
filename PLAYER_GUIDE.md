# Sector Wars 2030: Moral Decay Player Guide

This is a quick guide to how the game works. If you played TradeWars 2002 on a BBS back in the day, most of this will feel familiar. If not, read it once and go fly.

![The Stardock](docs/screenshots/desktop-cyber-stardock.png)

## The setting

It's 2030. TerraCorp runs the banks, the stations and pretty much everything inside TerraSpace. You're an independent trader with a beat up Scout and a bit of cash. The money is out past TerraSpace, where there are pirates, other players and aliens that came back after everyone figured they were gone.

## Two ways to play

Use the button in the top corner to switch modes. You can switch any time.

* **Cyber mode** is the full color interface. Every ship, planet and the Stardock has pixel art.
* **BBS mode** is the old school green screen terminal with TW2002 style commands. On a phone you get a tap keypad so you don't have to type.

BBS commands:

| Key | What it does |
|---|---|
| `d` | Show the current sector |
| a number, or `m <n>` | Warp to that sector |
| `i` | Ship and pilot info |
| `p` | Port info |
| `l` | Planet scan for this sector |
| `b` | Bounty board |
| `k` | Market board |
| `season` | This season's standings and title race |
| `pay`, `fight`, `flee` | Answer a pirate hail |
| `u` | Switch universe, if you fly in more than one |
| `?` | Help |
| `q` | Quit to login |

![BBS mode showing Earth](docs/screenshots/desktop-bbs-terminal.png)

## Your first flight

### TerraSpace

You start in sector 1, Sol. TerraSpace is the safe zone around it and its size scales with the universe. Aggressive aliens can't get in and there's no combat. In TerraSpace you'll find:

* **Sol (sector 1):** Earth. TerraCorp owns it and you can't claim it.
* **Mars:** the TerraCorp colony at the edge of TerraSpace.
* **Stardock:** buy ships, gear and use the bank.
* **Exit sectors:** the way out to the frontier.

Trade aliens sometimes pass through and they're friendly. The real money is outside.

### Turns

Everything costs turns. Moving, trading and attacking each cost one. You get more every day. Don't burn them wandering into dead ends.

### Warping

Sectors connect to a few nearby sectors through warps. You can't jump straight across the map, so getting somewhere far takes a bunch of hops. Some sectors end up as chokepoints and trade hubs because of that.

The Scout's warp drive is cheap and sometimes misfires and drops you in a random sector. That's on purpose.

## Trading

### Ports

Ports buy and sell three commodities:

* **Fuel ore** (orange)
* **Organics** (green)
* **Equipment** (blue)

Every port has a three letter code in the order fuel, organics, equipment. **B** means the port buys it from you, **S** means it sells it to you.

So an **SBB** port sells fuel and a **BSS** port buys fuel. Load up at the first one, sell at the second, repeat. **SSS** and **BBB** ports are rare. If you find one, write it down in your Ship's Log.

Your first run: find an SBB port, fill your holds with fuel, take it to a BSS port and sell it. Do that until you can afford a better ship than the Scout.

### Prices move

The economy is alive. Hammer the same port with the same cargo and the price drops on you. Leave it alone and it drifts back. Ports restock over time, and every so often one runs short of something (scarcity, prices up) or gets flooded with it (surplus, prices down) for a while. The market board (`k` in BBS mode) shows what's going on, so check it before a long haul.

### Colonists

Some ports sell colonists. They aren't cargo for selling, they're workers for your planets. A planet needs thousands to be worth much, so it's smart to start buying early.

## Combat

Outside TerraSpace anyone can attack you. Combat is fast. Your fighters hit their shields. If their shields drop, they lose. If yours drop, you lose.

When you lose:

* Your ship, cargo and fighters are gone
* You lose a chunk of your credits, bank included
* You come back in a 5 hold Escape Pod

The winner takes most of the loser's wealth.

Some tips:

* Don't start a fight you can't win
* Always buy shields, they protect your fighters
* If you're hauling something valuable, avoid sectors with other ships
* The Corporate Flagship is really hard to kill

### Defending sectors

**Fighters** can be left in a sector to guard it. Anyone coming in has to fight them or back off. They cost daily upkeep and if you can't pay, they get destroyed.

**Mines** blow up when someone outside your corp warps in. Your corp mates are safe.

**Beacons** show a message to every ship that enters the sector. Something like "This sector belongs to NovaCorp, turn around." People can shoot them down but it costs them fighters.

### Bounties

Somebody keeps blowing you up? Put a bounty on them. The minimum is ₡5,000 and you can sign it or stay anonymous. Your credits go into escrow right away and whoever kills the target collects. If nobody does in 7 days you get your money back, minus a 10% listing fee. The bounty board (`b` in BBS mode) shows every open contract and where the target was last seen, and hunters get their own leaderboard.

## Planets

![A desolate glacial planet](docs/screenshots/desktop-cyber-sector-planet.png)

### Planet classes

Frontier planets use the classic TW2002 classes and none of them are nice places to live:

| Class | Type |
|---|---|
| M | Earth type, long since ruined |
| K | Desert wasteland |
| O | Toxic ocean |
| L | Mountainous |
| C | Glacial |
| H | Volcanic |
| U | Gas giant |

Earth, the TerraCorp colony on Mars and the alien homeworlds are the only places that still look alive.

### Claiming one

Unclaimed planets aren't on any map, you find them by exploring. When you hit a sector with one, you can claim it for free. It's yours until somebody takes it.

### Building it up

1. **Bring colonists.** Buy them at ports and drop them off.
2. **Pick production.** Fuel, organics, equipment, or balanced (a bit of everything, safe but slower).
3. **Build a citadel.** It defends the planet and higher levels also boost production.
4. **Collect.** Come back, pull out what the planet made and sell it.

A good planet with lots of colonists can make more than you'd make trading by hand.

### Genesis torpedoes

Can't find a planet? Buy a Genesis torpedo at the Stardock and fire it in an empty sector to make one. Everyone sees it on TNN, so think about where you put it. A remote sector is harder for pirates to find, and a spot between good ports makes a nice trade hub.

## Banking

The bank is at the Stardock.

* **Personal vault:** just yours.
* **Corporate vault:** shared with your corp.
* Deposits are free, withdrawals have a small fee, and transfers to other players are free.

You still lose some of your bank balance when you die, but a lot less than carrying it all in your ship.

In a corp, founders have full access to the vault, officers can take out limited amounts and members can deposit but barely withdraw.

## Aliens

There are ten alien races: Xenthi, Vorlak, Krynn, Sslith, Zendarr, Thorax, Quell, Nebari, Vedran and Pyrians. Each one has its own ships and homeworlds.

<img src="docs/screenshots/mobile-cyber-alien-homeworld.png" alt="An alien homeworld on a phone" width="320">

Most alien ships are traders or guards and won't bother you unless you start something. Some are raiders and attack on sight. You can attack the peaceful ones for loot, but that's your call.

The first time you visit a sector with an alien planet, you unlock **Alien Comms**. You can't talk to them, but you can listen in to track their ships, learn patrol routes and avoid ambushes.

## Events

The universe does things on its own now. Every event is announced on TNN at least 30 minutes before it starts, so you always get time to react.

Rules that never change:

* Nothing happens in TerraSpace (sectors 1 to 10)
* At most two events run at the same time
* Events never destroy your ship or touch your credits. They cost you turns and time. The one thing that can cost you cargo is losing to pirates.

### Ion storms

A storm sits over a group of sectors for a few hours. Warps in or through it can:

* **Misfire:** you land next door instead
* **Turbulence:** the jump works but costs an extra turn
* **Fail:** you lose the turn and don't move

Storm sectors also turn up salvage, so flying the edge with empty holds can pay off.

### Alien incursions

An alien force takes over a sector. While it's there, ports in that sector trade at bad rates for you. You can fight it with your fighters and shields. If you win you get alien salvage (equipment, organics and credits) and it counts on the Hunter Leaderboard. If you lose you just retreat, your ship is fine. Leave an incursion alone too long and it spreads to the next sector.

### Port strikes

Sometimes a port's workers walk out. While it's on strike:

* The port is closed and its prices freeze
* Nearby ports pay more for what the struck port normally sells
* When the strike ends the port restocks and its prices dip for a bit

The Stardock never goes on strike.

### Trade booms

Buyers in one region go nuts for one commodity, and ports there pay up to 30% more for it until the rush cools off. TNN tells you what and where ahead of time, so fill your holds and go.

### Salvage fields

A debris field settles over a few sectors and there are derelicts drifting in it. First finder takes all. When the field breaks up, whatever nobody grabbed is gone.

### TerraCorp contracts

TerraCorp needs a pile of one commodity delivered to one port. Every unit anyone sells there counts toward the goal, and the credit pool gets split by how much each pilot delivered. Miss the goal and it still pays out, just at half rate. Good one for corps.

### Pirate flotillas

A pirate flotilla moves into a group of sectors. Toll pirates hail you and want 10% of your cargo for safe passage. You can:

* **Pay:** you get their terms, peace for good or for a while. Pirates aren't always honest though, so don't count on it.
* **Run:** decent odds, not guaranteed.
* **Fight:** normal combat. Win and TerraCorp pays you a bonus for the kill.

Some pirates are raiders and attack on sight. Their sectors get a red flag on TNN and on the map. Losing to a pirate costs your cargo and nothing else. Your ship, credits and bank are safe.

## Anomalies

Smaller than events, these are temporary weather in a single sector:

* **Ion storm:** shields don't work in the sector, so any fight there is fighters only. Not the same thing as the big ion storm event
* **Gravity well:** warping out costs 2 turns instead of 1. There's always a way out.
* **Radiation pocket:** slowly eats any fighters and mines left in the sector
* **Nebula:** hides ships and beacons from scans

## Derelicts

Abandoned ships turn up in deep space. TNN passes on the rumor and the first one to find it takes it. Boarding costs 3 turns.

* **Wrecks:** easy pickings, some cargo and credits
* **Ghost ships:** better loot, but their defenses fight back
* **Intact liners:** rare. Claim it and swap into it as your new ship, or sell it for a flat ₡200,000 if your hull is already better

## NPC traders

There are named NPC traders flying around too, like Mara Voss in the *Rustbucket Gospel*, Old Man Ferreira in *Patience* and Mother Okonkwo in *Full Belly*. They trade between ports on their own, so prices keep moving even when nobody is online.

Hail them when you're in the same sector. They'll give you a market tip based on real prices, like which port is paying high for something right now. You can't attack or rob them.

## Smuggling

Some cargo is too hot for legal ports.

There are three contraband goods: **Banned Tech Components**, **Restricted Medical Compounds** and **Stolen Artifacts**. Normal ports refuse them outright. The only place to buy or sell them is a black market, and carrying them is entirely your choice.

### Black markets

Every now and then a black market opens at a port outside TerraSpace. The wire names the port, and the market stays open for a few hours before it shuts down again. Prices are set on the economy tick, so the quote you saw on the wire is the price as of the last tick. It can move before you arrive. Plan around that: check the quote, fly fast, and don't be shocked if the margin shrank on the way.

Like legal cargo, contraband is cheap near where it comes from and pays best far away. If the port itself is on strike, its black market pays a premium.

### Customs patrols

Customs patrols sweep the frontier. They never enter TerraSpace (sectors 1 to 10), so the run in and out of the safe zone is clean, but out past it a patrol in your sector can scan your holds.

Your scan risk rides on how much of your hold is contraband and what you're flying. A hold full of hot cargo in a big hauler is easy to read. Small, fast ships are harder. An ion storm overhead or an incursion nearby keeps patrols busy and lowers your odds of being scanned, if you're feeling brave.

### Getting caught

If a scan finds contraband:

* The contraband is seized, all of it
* You pay a fine of half what the cargo was worth, capped at the credits you're carrying
* Your legal cargo, fighters, shields and ship are untouched. Getting caught never costs you your ship

Seized cargo doesn't vanish. Customs auctions it off at the port where it was seized, and anyone docked there can buy it legally at the listed price until the lot sells out or the auction ends. One pilot's bust is another pilot's bargain.

### Getting flagged

One bust is a bad day. Get caught a second time and you are **flagged** for 48 hours. Other pilots can see the marker next to your name in sector lists, scans and the bounty board, and patrols read you more easily while it lasts. You get a notice from the Port Authority when it happens, so it never comes as a surprise. It expires on its own, and clean runs clear your name faster.

### Derelict stashes

Boarded a derelict and cleared it out? You can stash contraband on it, up to 25 units. Stashed goods don't show up on patrol scans, which makes a derelict a handy drop point between a cheap market and a rich one. Two catches: the stash dies when the derelict does, and anyone who finds it can loot it. Pick your wrecks well.

## Corporations

You start in your own one person corp. You can leave it and join someone else's, or start a new one and invite people.

What you get:

* A private corp chat
* A shared bank
* Your mines don't hit your corp mates
* Safety in numbers

Ranks are founder, officer and member. Rank decides who can invite, kick, promote and use the vault.

## Tools

* **Plot Course:** finds the shortest route and flies it for you. It stops at ports and planets along the way so you don't miss them.
* **Ship's Log:** automatically records ports, Stardocks, planets and dead ends. You can add your own notes and filter by type.
* **Sector scan:** costs one turn and shows what's in an adjoining sector (ships, defenses, ports, planets, mines) without going there.
* **Player search:** find other players by name or corp, see where they were last seen and message them from anywhere.

## Ships

You start in a **Scout**. The normal path up is:

1. Scout to **Trader**: way more cargo room
2. Trader to **Freighter**: big holds
3. Freighter to **Merchant Cruiser**: good mix of cargo and combat
4. Merchant Cruiser to **Corporate Flagship**: the top ship

The Stardock also sells five specialty combat ships: the Scout Marauder, Missile Frigate, Havoc Gunstar, Tholian Sentinel and Interdictor Cruiser. They fight better and haul worse.

When you buy a new ship your old one is traded in, which knocks a good amount off the price. Your fighters, shields and cargo move over, up to what the new ship can hold.

Rough game plan: trade to get out of the Scout, grab a planet and get it producing, then work toward a Cruiser or Flagship, more planets and a corp.

## Stardock gear

Besides ships, the Stardock sells fighters, shields, mines, beacons and Genesis torpedoes.

## Staying alive

What gets you killed:

1. Warp misfires dropping you somewhere bad
2. Other players
3. Aggressive aliens (watch Alien Comms)
4. Fighters guarding a sector. You get a warning, so back off if you need to.
5. Mines. If you see MINES DETECTED, leave.
6. Getting cocky. Even a Flagship can go down to a group.

What keeps you alive: TerraSpace, your Ship's Log, the bank, a corp, Plot Course and Alien Comms.

Some manners: don't camp Sol hunting new players, let people go if they pay up, and think twice before mining a sector someone has claimed.

## Flying in more than one universe

You can have a ship in more than one universe on the same account. When you do, you pick which one to play from a picker screen when you log in, and you can switch any time with the UNIVERSES button (or `u` in BBS mode). Only got one ship? You won't see any of this.

## Seasons

Each universe runs 30 day seasons. A season is a chapter, not a reset. Nothing gets wiped, not your ship, cargo, credits or planets. What counts is how much you gain during the season, so you don't need to have been here since day one to win. TNN warns everyone before a season ends, and the final standings and titles go into the Hall of Fame. Check the This Season tab in RANKINGS, or type `season` in BBS mode.

Some seasons have a theme. **Pirate Season** means flotillas and salvage fields show up a lot more, TerraCorp pays 1.5 times the usual bonus for every pirate you kill, and whoever earns the most bounty credits gets crowned **Top Bounty Hunter**. TerraSpace still stays safe and TNN still warns you first.

## Is there an end?

No. There's no win condition. Some people go for money, some for fights, some map the whole universe, and some build big corps. Seasons and the Hall of Fame keep track of who did best.

Have fun out there.
