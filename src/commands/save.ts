import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { recordingSessions, type RecordingSession, SavedSession } from '../data/recordingSessions';
import fs from "fs";
import path from "path";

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

    const guildId = interaction.guildId;
    const session = recordingSessions.get(interaction.guildId!);

    console.log("Session messages:", session?.messages);

    if (!session) {
        await interaction.reply("Nothing is currently being recorded.");
        return;
    }

    // For now, will save message sets to JSON file
    try {
        const savePath = path.join(process.cwd(), "data", "savedMessages.json");
        let saveData: Record<string, SavedSession> = {};
        //let savedSequences: Record<string, RecordingSession> = {};

        if (fs.existsSync(savePath)) {
            saveData = JSON.parse(fs.readFileSync(savePath, "utf8"));
        }

        if (!saveData[guildId]) {
            saveData[guildId] = {};
        }
        saveData[guildId][session.name] = session;

        fs.writeFileSync(
            savePath,
            JSON.stringify(saveData, null, 2)
        );
    } catch (err) {
        console.error(err);
        await interaction.reply({
            content: "Failed to save messages.",
            ephemeral: true,
        });
        return;
    }

    recordingSessions.delete(interaction.guildId!);

    await interaction.reply(
        `Saved "${session.name}" with ${session.messages.length} messages.`
    );
}