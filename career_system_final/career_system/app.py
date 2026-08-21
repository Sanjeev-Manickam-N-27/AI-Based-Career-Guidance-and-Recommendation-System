from flask import Flask, request, session, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import bcrypt
import PyPDF2
import joblib
import pandas as pd
from datetime import datetime
from bson.objectid import ObjectId
import os
import re

app = Flask(__name__)
app.secret_key = 'super_secret_career_key'
CORS(app, supports_credentials=True)

# MongoDB setup
client = MongoClient('mongodb://127.0.0.1:27017/')
db = client['career_guidance_db']
users_collection = db['users']
results_collection = db['results']
tests_collection = db['tests']
projects_collection = db['projects']
test_history_collection = db['test_history']

from questions import SKILL_QUESTIONS
from scraper import scrape_linkedin_jobs

# Load model
try:
    model = joblib.load('model.pkl')
except Exception as e:
    print(f"Warning: Model not loaded. Run model.py first. Error: {e}")
    model = None

# Predefined skills mapping
ALL_SKILLS = ['Python', 'ML', 'Statistics', 'HTML', 'CSS', 'Java', 'SQL']

EXTRACTION_KEYWORDS = {
    'python': 'Python',
    'machine learning': 'Machine Learning',
    'deep learning': 'Deep Learning',
    'html': 'HTML',
    'css': 'CSS',
    'javascript': 'JavaScript',
    'react': 'React',
    'node.js': 'Node.js',
    'sql': 'SQL',
    'mongodb': 'MongoDB',
    'java': 'Java',
    'ml': 'ML'
}

ML_MAPPING = {
    'Python': 'Python',
    'ML': 'ML',
    'Machine Learning': 'ML',
    'Deep Learning': 'ML',
    'HTML': 'HTML',
    'CSS': 'CSS',
    'JavaScript': 'HTML',
    'React': 'HTML',
    'Node.js': 'Java',
    'SQL': 'SQL',
    'MongoDB': 'SQL',
    'Java': 'Java'
}
CAREER_SKILLS = {
    'Data Scientist': ['Python', 'ML', 'Statistics', 'SQL'],
    'Web Developer': ['HTML', 'CSS', 'SQL'],
    'Full Stack Developer': ['HTML', 'CSS', 'Java', 'SQL', 'Python'],
    'Android Developer': ['Java', 'SQL'],
    'ML Engineer': ['Python', 'ML', 'Statistics', 'Java']
}

CAREER_ROADMAPS = {
    'Data Scientist': ['Learn Python basics', 'Study Statistics & Probability', 'Master Data Manipulation (Pandas/NumPy)', 'Learn Machine Learning algorithms', 'Build Portfolio Projects'],
    'Web Developer': ['Learn HTML & CSS', 'Master JavaScript', 'Learn a Frontend Framework (React/Vue)', 'Understand Backend Basics & Databases', 'Deploy Web Applications'],
    'Full Stack Developer': ['Master Frontend (HTML/CSS/JS)', 'Learn Backend (Node.js/Python/Java)', 'Understand Relational Databases (SQL)', 'Learn System Design Basics', 'Build Full-Stack Projects'],
    'Android Developer': ['Learn Java/Kotlin basics', 'Understand Android Studio & SDK', 'Learn UI Design for Mobile', 'Work with APIs & Local Databases', 'Publish to Google Play Store'],
    'ML Engineer': ['Master Python & Software Engineering', 'Learn Machine Learning Concepts', 'Understand Deep Learning Frameworks (TensorFlow/PyTorch)', 'Learn Model Deployment (Docker/Cloud)', 'Build End-to-End ML Pipelines']
}

CAREER_COURSES = {
    'Data Scientist': ['Coursera: IBM Data Science Professional', 'Udemy: Python for Data Science and Machine Learning'],
    'Web Developer': ['Udemy: The Web Developer Bootcamp', 'freeCodeCamp: Responsive Web Design'],
    'Full Stack Developer': ['Coursera: Full-Stack Web Development with React', 'Udemy: The Complete Web Development Bootcamp'],
    'Android Developer': ['Udacity: Android Kotlin Developer', 'Coursera: Android App Development'],
    'ML Engineer': ['Coursera: Machine Learning by Andrew Ng', 'Udacity: Machine Learning Engineer Nanodegree']
}

