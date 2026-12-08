import { DurableObject } from "cloudflare:workers";

const DEFAULT = {
  title: "TITLE",
  titleColor: "#10192e",
  shadow: true,
  timer: { elapsed: 0, startedAt: null }, // startedAt = ms timestamp while running, null when paused
  teams: [
    { name: "TEAM A", subtitle: "subtitle", icon: "", color: "#ff005c", score: 0, sets: 0 },
    { name: "TEAM B", subtitle: "subtitle", icon: "", color: "#90e0d0", score: 0, sets: 0 },
  ],
};

const HEX = /^#[0-9a-f]{6}$/i;
const clamp = (n, max) => Math.min(max, Math.max(0, n));

// Apply a partial update. Only known fields with valid values get through.
function patch(s, p) {
  if (typeof p.title === "string") s.title = p.title.slice(0, 100);
  if (HEX.test(p.titleColor)) s.titleColor = p.titleColor;
  if (typeof p.shadow === "boolean") s.shadow = p.shadow;

  for (const [i, t] of Object.entries(p.teams ?? {})) {
    if (!/^[01]$/.test(i) || !t || typeof t !== "object") continue;
    const team = s.teams[i];
    for (const f of ["name", "subtitle"]) if (typeof t[f] === "string") team[f] = t[f].slice(0, 60);
    if (typeof t.icon === "string") team.icon = t.icon.slice(0, 500);
    if (HEX.test(t.color)) team.color = t.color;
    for (const [f, max] of [["score", 9999], ["sets", 99]]) {
      if (Number.isInteger(t[f])) team[f] = clamp(t[f], max);
      // "Add" is relative (+1 / -1) so two people clicking at once never overwrite each other
      if (Number.isInteger(t[f + "Add"])) team[f] = clamp(team[f] + t[f + "Add"], max);
    }
  }

  const now = Date.now();
  const tm = s.timer;
  if (p.timer === "start" && tm.startedAt === null) tm.startedAt = now;
  if (p.timer === "pause" && tm.startedAt !== null) {
    tm.elapsed += now - tm.startedAt;
    tm.startedAt = null;
  }
  if (p.timer === "reset") s.timer = { elapsed: 0, startedAt: null };
}

export default {
  // Only /api/* reaches here (see wrangler.jsonc). Everything else is a static page.
  async fetch(req, env) {
    // shortcut: plain string compare of the admin key, fine for a scoreboard, use a signed token if it ever guards anything valuable
    if (req.method === "POST" && (!env.ADMIN_KEY || req.headers.get("x-key") !== env.ADMIN_KEY)) {
      return new Response("wrong key", { status: 401 });
    }
    return env.SCOREBOARD.get(env.SCOREBOARD.idFromName("main")).fetch(req);
  },
};

// One instance holds the scores and pushes every change to all open overlays.
export class Scoreboard extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    // Answers the page's keep-alive "ping" without waking this object up.
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async load() {
    return (await this.ctx.storage.get("s")) ?? structuredClone(DEFAULT);
  }

  // "now" lets each page correct for its own clock being off, so timers match.
  json(s) {
    return JSON.stringify({ ...s, now: Date.now() });
  }

  async fetch(req) {
    const { pathname } = new URL(req.url);

    if (pathname === "/api/ws" && req.headers.get("upgrade") === "websocket") {
      const [client, server] = Object.values(new WebSocketPair());
      this.ctx.acceptWebSocket(server);
      server.send(this.json(await this.load()));
      return new Response(null, { status: 101, webSocket: client });
    }

    if (pathname === "/api/state") {
      const headers = { "content-type": "application/json", "cache-control": "no-store" };
      if (req.method === "GET") return new Response(this.json(await this.load()), { headers });
      if (req.method === "POST") {
        let p;
        try { p = await req.json(); } catch { p = null; }
        if (!p || typeof p !== "object") return new Response("bad json", { status: 400 });
        const s = await this.load();
        patch(s, p);
        await this.ctx.storage.put("s", s);
        const out = this.json(s);
        for (const ws of this.ctx.getWebSockets()) ws.send(out);
        return new Response(out, { headers });
      }
    }
    return new Response("not found", { status: 404 });
  }
}
