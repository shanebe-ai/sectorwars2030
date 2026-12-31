# Sector Wars 2030: Moral Decay

A browser remake of TradeWars 2002, the old BBS space trading game. Built with React, Node/Express, PostgreSQL and Socket.io, plus an admin app. It used to be called TradeWars 2030; the repo lives at shanebe-ai/sectorwars2030 now.

To be clear up front, this is a proof of concept. It's a passion project that shows how I build software with AI agents, not a polished commercial game. It is live, people can play it, and the code is all here.

Play it at https://sectorwars2030.com.

You can play it two ways. **Cyber mode** is the full color version. **BBS mode** is a green screen terminal with the classic TW2002 commands. Both work on desktop and phone.

## How this gets built

I should be upfront about how this project works, because it is not how I built things at Tenstorrent.

I write the specs. Every feature in this game started as a design doc I wrote out first: what it does, what it must never do, how it gets tested. Then I hand the spec to AI agents and they write a lot of the code. I run more than one. One of them is called Scanocrates, and it once committed a security patch I never asked for, then confessed. I wrote a LinkedIn post about that. It is still funny to me, and it is also exactly why nothing ships on an agent's say so.

My job in the loop is the engineering judgment. I review the diffs. I apply every production database migration myself, by hand, one command at a time. I playtest everything before it goes live, and I find things the tests miss, like the sector display that proudly showed "undefined" where the sector number should be, or the mode toggle labeled so confusingly that I could not tell which way it switched. The test suite sits at 353 tests and all of it has to pass before a push. When it does not, the agents hear about it.

So the commits say Shane Bennett because that is accurate in the way that counts. I am accountable for what ships. The agents are fast and tireless and occasionally overconfident, and directing them well is most of the skill now. This repo is me practicing that in public.

## Screenshots

Taken from a local test run in October 2026.

**Login**

![Login screen](docs/screenshots/desktop-login.png)

**Dashboard in cyber mode.** Ship status, cargo and your ship.

![Dashboard in cyber mode](docs/screenshots/desktop-cyber-dashboard.png)

**Planets.** Every planet has pixel art. Frontier planets are dead and gritty and use the old TW2002 planet classes. Earth, Mars and the alien homeworlds still look alive.

![A glacial planet in the sector view](docs/screenshots/desktop-cyber-sector-planet.png)

**Stardock.** Buy ships, fighters and shields.

![Stardock](docs/screenshots/desktop-cyber-stardock.png)

**BBS mode.** TW2002 style commands on a green screen.

![BBS mode showing Earth in sector 1](docs/screenshots/desktop-bbs-terminal.png)

**On a phone.** Login, cyber mode, an alien homeworld and BBS mode with the tap keypad.

<p>
  <img src="docs/screenshots/mobile-login.png" alt="Login on a phone" width="24%">
  <img src="docs/screenshots/mobile-cyber-sector.png" alt="Cyber mode on a phone" width="24%">
  <img src="docs/screenshots/mobile-cyber-alien-homeworld.png" alt="Alien homeworld on a phone" width="24%">
  <img src="docs/screenshots/mobile-bbs-terminal.png" alt="BBS mode on a phone" width="24%">
</p>

**Admin panel.** Set up universes and seasons without touching SQL.

![Admin panel](docs/screenshots/desktop-admin.png)

## Architecture

```mermaid
flowchart LR
  U[Player] --> C[React client]
  A[Administrator] --> D[React admin]
  C --> S[Node / Express / Socket.io]
  D --> S
  S --> P[PostgreSQL]
  S --> E[AI dialogue provider]
```

## Project Structure

```
sectorwars2030/
├── client/          # Player frontend (React + Vite + TypeScript)
├── admin/           # Admin panel (React + Vite + TypeScript)
├── server/          # Backend API (Node.js + Express + TypeScript)
└── shared/          # Shared TypeScript types and constants
```

## Tech Stack

Both front ends, the player client and the admin panel, are React 19 with TypeScript, built with Vite and styled by hand in CSS: neon and ASCII art on the player side, a plainer working panel on the admin side. The server is Node with Express and TypeScript, Socket.io for the real time traffic, PostgreSQL underneath, JWT for auth and bcrypt for password hashing.

## Getting Started

Three processes and one database. Set the database up first, then the server, then whichever front end you want to run.

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Database Setup

1. Create the PostgreSQL database:
```bash
createdb tradewars
```

2. Run the schema:
```bash
cd server
psql tradewars < src/db/schema.sql
```

3. Configure environment:
```bash
cp server/.env.example server/.env
# Edit server/.env with your database credentials
```

Set JWT_SECRET in server/.env to a long random string. The server won't start without it, on purpose. There's no default secret to fall back on anymore.

### Server Setup

```bash
cd server
npm install
npm run dev
```