CAREER_TWINS = {
    'Data Scientist': {
        'title': 'Senior Data Scientist',
        'skills_gained': ['Deep Learning', 'Big Data Engineering', 'Advanced MLOps'],
        'salary_range': '$130k - $180k',
        'daily_tasks': 'Leading a team to build predictive models, optimizing data pipelines, and presenting insights to stakeholders.',
        'growth_path': 'Lead Data Scientist -> Head of Data'
    },
    'Web Developer': {
        'title': 'Senior Frontend Engineer',
        'skills_gained': ['Advanced React/Vue', 'WebAssembly', 'Performance Optimization'],
        'salary_range': '$100k - $150k',
        'daily_tasks': 'Architecting scalable web applications, mentoring junior devs, and defining frontend best practices.',
        'growth_path': 'Frontend Architect -> Engineering Manager'
    },
    'Full Stack Developer': {
        'title': 'Principal Software Engineer',
        'skills_gained': ['System Design', 'Cloud Architecture', 'Microservices'],
        'salary_range': '$140k - $200k',
        'daily_tasks': 'Designing distributed systems, leading cross-functional teams, and making critical tech stack decisions.',
        'growth_path': 'Engineering Manager -> VP of Engineering'
    },
    'Android Developer': {
        'title': 'Lead Mobile Engineer',
        'skills_gained': ['Advanced Kotlin', 'Jetpack Compose', 'Mobile System Design'],
        'salary_range': '$120k - $170k',
        'daily_tasks': 'Owning the mobile app architecture, optimizing app performance, and leading feature development.',
        'growth_path': 'Mobile Architect -> Director of Mobile Engineering'
    },
    'ML Engineer': {
        'title': 'Principal ML Engineer',
        'skills_gained': ['Large Language Models', 'Distributed Training', 'Edge AI'],
        'salary_range': '$150k - $220k',
        'daily_tasks': 'Scaling ML infrastructure, designing novel AI solutions, and collaborating with research teams.',
        'growth_path': 'Director of AI -> Chief AI Officer'
    }
}

CAREER_MENTORS = {
    'Data Scientist': [
        {
            'name': 'Andrew Ng',
            'role': 'AI Pioneer & Co-founder of Coursera',
            'achievements': 'Led Google Brain, Chief Scientist at Baidu.',
            'relevance': 'His foundational courses have taught millions the basis of data and machine learning.',
            'advice': 'Focus on deep fundamentals and keep building end-to-end projects.'
        },
        {
            'name': 'Yann LeCun',
            'role': 'Chief AI Scientist at Meta',
            'achievements': 'Turing Award winner, pioneer of Convolutional Neural Networks.',
            'relevance': 'His work is the bedrock of modern computer vision and deep learning.',
            'advice': 'Stay curious and do not be afraid to challenge the consensus.'
        }
    ],
    'Web Developer': [
        {
            'name': 'Tim Berners-Lee',
            'role': 'Inventor of the World Wide Web',
            'achievements': 'Created the first web browser and web server.',
            'relevance': 'Understanding the foundational vision of the web gives context to modern web architecture.',
            'advice': 'The Web is for everyone; build accessible and open standards.'
        },
        {
            'name': 'Dan Abramov',
            'role': 'Software Engineer & React Core Team Alum',
            'achievements': 'Co-authored Redux and Create React App.',
            'relevance': 'A primary figure in modern frontend development ecosystems.',
            'advice': 'It is okay not to know everything. Focus on understanding the "why" behind tools.'
        }
    ],
    'Full Stack Developer': [
        {
            'name': 'Guillermo Rauch',
            'role': 'CEO of Vercel',
            'achievements': 'Created Next.js, socket.io, and Mongoose.',
            'relevance': 'Pioneered the modern serverless and edge-computing web framework ecosystem.',
            'advice': 'Make the right thing the easy thing for developers.'
        },
        {
            'name': 'Evan You',
            'role': 'Creator of Vue.js & Vite',
            'achievements': 'Built one of the most popular JS frameworks and ultra-fast build tools.',
            'relevance': 'Shows the power of combining great developer experience with high performance.',
            'advice': 'Start small, solve your own problems, and scale as the community grows.'
        }
    ],
    'Android Developer': [
        {
            'name': 'Jake Wharton',
            'role': 'Android Engineer Extraordinaire',
            'achievements': 'Authored ButterKnife, Retrofit, and Dagger contributions.',
            'relevance': 'The backbone of open-source Android development tools.',
            'advice': 'Read the source code. Understanding the abstractions makes you a better engineer.'
        },
        {
            'name': 'Reto Meier',
            'role': 'Developer Advocate at Google',
            'achievements': 'Author of "Professional Android Application Development".',
            'relevance': 'Key educator in teaching Android best practices globally.',
            'advice': 'Build apps that respect the user’s battery, memory, and time.'
        }
    ],
    'ML Engineer': [
        {
            'name': 'Andrej Karpathy',
            'role': 'AI Researcher & Educator',
            'achievements': 'Former Director of AI at Tesla, Founding member at OpenAI.',
            'relevance': 'Bridges the gap between hardcore ML research and practical, educational software engineering.',
            'advice': 'Neural networks are optimization problems; understand the gradients.'
        },
        {
            'name': 'Fei-Fei Li',
            'role': 'Co-Director of Stanford HAI',
            'achievements': 'Inventor of ImageNet, revolutionized deep learning for vision.',
            'relevance': 'Pioneered the use of massive datasets to train large-scale neural networks.',
            'advice': 'AI should be human-centered and designed to enhance human capabilities.'
        }
    ]
}

