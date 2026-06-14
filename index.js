var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// ../../shared/monopoly-core/src/index.ts
var squares = [
  { name: "GO", type: "go", houses: 0, mortgaged: false },
  { name: "Mediterranean Avenue", type: "property", price: 60, rent: [2, 10, 30, 90, 160, 250], group: "brown", houseCost: 50, houses: 0, mortgaged: false },
  { name: "Community Chest", type: "community-chest", houses: 0, mortgaged: false },
  { name: "Baltic Avenue", type: "property", price: 60, rent: [4, 20, 60, 180, 320, 450], group: "brown", houseCost: 50, houses: 0, mortgaged: false },
  { name: "Income Tax", type: "tax", houses: 0, mortgaged: false },
  { name: "Reading Railroad", type: "railroad", price: 200, rent: [25, 50, 100, 200], group: "railroad", houses: 0, mortgaged: false },
  { name: "Oriental Avenue", type: "property", price: 100, rent: [6, 30, 90, 270, 400, 550], group: "light-blue", houseCost: 50, houses: 0, mortgaged: false },
  { name: "Chance", type: "chance", houses: 0, mortgaged: false },
  { name: "Vermont Avenue", type: "property", price: 100, rent: [6, 30, 90, 270, 400, 550], group: "light-blue", houseCost: 50, houses: 0, mortgaged: false },
  { name: "Connecticut Avenue", type: "property", price: 120, rent: [8, 40, 100, 300, 450, 600], group: "light-blue", houseCost: 50, houses: 0, mortgaged: false },
  { name: "Just Visiting", type: "jail", houses: 0, mortgaged: false },
  { name: "St. Charles Place", type: "property", price: 140, rent: [10, 50, 150, 450, 625, 750], group: "pink", houseCost: 100, houses: 0, mortgaged: false },
  { name: "Electric Company", type: "utility", price: 150, group: "utility", houses: 0, mortgaged: false },
  { name: "States Avenue", type: "property", price: 140, rent: [10, 50, 150, 450, 625, 750], group: "pink", houseCost: 100, houses: 0, mortgaged: false },
  { name: "Virginia Avenue", type: "property", price: 160, rent: [12, 60, 180, 500, 700, 900], group: "pink", houseCost: 100, houses: 0, mortgaged: false },
  { name: "Pennsylvania Railroad", type: "railroad", price: 200, rent: [25, 50, 100, 200], group: "railroad", houses: 0, mortgaged: false },
  { name: "St. James Place", type: "property", price: 180, rent: [14, 70, 200, 550, 750, 950], group: "orange", houseCost: 100, houses: 0, mortgaged: false },
  { name: "Community Chest", type: "community-chest", houses: 0, mortgaged: false },
  { name: "Tennessee Avenue", type: "property", price: 180, rent: [14, 70, 200, 550, 750, 950], group: "orange", houseCost: 100, houses: 0, mortgaged: false },
  { name: "New York Avenue", type: "property", price: 200, rent: [16, 80, 220, 600, 800, 1e3], group: "orange", houseCost: 100, houses: 0, mortgaged: false },
  { name: "Free Parking", type: "free-parking", houses: 0, mortgaged: false },
  { name: "Kentucky Avenue", type: "property", price: 220, rent: [18, 90, 250, 700, 875, 1050], group: "red", houseCost: 150, houses: 0, mortgaged: false },
  { name: "Chance", type: "chance", houses: 0, mortgaged: false },
  { name: "Indiana Avenue", type: "property", price: 220, rent: [18, 90, 250, 700, 875, 1050], group: "red", houseCost: 150, houses: 0, mortgaged: false },
  { name: "Illinois Avenue", type: "property", price: 240, rent: [20, 100, 300, 750, 925, 1100], group: "red", houseCost: 150, houses: 0, mortgaged: false },
  { name: "B. & O. Railroad", type: "railroad", price: 200, rent: [25, 50, 100, 200], group: "railroad", houses: 0, mortgaged: false },
  { name: "Atlantic Avenue", type: "property", price: 260, rent: [22, 110, 330, 800, 975, 1150], group: "yellow", houseCost: 150, houses: 0, mortgaged: false },
  { name: "Ventnor Avenue", type: "property", price: 260, rent: [22, 110, 330, 800, 975, 1150], group: "yellow", houseCost: 150, houses: 0, mortgaged: false },
  { name: "Water Works", type: "utility", price: 150, group: "utility", houses: 0, mortgaged: false },
  { name: "Marvin Gardens", type: "property", price: 280, rent: [24, 120, 360, 850, 1025, 1200], group: "yellow", houseCost: 150, houses: 0, mortgaged: false },
  { name: "Go To Jail", type: "go-to-jail", houses: 0, mortgaged: false },
  { name: "Pacific Avenue", type: "property", price: 300, rent: [26, 130, 390, 900, 1100, 1275], group: "green", houseCost: 200, houses: 0, mortgaged: false },
  { name: "North Carolina Avenue", type: "property", price: 300, rent: [26, 130, 390, 900, 1100, 1275], group: "green", houseCost: 200, houses: 0, mortgaged: false },
  { name: "Community Chest", type: "community-chest", houses: 0, mortgaged: false },
  { name: "Pennsylvania Avenue", type: "property", price: 320, rent: [28, 150, 450, 1e3, 1200, 1400], group: "green", houseCost: 200, houses: 0, mortgaged: false },
  { name: "Short Line", type: "railroad", price: 200, rent: [25, 50, 100, 200], group: "railroad", houses: 0, mortgaged: false },
  { name: "Chance", type: "chance", houses: 0, mortgaged: false },
  { name: "Park Place", type: "property", price: 350, rent: [35, 175, 500, 1100, 1300, 1500], group: "dark-blue", houseCost: 200, houses: 0, mortgaged: false },
  { name: "Luxury Tax", type: "tax", houses: 0, mortgaged: false },
  { name: "Boardwalk", type: "property", price: 400, rent: [50, 200, 600, 1400, 1700, 2e3], group: "dark-blue", houseCost: 200, houses: 0, mortgaged: false }
];
var communityChestCards = [
  { text: "Get out of Jail, Free.", action: "get-out-of-jail-free" },
  { text: "You have won second prize in a beauty contest. Collect $10.", action: "collect", value: 10 },
  { text: "From sale of stock, you get $50.", action: "collect", value: 50 },
  { text: "Life insurance matures. Collect $100.", action: "collect", value: 100 },
  { text: "Income tax refund. Collect $20.", action: "collect", value: 20 },
  { text: "Holiday fund matures. Receive $100.", action: "collect", value: 100 },
  { text: "You inherit $100.", action: "collect", value: 100 },
  { text: "Receive $25 consultancy fee.", action: "collect", value: 25 },
  { text: "Pay hospital fees of $100.", action: "pay", value: 100 },
  { text: "Bank error in your favor. Collect $200.", action: "collect", value: 200 },
  { text: "Pay school fees of $50.", action: "pay", value: 50 },
  { text: "Doctor's fee. Pay $50.", action: "pay", value: 50 },
  { text: "It is your birthday. Collect $10 from every player.", action: "collect-from-all", value: 10 },
  { text: 'Advance to "GO" (Collect $200).', action: "advance", value: 0 },
  { text: "You are assessed for street repairs. $40 per house. $115 per hotel.", action: "street-repairs", value: { house: 40, hotel: 115 } },
  { text: 'Go to Jail. Go directly to Jail. Do not pass "GO". Do not collect $200.', action: "go-to-jail" }
];
var chanceCards = [
  { text: "GET OUT OF JAIL FREE.", action: "get-out-of-jail-free" },
  { text: "Make General Repairs on All Your Property. For each house pay $25. For each hotel $100.", action: "street-repairs", value: { house: 25, hotel: 100 } },
  { text: "Speeding fine $15.", action: "pay", value: 15 },
  { text: "You have been elected chairman of the board. Pay each player $50.", action: "pay-all", value: 50 },
  { text: "Go back three spaces.", action: "move-back", value: 3 },
  { text: "ADVANCE TO THE NEAREST UTILITY.", action: "advance-to-nearest", value: "utility" },
  { text: "Bank pays you dividend of $50.", action: "collect", value: 50 },
  { text: "ADVANCE TO THE NEAREST RAILROAD.", action: "advance-to-nearest", value: "railroad" },
  { text: "Pay poor tax of $15.", action: "pay", value: 15 },
  { text: "Take a trip to Reading Rail Road.", action: "advance", value: 5 },
  { text: "ADVANCE to Boardwalk.", action: "advance", value: 39 },
  { text: "ADVANCE to Illinois Avenue.", action: "advance", value: 24 },
  { text: "Your building loan matures. Collect $150.", action: "collect", value: 150 },
  { text: "ADVANCE TO THE NEAREST RAILROAD.", action: "advance-to-nearest", value: "railroad" },
  { text: "ADVANCE to St. Charles Place.", action: "advance", value: 11 },
  { text: "Go to Jail. Go Directly to Jail.", action: "go-to-jail" }
];