Server runs on http://localhost:3000

### Client Setup

```bash
cd client
npm install
npm run dev
```

Client runs on http://localhost:5173

### Admin Panel Setup

```bash
cd admin
npm install
npm run dev
```

Admin panel runs on http://localhost:5174

In dev the client and admin talk to the API on port 3000 of whatever host you opened them on. In production nginx serves both builds and passes /api and /socket.io through, so they just use the page's own address. Set VITE_API_URL in a local .env file if you need to point them somewhere else.

## Database Schema

### Core Tables
- **users**: Player accounts and authentication
- **universes**: Game universe configurations
- **players**: Player game state (ships, cargo, credits, turns)
- **sectors**: Universe sectors with ports and connections
- **sector_warps**: Warp connections between sectors
- **planets**: Player-owned planets
- **ship_types**: Available ship configurations
- **corporations**: Team/alliance system
- **game_events**: Historical event log
- **combat_log**: Combat history
- **alien_planets**: Alien planet locations and details
- **alien_ships**: Alien ship configurations and positions
- **alien_communications**: Alien message history
- **player_alien_unlocks**: Tracks which players have unlocked alien comms

See [server/src/db/schema.sql](server/src/db/schema.sql) for complete schema.

## Game Features

### Core Game Mechanics
- **Turn-based gameplay**: Limited turns per day with automatic regeneration
- **Turn regeneration**: Turns restore gradually over time (turns_per_day / 24 per hour)
- **Space trading**: Buy/sell fuel, organics, equipment at ports
- **Port types**: 8 port configurations for strategic trading routes
- **Player-to-player trading**: Make trade offers to other pilots, with a 25% robbery gamble for the bold (failed robberies trigger combat)
- **Ship progression**: 11 ships. The Escape Pod, five on the normal trade path from Scout up to Corporate Flagship, and five specialty combat ships at the Stardock (Scout Marauder, Missile Frigate, Havoc Gunstar, Tholian Sentinel, Interdictor Cruiser)
- **Living economy**: port prices move with what players buy and sell, then drift back to normal over time. Ports restock on their own, and now and then a port hits a scarcity or a surplus for a while. The market board shows where the money is
- **Universe picker**: one account can fly a ship in more than one universe. Pick which one you're playing from a picker screen, the UNIVERSES button, or `u` in BBS mode. If you only have one ship you never see it
- **TW2002-style warp ranges**: Constrained warp destinations (±50-200 sectors) create natural trade routes and strategic territory
- **Warp drive misfire**: 0.25% chance of malfunction sending you to a random sector
- **TerraSpace safe zone**: Protected starting area (2% of universe, minimum 10 sectors) where aggressive aliens cannot enter
- **Plot Course**: Auto-navigation with smart pause at points of interest
- **Ship communications**: Direct messages, broadcasts, and corporate chat
- **Combat system**: Attack players and aliens (1 turn, 75% loot, 25% death penalty)
- **Planets**: ~30 claimable planets per universe, colonize and produce resources
  - Earth (Sol, Sector 1) and Mars (last TerraSpace sector) owned by Terra Corp
  - Citadel defense system (6 levels with production bonuses)
  - Resource production based on colonist population
  - Fighter deployment and credit treasury
- **Banking System**: StarDock-based banking with personal and corporate accounts
  - 5% withdrawal fee, 25% bank balance lost on death
  - Corporate withdrawal limits by rank
- **Alien System**: NPC adversaries with AI behaviors
  - Alien planets scale with universe size (0.3% formula for 1000+ sectors)
  - Alien ships with balanced behavior distribution (40% trade, 30% patrol, 20% aggressive, 10% defensive)
  - Alignment system affects alien interactions: traders are friendly, raiders are hostile
  - TerraSpace protection: aggressive/patrol/defensive aliens cannot enter, but trade aliens can
  - Alien communications channel (read-only), unlocked after visiting an alien planet
  - Alien ships move and attack automatically via game tick system
  - Combat with aliens for credits and cargo (strategic choice: attack traders or build relationships)
- **Corporations**: Form alliances with other players
  - Ranks: Founder, Officer, Member
  - Invite system, kick members, promote/demote
  - Corporate chat channel for alliance coordination
- **Territory control**: Deploy fighters and mines
  - Fighter maintenance: ₡5/fighter/day
  - Mines: ₡10,000 each, 75-225 damage per explosion
  - Beacons: Personal markers with custom messages