CAREER_RISK_METRICS = {
    'Data Scientist': {
        'demand_level': 'High',
        'automation_risk': 'Moderate',
        'future_growth': '36%',
        'industry_stability': 'High',
        'scores': [90, 40, 85, 80]
    },
    'Web Developer': {
        'demand_level': 'Moderate',
        'automation_risk': 'High',
        'future_growth': '16%',
        'industry_stability': 'Moderate',
        'scores': [70, 75, 65, 60]
    },
    'Full Stack Developer': {
        'demand_level': 'High',
        'automation_risk': 'Low',
        'future_growth': '25%',
        'industry_stability': 'High',
        'scores': [85, 20, 75, 85]
    },
    'Android Developer': {
        'demand_level': 'Moderate',
        'automation_risk': 'Moderate',
        'future_growth': '18%',
        'industry_stability': 'Moderate',
        'scores': [65, 45, 60, 65]
    },
    'ML Engineer': {
        'demand_level': 'High',
        'automation_risk': 'Low',
        'future_growth': '40%',
        'industry_stability': 'High',
        'scores': [95, 10, 90, 85]
    }
}


CAREER_SIMULATIONS = {
    'Data Scientist': [
        {
            'scenario': 'You receive a messy, incomplete dataset from the marketing team. What is your first step?',
            'options': [
                {'text': 'Build a Random Forest model directly.', 'score': 0, 'feedback': 'Incorrect. Models trained on bad data perform poorly.'},
                {'text': 'Drop all rows with missing values.', 'score': 5, 'feedback': 'Okay, but you might lose valuable data. Imputation is often better.'},
                {'text': 'Perform Exploratory Data Analysis and clean the data.', 'score': 10, 'feedback': 'Perfect! EDA and cleaning are crucial first steps.'}
            ]
        },
        {
            'scenario': 'Your model is overfitting to the training data. How do you fix it?',
            'options': [
                {'text': 'Add more complex features.', 'score': 0, 'feedback': 'Adding complexity usually increases overfitting.'},
                {'text': 'Use regularization techniques (like L1/L2).', 'score': 10, 'feedback': 'Excellent! Regularization penalizes complex models.'},
                {'text': 'Train for more epochs.', 'score': 0, 'feedback': 'Training longer will likely make the overfitting worse.'}
            ]
        }
    ],
    'Web Developer': [
        {
            'scenario': 'The website takes 5 seconds to load on mobile devices. What do you do?',
            'options': [
                {'text': 'Add a loading spinner.', 'score': 5, 'feedback': 'A spinner improves UX, but doesn\'t fix the underlying speed issue.'},
                {'text': 'Optimize images and minify CSS/JS.', 'score': 10, 'feedback': 'Great! Optimizing assets is the best way to improve load times.'},
                {'text': 'Tell the users to get faster internet.', 'score': 0, 'feedback': 'Terrible idea. Accessibility and performance are your responsibility.'}
            ]
        },
        {
            'scenario': 'A user reports a bug that only happens on Safari. How do you approach this?',
            'options': [
                {'text': 'Ignore it, most users use Chrome.', 'score': 0, 'feedback': 'Cross-browser compatibility is essential.'},
                {'text': 'Use a Safari emulator to reproduce and debug.', 'score': 10, 'feedback': 'Spot on! Always reproduce the bug in the specific environment.'},
                {'text': 'Rewrite the entire feature.', 'score': 0, 'feedback': 'Overkill and a waste of time. Debug the specific issue first.'}
            ]
        }
    ],
    'Full Stack Developer': [
        {
            'scenario': 'The database queries are timing out under heavy traffic. What is the immediate fix?',
            'options': [
                {'text': 'Restart the server.', 'score': 0, 'feedback': 'A temporary band-aid. The problem will just return.'},
                {'text': 'Add caching (e.g., Redis) and optimize indexes.', 'score': 10, 'feedback': 'Correct! Caching and indexing are the best ways to scale database reads.'},
                {'text': 'Switch to a NoSQL database.', 'score': 5, 'feedback': 'Might work long-term, but it is a massive rewrite for an immediate problem.'}
            ]
        },
        {
            'scenario': 'You are tasked with building a new authentication system. How do you start?',
            'options': [
                {'text': 'Write your own crypto and hashing algorithms.', 'score': 0, 'feedback': 'Never roll your own crypto! It is extremely risky.'},
                {'text': 'Store passwords in plain text for easy recovery.', 'score': 0, 'feedback': 'Absolute security disaster.'},
                {'text': 'Use an established library or service (like bcrypt or Auth0).', 'score': 10, 'feedback': 'Perfect. Standard libraries have been battle-tested for security.'}
            ]
        }
    ],
    'Android Developer': [
        {
            'scenario': 'Your app is draining the user\'s battery very quickly. What is the likely culprit?',
            'options': [
                {'text': 'The app icon is too colorful.', 'score': 0, 'feedback': 'Icon color has no measurable impact on battery.'},
                {'text': 'Background location tracking is running constantly.', 'score': 10, 'feedback': 'Correct! Constant GPS usage is a massive battery drain.'},
                {'text': 'The app is using local SQLite instead of SharedPreferences.', 'score': 0, 'feedback': 'Database choice rarely causes massive battery drain.'}
            ]
        },
        {
            'scenario': 'The UI freezes for a few seconds when downloading an image. How do you fix it?',
            'options': [
                {'text': 'Move the download task to a background thread.', 'score': 10, 'feedback': 'Yes! Never block the main UI thread with network operations.'},
                {'text': 'Tell the user to wait.', 'score': 0, 'feedback': 'Poor UX. The OS might even show an Application Not Responding (ANR) error.'},
                {'text': 'Compress the image so it downloads faster.', 'score': 5, 'feedback': 'Helps a bit, but the fundamental issue of blocking the UI thread remains.'}
            ]
        }
    ],
    'ML Engineer': [
        {
            'scenario': 'You need to deploy a 10GB transformer model to production. What is the best strategy?',
            'options': [
                {'text': 'Put the entire model in a single Docker container.', 'score': 5, 'feedback': 'Possible, but it will be slow and expensive to scale.'},
                {'text': 'Use model quantization and a dedicated serving framework (like TorchServe).', 'score': 10, 'feedback': 'Excellent! Quantization reduces size, and serving frameworks optimize inference.'},
                {'text': 'Run the model directly on the user\'s mobile device.', 'score': 0, 'feedback': 'A 10GB model will crash almost any mobile device.'}
            ]
        },
        {
            'scenario': 'Your production model\'s accuracy drops significantly after 3 months. What happened?',
            'options': [
                {'text': 'The model forgot what it learned.', 'score': 0, 'feedback': 'Models don\'t "forget" unless retrained incorrectly.'},
                {'text': 'Data drift: the real-world data changed over time.', 'score': 10, 'feedback': 'Spot on! This is why continuous monitoring and retraining are necessary.'},
                {'text': 'The server hardware degraded.', 'score': 0, 'feedback': 'Hardware degradation affects speed, not accuracy.'}
            ]
        }
    ]
}

