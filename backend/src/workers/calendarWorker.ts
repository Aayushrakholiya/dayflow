import { Worker } from "bullmq";
import { redis } from "../redis";

export const calendarWorker = new Worker(
  "calendar-sync",
  async (job) => {
    // Later: sync Google/Microsoft calendar here
    console.log("Processing job:", job.name, job.data);
    return { done: true };
  },
  { connection: redis }
);

calendarWorker.on("completed", (job) => console.log("Job completed:", job.id));
calendarWorker.on("failed", (job, err) => console.log("Job failed:", job?.id, err));
