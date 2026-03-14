from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
import threading
import time
import sqlite3
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

DB_TYPE = os.getenv('DB_TYPE', 'sqlite').lower() # Default to sqlite for portability

# Database Configuration
db_config = {
    'host': os.getenv('DB_HOST', 'localhost'),
    'user': os.getenv('DB_USER', 'root'),
    'password': os.getenv('DB_PASSWORD', ''),
    'database': os.getenv('DB_NAME', 'army_letters')
}

pending_emails = {} # Store cancellation events for undo logic

def get_db_connection():
    if DB_TYPE == 'mysql':
        try:
            return mysql.connector.connect(**db_config)
        except Exception as e:
            print(f"MySQL Connection failed: {e}. Falling back to SQLite.")
            return sqlite3.connect('army_letters.db')
    else:
        conn = sqlite3.connect('army_letters.db')
        conn.row_factory = sqlite3.Row # To support dictionary-like access
        return conn

def send_approval_email(msg_data):
    try:
        sender_email = str(os.getenv('SMTP_EMAIL', ''))
        sender_password = str(os.getenv('SMTP_PASSWORD', ''))
        recipient_email = str(os.getenv('RECIPIENT_EMAIL', ''))
        
        msg = MIMEMultipart()
        msg['From'] = sender_email
        msg['To'] = recipient_email
        msg['Cc'] = msg_data['email'] or ''
        msg['Subject'] = "New Support Message for Indian Army Personnel"
        
        body = f"""Dear Indian Army Team,

A citizen has submitted a message of appreciation through the BharatKeVeer platform.

Sender Details:
Name: {msg_data['fullName']}
Mobile: {msg_data['mobile']}
Email: {msg_data['email']}

Message:
"{msg_data['message']}"

This message was reviewed and approved by the BharatKeVeer admin team before forwarding.

With respect and gratitude,
BharatKeVeer Platform
"""
        msg.attach(MIMEText(body, 'plain'))
        
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
            server.login(sender_email, sender_password)
            server.send_message(msg)
            
        # Log success in DB
        conn = get_db_connection()
        cursor = conn.cursor()
        if DB_TYPE == 'sqlite' or not hasattr(cursor, 'execute'): # Fallback logic
            # For SQLite (cursor is from sqlite3)
            cursor.execute(
                "UPDATE messages SET email_sent = ?, email_sent_at = ? WHERE id = ?",
                (1, datetime.now(), msg_data['id'])
            )
        else:
            # For MySQL
            cursor.execute(
                "UPDATE messages SET email_sent = TRUE, email_sent_at = %s WHERE id = %s",
                (datetime.now(), msg_data['id'])
            )
        conn.commit()
        cursor.close()
        conn.close()
        print(f"Approval email sent for message {msg_data['id']}")
        
    except Exception as e:
        print(f"Error sending approval email: {e}")

def send_rejection_email(msg_data):
    try:
        sender_email = str(os.getenv('SMTP_EMAIL', ''))
        sender_password = str(os.getenv('SMTP_PASSWORD', ''))
        
        msg = MIMEMultipart()
        msg['From'] = sender_email
        msg['To'] = msg_data['email'] or ''
        msg['Subject'] = "Update Regarding Your BharatKeVeer Submission"
        
        body = f"""Dear {msg_data['fullName']},

Thank you for taking the time to write a message of support for Indian Army personnel.

After review, we regret to inform you that your message could not be approved for forwarding at this time due to certain moderation guidelines.

If you believe this was an error or need further clarification, please contact our support team.

We appreciate your intention to support our soldiers.

Warm regards,
BharatKeVeer Support Team
"""
        msg.attach(MIMEText(body, 'plain'))
        
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
            server.login(sender_email, sender_password)
            server.send_message(msg)
            
        print(f"Rejection email sent for message {msg_data['id']}")
        
    except Exception as e:
        print(f"Error sending rejection email: {e}")

def delayed_email_trigger(msg_id, action_type):
    # Wait for 10 seconds before sending
    time.sleep(10)
    
    if msg_id in pending_emails:
        # Check if the undo flag was set
        if pending_emails[msg_id].is_set():
            print(f"Email cancelled for message {msg_id}")
            pending_emails.pop(msg_id, None)
            return
            
        # Fetch message data for the email
        conn = get_db_connection()
        if DB_TYPE == 'sqlite':
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM messages WHERE id = ?", (msg_id,))
            row = cursor.fetchone()
            msg_data = dict(row) if row else None
        else:
            cursor = conn.cursor(dictionary=True) # type: ignore
            cursor.execute("SELECT * FROM messages WHERE id = %s", (msg_id,))
            msg_data = cursor.fetchone()
        cursor.close()
        conn.close()
        
        if msg_data:
            if action_type == 'approved':
                send_approval_email(msg_data)
            elif action_type == 'rejected':
                send_rejection_email(msg_data)
        
        pending_emails.pop(msg_id, None)

@app.route('/api/messages', methods=['GET'])
def get_messages():
    try:
        conn = get_db_connection()
        if DB_TYPE == 'sqlite':
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM messages ORDER BY submittedAt DESC")
            messages = [dict(row) for row in cursor.fetchall()]
        else:
            cursor = conn.cursor(dictionary=True) # type: ignore
            cursor.execute("SELECT * FROM messages ORDER BY submittedAt DESC")
            messages = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify(messages)
    except Error as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/messages', methods=['POST'])
def create_message():
    data = request.json
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        if DB_TYPE == 'sqlite':
            cursor.execute(
                "INSERT INTO messages (fullName, mobile, email, message, status) VALUES (?, ?, ?, ?, ?)",
                (data['fullName'], data['mobile'], data['email'], data['message'], 'pending')
            )
        else:
            cursor.execute(
                "INSERT INTO messages (fullName, mobile, email, message, status) VALUES (%s, %s, %s, %s, %s)",
                (data['fullName'], data['mobile'], data['email'], data['message'], 'pending')
            )
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"message": "Salute received successfully!"}), 201
    except Error as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/messages/<int:msg_id>/status', methods=['PATCH'])
def update_message_status(msg_id):
    data = request.json
    new_status = data.get('status') # 'approved' or 'rejected'
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        if DB_TYPE == 'sqlite':
            cursor.execute("UPDATE messages SET status = ? WHERE id = ?", (new_status, msg_id))
        else:
            cursor.execute("UPDATE messages SET status = %s WHERE id = %s", (new_status, msg_id))
        conn.commit()
        cursor.close()
        conn.close()
        
        # Start the 10-second undo timer
        cancel_event = threading.Event()
        pending_emails[msg_id] = cancel_event
        threading.Thread(target=delayed_email_trigger, args=(msg_id, new_status)).start()
        
        return jsonify({"message": f"Message {new_status} successfully. Undo available for 10s."})
    except Error as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/messages/<int:msg_id>/undo', methods=['POST'])
def undo_action(msg_id):
    if msg_id in pending_emails:
        pending_emails[msg_id].set()
        
        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            if DB_TYPE == 'sqlite':
                cursor.execute("UPDATE messages SET status = 'pending' WHERE id = ?", (msg_id,))
            else:
                cursor.execute("UPDATE messages SET status = 'pending' WHERE id = %s", (msg_id,))
            conn.commit()
            cursor.close()
            conn.close()
            return jsonify({"message": "Action undone successfully!"})
        except Error as e:
            return jsonify({"error": str(e)}), 500
    else:
        return jsonify({"error": "Undo window expired or not found."}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
