const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");
const crypto = require("crypto");

class DbService {
  constructor(filePath, seedData) {
    this.filePath = filePath;
    this.seedData = seedData;
    this.db = {};
    this.lastLoadedMtimeMs = 0;
    this.lastLoadedHash = "";
    this.init();
  }

  init() {
    this.ensureFile();
    this.load();
  }

  maybeReload() {
    // If database.json was modified externally (e.g. edited by hand), reload it immediately.
    try {
      if (!fs.existsSync(this.filePath)) {
        this.ensureFile();
        this.load();
        return;
      }
      // Use a content hash to make reload detection robust (not relying on mtime granularity).
      const content = fs.readFileSync(this.filePath, "utf8");
      const hash = crypto.createHash("sha1").update(content).digest("hex");
      if (hash !== this.lastLoadedHash) this.loadFromContent(content);
    } catch (_err) {
      // Ignore reload failures; routes will surface errors on next write/read.
    }
  }

  loadFromContent(content) {
    const parsed = content ? JSON.parse(content) : {};
    const nextDb = DbService.mergeSeedWithPersisted(this.seedData, parsed);

    const prevSerialized = JSON.stringify(parsed);
    const nextSerialized = JSON.stringify(nextDb);

    this.db = nextDb;

    if (prevSerialized !== nextSerialized) {
      // save() also updates signature fields.
      this.save();
      return;
    }

    this.lastLoadedHash = crypto.createHash("sha1").update(content).digest("hex");
    try {
      this.lastLoadedMtimeMs = fs.statSync(this.filePath).mtimeMs;
    } catch (_err) {
      this.lastLoadedMtimeMs = Date.now();
    }
  }

  /**
   * Merge seed + persisted db in a deterministic way:
   * - Collections (arrays): persisted records win for the same `id` (database is the source of truth),
   *   but seed can fill missing fields and add missing records.
   * - Extra persisted records (not in seed) are preserved.
   * - Non-array values: persisted wins when defined, otherwise seed.
   */
  static mergeSeedWithPersisted(seedData, persisted) {
    const next = {};

    const seedKeys = seedData && typeof seedData === "object" ? Object.keys(seedData) : [];
    const persistedKeys = persisted && typeof persisted === "object" ? Object.keys(persisted) : [];
    const allKeys = new Set([...seedKeys, ...persistedKeys]);

    allKeys.forEach((key) => {
      // Never treat metadata as seed-controlled.
      if (key === "__meta") {
        if (persisted && typeof persisted.__meta !== "undefined") {
          next.__meta = persisted.__meta;
        }
        return;
      }

      const seedVal = seedData ? seedData[key] : undefined;
      const persistedVal = persisted ? persisted[key] : undefined;

      if (Array.isArray(seedVal) || Array.isArray(persistedVal)) {
        const seedArr = Array.isArray(seedVal) ? seedVal : [];
        const persistedArr = Array.isArray(persistedVal) ? persistedVal : [];

        const persistedById = new Map();
        persistedArr.forEach((item) => {
          if (item && typeof item === "object" && typeof item.id !== "undefined" && item.id !== null) {
            persistedById.set(String(item.id), item);
          }
        });

        const seedById = new Map();
        seedArr.forEach((item) => {
          if (item && typeof item === "object" && typeof item.id !== "undefined" && item.id !== null) {
            seedById.set(String(item.id), item);
          }
        });

        const merged = [];

        // Start from persisted (source of truth), but fill missing fields from seed where possible.
        persistedArr.forEach((item) => {
          if (item && typeof item === "object" && typeof item.id !== "undefined" && item.id !== null) {
            const seedItem = seedById.get(String(item.id));
            if (seedItem && typeof seedItem === "object") {
              merged.push({ ...seedItem, ...item });
            } else {
              merged.push(item);
            }
          } else {
            merged.push(item);
          }
        });

        // Add seed records missing from persisted (useful when new seed data is introduced).
        seedArr.forEach((seedItem) => {
          if (seedItem && typeof seedItem === "object" && typeof seedItem.id !== "undefined" && seedItem.id !== null) {
            const id = String(seedItem.id);
            if (!persistedById.has(id)) merged.push(seedItem);
          }
        });

        next[key] = merged;
        return;
      }

      if (typeof persistedVal !== "undefined") {
        next[key] = persistedVal;
        return;
      }

      if (typeof seedVal !== "undefined") {
        next[key] = seedVal;
        return;
      }
    });

    return next;
  }

  ensureFile() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(this.seedData, null, 2), "utf8");
    }
  }

  load() {
    const content = fs.readFileSync(this.filePath, "utf8");
    this.loadFromContent(content);
  }

  save() {
    const serialized = JSON.stringify(this.db, null, 2);
    fs.writeFileSync(this.filePath, serialized, "utf8");
    try {
      this.lastLoadedMtimeMs = fs.statSync(this.filePath).mtimeMs;
    } catch (_err) {
      this.lastLoadedMtimeMs = Date.now();
    }
    this.lastLoadedHash = crypto.createHash("sha1").update(serialized).digest("hex");
  }

  getCollection(name) {
    this.maybeReload();
    if (!Array.isArray(this.db[name])) {
      this.db[name] = [];
      this.save();
    }
    return this.db[name];
  }

  list(name) {
    return [...this.getCollection(name)];
  }

  findById(name, id) {
    return this.getCollection(name).find((item) => item.id === id) || null;
  }

  create(name, payload) {
    const collection = this.getCollection(name);
    const now = new Date().toISOString();
    const record = {
      id: payload.id || randomUUID(),
      ...payload,
      createdAt: payload.createdAt || now,
      updatedAt: now
    };
    collection.push(record);
    this.save();
    return record;
  }

  update(name, id, payload) {
    const collection = this.getCollection(name);
    const index = collection.findIndex((item) => item.id === id);
    if (index === -1) {
      return null;
    }

    const current = collection[index];
    const next = {
      ...current,
      ...payload,
      id,
      updatedAt: new Date().toISOString()
    };

    collection[index] = next;
    this.save();
    return next;
  }

  remove(name, id) {
    const collection = this.getCollection(name);
    const index = collection.findIndex((item) => item.id === id);
    if (index === -1) {
      return null;
    }

    const [removed] = collection.splice(index, 1);
    this.save();
    return removed;
  }

  reset() {
    this.db = JSON.parse(JSON.stringify(this.seedData));
    this.save();
    return this.db;
  }
}

module.exports = DbService;
