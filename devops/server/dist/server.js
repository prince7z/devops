import express from "express";
import { connectRedis } from "./client.js";
import { jobsQueue } from "./quue.js";
import { getcanon } from "./test.push.js";
const app = express();
const port = 3000;
const server_name = "one";
let resnum = 0;
app.use(express.json());
app.get('/', (req, res) => {
    console.log('Received GET request ', resnum);
    resnum++;
    res.send('Hello, World! from server: ' + server_name + '\n - Response: ' + resnum);
});
app.post('/push-worker', async (req, res) => {
    const { code, lang } = req.body;
    const job = await jobsQueue.add('worker-job', { code, lang });
    res.send('Worker pushed successfully jobid: ' + job.id);
});
await connectRedis();
//flush the queue
await jobsQueue.drain();
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    getcanon();
});
//# sourceMappingURL=server.js.map