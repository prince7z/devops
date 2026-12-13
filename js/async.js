// const fs = require('node:fs/promises');

// const v = fs.readFile('./readme.txt', 'utf8').then(data => {
//     console.log('readme.txt:', data);
// });
// const x = fs.readFile('./b.txt', 'utf8').then(data => {
//     console.log('b.txt:', data);
// });


// console.log('Reading files...');

// Promise.all([v, x])
//     .then(() => {
//         console.log('Done reading');
//     })
//     .catch(err => {
//         console.error('Could not read a file:', err);
//     });

function callapi(data){
    const random = Math.floor(Math.random() * 1000);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(data);
        }, random);
    });
}


function getAccount(){
   return new Promise((resolve) => {
       console.log('Fetching account...'); 
       callapi({ id: 1, name: 'John Doe' }).then(resolve);
   });
}
function getOrders(){
    return new Promise((resolve) => {
        console.log('Fetching orders...');
        callapi([{ id: 1, item: 'Laptop' }, { id: 2, item: 'Phone' }]).then(resolve);
    });
}
function getShipping(){
    return new Promise((resolve) => {
        console.log('Fetching shipping...');
        callapi({ id: 1, method: 'UPS' }).then(resolve);
    });
}
let start = Date.now();


const [account, orders, shipping] = await Promise.all([
    
    getAccount(),
    getOrders(),
    getShipping()
]);

const data = { account, orders, shipping };
console.log('Time taken:', Date.now() - start);
console.log('Data:', data);

