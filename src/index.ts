import { Client, GatewayIntentBits } from "discord.js";
import { config } from "./config";
import { commands } from "./commands";
import { deployCommands } from "./deploy-commands";
import { recordingSessions } from "./data/recordingSessions";
import { initialize as initializeStorage } from "./data/storage";



const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log("Discord bot is ready! 🤖");
  console.log("Initializing storage...");
  initializeStorage();
  console.log("Storage initialized.");
});

/*client.on("guildCreate", async (guild) => {
  await deployCommands({ guildId: guild.id });
});*/

client.on("interactionCreate", async (interaction) => {
  if (interaction.isAutocomplete()) {
    const command = commands[interaction.commandName as keyof typeof commands];

    if (command?.autocomplete) {
        await command.autocomplete(interaction);
    }

    return;
  }

  if (!interaction.isChatInputCommand()) {
    return;
  }
  const { commandName } = interaction;
  if (commands[commandName as keyof typeof commands]) {
    commands[commandName as keyof typeof commands].execute(interaction);
  }
});

client.on("messageCreate", async (message) => {
  console.log("Message received:", message.content);
  if (message.author.bot) return; 
  if (!message.guildId) return;

  const session = recordingSessions.get(message.guildId);

  if (!session) return;

  if (message.channelId !== session.channelId) return;

  if (message.author.id !== session.userId) return;

  session.messages.push(message.content);
});
  

client.login(config.DISCORD_TOKEN);