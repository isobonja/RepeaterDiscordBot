import { SlashCommandBuilder } from "discord.js";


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