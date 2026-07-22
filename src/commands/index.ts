import * as ping from "./ping.js";
import * as user from "./user.js";
import * as server from "./server.js";
import * as listen from "./listen.js";
import * as save from "./save.js";
import * as repeat from "./repeat.js";

import type { Command } from "./command.js";

export const commands: Record<string, Command> = {
  ping,
  user,
  server,
  listen,
  save,
  repeat
}