@app.route('/api/user', methods=['GET'])
def get_user():
    if 'username' in session:
        return jsonify({'loggedIn': True, 'username': session['username'], 'role': session.get('role')})
    return jsonify({'loggedIn': False}), 401

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    role = data.get('role')

    if not isinstance(username, str) or not re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', username):
        return jsonify({'error': 'Please enter a valid email address.'}), 400
    
    if users_collection.find_one({'username': username}):
        return jsonify({'error': 'Username already exists!'}), 400
        
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    users_collection.insert_one({
        'username': username,
        'password': hashed_password,
        'role': role
    })
    return jsonify({'message': 'Registration successful!'}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    
    user = users_collection.find_one({'username': username})
    
    if user and bcrypt.checkpw(password.encode('utf-8'), user['password']):
        session['username'] = user['username']
        session['role'] = user['role']
        return jsonify({'message': 'Login successful', 'role': user['role']}), 200
    else:
        return jsonify({'error': 'Invalid credentials!'}), 401

@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'message': 'Logged out successfully'}), 200

@app.route('/api/dashboard_student', methods=['GET'])
def dashboard_student():
    if 'username' not in session or session.get('role') != 'student':
        return jsonify({'error': 'Unauthorized'}), 401
        
    user_results = list(results_collection.find({'username': session['username']}, {'_id': 1, 'timestamp': 1, 'predicted_career': 1, 'match_percentage': 1}).sort('timestamp', -1))
    
    # Convert ObjectIds to strings
    for res in user_results:
        res['_id'] = str(res['_id'])
        
    return jsonify({'results': user_results, 'username': session['username']})

