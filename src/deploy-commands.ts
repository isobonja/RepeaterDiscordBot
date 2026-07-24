import { REST, Routes } from "discord.js";
import { config } from "./config";
import { commands } from "./commands";

console.log("deploy-commands.ts started");

const commandsData = Object.values(commands).map((command) => command.data);

const rest = new REST({ version: "10" }).setToken(config.DISCORD_TOKEN);

type DeployCommandsProps = {
  guildId: string | undefined;
};

export async function deployCommands({ guildId }: DeployCommandsProps) {
  try {
    console.log("Started refreshing application (/) commands.");

    console.log(Object.keys(commandsData).length, "commands to deploy.");
    if (process.env.DEV === "true" && guildId) {
      console.log("Deploying commands to guild:", guildId);
      await rest.put(
        Routes.applicationGuildCommands(
          config.DISCORD_CLIENT_ID,
          guildId
        ),
        { body: commandsData }
      );
    } else {
      await rest.put(
        Routes.applicationCommands(config.DISCORD_CLIENT_ID),
        { body: commandsData }
      );
    }

    console.log("Successfully reloaded application (/) commands.");
  } catch (error) {
    console.error(error);
  }
}

deployCommands({ guildId: config.DISCORD_GUILD_ID });