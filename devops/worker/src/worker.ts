import { Redis } from "ioredis";
import { Worker } from "bullmq";
import 'dotenv/config';
import { spawn } from "child_process";

const redisUrl = process.env.REDIS_URL;
if (!redisUrl) throw new Error("REDIS_URL is not set");

const connection = new Redis(redisUrl,{
  maxRetriesPerRequest: null,
});

let count = 0;
//exicute code nd store res in redis 
const executeCode = async (code: string, lang: string) => {
  if (lang !== "python") {
    return { error: "Unsupported language" };
  }

  return new Promise((resolve) => {
    const process = spawn("python3", ["-c", code]);

    let output = "";
    let errorOutput = "";

    process.stdout.on("data", (data) => {
      output += data.toString();
    });

    process.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    process.on("close", (exitCode) => {
      resolve({
        output,
        error: errorOutput || null,
        exitCode,
      });
    });

    process.on("error", (error) => {
      resolve({
        output: "",
        error: error.message,
        exitCode: 1,
      });
    });
  });
};
const worker = new Worker(
  "jobs",
  async (job) => {
    count++;
    const { code, lang } = job.data;
    const result = await executeCode(code, lang);
    await connection.set(`job:${job.id}`, JSON.stringify(result));
    console.log("Processed: req no ", count, job.name, job.data, " result: ", result);
    return result;
  },
  { connection },
);