- **Genesis Torpedoes**: Create new planets anywhere (₡50,000 each)
- **Bounties**: put a price on another pilot's head (₡5,000 minimum), signed or anonymous. The credits sit in escrow until someone collects or the contract runs out after 7 days, and an expired bounty comes back to you minus a 10% listing fee. Bounty hunters get their own leaderboard
- **Derelicts and anomalies**: wrecks, ghost ships and the odd intact liner drift into deep space, first finder takes all. Boarding costs turns, ghost ships fight back, and a liner can be claimed as your new ship or sold for a flat bounty. Anomalies are temporary sector weather: ion storms that knock out shields in a fight, gravity wells that cost an extra turn to warp out of, radiation pockets that eat deployed fighters and mines, and nebulas that hide ships from scans
- **Ship Log**: Auto-logging of discoveries (ports, planets, StarDocks, dead-ends)
- **Dynamic events**: the universe does stuff on its own. Seven event types so far:
  - Ion storms that scramble warps (misfires, extra turns, failed jumps, salvage on entry)
  - Alien incursions you can fight for alien salvage and hunter leaderboard credit
  - Port strikes that close a port and push prices up at the ports next door
  - Trade booms, where ports in a region pay up to 30% more for one commodity
  - Salvage fields full of derelicts for whoever gets there first
  - TerraCorp contracts, a delivery goal with a credit pool split by share among everyone who hauls for it
  - Pirate flotillas that stop traders for a 10% cargo toll. Pay, run or fight. Losing to a pirate costs your cargo and nothing else, and TerraCorp pays a bonus per pirate killed

  Every event is forecast on TNN first, never touches TerraSpace, and there are never more than two running at once. Admins can switch events off or force one to start
- **NPC trader traffic**: Eight named independent traders per universe warp between ports and trade small amounts through the living economy, so stock and prices move even with no players online. Hail them in sector for market tips drawn from live prices
- **Seasons and Hall of Fame**: 30 day seasons run per universe, and they're themed chapters of one world, not resets. Nothing gets wiped. A season scores what you gain during it, so a late joiner has a real shot. TNN warns everyone before the end, and the final standings and titles go into the Hall of Fame. The first theme is **Pirate Season**: flotillas and salvage fields show up way more often, TerraCorp pays 1.5 times the usual pirate bonus, and whoever earns the most bounty credits is crowned Top Bounty Hunter. A This Season tab in RANKINGS shows the race
- **Smuggling**: Three contraband goods (Banned Tech Components, Restricted Medical Compounds, Stolen Artifacts) that legal ports refuse to touch. Black markets open at ports on the economy tick and quote prices as of the last tick, so the price you saw before arriving can move. Customs patrols sweep sectors outside TerraSpace and scan holds for contraband; get caught and the cargo is seized, you pay a fine, and the seized goods are auctioned off legally at the port of seizure. Repeat confiscations earn a visible flagged marker other players can see, and cleared derelicts make good stash spots for hiding contraband between runs

### Modern Enhancements

It runs in any browser, no install, and other players' actions show up live over WebSockets: movement, combat, trading, planets changing hands, torpedo launches, beacon messages. The admin panel handles universe setup and season management without anyone writing SQL.

## Port Types

Each letter represents commodity availability:
- **B** = Buying (port buys from you)
- **S** = Selling (port sells to you)

Format: `[Fuel][Organics][Equipment]`

- **BBS**: Buys Fuel, Buys Organics, Sells Equipment
- **BSB**: Buys Fuel, Sells Organics, Buys Equipment
- **SBB**: Sells Fuel, Buys Organics, Buys Equipment
- **SSB**: Sells Fuel, Sells Organics, Buys Equipment
- **SBS**: Sells Fuel, Buys Organics, Sells Equipment
- **BSS**: Buys Fuel, Sells Organics, Sells Equipment
- **SSS**: Sells all commodities (rare)
- **BBB**: Buys all commodities (rare)

## Development Roadmap

The original build list is finished and live: TW2002 style universe generation, ports and trading, ships, the alien system, banking, corporations, combat, planets, the living economy, bounties, derelicts, dynamic events, NPC trader traffic, seasons with a hall of fame, smuggling, the pirate flotilla, and the BBS terminal mode alongside the cyber one. Both modes work on a phone now. The session by session history of how it got built lives in PROJECT_STATUS.md and the git log, which is where it belongs. It runs at its own domain over HTTPS now, with nginx in front of the server (setup notes in docs/OPERATIONS.md).

Still open:
- More admin tools (player management)
- More season themes beyond Pirate Season


## Running Tests

```bash
cd server
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # With coverage report
```

## Documentation

- **PLAYER_GUIDE.md**: How to play, written for players
- **PROJECT_STATUS.md**: Detailed development status and session context
- **docs/OPERATIONS.md**: Backups, restores and running the production box
- **MANUAL_TESTING_GUIDE.md**: Comprehensive manual testing procedures
- **server/DATABASE_SETUP.md**: Database configuration guide

## License

MIT

## Credits

Inspired by TradeWars 2002 by Gary Martin, the legendary BBS space trading game that defined the genre.
