// Test database connection and tables
const pool = require('./Config/db');

async function testDatabase() {
  try {
    console.log('\n=== Testing Database Connection ===\n');
    
    // Get connection
    const connection = await pool.getConnection();
    console.log('✅ Connected to database\n');
    
    // Check if users table exists
    const [tables] = await connection.query(
      "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users'",
      [process.env.DB_NAME || 'lms']
    );
    
    if (tables.length === 0) {
      console.log('❌ Users table does NOT exist\n');
      console.log('Creating users table...\n');
      
      await connection.query(`
        CREATE TABLE users (
          id INT UNSIGNED NOT NULL AUTO_INCREMENT,
          username VARCHAR(100) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
      `);
      
      console.log('✅ Users table created successfully\n');
    } else {
      console.log('✅ Users table exists\n');
      
      // Show table structure
      const [columns] = await connection.query('DESCRIBE users');
      console.log('Table structure:');
      columns.forEach(col => {
        console.log(`  - ${col.Field}: ${col.Type}`);
      });
      console.log('');
    }
    
    connection.release();
    console.log('=== Database Test Complete ===\n');
    process.exit(0);
  } catch (err) {
    console.error('❌ Database Error:', err.message);
    console.error(err);
    process.exit(1);
  }
}

testDatabase();
