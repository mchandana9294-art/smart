from flask import Flask, request, jsonify
from flask_mysqldb import MySQL
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from flask_cors import CORS
import datetime
import os
from werkzeug.utils import secure_filename
from PyPDF2 import PdfReader

app = Flask(__name__)

# ---------------- CONFIGURATION ----------------
app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = 'Ram@2026'
app.config['MYSQL_DB'] = 'studygenie_db'
app.config['JWT_SECRET_KEY'] = 'super-secret-key-change-this-later'

mysql = MySQL(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)
CORS(app)

# ---------------- TEST ROUTE ----------------
@app.route('/test')
def test():
    return "TEST WORKING"


# ---------------- REGISTER ----------------
@app.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()

        first_name = data.get('first_name')
        last_name = data.get('last_name')
        email = data.get('email')
        password = data.get('password')

        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')

        cur = mysql.connection.cursor()
        cur.execute(
            "INSERT INTO users (first_name, last_name, email, password) VALUES (%s, %s, %s, %s)",
            (first_name, last_name, email, hashed_password)
        )
        mysql.connection.commit()
        cur.close()

        return jsonify({"message": "User registered successfully!"}), 201

    except Exception as e:
        print("REGISTER ERROR:", e)
        return jsonify({"error": "Registration failed"}), 400


# ---------------- LOGIN ----------------
@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        cur = mysql.connection.cursor()
        cur.execute("SELECT id, password FROM users WHERE email = %s", [email])
        user = cur.fetchone()
        cur.close()

        if user and bcrypt.check_password_hash(user[1], password):
            access_token = create_access_token(
                identity=str(user[0]),
                expires_delta=datetime.timedelta(days=1)
            )
            return jsonify({"token": access_token, "message": "Login successful"}), 200
        else:
            return jsonify({"error": "Invalid email or password"}), 401

    except Exception as e:
        print("LOGIN ERROR:", e)
        return jsonify({"error": "Login failed"}), 500


# ---------------- CREATE PROFILE ----------------
@app.route('/profile', methods=['POST'])
@jwt_required()
def create_profile():
    try:
        data = request.get_json()
        user_id = get_jwt_identity()

        title = data.get('title')
        syllabus = data.get('syllabus')
        start_date = data.get('start_date')
        end_date = data.get('end_date')
        subjects = data.get('subjects')
        current_grade = data.get('current_grade')

        cur = mysql.connection.cursor()
        cur.execute(
            """INSERT INTO user_profile 
            (user_id, title, syllabus, start_date, end_date, subjects, current_grade) 
            VALUES (%s, %s, %s, %s, %s, %s, %s)""",
            (user_id, title, syllabus, start_date, end_date, subjects, current_grade)
        )
        mysql.connection.commit()
        cur.close()

        return jsonify({"message": "Profile created successfully"}), 201

    except Exception as e:
        print("PROFILE ERROR:", e)
        return jsonify({"error": "Profile creation failed"}), 500


# ---------------- UPLOAD SYLLABUS ----------------
@app.route('/upload-syllabus', methods=['POST'])
@jwt_required()
def upload_syllabus():
    try:
        user_id = get_jwt_identity()

        if 'file' not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files['file']
        title = request.form.get('title')
        subject = request.form.get('subject')

        if not title or not subject:
            return jsonify({"error": "Missing title or subject"}), 400

        # Create user folder
        user_folder = os.path.join('uploads', f"user_{user_id}")
        os.makedirs(user_folder, exist_ok=True)

        filename = secure_filename(file.filename)
        file_path = os.path.join(user_folder, filename)
        file.save(file_path)

        # -------- Extract Text --------
        reader = PdfReader(file_path)
        text = ""

        for page in reader.pages:
            extracted = page.extract_text()
            if extracted:
                text += extracted

        # -------- Convert To Structured Data --------
        lines = text.split("\n")
        structured_data = []

        current_heading = None
        current_points = []

        for line in lines:
            clean_line = line.strip()

            if not clean_line:
                continue

            if "unit" in clean_line.lower() or len(clean_line) < 40:
                if current_heading:
                    structured_data.append({
                        "heading": current_heading,
                        "points": current_points[:3]
                    })
                current_heading = clean_line
                current_points = []
            else:
                current_points.append(clean_line)

        if current_heading:
            structured_data.append({
                "heading": current_heading,
                "points": current_points[:3]
            })

        # -------- Save To DB --------
        cur = mysql.connection.cursor()
        cur.execute(
            "INSERT INTO syllabus_uploads (user_id, title, subject, file_path) VALUES (%s, %s, %s, %s)",
            (user_id, title, subject, file_path)
        )
        mysql.connection.commit()
        cur.close()

        return jsonify({
            "message": "Syllabus uploaded successfully",
            "data": structured_data
        }), 200

    except Exception as e:
        print("UPLOAD ERROR:", e)
        return jsonify({"error": "Internal server error"}), 500


# ---------------- DASHBOARD STATS ----------------
@app.route('/dashboard-stats', methods=['GET'])
@jwt_required()
def dashboard_stats():
    try:
        user_id = get_jwt_identity()
        cur = mysql.connection.cursor()

        cur.execute("SELECT COUNT(*) FROM syllabus_uploads WHERE user_id=%s", (user_id,))
        syllabus_count = cur.fetchone()[0]

        quiz_count = 0  # future feature

        cur.close()

        return jsonify({
            "syllabus_uploaded": syllabus_count,
            "quizzes_attended": quiz_count,
            "files_uploaded": syllabus_count
        }), 200

    except Exception as e:
        print("DASHBOARD ERROR:", e)
        return jsonify({"error": "Failed to load dashboard stats"}), 500
    


# ---------------- SHOW REGISTERED ROUTES ----------------
print("REGISTERED ROUTES:")
for rule in app.url_map.iter_rules():
    print(rule)
from flask_jwt_extended import jwt_required, get_jwt_identity
from flask import jsonify

@app.route('/my-uploads', methods=['GET'])
@jwt_required()
def get_my_uploads():
    try:
        user_id = get_jwt_identity()
        cur = mysql.connection.cursor()

        cur.execute(
            "SELECT id, title, subject, file_path FROM syllabus_uploads WHERE user_id=%s",
            (user_id,)
        )

        uploads = cur.fetchall()
        cur.close()

        upload_list = []

        for row in uploads:
            upload_list.append({
                "id": row[0],
                "title": row[1],
                "subject": row[2],
                "file_path": row[3]
            })

        return jsonify(upload_list), 200

    except Exception as e:
        print("FETCH UPLOAD ERROR:", e)
        return jsonify({"error": "Failed to fetch uploads"}), 500


# ---------------- RUN APP ----------------
if __name__ == '__main__':
    app.run(debug=True)
