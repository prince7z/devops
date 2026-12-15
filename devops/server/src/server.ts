import express from "express";
import { connectRedis } from "./client.js";
import { jobsQueue } from "./quue.js";
import { getcanon ,postcanon} from "./test.push.js";


const app = express();
const port = 3000;
const server_name = "one";
let resnum = 0;
 
app.use(express.json());

app.get('/', (req, res) => {
  console.log('Received GET request ',resnum);
  // for (let i = 0; i < 1000000; i++) {
    
  // }
  resnum++;
  res.send('Hello, World! from server: '+server_name+'\n - Response: '+resnum);
});

app.post('/push-worker', async (req, res) => {

    const { code, lang } = req.body;
     const job :any = await jobsQueue.add('worker-job', { code, lang });  

    res.send('Worker pushed successfully jobid: '+job.id);
});

await connectRedis();

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
 // start the GET benchmark
   // getcanon();
  //postcanon();
});
