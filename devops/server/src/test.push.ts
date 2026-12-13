// @ts-ignore autocannon does not provide TypeScript declarations.
import autocannon from 'autocannon';

export function postcanon() {
  return autocannon({
    url: 'http:/practice.pcodes.tech/push-worker',
    connections: 1,
    //duration: 0.01,
    count: 10,

    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ code: 'print(1+1)', lang: 'python' }),
  }, (error: Error | null, result: any) => {
    if (error) {
      console.error('Autocannon POST failed:', error);
      return;
    }
    console.log('Autocannon POST results:', result);
  });
}

export function getcanon() {
  return autocannon({
    url: 'http://practice.pcodes.tech/',
    connections: 100,
    duration: 10,
    method: 'GET',
    headers: { 'content-type': 'application/json' },
  }, (error: Error | null, result: any) => {
    if (error) {
      console.error('Autocannon GET failed:', error);
      return;
    }
    console.log('Autocannon GET results:', result);
  });
}
getcanon();
