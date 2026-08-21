import pandas as pd
from sklearn.tree import DecisionTreeClassifier
import joblib

def train_model():
    print("Loading dataset...")
    df = pd.read_csv("dataset.csv")
    
    X = df[['Python', 'ML', 'Statistics', 'HTML', 'CSS', 'Java', 'SQL', 'QuizScore']]
    y = df['Career']
    
    print("Training Decision Tree model...")
    clf = DecisionTreeClassifier(random_state=42)
    clf.fit(X, y)
    
    print("Saving model to model.pkl...")
    joblib.dump(clf, "model.pkl")
    print("Model trained and saved successfully!")

if __name__ == "__main__":
    train_model()
