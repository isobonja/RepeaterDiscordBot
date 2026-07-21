import { SlashCommandBuilder, type AutocompleteInteraction } from "discord.js";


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

  const choices = Object.keys(savedSequences)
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