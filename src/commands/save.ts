import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { recordingSessions } from "../data/recordingSessions";
import fs from "fs";

export const data = new SlashCommandBuilder()
    .setName("save")
    .setDescription("Saves the listened set of messages.");

export async function execute(interaction: ChatInputCommandInteraction) {
    if (!interaction.guildId || !interaction.channelId) {
        await interaction.reply({
            content: "This command can only be used in a server.",
            ephemeral: true,
        });
        return;
    }

    const session = recordingSessions.get(interaction.guildId!);

    if (!session) {
        await interaction.reply("Nothing is currently being recorded.");
        return;
    }

    // For now, will save message sets to JSON file
    fs.writeFileSync('../data/savedMessages.json', JSON.stringify(session.messages, null, 2));

    recordingSessions.delete(interaction.guildId!);

    await interaction.reply(
        `Saved "${session.name}" with ${session.messages.length} messages.`
    );
}