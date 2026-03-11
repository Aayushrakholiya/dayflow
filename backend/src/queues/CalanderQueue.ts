import { Queue } from "bullmq";
import { redis } from "../redis";

export const calendarQueue = new Queue("calendar-sync", { connection: redis });
