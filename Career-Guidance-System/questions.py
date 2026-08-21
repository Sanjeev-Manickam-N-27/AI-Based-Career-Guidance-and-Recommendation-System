SKILL_QUESTIONS = {
    'Python': [
        {'id': 'py1', 'question': 'What is a list in Python?', 'options': ['A data structure', 'A loop', 'A function'], 'answer': 'A data structure'},
        {'id': 'py2', 'question': 'Which keyword is used to define a function in Python?', 'options': ['def', 'func', 'function'], 'answer': 'def'},
        {'id': 'py3', 'question': 'What is the output of 2 ** 3?', 'options': ['6', '8', '9'], 'answer': '8'},
        {'id': 'py4', 'question': 'Which method is used to add an element to a list?', 'options': ['append()', 'add()', 'insert()'], 'answer': 'append()'},
        {'id': 'py5', 'question': 'What is a tuple?', 'options': ['Mutable list', 'Immutable list', 'Set'], 'answer': 'Immutable list'},
        {'id': 'py6', 'question': 'How do you create a dictionary?', 'options': ['{}', '[]', '()'], 'answer': '{}'},
        {'id': 'py7', 'question': 'What does len() do?', 'options': ['Finds length', 'Converts to int', 'Finds type'], 'answer': 'Finds length'},
        {'id': 'py8', 'question': 'Which block is executed if there is no error in try block?', 'options': ['catch', 'finally', 'else'], 'answer': 'else'},
        {'id': 'py9', 'question': 'What is the base class for all exceptions?', 'options': ['Exception', 'BaseException', 'Error'], 'answer': 'BaseException'},
        {'id': 'py10', 'question': 'What does self represent?', 'options': ['Class instance', 'Class variable', 'Static method'], 'answer': 'Class instance'},
        {'id': 'py11', 'question': 'What is the __init__ method?', 'options': ['Constructor', 'Destructor', 'String representation'], 'answer': 'Constructor'},
        {'id': 'py12', 'question': 'How do you open a file in read mode?', 'options': ['open("f", "w")', 'open("f", "r")', 'open("f", "a")'], 'answer': 'open("f", "r")'},
        {'id': 'py13', 'question': 'What does break do?', 'options': ['Exits loop', 'Skips iteration', 'Pauses loop'], 'answer': 'Exits loop'},
        {'id': 'py14', 'question': 'What does continue do?', 'options': ['Exits loop', 'Skips iteration', 'Stops program'], 'answer': 'Skips iteration'},
        {'id': 'py15', 'question': 'Which is not a core data type?', 'options': ['List', 'Dictionary', 'Class'], 'answer': 'Class'}
    ],
    'ML': [
        {'id': 'ml1', 'question': 'What does ML stand for?', 'options': ['Machine Learning', 'Maximum Likelihood', 'Model Language'], 'answer': 'Machine Learning'},
        {'id': 'ml2', 'question': 'Which algorithm is used for classification?', 'options': ['Linear Regression', 'Logistic Regression', 'K-Means'], 'answer': 'Logistic Regression'},
        {'id': 'ml3', 'question': 'What is supervised learning?', 'options': ['Learning with labels', 'Learning without labels', 'Learning by action'], 'answer': 'Learning with labels'},
        {'id': 'ml4', 'question': 'What is unsupervised learning?', 'options': ['Learning with labels', 'Learning without labels', 'Learning by action'], 'answer': 'Learning without labels'},
        {'id': 'ml5', 'question': 'What is K-Means used for?', 'options': ['Classification', 'Regression', 'Clustering'], 'answer': 'Clustering'},
        {'id': 'ml6', 'question': 'What is overfitting?', 'options': ['High bias', 'High variance', 'Low variance'], 'answer': 'High variance'},
        {'id': 'ml7', 'question': 'How to prevent overfitting?', 'options': ['Add features', 'Regularization', 'Remove data'], 'answer': 'Regularization'},
        {'id': 'ml8', 'question': 'What is cross-validation?', 'options': ['Model evaluation technique', 'Data cleaning', 'Feature selection'], 'answer': 'Model evaluation technique'},
        {'id': 'ml9', 'question': 'Which metric evaluates classification?', 'options': ['MSE', 'Accuracy', 'R-squared'], 'answer': 'Accuracy'},
        {'id': 'ml10', 'question': 'What is a confusion matrix?', 'options': ['Error metric for regression', 'Table describing classification performance', 'Neural net layer'], 'answer': 'Table describing classification performance'},
        {'id': 'ml11', 'question': 'What is a hyperparameter?', 'options': ['Learned weight', 'Manual configuration setting', 'Activation function'], 'answer': 'Manual configuration setting'},
        {'id': 'ml12', 'question': 'What does PCA do?', 'options': ['Dimensionality reduction', 'Classification', 'Regression'], 'answer': 'Dimensionality reduction'},
        {'id': 'ml13', 'question': 'What is gradient descent?', 'options': ['Optimization algorithm', 'Clustering method', 'Data preprocessing'], 'answer': 'Optimization algorithm'},
        {'id': 'ml14', 'question': 'What is a random forest?', 'options': ['Single decision tree', 'Ensemble of trees', 'Neural network'], 'answer': 'Ensemble of trees'},
        {'id': 'ml15', 'question': 'What is an epoch?', 'options': ['One forward pass', 'One forward and backward pass of all data', 'One batch pass'], 'answer': 'One forward and backward pass of all data'}
    ],
    'SQL': [
        {'id': 'sq1', 'question': 'Which statement is used to extract data?', 'options': ['GET', 'EXTRACT', 'SELECT'], 'answer': 'SELECT'},
        {'id': 'sq2', 'question': 'Which clause filters records?', 'options': ['ORDER BY', 'WHERE', 'GROUP BY'], 'answer': 'WHERE'},
        {'id': 'sq3', 'question': 'Which keyword sorts the result?', 'options': ['SORT', 'ORDER BY', 'GROUP BY'], 'answer': 'ORDER BY'},
        {'id': 'sq4', 'question': 'Which keyword is used to return unique values?', 'options': ['DISTINCT', 'UNIQUE', 'DIFFERENT'], 'answer': 'DISTINCT'},
        {'id': 'sq5', 'question': 'Which function counts rows?', 'options': ['SUM()', 'COUNT()', 'TOTAL()'], 'answer': 'COUNT()'},
        {'id': 'sq6', 'question': 'How do you insert new data?', 'options': ['ADD', 'INSERT INTO', 'UPDATE'], 'answer': 'INSERT INTO'},
        {'id': 'sq7', 'question': 'How do you change existing data?', 'options': ['MODIFY', 'UPDATE', 'CHANGE'], 'answer': 'UPDATE'},
        {'id': 'sq8', 'question': 'How do you delete data?', 'options': ['REMOVE', 'DROP', 'DELETE'], 'answer': 'DELETE'},
        {'id': 'sq9', 'question': 'What does JOIN do?', 'options': ['Combines rows from two tables', 'Deletes tables', 'Creates a table'], 'answer': 'Combines rows from two tables'},
        {'id': 'sq10', 'question': 'What is a primary key?', 'options': ['Unique identifier', 'Foreign reference', 'Null value'], 'answer': 'Unique identifier'},
        {'id': 'sq11', 'question': 'What is a foreign key?', 'options': ['Unique index', 'Reference to a primary key', 'Table alias'], 'answer': 'Reference to a primary key'},
        {'id': 'sq12', 'question': 'Which JOIN returns all rows when there is a match in one of the tables?', 'options': ['INNER JOIN', 'FULL OUTER JOIN', 'LEFT JOIN'], 'answer': 'FULL OUTER JOIN'},
        {'id': 'sq13', 'question': 'What is the purpose of GROUP BY?', 'options': ['Sorts data', 'Groups rows with same values', 'Joins tables'], 'answer': 'Groups rows with same values'},
        {'id': 'sq14', 'question': 'Which clause filters aggregated data?', 'options': ['WHERE', 'HAVING', 'FILTER'], 'answer': 'HAVING'},
        {'id': 'sq15', 'question': 'What does NULL mean?', 'options': ['Zero', 'Empty string', 'Missing or unknown data'], 'answer': 'Missing or unknown data'}
    ],
    'React': [
        {'id': 'rc1', 'question': 'What is React?', 'options': ['A UI library', 'A database', 'An OS'], 'answer': 'A UI library'},
        {'id': 'rc2', 'question': 'What is JSX?', 'options': ['JavaScript XML', 'Java Syntax Extension', 'JSON X'], 'answer': 'JavaScript XML'},
        {'id': 'rc3', 'question': 'What hook manages state?', 'options': ['useEffect', 'useState', 'useRef'], 'answer': 'useState'},
        {'id': 'rc4', 'question': 'What hook manages side effects?', 'options': ['useEffect', 'useState', 'useMemo'], 'answer': 'useEffect'},
        {'id': 'rc5', 'question': 'How do you pass data to child components?', 'options': ['State', 'Props', 'Context'], 'answer': 'Props'},
        {'id': 'rc6', 'question': 'What is the virtual DOM?', 'options': ['Real DOM', 'Lightweight copy of DOM', 'Browser API'], 'answer': 'Lightweight copy of DOM'},
        {'id': 'rc7', 'question': 'What is a functional component?', 'options': ['A class', 'A JS function returning JSX', 'A built-in HTML tag'], 'answer': 'A JS function returning JSX'},
        {'id': 'rc8', 'question': 'What hook keeps a mutable reference?', 'options': ['useState', 'useRef', 'useContext'], 'answer': 'useRef'},
        {'id': 'rc9', 'question': 'How to prevent component re-rendering?', 'options': ['React.memo', 'useEffect', 'useState'], 'answer': 'React.memo'},
        {'id': 'rc10', 'question': 'What does Context API do?', 'options': ['Manages global state', 'Fetches data', 'Styles components'], 'answer': 'Manages global state'},
        {'id': 'rc11', 'question': 'What is a higher-order component?', 'options': ['Function that returns a component', 'A state hook', 'A pure function'], 'answer': 'Function that returns a component'},
        {'id': 'rc12', 'question': 'Which method is called after component mounts in classes?', 'options': ['componentDidMount', 'componentWillMount', 'render'], 'answer': 'componentDidMount'},
        {'id': 'rc13', 'question': 'What is the default export keyword used for?', 'options': ['Exporting multiple values', 'Exporting one main value', 'Importing modules'], 'answer': 'Exporting one main value'},
        {'id': 'rc14', 'question': 'How do you handle lists in React?', 'options': ['Using map()', 'Using for loops', 'Using while loops'], 'answer': 'Using map()'},
        {'id': 'rc15', 'question': 'Why do list items need keys?', 'options': ['For styling', 'To uniquely identify elements for diffing', 'To bind data'], 'answer': 'To uniquely identify elements for diffing'}
    ],
    'JavaScript': [
        {'id': 'js1', 'question': 'Which keyword declares a block-scoped variable?', 'options': ['var', 'let', 'function'], 'answer': 'let'},
        {'id': 'js2', 'question': 'What is the output of typeof null?', 'options': ['"null"', '"undefined"', '"object"'], 'answer': '"object"'},
        {'id': 'js3', 'question': 'What does === do?', 'options': ['Assigns value', 'Compares value only', 'Compares value and type'], 'answer': 'Compares value and type'},
        {'id': 'js4', 'question': 'What is a Promise?', 'options': ['An object representing eventual completion of async operation', 'A loop', 'A function'], 'answer': 'An object representing eventual completion of async operation'},
        {'id': 'js5', 'question': 'What keyword is used to wait for a Promise?', 'options': ['wait', 'await', 'pause'], 'answer': 'await'},
        {'id': 'js6', 'question': 'Which method adds an element to the end of an array?', 'options': ['push()', 'pop()', 'shift()'], 'answer': 'push()'},
        {'id': 'js7', 'question': 'Which method removes the last element of an array?', 'options': ['push()', 'pop()', 'unshift()'], 'answer': 'pop()'},
        {'id': 'js8', 'question': 'What is closure?', 'options': ['A function with access to its parent scope', 'A closed loop', 'An object'], 'answer': 'A function with access to its parent scope'},
        {'id': 'js9', 'question': 'What is NaN?', 'options': ['Not a Null', 'Not a Number', 'New and Null'], 'answer': 'Not a Number'},
        {'id': 'js10', 'question': 'How do you parse a JSON string?', 'options': ['JSON.stringify', 'JSON.parse', 'JSON.object'], 'answer': 'JSON.parse'},
        {'id': 'js11', 'question': 'What does setTimeout do?', 'options': ['Runs a function repeatedly', 'Runs a function after a delay', 'Stops a function'], 'answer': 'Runs a function after a delay'},
        {'id': 'js12', 'question': 'How to select an element by ID?', 'options': ['getElementById()', 'querySelector()', 'Both'], 'answer': 'Both'},
        {'id': 'js13', 'question': 'What is hoisting?', 'options': ['Moving declarations to top', 'Lifting state', 'Event bubbling'], 'answer': 'Moving declarations to top'},
        {'id': 'js14', 'question': 'What is event delegation?', 'options': ['Attaching single listener to parent', 'Passing events to children', 'Stopping event propagation'], 'answer': 'Attaching single listener to parent'},
        {'id': 'js15', 'question': 'What does `this` refer to in an arrow function?', 'options': ['Lexical scope', 'Window object', 'Calling object'], 'answer': 'Lexical scope'}
    ],
    'HTML': [
        {'id': 'ht1', 'question': 'What does HTML stand for?', 'options': ['Hyper Text Markup Language', 'Home Tool Markup Language', 'Hyperlinks Text Mark Language'], 'answer': 'Hyper Text Markup Language'}
    ],
    'CSS': [
        {'id': 'cs1', 'question': 'Which property is used to change background color?', 'options': ['bgcolor', 'background-color', 'color'], 'answer': 'background-color'}
    ],
    'Java': [
        {'id': 'jv1', 'question': 'What is the size of int variable in Java?', 'options': ['16 bit', '32 bit', '64 bit'], 'answer': '32 bit'}
    ],
    'Statistics': [
        {'id': 'st1', 'question': 'What is the mean of 2, 4, 6?', 'options': ['4', '12', '3'], 'answer': '4'}
    ]
}
