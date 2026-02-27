import sequelize from './config/database.js';
import { User } from './models/index.js';

async function checkDatabase() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');
    
    // Find user with USN 1NH23IS041
    const user = await User.findOne({ 
      where: { usn: '1NH23IS041' },
      attributes: ['id', 'name', 'email', 'usn', 'department', 'year', 'verified', 'reputation']
    });
    
    if (user) {
      console.log('=== User Found ===');
      console.log(JSON.stringify(user.toJSON(), null, 2));
      console.log('\n⚠️  Password is hashed and cannot be retrieved for security.');
      console.log('You need to remember your password or register a new account.');
    } else {
      console.log('❌ No user found with USN: 1NH23IS041');
      console.log('This account has not been registered yet.');
    }
    
    // Show all users
    const allUsers = await User.findAll({
      attributes: ['id', 'name', 'email', 'usn', 'department', 'year']
    });
    
    console.log('\n=== All Registered Users ===');
    console.log(`Total users: ${allUsers.length}\n`);
    allUsers.forEach(u => {
      console.log(`${u.usn} - ${u.name} (${u.department}, Year ${u.year})`);
    });
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await sequelize.close();
  }
}

checkDatabase();
