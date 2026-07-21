export interface RecordingSession {
    guildId: string;
    channelId: string;
    userId: string;
    name: string;
    messages: string[];
}

export type SavedSession = {
    [name: string]: RecordingSession;
}

export type SavedDatabase = {
    [guildId: string]: SavedSession;
}

export const recordingSessions = new Map<string, RecordingSession>();