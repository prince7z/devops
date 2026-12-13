import client from './client.js';


async function test() {
  const stream : AsyncIterable<any> = await client.chat.completions.create({
    model: 'openrouter/free',
    messages: [
      { role: 'user', content: 'What is the meaning of life?' }
    ],
    stream: true
  })
  for await (const event of stream) {
    const content = event.choices[0]?.delta?.content;
    if (content) {
        process.stdout.write(content);
    }

  }
}

test();