@app.route('/api/get-results', methods=['GET'])
def get_results():
    if 'username' not in session or session.get('role') != 'parent':
        return jsonify({'error': 'Unauthorized'}), 401
        
    student_username = request.args.get('student_username')
    
    if not student_username:
        return jsonify({'error': 'Missing student_username parameter'}), 400
    
    student = users_collection.find_one({'username': student_username, 'role': 'student'})
    if student:
        student_results = list(results_collection.find({'username': student_username}, {'_id': 1, 'timestamp': 1, 'predicted_career': 1, 'match_percentage': 1}).sort('timestamp', -1))
        for res in student_results:
            res['_id'] = str(res['_id'])
        return jsonify({'results': student_results, 'searched_student': student_username})
    else:
        return jsonify({'error': 'Student not found.'}), 404

@app.route('/api/skills', methods=['GET'])
def get_skills():
    return jsonify({'skills': ALL_SKILLS})

def extract_skills_from_pdf(pdf_file):
    skills_found = set()
    try:
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text().lower()
            
        for skill in ALL_SKILLS:
            if skill.lower() in text:
                skills_found.add(skill)
    except Exception as e:
        print(f"Error reading PDF: {e}")
    return skills_found

@app.route('/api/predict', methods=['POST'])
def predict():
    if 'username' not in session or session.get('role') != 'student':
        return jsonify({'error': 'Unauthorized'}), 401
        
    # Get form data from multipart
    selected_skills = request.form.get('skills', '').split(',')
    if selected_skills == ['']:
        selected_skills = []
        
    # Fetch project extracted skills and merge
    projects = list(projects_collection.find({'username': session['username']}))
    project_skills = set()
    for p in projects:
        for skill in p.get('extracted_skills', []):
            project_skills.add(skill)
            
    selected_skills = list(set(selected_skills) | project_skills)
        
    # Calculate quiz score
    quiz_score = 0
    for i in range(1, 4):
        val = request.form.get(f'q{i}')
        if val:
            quiz_score += int(val)
            
    # Process PDF
    if 'resume' in request.files:
        resume_file = request.files['resume']
        if resume_file.filename != '':
            pdf_skills = extract_skills_from_pdf(resume_file)
            selected_skills = list(set(selected_skills) | pdf_skills)
            
    # Create feature vector (Map extracted skills to ML features)
    ml_features_set = set()
    for skill in selected_skills:
        if skill in ML_MAPPING:
            ml_features_set.add(ML_MAPPING[skill])
        elif skill in ALL_SKILLS:
            ml_features_set.add(skill)
            
    features = []
    for skill in ALL_SKILLS:
        features.append(1 if skill in ml_features_set else 0)
    features.append(quiz_score)
    
    # Predict
    if model is None:
        return jsonify({'error': 'Model not loaded properly.'}), 500
        
    prediction = model.predict([features])[0]
    
    # Calculate Match and Gap
    required_skills = CAREER_SKILLS.get(prediction, [])
    user_skills_set = set(selected_skills)
    required_skills_set = set(required_skills)
    
    missing_skills = list(required_skills_set - user_skills_set)
    overlap = required_skills_set.intersection(user_skills_set)
    
    match_percentage = 0
    if len(required_skills) > 0:
        match_percentage = int((len(overlap) / len(required_skills)) * 100)
        
    roadmap = CAREER_ROADMAPS.get(prediction, [])
    courses = CAREER_COURSES.get(prediction, [])
    twin = CAREER_TWINS.get(prediction, {})
    mentors = CAREER_MENTORS.get(prediction, [])
    simulation = CAREER_SIMULATIONS.get(prediction, [])
    
    return jsonify({
        'predicted_career': prediction,
        'match_percentage': match_percentage,
        'skill_gap': missing_skills,
        'roadmap': roadmap,
        'courses': courses,
        'twin': twin,
        'mentors': mentors,
        'simulation': simulation,
        'selected_skills': selected_skills,
        'quiz_score': quiz_score
    }), 200

