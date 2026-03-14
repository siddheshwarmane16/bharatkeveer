import mysql.connector
from mysql.connector import errorcode
import os
import sqlite3
from dotenv import load_dotenv

load_dotenv()

DB_NAME = os.getenv('DB_NAME', 'army_letters')

TABLES = {}
TABLES['messages'] = (
    "CREATE TABLE `messages` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `fullName` varchar(255) NOT NULL,"
    "  `mobile` varchar(20) NOT NULL,"
    "  `email` varchar(255) NOT NULL,"
    "  `message` text NOT NULL,"
    "  `status` enum('pending','approved','rejected') DEFAULT 'pending',"
    "  `email_sent` boolean DEFAULT FALSE,"
    "  `email_sent_at` datetime DEFAULT NULL,"
    "  `submittedAt` datetime DEFAULT CURRENT_TIMESTAMP,"
    "  PRIMARY KEY (`id`)"
    ") ENGINE=InnoDB")

def create_database(cursor):
    try:
        cursor.execute(
            "CREATE DATABASE {} DEFAULT CHARACTER SET 'utf8'".format(DB_NAME))
    except mysql.connector.Error as err:
        print(f"Failed creating database: {err}")
        exit(1)

def setup_sqlite():
    print("--- Army Letters SQLite Setup ---")
    try:
        conn = sqlite3.connect('army_letters.db')
        cursor = conn.cursor()
        for table_name in TABLES:
            print(f"Creating SQLite table {table_name}: ", end='')
            # SQLite specific adjustments:
            # 1. id int(11) NOT NULL AUTO_INCREMENT -> id INTEGER PRIMARY KEY AUTOINCREMENT
            # 2. remove existing PRIMARY KEY (id) clause
            desc = TABLES[table_name]
            # SQLite specific adjustments:
            # 1. id int(11) NOT NULL AUTO_INCREMENT -> id INTEGER PRIMARY KEY AUTOINCREMENT
            desc = desc.replace("`id` int(11) NOT NULL AUTO_INCREMENT,", "id INTEGER PRIMARY KEY AUTOINCREMENT,")
            # 2. remove existing PRIMARY KEY (id) clause
            desc = desc.replace("PRIMARY KEY (`id`)", "")
            # 3. Handle ENUM types (SQLite uses TEXT or VARCHAR)
            if "enum" in desc.lower():
                import re
                desc = re.sub(r"enum\([^)]+\)", "varchar(20)", desc)
            # 4. Cleanup MySQL specifics
            desc = desc.replace("`", "").replace("ENGINE=InnoDB", "")
            # 5. Handle trailing commas before closing parenthesis
            desc = re.sub(r",\s*\)", ")", desc)
            
            cursor.execute(desc)
            print("OK")
        conn.commit()
        conn.close()
    except Exception as e:
        print(f"SQLite Setup Error: {e}")

def setup():
    db_type = os.getenv('DB_TYPE', 'sqlite').lower()
    if db_type == 'sqlite':
        setup_sqlite()
        return

    print("--- Army Letters DB Setup ---")
    print(f"Attempting to connect to host: {os.getenv('DB_HOST', 'localhost')}")
    print(f"Target Database: {DB_NAME}")
    print("Ensure your MySQL service is running and .env file is configured.")
    
    try:
        cnx = mysql.connector.connect(
            user=os.getenv('DB_USER', 'root'),
            password=os.getenv('DB_PASSWORD', ''),
            host=os.getenv('DB_HOST', 'localhost')
        )
        cursor = cnx.cursor()
    except mysql.connector.Error as err:
        print(f"Connection failed: {err}")
        return

    try:
        cursor.execute(f"USE {DB_NAME}")
    except mysql.connector.Error as err:
        if err.errno == errorcode.ER_BAD_DB_ERROR:
            create_database(cursor)
            print(f"Database {DB_NAME} created successfully.")
            cnx.database = DB_NAME
        else:
            print(err)
            exit(1)

    for table_name in TABLES:
        table_description = TABLES[table_name]
        try:
            print(f"Creating table {table_name}: ", end='')
            cursor.execute(table_description)
        except mysql.connector.Error as err:
            if err.errno == errorcode.ER_TABLE_EXISTS_ERROR:
                print("already exists.")
            else:
                print(err.msg)
        else:
            print("OK")

    cursor.close()
    cnx.close()

if __name__ == "__main__":
    setup()
