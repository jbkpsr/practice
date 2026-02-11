const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter your name: ', (name) => {
  if (name) console.log(`Hello, ${name}!`);
  else console.log('Hello, Guest!');
  rl.close();
});