@app.route('/api/add-project', methods=['POST'])
def add_project():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    data = request.json
    title = data.get('title', '')
    description = data.get('description', '')
    technologies = data.get('technologies', '')
    github_link = data.get('github_link', '')
    
    extracted_skills = set()
    text_to_search = (description + " " + technologies).lower()
    
    for keyword, skill_name in EXTRACTION_KEYWORDS.items():
        if keyword in text_to_search:
            extracted_skills.add(skill_name)
            
    project_doc = {
        'username': session['username'],
        'title': title,
        'description': description,
        'technologies': technologies,
        'github_link': github_link,
        'extracted_skills': list(extracted_skills),
        'timestamp': datetime.now()
    }
    
    projects_collection.insert_one(project_doc)
    return jsonify({'message': 'Project added successfully', 'extracted_skills': list(extracted_skills)}), 200

@app.route('/api/get-projects', methods=['GET'])
def get_projects():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    projects = list(projects_collection.find({'username': session['username']}).sort('timestamp', -1))
    for p in projects:
        p['_id'] = str(p['_id'])
        
    return jsonify({'projects': projects}), 200

@app.route('/api/extract-skills', methods=['GET'])
def get_extracted_skills():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    projects = list(projects_collection.find({'username': session['username']}))
    all_extracted = set()
    for p in projects:
        for skill in p.get('extracted_skills', []):
            all_extracted.add(skill)
            
    return jsonify({'extracted_skills': list(all_extracted)}), 200

@app.route('/api/reset-result', methods=['POST'])
def reset_result():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    # Mark previous results as inactive so they don't interfere, but keep them in DB
    results_collection.update_many(
        {'username': session['username']},
        {'$set': {'is_active': False}}
    )
    
    return jsonify({'message': 'Results reset successfully'}), 200

@app.route('/api/save-result', methods=['POST'])
def save_result():
    if 'username' not in session or session.get('role') != 'student':
        return jsonify({'error': 'Unauthorized'}), 401
        
    data = request.json
    
    result_doc = {
        'username': session['username'],
        'selected_skills': data.get('selected_skills', []),
        'quiz_score': data.get('quiz_score', 0),
        'predicted_career': data.get('predicted_career'),
        'match_percentage': data.get('match_percentage', 0),
        'skill_gap': data.get('skill_gap', []),
        'roadmap': data.get('roadmap', []),
        'courses': data.get('courses', []),
        'twin': data.get('twin', {}),
        'mentors': data.get('mentors', []),
        'simulation': data.get('simulation', []),
        'timestamp': datetime.now()
    }
    
    insert_res = results_collection.insert_one(result_doc)
    
    return jsonify({'result_id': str(insert_res.inserted_id)}), 200

@app.route('/api/result/<result_id>', methods=['GET'])
def result(result_id):
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    res = results_collection.find_one({'_id': ObjectId(result_id)})
    if not res:
        return jsonify({'error': 'Result not found'}), 404
        
    if session['role'] == 'student' and res['username'] != session['username']:
        return jsonify({'error': 'Unauthorized access'}), 403
        
    # Convert ObjectId for JSON serialization
    res['_id'] = str(res['_id'])
    return jsonify({'result': res}), 200

@app.route('/api/check-user-result', methods=['GET'])
def check_user_result():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
    
    user_result = results_collection.find_one({'username': session['username'], 'is_active': {'$ne': False}})
    has_result = user_result is not None
    return jsonify({'hasResult': has_result}), 200

@app.route('/api/get-user-result', methods=['GET'])
def get_user_result():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
    
    user_result = results_collection.find_one(
        {'username': session['username'], 'is_active': {'$ne': False}},
        sort=[('timestamp', -1)]
    )
    
    if user_result:
        user_result['_id'] = str(user_result['_id'])
        
        # Add history
        history_cursor = results_collection.find({'username': session['username']}).sort('timestamp', 1)
        history = []
        for h in history_cursor:
            history.append({
                'timestamp': h['timestamp'].isoformat() if isinstance(h['timestamp'], datetime) else h['timestamp'],
                'match_percentage': h.get('match_percentage', 0),
                'predicted_career': h.get('predicted_career', ''),
                'selected_skills': h.get('selected_skills', [])
            })
        user_result['history'] = history
        
        # Add all matches
        selected_skills = set(user_result.get('selected_skills', []))
        all_matches = []
        for career, required in CAREER_SKILLS.items():
            required_set = set(required)
            overlap = required_set.intersection(selected_skills)
            match_pct = int((len(overlap) / len(required)) * 100) if len(required) > 0 else 0
            all_matches.append({'career': career, 'match': match_pct})
            
        user_result['all_matches'] = all_matches
        user_result['career_risk'] = CAREER_RISK_METRICS.get(user_result.get('predicted_career'), None)
        
        return jsonify(user_result), 200
    else:
        return jsonify({'error': 'No results found'}), 404

