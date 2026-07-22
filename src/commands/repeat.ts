import { SlashCommandBuilder, type AutocompleteInteraction, type ChatInputCommandInteraction } from "discord.js";
import { getAllGuildMessageSets, getMessageSet } from "../data/storage";
import { sleep } from "../utils/sleep";


export const data = new SlashCommandBuilder()
    .setName("repeat")
    .setDescription("Repeats the saved set of messages.")
    .addStringOption(option =>
      option
        .setName("name")
        .setDescription("The sequence to play")
        .setRequired(true)
        .setAutocomplete(true)
    );

export async function autocomplete(interaction: AutocompleteInteraction) {
  const focused = interaction.options.getFocused();
  const guildId = interaction.guildId;

  if (!guildId) {
    await interaction.respond([]);
    return;
  }

  const guildMessageSets = getAllGuildMessageSets(guildId);
  const choices = Object.keys(guildMessageSets)
    .filter(name =>
      name.toLowerCase().includes(focused.toLowerCase())
    )
    .slice(0, 25);

  await interaction.respond(
    choices.map(name => ({
      name,
      value: name,
    }))
  );
}

export async function execute(interaction: ChatInputCommandInteraction) {
  await interaction.deferReply({ ephemeral: true });
  
  const name = interaction.options.getString("name", true);
  const guildId = interaction.guildId;

  if (!guildId) {
    await interaction.reply({
      content: "This command can only be used in a server.",
      ephemeral: true,
    });
    return;
  }

  const guildMessageSets = getMessageSet(guildId, name);

  if (!guildMessageSets) {
    await interaction.reply({
      content: `No saved message set found with the name "${name}".`,
      ephemeral: true,
    });
    return;
  }

  const channel = interaction.channel;

  if (!channel || !channel.isSendable()) {
    await interaction.reply({
      content: "I can't send messages in this channel.",
      ephemeral: true,
    });
    return;
  }

  try{
    for (const message of guildMessageSets.messages) {
      await channel.send(message);
      await sleep(1000);
    }
  } catch (error) {
    console.error("Error sending messages:", error);
    await interaction.followUp({
      content: "An error occurred while sending messages.",
      ephemeral: true,
    });
    return;
  }

  await interaction.editReply(
    `Repeated "${name}" (${guildMessageSets.messages.length} messages).`
  );
}