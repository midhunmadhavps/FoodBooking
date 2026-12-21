const mysql = require('mysql2/promise');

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

const tableStatements = [
	`CREATE TABLE IF NOT EXISTS dj_employee (
		employee_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
		email VARCHAR(254) NOT NULL,
		password_hash VARCHAR(255) NOT NULL,
		created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
		updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
		PRIMARY KEY (employee_id),
		UNIQUE KEY uq_dj_employee_email (email)
	) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
	`CREATE TABLE IF NOT EXISTS dj_privileged_employee_group (
		group_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
		group_name VARCHAR(120) NOT NULL,
		description VARCHAR(500) NULL,
		is_active BOOLEAN NOT NULL DEFAULT TRUE,
		created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
		updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
		PRIMARY KEY (group_id),
		UNIQUE KEY uq_dj_privileged_employee_group_name (group_name)
	) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
	`CREATE TABLE IF NOT EXISTS dj_privileged_action (
		action_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
		action_key VARCHAR(120) NOT NULL,
		action_name VARCHAR(150) NOT NULL,
		description VARCHAR(500) NULL,
		is_active BOOLEAN NOT NULL DEFAULT TRUE,
		created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
		updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
		PRIMARY KEY (action_id),
		UNIQUE KEY uq_dj_privileged_action_key (action_key)
	) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
	`CREATE TABLE IF NOT EXISTS dj_privileged_employee_group_users (
		group_user_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
		group_id BIGINT UNSIGNED NOT NULL,
		employee_id BIGINT UNSIGNED NOT NULL,
		created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
		PRIMARY KEY (group_user_id),
		UNIQUE KEY uq_dj_privileged_group_employee (group_id, employee_id),
		CONSTRAINT fk_dj_privileged_group_users_group
			FOREIGN KEY (group_id) REFERENCES dj_privileged_employee_group (group_id) ON DELETE CASCADE
	) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

async function initializeDatabase() {
	const requiredSettings = ['MYSQL_HOST', 'MYSQL_DATABASE', 'MYSQL_USER', 'MYSQL_PASSWORD'];
	const missingSettings = requiredSettings.filter((setting) => !process.env[setting]);

	if (missingSettings.length > 0) {
		throw new Error(`Missing MySQL configuration: ${missingSettings.join(', ')}`);
	}

	const setupConnection = await mysql.createConnection(mysqlConfig);
	try {
		await setupConnection.query(
			'CREATE DATABASE IF NOT EXISTS ?? CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci',
			[process.env.MYSQL_DATABASE]
		);
	} finally {
		await setupConnection.end();
	}

	const connection = await pool.getConnection();
	try {
		for (const statement of tableStatements) {
			await connection.query(statement);
		}
	} finally {
		connection.release();
	}
}

module.exports = { initializeDatabase, pool };