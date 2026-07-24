const mysql = require('mysql2/promise');

// Same random name logic from generateUsers.js
const firstNames = ['Aarav','Priya','Rohan','Sneha','Vikram','Ananya','Arjun','Kavya','Ravi','Deepika','Manish','Neha','Raj','Pooja','Suresh','Lakshmi','Amit','Shreya','Vivek','Divya','Karan','Ishita','Nitin','Tanya','Sahil','Ritu','Aditya','Meera','Harsh','Juhi'];
const lastNames = ['Sharma','Patel','Singh','Kumar','Verma','Gupta','Joshi','Mehta','Reddy','Nair','Das','Roy','Chopra','Malhotra','Bose','Saxena'];
const domains = ['example.com','mail.com','test.org','demo.net'];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function seed() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Rishank19',   
    database: 'user_directory'
  });

  console.log('Inserting 100 users...');

  for (let i = 1; i <= 100; i++) {
    const firstName = getRandom(firstNames);
    const lastName = getRandom(lastNames);
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@${getRandom(domains)}`;
    const name = `${firstName} ${lastName}`;

    await connection.execute(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name, email]
    );
  }

  await connection.end();
  console.log('Done! 100 users inserted.');
}

seed().catch(err => console.error('Error:', err));