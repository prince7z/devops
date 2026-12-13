// import express from 'express';
// import client from './client.js';
// import prisma from './config/prisma.js';
// import { randomInt } from 'crypto';

// const app = express();
// const port = 3000;

// app.use(express.json());
// app.post('/', async (req, res) => {

//     const message=req.body?.message;
//     res.setHeader('Content-Type', 'text/event-stream');
//     res.setHeader('Cache-Control', 'no-cache');
//     res.setHeader('Connection', 'keep-alive');
//     res.flushHeaders();

//   const stream : AsyncIterable<any> = await client.chat.completions.create({
//     model: 'openrouter/free',
//     messages: [
//       { role: 'user', content: message }
//     ],
//     stream: true
//   });
//   for await (const event of stream) {
//     const content = event.choices[0]?.delta?.content;
//     if (typeof content === 'string' && content.length > 0) {
//         res.write(`data:${JSON.stringify(content)} \n\n`);
//     }
//   }
//   res.write(`data:${JSON.stringify('[DONE]')} \n\n`);
//   res.end();
// });


// async function rnjob(workerno:number){
// for (let i = 0; i < 500; i++) {

//   console.log(`Worker ${workerno} Running job iteration ${i}`);
//   await new Promise(resolve => setImmediate(resolve));

// }
// return {worker: workerno};
// }



// app.post('/sim-post', async (req, res) => {
//     // const message=req.body?.message;
//     // //accept msg, do multiple async time taking operations nd return res 

//     // const todo = await prisma.todo.create({
//     //     data: {
//     //         message: message
//     //     }
    
//   //});
//    const [job1, job2, job3,job4] = await Promise.all([rnjob(1), rnjob(2), rnjob(3), rnjob(4)]);
// //  await rnjob(1);
// //  await rnjob(2);
// //  await rnjob(3);
// //  await rnjob(4);
//     res.json({job1, job2, job3, job4});
// });

// app.listen(port, () => {
//   console.log(`Server is running at http://localhost:${port}`);
// });