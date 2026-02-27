import mysql from 'mysql2/promise';

async function checkUser() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'campuscraft'
  });

  try {
    const [rows] = await connection.execute(
      "SELECT id, name, email, usn, department, year, verified, reputation FROM users WHERE usn = ?",
      ['1NH23IS041']
    );
    
    if (rows.length > 0) {
      console.log('\n=== User Found ===');
      console.log(JSON.stringify(rows[0], null, 2));
    } else {
      console.log('\nNo user found with USN: 1NH23IS041');
    }
    
    // Also show all users
    const [allUsers] = await connection.execute(
      "SELECT id, name, email, usn, department FROM users"
    );
    console.log('\n=== All Users ===');
    console.log(JSON.stringify(allUsers, null, 2));
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await connection.end();
  }
}

checkUser();
