import { Queue } from "bullmq";
import { redisClient } from "./client.js"



export const jobsQueue = new Queue("jobs", { connection: redisClient });