// src/index.ts
function json(data, init) {
  return new Response(JSON.stringify(data), { headers: { "content-type": "application/json" }, ...init });
}
__name(json, "json");
function badRequest(msg = "Bad request") {
  return new Response(msg, { status: 400 });
}
__name(badRequest, "badRequest");
function notFound(msg = "Not found") {
  return new Response(msg, { status: 404 });
}
__name(notFound, "notFound");
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
__name(shuffle, "shuffle");
var index_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/health") return json({ status: "ok", service: "game-sockets" });
    const match = url.pathname.match(/^\/api\/game\/([A-Za-z0-9_-]+)\/websocket$/);
    if (!match) return notFound();
    const roomId = match[1];
    const id = env.GAME_ROOM.idFromName(roomId);
    const stub = env.GAME_ROOM.get(id);
    return stub.fetch(request);
  }
};
var GameRoom = class {
  static {
    __name(this, "GameRoom");
  }
  state;
  env;
  sockets = /* @__PURE__ */ new Set();
  game;
  suppressRentOnce;
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }
  async alarm() {
    await this.checkAuctionDeadline();
    await this.saveSnapshot();
  }
  async fetch(request) {
    if (request.headers.get("Upgrade") !== "websocket") return badRequest("Expected websocket");
    const { 0: client, 1: server } = new WebSocketPair();
    await this.ensureGame(new URL(request.url).pathname);
    this.wireSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }
  wireSocket(ws) {
    ws.accept();
    this.sockets.add(ws);
    this.broadcast({ type: "GAME_STATE_UPDATE", payload: this.withPresence(this.game) });
    ws.addEventListener("message", async (evt) => {
      let msg;
      try {
        msg = JSON.parse(evt.data);
      } catch {
        return;
      }
      const tag = msg?.action || msg?.type;
      const actorId = ws.__pid;
      try {
        switch (tag) {
          case "join":
            await this.addPlayer(ws, msg.payload?.name, msg.payload?.color, msg.payload?.user, msg.payload?.email);
            break;
          case "rollDice":
            if (this.isTurn(actorId)) await this.rollDice(actorId);
            break;
          case "buyProperty":
            if (this.isTurn(actorId)) await this.buyProperty(actorId);
            break;
          case "endTurn":
            if (this.isTurn(actorId) && this.game.turnState === "ended") await this.nextTurn();
            break;
          case "giveMoney":
            await this.giveMoney(actorId, msg.payload?.toPlayerId, msg.payload?.amount);
            break;
          case "transferProperty":
            await this.transferProperty(actorId, msg.payload?.squareId, msg.payload?.toPlayerId);
            break;
          case "addNPC":
            await this.addNpc(msg.payload?.count || 1, msg.payload?.modelId);
            break;
          case "addLocalPlayers":
            await this.addLocalPlayers(msg.payload?.count || 0);
            break;
          case "chat":
            await this.receiveChat(actorId, String(msg.payload?.text || ""));
            return;
          case "buildHouse":
            if (this.isTurn(actorId)) await this.buildHouse(actorId, msg.payload?.squareId);
            break;
          case "sellHouse":
            if (this.isTurn(actorId)) await this.sellHouse(actorId, msg.payload?.squareId);
            break;
          case "mortgage":
            if (this.isTurn(actorId)) await this.mortgage(actorId, msg.payload?.squareId);
            break;
          case "unmortgage":
            if (this.isTurn(actorId)) await this.unmortgage(actorId, msg.payload?.squareId);
            break;
          case "proposeTrade":
            await this.proposeTrade(actorId, msg.payload);
            break;
          case "acceptTrade":
            await this.acceptTrade(actorId);
            break;
          case "rejectTrade":
            await this.rejectTrade(actorId);
            break;
          case "startAuction":
            await this.startAuction(msg.payload?.squareId);
            break;
          case "placeBid":
            await this.placeBid(actorId, msg.payload?.amount);
            break;
          case "declineToBuyProperty":
            if (this.isTurn(actorId)) await this.declineToBuyProperty(actorId);
            break;
          default:
            break;
        }
      } finally {
        await this.updateAndBroadcast();
      }
    });
    const close = /* @__PURE__ */ __name(() => {
      this.sockets.delete(ws);
    }, "close");
    ws.addEventListener("close", close);
    ws.addEventListener("error", close);
  }
  withPresence(state) {
    const connections = this.sockets.size;
    let players = 0;
    for (const s of this.sockets) if (s.__pid !== void 0) players++;
    const spectators = Math.max(0, connections - players);
    return { ...state, _presence: { players, spectators, connections } };
  }
  async updateAndBroadcast() {
    if (!this.game) return;
    await this.state.storage.put("gameState", this.game);
    this.broadcast({ type: "GAME_STATE_UPDATE", payload: this.withPresence(this.game) });
  }
  broadcast(msg) {
    const s = JSON.stringify(msg);
    for (const ws of [...this.sockets]) {
      try {
        if (ws.readyState === WebSocket.OPEN) ws.send(s);
      } catch {
        this.sockets.delete(ws);
      }
    }
  }
  async ensureGame(pathname) {
    const loaded = await this.state.storage.get("gameState");
    if (loaded) {
      this.game = loaded;
      return;
    }
    const squares2 = squares.map((s, i) => ({ ...s, id: i }));
    const chanceDeck = Array.from({ length: chanceCards.length }, (_, i) => i);
    shuffle(chanceDeck);
    const communityChestDeck = Array.from({ length: communityChestCards.length }, (_, i) => i);
    shuffle(communityChestDeck);
    this.game = {
      gameId: pathname,
      players: [],
      squares: squares2,
      chanceDeck,
      communityChestDeck,
      currentPlayerId: 0,
      dice: [0, 0],
      doublesCount: 0,
      turn: 0,
      turnState: "rolling",
      log: ["Game created! Waiting for players..."],
      chat: []
    };
    await this.state.storage.put("gameState", this.game);
  }
  isTurn(actorId) {
    return this.game && actorId !== void 0 && this.game.currentPlayerId === actorId;
  }
  async addPlayer(ws, name, color, user, email) {
    if (!this.game) return;
    const id = this.game.players.length;
    const p = { id, name: name || `Player ${id + 1}`, color: color || pickColor(id), money: 1500, position: 0, inJail: false, jailTurns: 0, communityChestJailCard: false, chanceJailCard: false, isHuman: true, bankrupt: false };
    this.game.players.push(p);
    if (this.game.players.length === 1) this.game.currentPlayerId = p.id;
    try {
      ws.__pid = p.id;
    } catch {
    }
    this.send(ws, { type: "WELCOME", payload: { id: p.id } });
    this.game.log.push(`${p.name} has joined the game.`);
  }
  send(ws, msg) {
    try {
      ws.send(JSON.stringify(msg));
    } catch {
    }
  }
  async receiveChat(actorId, text) {
    if (!this.game) return;
    const t = String(text || "").trim();
    if (!t) return;
    const player = this.game.players.find((p) => p.id === actorId);
    const payload = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, playerId: player?.id ?? null, name: player?.name ?? "Guest", text: t.slice(0, 500), ts: Date.now() };
    this.game.chat.push(payload);
    if (this.game.chat.length > 200) this.game.chat = this.game.chat.slice(-200);
    await this.state.storage.put("gameState", this.game);
    this.broadcast({ type: "CHAT_MESSAGE", payload });
  }
  // --- Core game mechanics (ported to mirror Monopoly DO semantics) ---
  async rollDice(playerId) {
    if (!this.game || this.game.turnState !== "rolling" && this.game.turnState !== void 0) return;
    const player = this.game.players.find((p) => p.id === playerId);
    if (!player) return;
    this.game.turnState = "acting";
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    this.game.dice = [d1, d2];
    this.game.log.push(`${player.name} rolled a ${d1} and a ${d2}.`);
    const doubles = d1 === d2;
    if (player.inJail) {
      if (doubles) {
        player.inJail = false;
        this.game.log.push(`${player.name} rolled doubles and got out of jail!`);
        await this.movePlayer(playerId, d1 + d2);
        this.game.turnState = "rolling";
      } else {
        player.jailTurns++;
        if (player.jailTurns >= 3) {
          await this.pay(player, 50);
          player.inJail = false;
          this.game.log.push(`${player.name} paid $50 to get out of jail.`);
          await this.movePlayer(playerId, d1 + d2);
        } else {
          this.game.log.push(`${player.name} remains in jail.`);
        }
        this.game.turnState = "ended";
      }
    } else {
      if (doubles) {
        this.game.doublesCount++;
        if (this.game.doublesCount >= 3) {
          this.game.log.push(`${player.name} rolled doubles three times and is sent to jail!`);
          this.goToJail(playerId);
          this.game.doublesCount = 0;
          this.game.turnState = "ended";
        } else {
          await this.movePlayer(playerId, d1 + d2);
          this.game.turnState = "rolling";
        }
      } else {
        this.game.doublesCount = 0;
        await this.movePlayer(playerId, d1 + d2);
        if (this.game.turnState === "acting") this.game.turnState = "ended";
      }
    }
  }
  async movePlayer(playerId, amount) {
    if (!this.game) return;
    const player = this.game.players.find((p) => p.id === playerId);
    if (!player) return;
    const old = player.position;
    player.position = (old + amount) % 40;
    if (player.position < old) {
      player.money += 200;
      this.game.log.push(`${player.name} passed GO and collected $200.`);
    }
    const square = this.game.squares[player.position];
    this.game.log.push(`${player.name} moved to ${square.name}.`);
    switch (square.type) {
      case "property":
      case "railroad":
      case "utility":
        if (square.ownerId === void 0) {
          this.game.log.push(`${player.name} can buy ${square.name} for $${square.price ?? 0}.`);
          this.game.turnState = "LandedOnUnownedProperty";
        } else if (square.ownerId !== player.id && !square.mortgaged) {
          if (this.suppressRentOnce) {
            this.suppressRentOnce = false;
          } else {
            await this.payRent(player, square);
          }
        }
        break;
      case "tax": {
        const taxAmount = square.name === "Luxury Tax" ? 100 : 200;
        this.game.log.push(`${player.name} paid $${taxAmount} in taxes.`);
        await this.pay(player, taxAmount);
        break;
      }
      case "chance":
        this.game.log.push(`${player.name} landed on Chance.`);
        await this.drawCard(player, "chance");
        break;
      case "community-chest":
        this.game.log.push(`${player.name} landed on Community Chest.`);
        await this.drawCard(player, "community-chest");
        break;
      case "go-to-jail":
        this.game.log.push(`${player.name} is sent to jail!`);
        this.goToJail(player.id);
        this.game.turnState = "ended";
        break;
      default:
        break;
    }
  }
  async buyProperty(playerId) {
    if (!this.game) return;
    const player = this.game.players.find((p) => p.id === playerId);
    if (!player) return;
    const square = this.game.squares[player.position];
    if (this.game.turnState === "LandedOnUnownedProperty" && (square.type === "property" || square.type === "railroad" || square.type === "utility") && square.ownerId === void 0) {
      const price = square.price ?? 0;
      if (player.money >= price) {
        await this.pay(player, price);
        square.ownerId = playerId;
        this.game.log.push(`${player.name} bought ${square.name} for $${price}.`);
        this.game.turnState = "ended";
      } else {
        this.game.log.push(`${player.name} cannot afford to buy ${square.name}. Starting auction.`);
        await this.startAuction(square.id);
      }
    }
  }
  async giveMoney(fromId, toId, amount) {
    if (!this.game) return;
    amount = Math.max(0, Math.floor(Number(amount) || 0));
    const from = this.game.players.find((p) => p.id === fromId);
    const to = this.game.players.find((p) => p.id === toId);
    if (!from || !to || amount <= 0) return;
    if (from.money < amount) {
      this.game.log.push(`${from.name} tried to give $${amount} but cannot afford it.`);
      return;
    }
    from.money -= amount;
    to.money += amount;
    this.game.log.push(`${from.name} gave $${amount} to ${to.name}.`);
  }
  async transferProperty(fromId, squareId, toId) {
    if (!this.game) return;
    const sq = this.game.squares.find((s) => s.id === squareId);
    const from = this.game.players.find((p) => p.id === fromId);
    const to = this.game.players.find((p) => p.id === toId);
    if (!sq || !from || !to) return;
    if (sq.ownerId !== fromId) return;
    sq.ownerId = toId;
    this.game.log.push(`${from.name} transferred ${sq.name} to ${to.name}.`);
  }
  async addNpc(count, modelId) {
    if (!this.game) return;
    for (let i = 0; i < count; i++) {
      const id = this.game.players.length;
      const npc = { id, name: `CPU ${id + 1}`, color: pickColor(id), money: 1500, position: 0, inJail: false, jailTurns: 0, communityChestJailCard: false, chanceJailCard: false, isHuman: false, bankrupt: false, modelId };
      this.game.players.push(npc);
      this.game.log.push(`${npc.name} has joined the game.`);
    }
  }
  async addLocalPlayers(count) {
    if (!this.game) return;
    for (let i = 0; i < count; i++) {
      const id = this.game.players.length;
      const p = { id, name: `Local ${id + 1}`, color: pickColor(id), money: 1500, position: 0, inJail: false, jailTurns: 0, communityChestJailCard: false, chanceJailCard: false, isHuman: true, bankrupt: false };
      this.game.players.push(p);
      this.game.log.push(`${p.name} has joined the game.`);
    }
  }
  async buildHouse(actorId, squareId) {
    if (!this.game) return;
    const sq = this.game.squares.find((s) => s.id === squareId);
    const p = this.game.players.find((pp) => pp.id === actorId);
    if (!sq || !p || sq.type !== "property" || sq.ownerId !== actorId) return;
    const cost = sq.houseCost || 0;
    if (p.money < cost) return;
    if (sq.houses >= 5) return;
    p.money -= cost;
    sq.houses += 1;
    this.game.log.push(`${p.name} built on ${sq.name} for $${cost}.`);
  }
  async sellHouse(actorId, squareId) {
    if (!this.game) return;
    const sq = this.game.squares.find((s) => s.id === squareId);
    const p = this.game.players.find((pp) => pp.id === actorId);
    if (!sq || !p || sq.type !== "property" || sq.ownerId !== actorId) return;
    if (sq.houses <= 0) return;
    const refund = Math.floor((sq.houseCost || 0) / 2);
    sq.houses -= 1;
    p.money += refund;
    this.game.log.push(`${p.name} sold from ${sq.name} for $${refund}.`);
  }
  async mortgage(actorId, squareId) {
    if (!this.game) return;
    const sq = this.game.squares.find((s) => s.id === squareId);
    const p = this.game.players.find((pp) => pp.id === actorId);
    if (!sq || !p || sq.ownerId !== actorId || sq.mortgaged) return;
    sq.mortgaged = true;
    const amt = Math.floor((sq.price || 0) / 2);
    p.money += amt;
    this.game.log.push(`${p.name} mortgaged ${sq.name} for $${amt}.`);
  }
  async unmortgage(actorId, squareId) {
    if (!this.game) return;
    const sq = this.game.squares.find((s) => s.id === squareId);
    const p = this.game.players.find((pp) => pp.id === actorId);
    if (!sq || !p || sq.ownerId !== actorId || !sq.mortgaged) return;
    const cost = Math.ceil((sq.price || 0) * 0.55);
    if (p.money < cost) return;
    p.money -= cost;
    sq.mortgaged = false;
    this.game.log.push(`${p.name} unmortgaged ${sq.name} for $${cost}.`);
  }
  async proposeTrade(initiatorId, payload) {
    if (!this.game) return;
    const recipientId = Number(payload?.recipientId);
    if (recipientId === void 0) return;
    this.game.trade = { initiatorId, recipientId, offer: { money: Math.max(0, Number(payload?.offer?.money) || 0), properties: Array.isArray(payload?.offer?.properties) ? payload.offer.properties : [], jailCards: Math.max(0, Number(payload?.offer?.jailCards) || 0) }, request: { money: Math.max(0, Number(payload?.request?.money) || 0), properties: Array.isArray(payload?.request?.properties) ? payload.request.properties : [], jailCards: Math.max(0, Number(payload?.request?.jailCards) || 0) } };
    this.game.log.push(`Trade proposed by Player ${initiatorId} to Player ${recipientId}.`);
  }
  async acceptTrade(actorId) {
    if (!this.game || !this.game.trade) return;
    const t = this.game.trade;
    if (actorId !== t.recipientId) return;
    const from = this.game.players.find((p) => p.id === t.initiatorId);
    const to = this.game.players.find((p) => p.id === t.recipientId);
    from.money -= t.offer.money;
    to.money += t.offer.money;
    to.money -= t.request.money;
    from.money += t.request.money;
    for (const pid of t.offer.properties) {
      const sq = this.game.squares.find((s) => s.id === pid);
      if (sq && sq.ownerId === from.id) sq.ownerId = to.id;
    }
    for (const pid of t.request.properties) {
      const sq = this.game.squares.find((s) => s.id === pid);
      if (sq && sq.ownerId === to.id) sq.ownerId = from.id;
    }
    this.game.trade = void 0;
    this.game.log.push(`Trade completed between ${from.name} and ${to.name}.`);
  }
  async rejectTrade(actorId) {
    if (!this.game || !this.game.trade) return;
    const t = this.game.trade;
    if (actorId !== t.recipientId) return;
    this.game.trade = void 0;
    this.game.log.push(`Trade rejected.`);
  }
  async startAuction(squareId) {
    if (!this.game) return;
    const sq = this.game.squares.find((s) => s.id === squareId);
    if (!sq || sq.ownerId !== void 0) return;
    this.game.turnState = "AuctionInProgress";
    this.game.auction = { squareId: sq.id, propertyToAuction: sq, bids: [], highestBid: 0, highestBidderId: void 0, currentPlayerId: this.game.currentPlayerId, endTime: Date.now() + 3e4 };
    await this.state.storage.setAlarm(this.game.auction.endTime);
    this.game.log.push(`Auction started for ${sq.name}.`);
  }
  async placeBid(playerId, amount) {
    if (!this.game || !this.game.auction || this.game.turnState !== "AuctionInProgress") return;
    const bid = Math.max(0, Math.floor(Number(amount) || 0));
    const player = this.game.players.find((p) => p.id === playerId);
    if (!player || player.money < bid) return;
    if (bid <= this.game.auction.highestBid) return;
    this.game.auction.bids.push({ playerId, amount: bid });
    this.game.auction.highestBid = bid;
    this.game.auction.highestBidderId = playerId;
    this.game.log.push(`${player.name} bid $${bid}.`);
  }
  async checkAuctionDeadline() {
    if (!this.game || !this.game.auction || this.game.turnState !== "AuctionInProgress") return;
    const a = this.game.auction;
    if (Date.now() < (a.endTime || 0)) return;
    const sq = this.game.squares.find((s) => s.id === a.squareId);
    if (!sq) {
      this.game.auction = void 0;
      this.game.turnState = "ended";
      return;
    }
    const winnerId = a.highestBidderId;
    const bid = a.highestBid || 0;
    if (winnerId !== void 0 && bid > 0) {
      const winner = this.game.players.find((p) => p.id === winnerId);
      if (winner && winner.money >= bid) {
        winner.money -= bid;
        sq.ownerId = winnerId;
        this.game.log.push(`${winner.name} won the auction for ${sq.name} for $${bid}.`);
      } else {
        this.game.log.push(`Auction for ${sq.name} ended but winner could not afford bid. Property remains unowned.`);
        sq.ownerId = void 0;
      }
    } else {
      this.game.log.push(`Auction for ${sq.name} ended with no bids. Property remains unowned.`);
    }
    this.game.auction = void 0;
    this.game.turnState = "ended";
  }
  async saveSnapshot() {
    try {
      const env = this.env;
      if (!env || !env.monopolyd1 || !this.game) return;
      await env.monopolyd1.prepare('INSERT OR REPLACE INTO games (id, owner_user_id, state_json, status, updated_at) VALUES (?, NULL, ?, ?, datetime("now"))').bind(this.game.gameId, JSON.stringify({ id: this.game.gameId, players: this.game.players.map((p) => ({ id: p.id, name: p.name, money: p.money, bankrupt: p.bankrupt })), currentPlayerId: this.game.currentPlayerId, status: this.game.status || "open", winnerId: this.game.winnerId, turn: this.game.turn }), this.game.status || "open").run();
    } catch {
    }
  }
  async pay(player, amount, recipient) {
    if (!this.game) return;
    player.money -= amount;
    if (recipient) recipient.money += amount;
    if (player.money < 0) {
      player.bankrupt = true;
      this.game.log.push(`${player.name} has gone bankrupt!`);
    }
  }
  async payRent(player, square) {
    if (!this.game || square.ownerId === void 0) return;
    const owner = this.game.players.find((p) => p.id === square.ownerId);
    if (!owner) return;
    let rent = 0;
    if (square.type === "property" && square.rent) rent = square.rent[square.houses];
    else if (square.type === "railroad") {
      const owned = this.game.squares.filter((s) => s.type === "railroad" && s.ownerId === owner.id).length;
      rent = 25 * Math.pow(2, owned - 1);
    } else if (square.type === "utility") {
      const owned = this.game.squares.filter((s) => s.type === "utility" && s.ownerId === owner.id).length;
      const diceRoll = this.game.dice[0] + this.game.dice[1];
      rent = diceRoll * (owned === 1 ? 4 : 10);
    }
    this.game.log.push(`${player.name} pays $${rent} rent to ${owner.name}.`);
    await this.pay(player, rent, owner);
  }
  goToJail(playerId) {
    if (!this.game) return;
    const p = this.game.players.find((pp) => pp.id === playerId);
    if (!p) return;
    p.position = 10;
    p.inJail = true;
    p.jailTurns = 0;
  }
  async nextTurn() {
    if (!this.game) return;
    this.game.currentPlayerId = (this.game.currentPlayerId + 1) % this.game.players.length;
    this.game.turn++;
    this.game.turnState = "rolling";
    this.game.log.push(`It's now ${this.game.players[this.game.currentPlayerId].name}'s turn.`);
  }
  async drawCard(player, deckType) {
    if (!this.game) return;
    const deck = deckType === "chance" ? this.game.chanceDeck : this.game.communityChestDeck;
    const cardData = deckType === "chance" ? chanceCards : communityChestCards;
    if (deck.length === 0) {
      const nd = Array.from({ length: cardData.length }, (_, i) => i);
      shuffle(nd);
      if (deckType === "chance") this.game.chanceDeck = nd;
      else this.game.communityChestDeck = nd;
    }
    const idx = deck.shift();
    const card = cardData[idx];
    this.game.log.push(`${player.name} drew: "${card.text}"`);
    if (card.action !== "get-out-of-jail-free") deck.push(idx);
    await this.executeCardAction(player, card, deckType);
  }
  async executeCardAction(player, card, deckType) {
    if (!this.game) return;
    switch (card.action) {
      case "collect":
        player.money += Number(card.value || 0);
        break;
      case "pay":
        await this.pay(player, Number(card.value || 0));
        break;
      case "collect-from-all":
        for (const p of this.game.players) if (p.id !== player.id) await this.pay(p, Number(card.value || 0), player);
        break;
      case "pay-all":
        for (const p of this.game.players) if (p.id !== player.id) await this.pay(player, Number(card.value || 0), p);
        break;
      case "advance": {
        const amount = (Number(card.value) - player.position + 40) % 40;
        await this.movePlayer(player.id, amount);
        break;
      }
      case "advance-to-nearest": {
        const want = String(card.value || "").toLowerCase();
        const target = this.findNearestOfType(player.position, want === "utility" ? "utility" : "railroad");
        const amount = (target - player.position + 40) % 40;
        this.suppressRentOnce = true;
        await this.movePlayer(player.id, amount);
        const sq = this.game.squares[this.game.players[player.id].position];
        if (sq.ownerId !== void 0 && sq.ownerId !== player.id && !sq.mortgaged) {
          const owner = this.game.players.find((p) => p.id === sq.ownerId);
          if (sq.type === "railroad") {
            const owned = this.game.squares.filter((s) => s.type === "railroad" && s.ownerId === owner.id).length;
            const base = 25 * Math.pow(2, owned - 1);
            const rent = base * 2;
            this.game.log.push(`${player.name} pays $${rent} double railroad rent to ${owner.name}.`);
            await this.pay(player, rent, owner);
          } else if (sq.type === "utility") {
            const d1 = Math.floor(Math.random() * 6) + 1;
            const d2 = Math.floor(Math.random() * 6) + 1;
            this.game.dice = [d1, d2];
            const rent = 10 * (d1 + d2);
            this.game.log.push(`${player.name} rolls ${d1}+${d2} and pays $${rent} utility fee to ${owner.name}.`);
            await this.pay(player, rent, owner);
          }
        }
        break;
      }
      case "move-back": {
        const amt = -Math.abs(Number(card.value || 0));
        await this.movePlayer(player.id, amt);
        break;
      }
      case "street-repairs": {
        const perHouse = Number(card.value?.house || 0);
        const perHotel = Number(card.value?.hotel || 0);
        const owned = this.game.squares.filter((s) => s.type === "property" && s.ownerId === player.id);
        let houses = 0, hotels = 0;
        for (const s of owned) {
          if (s.houses >= 5) hotels += 1;
          else houses += s.houses;
        }
        const cost = houses * perHouse + hotels * perHotel;
        if (cost > 0) {
          this.game.log.push(`${player.name} pays $${cost} for street repairs.`);
          await this.pay(player, cost);
        }
        break;
      }
      case "go-to-jail":
        this.goToJail(player.id);
        this.game.turnState = "ended";
        break;
      case "get-out-of-jail-free":
        if (deckType === "chance") player.chanceJailCard = true;
        else player.communityChestJailCard = true;
        break;
      default:
        this.game.log.push(`Card action '${card.action}' not yet implemented.`);
    }
  }
  findNearestOfType(from, type) {
    if (!this.game) return from;
    for (let i = 1; i < 40; i++) {
      const idx = (from + i) % 40;
      if (this.game.squares[idx].type === type) return idx;
    }
    return from;
  }
  async declineToBuyProperty(playerId) {
    if (!this.game) return;
    const player = this.game.players.find((p) => p.id === playerId);
    if (!player) return;
    const sq = this.game.squares[player.position];
    if (this.game.turnState === "LandedOnUnownedProperty" && (sq.type === "property" || sq.type === "railroad" || sq.type === "utility") && sq.ownerId === void 0) {
      this.game.log.push(`${player.name} declined to buy ${sq.name}. Starting auction.`);
      await this.startAuction(sq.id);
    }
  }
};
function pickColor(i) {
  return ["orange", "purple", "red", "silver", "black", "green", "aqua", "teal"][i % 8];
}
__name(pickColor, "pickColor");
export {
  GameRoom,
  index_default as default
};
//# sourceMappingURL=index.js.map