import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { recordingSessions } from "../data/recordingSessions";
import fs from 'fs';

export const data = new SlashCommandBuilder()
    .setName("listen")
    .setDescription("Listens for the set of next messages sent until /save!")
    .addStringOption((option) => option.setName('name').setDescription('The name to save the listened set under').setRequired(true));

export async function execute(interaction: ChatInputCommandInteraction) {
    if (!interaction.guildId || !interaction.channelId) {
        await interaction.reply({
            content: "This command can only be used in a server.",
            ephemeral: true,
        });
        return;
    }

    const name = interaction.options.getString("name", true);

    const savedSets = fs.existsSync('data/savedMessages.json') ? JSON.parse(fs.readFileSync('data/savedMessages.json', 'utf8')) : {};
    if (savedSets[name] && savedSets[name].guildId === interaction.guildId) {
        await interaction.reply({
            content: `A saved set with the name "${name}" already exists. Please choose a different name.`,
            ephemeral: true,
        });
        return;
    }

    if (recordingSessions.has(interaction.guildId)) {
        await interaction.reply({
            content: "A recording is already in progress.",
            ephemeral: true,
        });
        return;
    }

    recordingSessions.set(interaction.guildId, {
        guildId: interaction.guildId,
        channelId: interaction.channelId,
        userId: interaction.user.id,
        name,
        messages: [],
    });

    await interaction.reply(
        `Now recording messages in this channel.\nRun \`/save\` when you're finished.`
    );
}