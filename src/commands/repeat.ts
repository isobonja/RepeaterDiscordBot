import { SlashCommandBuilder, type AutocompleteInteraction } from "discord.js";
import { getAllGuildMessageSets } from "../data/storage";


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