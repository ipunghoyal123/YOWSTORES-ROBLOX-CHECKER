const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

async function robloxFetch(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Accept": "application/json",
      "User-Agent": "YOWSTORESRobloxChecker/1.0",
      ...(options.headers || {})
    }
  });
  const body = await response.text();
  let data;
  try { data = body ? JSON.parse(body) : {}; } catch { data = { message: body }; }
  if (!response.ok) {
    const error = new Error(data.errors?.[0]?.message || data.message || `Roblox API error (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

app.post("/api/resolve", async (req, res) => {
  try {
    const usernames = [req.body.username].filter(Boolean);
    if (!usernames.length || typeof usernames[0] !== "string" || usernames[0].trim().length > 20) {
      return res.status(400).json({ error: "Masukkan username Roblox yang valid." });
    }
    const data = await robloxFetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernames: [usernames[0].trim()], excludeBannedUsers: false })
    });
    if (!data.data?.length) return res.status(404).json({ error: "Username Roblox tidak ditemukan." });
    res.json(data.data[0]);
  } catch (e) {
    res.status(e.status || 502).json({ error: e.message || "Gagal mencari username Roblox." });
  }
});

app.get("/api/users/:id/groups", async (req, res) => {
  try {
    if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: "User ID tidak valid." });
    const data = await robloxFetch(`https://groups.roblox.com/v2/users/${req.params.id}/groups/roles`);
    const groups = (data.data || []).map(item => ({
      groupId: item.group?.id,
      name: item.group?.name || "",
      description: item.group?.description || "",
      memberCount: item.group?.memberCount ?? null,
      isVerified: !!item.group?.hasVerifiedBadge,
      role: item.role?.name || "",
      roleId: item.role?.id ?? null
    })).filter(g => g.groupId);
    res.json({ userId: Number(req.params.id), groups });
  } catch (e) {
    res.status(e.status || 502).json({ error: e.message || "Gagal mengambil daftar komunitas." });
  }
});


app.get("/api/users/:id/membership-dates", async (req, res) => {
  try {
    if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: "User ID tidak valid." });
    if (!process.env.ROBLOX_API_KEY) {
      return res.status(503).json({
        enabled: false,
        error: "Tanggal bergabung memerlukan ROBLOX_API_KEY Open Cloud di Vercel Environment Variables."
      });
    }

    const userId = req.params.id;
    const filter = `user in ['users/${userId}']`;
    let pageToken = "";
    const memberships = [];
    let pages = 0;

    do {
      const params = new URLSearchParams({ filter, maxPageSize: "100" });
      if (pageToken) params.set("pageToken", pageToken);
      const data = await robloxFetch(
        `https://apis.roblox.com/cloud/v2/groups/-/memberships?${params.toString()}`,
        { headers: { "x-api-key": process.env.ROBLOX_API_KEY } }
      );
      for (const item of (data.groupMemberships || [])) {
        const match = item.path?.match(/^groups\/(\d+)\/memberships\//);
        if (match && item.createTime) {
          memberships.push({ groupId: Number(match[1]), joinedAt: item.createTime });
        }
      }
      pageToken = data.nextPageToken || "";
      pages++;
    } while (pageToken && pages < 20);

    res.json({ enabled: true, memberships, truncated: !!pageToken });
  } catch (e) {
    const status = e.status || 502;
    res.status(status).json({
      enabled: false,
      error: status === 403
        ? "Roblox menolak akses. Pastikan API key memiliki izin membaca membership dan daftar anggota komunitas dapat dilihat oleh peminta."
        : e.message || "Gagal mengambil tanggal bergabung."
    });
  }
});

app.get("/health", (_req, res) => res.json({ ok: true }));
if (require.main === module) app.listen(PORT, () => console.log(`YOWSTORES Roblox Checker listening on ${PORT}`));

module.exports = app;
