export const courseLinkMap = {
  'Coursera: IBM Data Science Professional': 'https://www.coursera.org/courses?query=full%20stack%20web%20development',
  'Udemy: Python for Data Science and Machine Learning': 'https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/',
  'Udemy: The Web Developer Bootcamp': 'https://www.udemy.com/course/the-web-developer-bootcamp/',
  'freeCodeCamp: Responsive Web Design': 'https://www.freecodecamp.org/learn/responsive-web-design/',
  'Coursera: Full-Stack Web Development with React': 'https://www.coursera.org/courses?query=full%20stack%20web%20development',
  'Udemy: The Complete Web Development Bootcamp': 'https://www.udemy.com/course/the-complete-web-development-bootcamp/',
  'Udacity: Android Kotlin Developer': 'https://www.udacity.com/course/android-developer-nanodegree-by-google--nd801',
  'Coursera: Android App Development': 'https://www.coursera.org/courses?query=full%20stack%20web%20development',
  'Coursera: Machine Learning by Andrew Ng': 'https://www.coursera.org/courses?query=full%20stack%20web%20development',
  'Udacity: Machine Learning Engineer Nanodegree': 'https://www.udacity.com/course/machine-learning-engineer-nanodegree--nd009t'
};

export const getCourseLink = (courseTitle) => {
  return courseLinkMap[courseTitle] || `https://www.google.com/search?q=${encodeURIComponent(courseTitle)}`;
};
