const fs = require('fs');

const firstNames = [
  'Aarav', 'Priya', 'Rohan', 'Sneha', 'Vikram', 'Ananya', 'Arjun', 'Kavya',
  'Ravi', 'Deepika', 'Manish', 'Neha', 'Raj', 'Pooja', 'Suresh', 'Lakshmi',
  'Amit', 'Shreya', 'Vivek', 'Divya', 'Karan', 'Ishita', 'Nitin', 'Tanya',
  'Sahil', 'Ritu', 'Aditya', 'Meera', 'Harsh', 'Juhi'
];

const lastNames = [
  'Sharma', 'Patel', 'Singh', 'Kumar', 'Verma', 'Gupta', 'Joshi', 'Mehta',
  'Reddy', 'Nair', 'Das', 'Roy', 'Chopra', 'Malhotra', 'Bose', 'Saxena'
];

const domains = ['example.com', 'mail.com', 'test.org', 'demo.net'];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const users = [];

for (let i = 1; i <= 100; i++) {
  const firstName = getRandom(firstNames);
  const lastName = getRandom(lastNames);
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@${getRandom(domains)}`;
  users.push({
    id: i,
    name: `${firstName} ${lastName}`,
    email: email
  });
}

fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
console.log('users.json generated with 100 users!'); 