@app.route('/api/daily-tips', methods=['GET'])
def daily_tips():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    user_result = results_collection.find_one({'username': session['username']}, sort=[('timestamp', -1)])
    if not user_result:
        return jsonify({'tips': ['Take the career assessment to get personalized tips!']}), 200
        
    missing_skills = user_result.get('skill_gap', [])
    predicted_career = user_result.get('predicted_career', 'your field')
    
    tips = []
    tips.append(f"Focus on your target career: Review recent trends in {predicted_career}.")
    
    import random
    if missing_skills:
        skill = random.choice(missing_skills)
        tips.append(f"Skill Building: Spend 30 minutes today practicing {skill}.")
        if len(missing_skills) > 1:
            skill2 = random.choice([s for s in missing_skills if s != skill])
            tips.append(f"Explore a new concept related to {skill2} today.")
    else:
        tips.append("Great job! You have all the core skills for your predicted career.")
        tips.append("Try building an end-to-end portfolio project to showcase your expertise.")
        
    tips.append("Update your resume with any new projects you've worked on this week.")
    
    return jsonify({'tips': tips}), 200

@app.route('/api/chat', methods=['POST'])
def chat_bot():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    data = request.json
    message = data.get('message', '').lower()
    
    # Simple NLP / Keyword logic
    response = "I can help with careers, skills, and roadmaps. Try asking something related."
    
    if 'career' in message:
        response = "Based on your skills, you might enjoy being a Data Scientist, Web Developer, Full Stack Developer, Android Developer, or ML Engineer. Take the assessment to find your best match!"
    elif 'roadmap' in message or 'step' in message:
        response = "A typical career roadmap involves: 1. Learning foundational skills. 2. Building projects. 3. Getting certified or completing a degree. 4. Applying for junior roles. Check your personalized roadmap in the dashboard!"
    elif 'skill' in message or 'learn' in message:
        response = "You should focus on high-demand skills like Python, React, SQL, and Cloud Computing. Check your 'Skill Gap' chart for personalized recommendations!"
    elif 'data scientist' in message or 'data science' in message:
        response = "To become a Data Scientist, focus on mastering Python, Statistics, Machine Learning, and SQL. Building projects and competing on Kaggle is also highly recommended."
    elif 'web developer' in message or 'web development' in message:
        response = "Web Development requires a strong foundation in HTML, CSS, and JavaScript. From there, learning modern frameworks like React and Node.js will make you highly competitive."
    elif 'full stack' in message:
        response = "Full Stack Developers handle both frontend (HTML, CSS, React) and backend (Node.js, SQL). It's a challenging but highly rewarding path."
    elif 'android' in message or 'mobile' in message:
        response = "To become an Android Developer, you should focus on Java or Kotlin. Understanding mobile UI principles and the Android SDK is essential."
    elif 'ml engineer' in message or 'machine learning engineer' in message:
        response = "ML Engineers need strong software engineering skills combined with ML knowledge. Focus on Python, building scalable models, and understanding deep learning."
    elif 'hello' in message or 'hi' in message or 'hey' in message:
        response = f"Hello {session.get('username')}! I am your AI Career Coach. How can I assist you with your career today?"
        
    return jsonify({'reply': response}), 200

@app.route('/api/skill-test', methods=['GET'])
def get_skill_test():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    user_result = results_collection.find_one({'username': session['username']}, sort=[('timestamp', -1)])
    if not user_result:
        return jsonify({'error': 'Take the assessment first.'}), 400
        
    missing_skills = user_result.get('skill_gap', [])
    if not missing_skills:
        missing_skills = ALL_SKILLS # Default to all if no gap
        
    import random
    skill = random.choice(missing_skills)
    
    questions = SKILL_QUESTIONS.get(skill)
    if not questions:
        skill = 'Python'
        questions = SKILL_QUESTIONS['Python']
        
    # Get user's test history for this skill
    history = test_history_collection.find_one({'username': session['username'], 'skill': skill})
    shown_ids = history.get('shown_questions', []) if history else []
    
    # Filter out shown questions
    available_questions = [q for q in questions if q.get('id') not in shown_ids]
    
    # If all questions shown, reset history
    if not available_questions:
        test_history_collection.update_one(
            {'username': session['username'], 'skill': skill},
            {'$set': {'shown_questions': []}}
        )
        available_questions = questions

    question = random.choice(available_questions)
    
    return jsonify({
        'skill': skill,
        'question_id': question.get('id'),
        'question': question['question'],
        'options': question['options']
    }), 200
    
