export interface RecordingSession {
    guildId: string;
    channelId: string;
    userId: string;
    name: string;
    messages: string[];
}

export const recordingSessions = new Map<string, RecordingSession>();