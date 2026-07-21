import type { RecordingSession, SavedDatabase } from "./recordingSessions";
import fs from 'fs';
import path from 'path';

let database: SavedDatabase = {};
let savePath: string = "";

export function initialize() {
  savePath = path.join(process.cwd(), "data", "savedMessages.json");

  try {
    if (!fs.existsSync(savePath)) {
      fs.mkdirSync(path.dirname(savePath), { recursive: true });
      fs.writeFileSync(savePath, "{}");
    }
    
    database = JSON.parse(fs.readFileSync(savePath, "utf8"));
  } catch (err) {
    console.error("Error opening database:", err);
    database = {};
  }
}

export function getAllGuildMessageSets(guildId: string) {
  return database[guildId] ?? {};
}

export function getMessageSet(guildId: string, name: string) {
  return database[guildId]?.[name];
}

export function saveMessageSet(session: RecordingSession) {
  if (!database[session.guildId]) {
    database[session.guildId] = {};
  }
  database[session.guildId][session.name] = session;
  writeDatabase();
}

export function deleteMessageSet(guildId: string, name: string) {
  if (database[guildId]?.[name]) {
    delete database[guildId][name];
    writeDatabase();
  }
}

function writeDatabase() {
  try {
    fs.writeFileSync(savePath, JSON.stringify(database, null, 2));
  } catch (err) {
    console.error("Failed to write database:", err);
  }
}