@app.route('/api/submit-test', methods=['POST'])
def submit_test():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
        
    data = request.json
    skill = data.get('skill')
    question_text = data.get('question')
    selected_option = data.get('answer')
    question_id = data.get('question_id')
    
    # Find the question
    questions = SKILL_QUESTIONS.get(skill, [])
    question = next((q for q in questions if q['question'] == question_text), None)
    
    if not question:
        return jsonify({'error': 'Question not found'}), 400
        
    is_correct = (selected_option == question['answer'])
    
    # Update test history to mark question as shown
    if question_id:
        test_history_collection.update_one(
            {'username': session['username'], 'skill': skill},
            {
                '$addToSet': {'shown_questions': question_id},
                '$push': {'scores': {'question_id': question_id, 'correct': is_correct, 'timestamp': datetime.now()}}
            },
            upsert=True
        )

    return jsonify({
        'correct': is_correct,
        'correct_answer': question['answer']
    }), 200

@app.route('/api/market-insights', methods=['GET'])
def get_market_insights():
    career = request.args.get('career', 'Tech')
    
    # Mock Data for LinkedIn-Style Industry Insights
    mock_data = {
        'Data Scientist': {
            'demand_level': 'High',
            'avg_salary': '$135,000 / year',
            'hiring_trend': '+12% YoY',
            'trending_skills': [
                {'name': 'Python', 'demand': 95},
                {'name': 'Machine Learning', 'demand': 90},
                {'name': 'SQL', 'demand': 85},
                {'name': 'TensorFlow', 'demand': 80},
                {'name': 'PyTorch', 'demand': 75}
            ]
        },
        'Web Developer': {
            'demand_level': 'Moderate',
            'avg_salary': '$95,000 / year',
            'hiring_trend': '+5% YoY',
            'trending_skills': [
                {'name': 'React', 'demand': 92},
                {'name': 'JavaScript', 'demand': 90},
                {'name': 'HTML/CSS', 'demand': 85},
                {'name': 'TypeScript', 'demand': 80},
                {'name': 'Node.js', 'demand': 70}
            ]
        },
        'Full Stack Developer': {
            'demand_level': 'Very High',
            'avg_salary': '$120,000 / year',
            'hiring_trend': '+15% YoY',
            'trending_skills': [
                {'name': 'React', 'demand': 95},
                {'name': 'Node.js', 'demand': 90},
                {'name': 'AWS', 'demand': 85},
                {'name': 'SQL/NoSQL', 'demand': 85},
                {'name': 'TypeScript', 'demand': 80}
            ]
        },
        'Android Developer': {
            'demand_level': 'High',
            'avg_salary': '$115,000 / year',
            'hiring_trend': '+8% YoY',
            'trending_skills': [
                {'name': 'Kotlin', 'demand': 95},
                {'name': 'Java', 'demand': 80},
                {'name': 'Android SDK', 'demand': 90},
                {'name': 'Jetpack Compose', 'demand': 85},
                {'name': 'Coroutines', 'demand': 75}
            ]
        },
        'ML Engineer': {
            'demand_level': 'Very High',
            'avg_salary': '$150,000 / year',
            'hiring_trend': '+20% YoY',
            'trending_skills': [
                {'name': 'Python', 'demand': 95},
                {'name': 'PyTorch/TensorFlow', 'demand': 90},
                {'name': 'MLOps', 'demand': 85},
                {'name': 'Docker/Kubernetes', 'demand': 80},
                {'name': 'LLMs', 'demand': 95}
            ]
        }
    }
    
    # Default fallback
    default_data = {
        'demand_level': 'Moderate',
        'avg_salary': '$100,000 / year',
        'hiring_trend': '+10% YoY',
        'trending_skills': [
            {'name': 'Python', 'demand': 80},
            {'name': 'JavaScript', 'demand': 85},
            {'name': 'SQL', 'demand': 75},
            {'name': 'Cloud', 'demand': 80}
        ]
    }
    
    # Scrape real-time job data
    scraped_data = scrape_linkedin_jobs(career)
    
    result_data = mock_data.get(career, default_data)
    result_data['live_job_count'] = scraped_data['job_count']
    result_data['live_jobs'] = scraped_data['jobs']
    
    return jsonify(result_data), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
