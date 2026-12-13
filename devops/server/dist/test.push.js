// @ts-ignore autocannon does not provide TypeScript declarations.
import autocannon from 'autocannon';
export function postcanon() {
    return autocannon({
        url: 'http://localhost:3000/push-worker',
        connections: 10,
        duration: 10,
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ code: 'print(1+1)', lang: 'python' }),
    }, (error, result) => {
        if (error) {
            console.error('Autocannon POST failed:', error);
            return;
        }
        console.log('Autocannon POST results:', result);
    });
}
export function getcanon() {
    return autocannon({
        url: 'http://localhost:3000/',
        connections: 100,
        duration: 10,
        method: 'GET',
        headers: { 'content-type': 'application/json' },
    }, (error, result) => {
        if (error) {
            console.error('Autocannon GET failed:', error);
            return;
        }
        console.log('Autocannon GET results:', result);
    });
}
//# sourceMappingURL=test.push.js.map