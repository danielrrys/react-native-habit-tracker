import { Account, Client, TablesDB } from "react-native-appwrite";

export const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM!);

export const account = new Account(client);
export const database = new TablesDB(client);

export const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE!;
export const HABITS_TABLE = process.env.EXPO_PUBLIC_APPWRITE_HABIT_TABLE!;
export const HABITS_COMPLETED_TABLE =
  process.env.EXPO_PUBLIC_APPWRITE_HABIT_COMPLETED_TABLE!;

export interface RealtimeResponse {
  events: string[];
  payload: any;
}
