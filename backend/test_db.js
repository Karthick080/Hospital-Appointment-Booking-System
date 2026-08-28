const mysql = require('mysql2/promise');

const passwords = ['', 'root', 'admin', 'password', '1234', '123456', 'mysql'];

async function test() {
  for (const p of passwords) {
    try {
      const conn = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: p
      });
      console.log('SUCCESS with password:', p);
      await conn.end();
      return;
    } catch (e) {
      console.log('FAILED with password:', p);
    }
  }
}
test();
