import { Redis } from "ioredis";
import { Worker } from "bullmq";
import 'dotenv/config';
const redisUrl = process.env.REDIS_URL;
if (!redisUrl)
    throw new Error("REDIS_URL is not set");
const connection = new Redis(redisUrl, {
    maxRetriesPerRequest: null,
});
const worker = new Worker("jobs", async (job) => {
    console.log("Processing:", job.name, job.data);
}, { connection });
//# sourceMappingURL=worker.js.map