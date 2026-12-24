const mysql = require('mysql2/promise');
const { tableStatements } = require('./database_schema');

const requiredSettings = [
    'MYSQL_HOST',
    'MYSQL_DATABASE',
    'MYSQL_USER',
    'MYSQL_PASSWORD',
];

const tableRenames = [
    ['fb_employee', 'fb_employee'],
    ['fb_employee_group', 'fb_employee_group'],
    ['fb_privileged_action', 'fb_privileged_action'],
    ['fb_privileged_employee_group', 'fb_privileged_employee_group'],
    ['fb_privileged_employee_group_users', 'fb_privileged_employee_group_users'],
    ['fb_clients', 'fb_customers'],
];

const mysqlConfig = {
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
};

const pool = mysql.createPool({
    ...mysqlConfig,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

async function renameLegacyTables(connection) {
    for (const [oldName, newName] of tableRenames) {
        const [oldRows] = await connection.query(
            'SELECT 1 FROM information_schema.tables WHERE table_schema = ? AND table_name = ?',
            [process.env.MYSQL_DATABASE, oldName]
        );

        if (oldRows.length === 0) {
            continue;
        }

        const [newRows] = await connection.query(
            'SELECT 1 FROM information_schema.tables WHERE table_schema = ? AND table_name = ?',
            [process.env.MYSQL_DATABASE, newName]
        );

        if (newRows.length > 0) {
            throw new Error(
                `Cannot rename ${oldName}: ${newName} already exists.`
            );
        }

        await connection.query('RENAME TABLE ?? TO ??', [oldName, newName]);
        console.log(`Renamed table ${oldName} to ${newName}.`);
    }
}

async function migrateFoodMenuCategory(connection) {
    const [columnRows] = await connection.query(
        `SELECT 1 FROM information_schema.columns
         WHERE table_schema = ? AND table_name = 'fb_foodmenu'
         AND column_name = 'foodcategory_id'`,
        [process.env.MYSQL_DATABASE]
    );

    if (columnRows.length === 0) {
        await connection.query(
            'ALTER TABLE fb_foodmenu ADD COLUMN foodcategory_id BIGINT UNSIGNED NULL'
        );
    }

    const [constraintRows] = await connection.query(
        `SELECT 1 FROM information_schema.table_constraints
         WHERE table_schema = ? AND table_name = 'fb_foodmenu'
         AND constraint_name = 'fk_fb_foodmenu_category'
         AND constraint_type = 'FOREIGN KEY'`,
        [process.env.MYSQL_DATABASE]
    );

    if (constraintRows.length === 0) {
        await connection.query(
            `ALTER TABLE fb_foodmenu
             ADD CONSTRAINT fk_fb_foodmenu_category
             FOREIGN KEY (foodcategory_id)
             REFERENCES fb_foodtype (id)`
        );
    }
}

async function initializeDatabase() {
    const missingSettings = requiredSettings.filter(
        (setting) => !process.env[setting]
    );

    if (missingSettings.length) {
        throw new Error(
            `Missing MySQL configuration: ${missingSettings.join(', ')}`
        );
    }

    const setupConnection = await mysql.createConnection(mysqlConfig);

    try {
        await setupConnection.query(
            `CREATE DATABASE IF NOT EXISTS ??
             CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
            [process.env.MYSQL_DATABASE]
        );
    } finally {
        await setupConnection.end();
    }

    const connection = await pool.getConnection();

    try {
        await renameLegacyTables(connection);

        for (const statement of tableStatements) {
            await connection.query(statement);
        }

        await migrateFoodMenuCategory(connection);

        await connection.query('DROP TABLE IF EXISTS fb_employee_session');

        console.log('Database initialized successfully.');
    } finally {
        connection.release();
    }
}

module.exports = {
    pool,
    initializeDatabase,
};
