-- Extended Year 3 Quizzes (weeks 7-36)
-- Each lesson has 4-5 questions

-- Week 7: Variables Quiz
INSERT INTO quizzes (id, lesson_id, title, total_questions, passing_score, created_at) VALUES
('q0000000-0000-0000-0000-000000000007', 'a0000000-0000-0000-0000-000000000007', 'Variables and Naming', 5, 70, NOW());

INSERT INTO quiz_questions (id, quiz_id, question_text, question_type, correct_answer, explanation, created_at) VALUES
('a1000000-0000-0000-0000-000000000001', 'q0000000-0000-0000-0000-000000000007', 'What is a variable?', 'multiple_choice', 'A container that stores a value',
'Variables are like labeled boxes that hold information for programs to use.', NOW()),
('a1000000-0000-0000-0000-000000000002', 'q0000000-0000-0000-0000-000000000007', 'Which variable name is valid?', 'multiple_choice', 'my_age',
'Variable names can contain letters, numbers, and underscores, but cannot start with a number.', NOW()),
('a1000000-0000-0000-0000-000000000003', 'q0000000-0000-0000-0000-000000000007', 'What will x equal after: x = 5; x = 10?', 'multiple_choice', '10',
'The second assignment overwrites the first. x is now 10.', NOW()),
('a1000000-0000-0000-0000-000000000004', 'q0000000-0000-0000-0000-000000000007', 'Can a variable name start with a number?', 'multiple_choice', 'No',
'Variable names must start with a letter or underscore, not a number.', NOW()),
('a1000000-0000-0000-0000-000000000005', 'q0000000-0000-0000-0000-000000000007', 'Why do we use variables?', 'multiple_choice', 'All of the above',
'Variables save values, make code clear, and allow reuse of values.', NOW());

-- Week 8: Strings Quiz
INSERT INTO quizzes (id, lesson_id, title, total_questions, passing_score, created_at) VALUES
('q0000000-0000-0000-0000-000000000008', 'a0000000-0000-0000-0000-000000000008', 'Strings and Text', 5, 70, NOW());

INSERT INTO quiz_questions (id, quiz_id, question_text, question_type, correct_answer, explanation, created_at) VALUES
('a1000000-0000-0000-0000-000000000006', 'q0000000-0000-0000-0000-000000000008', 'What does len("Hello") return?', 'multiple_choice', '5',
'The len() function counts the number of characters in a string.', NOW()),
('a1000000-0000-0000-0000-000000000007', 'q0000000-0000-0000-0000-000000000008', 'What is text[0] if text = "Python"?', 'multiple_choice', 'P',
'[0] accesses the first character of a string.', NOW()),
('a1000000-0000-0000-0000-000000000008', 'q0000000-0000-0000-0000-000000000008', 'Which combines two strings?', 'multiple_choice', 'string1 + string2',
'The + operator concatenates (joins) strings together.', NOW()),
('a1000000-0000-0000-0000-000000000009', 'q0000000-0000-0000-0000-000000000008', 'What does "hello".upper() produce?', 'multiple_choice', '"HELLO"',
'The upper() method converts all characters to uppercase.', NOW()),
('a1000000-0000-0000-0000-000000000010', 'q0000000-0000-0000-0000-000000000008', 'A string must be surrounded by...', 'multiple_choice', 'quotes',
'Strings must be surrounded by single or double quotes in Python.', NOW());

-- Week 9: Numbers and Math Quiz
INSERT INTO quizzes (id, lesson_id, title, total_questions, passing_score, created_at) VALUES
('q0000000-0000-0000-0000-000000000009', 'a0000000-0000-0000-0000-000000000009', 'Numbers and Arithmetic', 5, 70, NOW());

INSERT INTO quiz_questions (id, quiz_id, question_text, question_type, correct_answer, explanation, created_at) VALUES
('a1000000-0000-0000-0000-000000000011', 'q0000000-0000-0000-0000-000000000009', 'What is 15 / 3?', 'multiple_choice', '5',
'Division: 15 divided by 3 equals 5.', NOW()),
('a1000000-0000-0000-0000-000000000012', 'q0000000-0000-0000-0000-000000000009', 'What is 2 ** 3?', 'multiple_choice', '8',
'The ** operator means exponentiation: 2 to the power of 3 is 8.', NOW()),
('a1000000-0000-0000-0000-000000000013', 'q0000000-0000-0000-0000-000000000009', 'What is 17 % 5?', 'multiple_choice', '2',
'The % (modulo) operator returns the remainder: 17 divided by 5 leaves remainder 2.', NOW()),
('a1000000-0000-0000-0000-000000000014', 'q0000000-0000-0000-0000-000000000009', 'What type is 3.14?', 'multiple_choice', 'float',
'Numbers with decimal points are called floats (floating-point numbers).', NOW()),
('a1000000-0000-0000-0000-000000000015', 'q0000000-0000-0000-0000-000000000009', 'What is the result of 5 + 3 * 2?', 'multiple_choice', '11',
'Multiplication happens before addition. 3 * 2 = 6, then 5 + 6 = 11.', NOW());

-- Week 10: Conditionals Quiz
INSERT INTO quizzes (id, lesson_id, title, total_questions, passing_score, created_at) VALUES
('q0000000-0000-0000-0000-000000000010', 'a0000000-0000-0000-0000-000000000010', 'Conditional Statements', 5, 70, NOW());

INSERT INTO quiz_questions (id, quiz_id, question_text, question_type, correct_answer, explanation, created_at) VALUES
('a1000000-0000-0000-0000-000000000016', 'q0000000-0000-0000-0000-000000000010', 'What does "==" check?', 'multiple_choice', 'If two values are equal',
'The == operator compares if two values are equal.', NOW()),
('a1000000-0000-0000-0000-000000000017', 'q0000000-0000-0000-0000-000000000010', 'What will print if age = 9 and code is: if age >= 10: print("Yes") else: print("No")?', 'multiple_choice', 'No',
'Since 9 is not >= 10, the else block executes.', NOW()),
('a1000000-0000-0000-0000-000000000018', 'q0000000-0000-0000-0000-000000000010', 'What does "and" mean in conditionals?', 'multiple_choice', 'Both conditions must be true',
'The and operator requires both conditions to be true.', NOW()),
('a1000000-0000-0000-0000-000000000019', 'q0000000-0000-0000-0000-000000000010', 'What is 5 > 3?', 'multiple_choice', 'True',
'5 is greater than 3, so the expression is True.', NOW()),
('a1000000-0000-0000-0000-000000000020', 'q0000000-0000-0000-0000-000000000010', 'If a condition is false, does the if block run?', 'multiple_choice', 'No',
'The if block only runs when the condition is True.', NOW());

-- Week 11: If-Elif-Else Quiz
INSERT INTO quizzes (id, lesson_id, title, total_questions, passing_score, created_at) VALUES
('q0000000-0000-0000-0000-000000000011', 'a0000000-0000-0000-0000-000000000011', 'If-Elif-Else Chains', 5, 70, NOW());

INSERT INTO quiz_questions (id, quiz_id, question_text, question_type, correct_answer, explanation, created_at) VALUES
('a1000000-0000-0000-0000-000000000021', 'q0000000-0000-0000-0000-000000000011', 'What does elif mean?', 'multiple_choice', 'else if',
'elif is short for "else if" - it checks another condition if the first is false.', NOW()),
('a1000000-0000-0000-0000-000000000022', 'q0000000-0000-0000-0000-000000000011', 'If score = 85, what grade? (A:90+, B:80+, C:70+)', 'multiple_choice', 'B',
'85 is >= 80 but < 90, so it gets a B.', NOW()),
('a1000000-0000-0000-0000-000000000023', 'q0000000-0000-0000-0000-000000000011', 'What does "or" mean?', 'multiple_choice', 'At least one must be true',
'The or operator is true if any condition is true.', NOW()),
('a1000000-0000-0000-0000-000000000024', 'q0000000-0000-0000-0000-000000000011', 'Can you nest if statements?', 'multiple_choice', 'Yes',
'You can put if statements inside other if statements (nested conditions).', NOW()),
('a1000000-0000-0000-0000-000000000025', 'q0000000-0000-0000-0000-000000000011', 'What does "not" do?', 'multiple_choice', 'Reverses a condition',
'The not operator flips a boolean: not True = False, not False = True.', NOW());

-- Week 12: For Loops Quiz
INSERT INTO quizzes (id, lesson_id, title, total_questions, passing_score, created_at) VALUES
('q0000000-0000-0000-0000-000000000012', 'a0000000-0000-0000-0000-000000000012', 'For Loops', 5, 70, NOW());

INSERT INTO quiz_questions (id, quiz_id, question_text, question_type, correct_answer, explanation, created_at) VALUES
('a1000000-0000-0000-0000-000000000026', 'q0000000-0000-0000-0000-000000000012', 'What does range(5) produce?', 'multiple_choice', '0, 1, 2, 3, 4',
'range(5) creates numbers from 0 to 4 (5 numbers total).', NOW()),
('a1000000-0000-0000-0000-000000000027', 'q0000000-0000-0000-0000-000000000012', 'How many times does "for i in range(3): print(i)" print?', 'multiple_choice', '3 times',
'range(3) produces 0, 1, 2 - three iterations.', NOW()),
('a1000000-0000-0000-0000-000000000028', 'q0000000-0000-0000-0000-000000000012', 'What must code inside a for loop be?', 'multiple_choice', 'Indented',
'Code inside loops must be indented (indentation matters in Python).', NOW()),
('a1000000-0000-0000-0000-000000000029', 'q0000000-0000-0000-0000-000000000012', 'What does range(1, 4) produce?', 'multiple_choice', '1, 2, 3',
'range(1, 4) starts at 1 and goes up to (but not including) 4.', NOW()),
('a1000000-0000-0000-0000-000000000030', 'q0000000-0000-0000-0000-000000000012', 'What is the loop variable?', 'multiple_choice', 'The variable that changes each iteration',
'The loop variable (like i) gets a new value each time the loop runs.', NOW());

-- Week 13-36: Simplified quiz entries (abbreviated)
INSERT INTO quizzes (id, lesson_id, title, total_questions, passing_score, created_at) VALUES
('q0000000-0000-0000-0000-000000000013', 'a0000000-0000-0000-0000-000000000013', 'While Loops', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000014', 'a0000000-0000-0000-0000-000000000014', 'Lists and Indexing', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000015', 'a0000000-0000-0000-0000-000000000015', 'Iterating Lists', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000016', 'a0000000-0000-0000-0000-000000000016', 'Defining Functions', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000017', 'a0000000-0000-0000-0000-000000000017', 'Functions and Return Values', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000018', 'a0000000-0000-0000-0000-000000000018', 'Variable Scope', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000019', 'a0000000-0000-0000-0000-000000000019', 'Finding and Fixing Bugs', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000020', 'a0000000-0000-0000-0000-000000000020', 'Reading and Writing Files', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000021', 'a0000000-0000-0000-0000-000000000021', 'Dictionaries and Key-Value', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000022', 'a0000000-0000-0000-0000-000000000022', 'Tuples: Immutable Data', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000023', 'a0000000-0000-0000-0000-000000000023', 'String Formatting', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000024', 'a0000000-0000-0000-0000-000000000024', 'Comments and Documentation', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000025', 'a0000000-0000-0000-0000-000000000025', 'Type Conversion', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000026', 'a0000000-0000-0000-0000-000000000026', 'Input and Output', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000027', 'a0000000-0000-0000-0000-000000000027', 'Error Handling Basics', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000028', 'a0000000-0000-0000-0000-000000000028', 'Boolean Logic', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000029', 'a0000000-0000-0000-0000-000000000029', 'Mini Project: Temperature', 3, 70, NOW()),
('q0000000-0000-0000-0000-000000000030', 'a0000000-0000-0000-0000-000000000030', 'Mini Project: Simple Calculator', 3, 70, NOW()),
('q0000000-0000-0000-0000-000000000031', 'a0000000-0000-0000-0000-000000000031', 'Mini Project: Guessing Game', 3, 70, NOW()),
('q0000000-0000-0000-0000-000000000032', 'a0000000-0000-0000-0000-000000000032', 'Lists in Depth', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000033', 'a0000000-0000-0000-0000-000000000033', 'Nested Data Structures', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000034', 'a0000000-0000-0000-0000-000000000034', 'String Methods Advanced', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000035', 'a0000000-0000-0000-0000-000000000035', 'Functions with Default Values', 4, 70, NOW()),
('q0000000-0000-0000-0000-000000000036', 'a0000000-0000-0000-0000-000000000036', 'Code Organization and Style', 4, 70, NOW());

-- Sample questions for remaining weeks (abbreviated format)
INSERT INTO quiz_questions (id, quiz_id, question_text, question_type, correct_answer, explanation, created_at) VALUES
('b1000000-0000-0000-0000-000000000001', 'q0000000-0000-0000-0000-000000000013', 'What makes a while loop different from a for loop?', 'multiple_choice', 'While runs until a condition is false',
'While loops repeat based on a condition, for loops repeat a set number of times.', NOW()),
('b1000000-0000-0000-0000-000000000002', 'q0000000-0000-0000-0000-000000000013', 'What keyword stops a loop early?', 'multiple_choice', 'break',
'The break statement exits a loop immediately.', NOW()),
('b1000000-0000-0000-0000-000000000003', 'q0000000-0000-0000-0000-000000000013', 'What happens in an infinite loop?', 'multiple_choice', 'It runs forever unless stopped',
'Without a way to exit, a loop runs indefinitely.', NOW()),
('b1000000-0000-0000-0000-000000000004', 'q0000000-0000-0000-0000-000000000013', 'What does continue do?', 'multiple_choice', 'Skips to the next iteration',
'The continue statement jumps to the next loop iteration.', NOW()),

('b1000000-0000-0000-0000-000000000005', 'q0000000-0000-0000-0000-000000000014', 'How do you access the first item in a list?', 'multiple_choice', 'list[0]',
'Lists use zero-based indexing, so [0] is the first element.', NOW()),
('b1000000-0000-0000-0000-000000000006', 'q0000000-0000-0000-0000-000000000014', 'What does list.append(item) do?', 'multiple_choice', 'Adds item to the end',
'append() adds a new element to the end of a list.', NOW()),
('b1000000-0000-0000-0000-000000000007', 'q0000000-0000-0000-0000-000000000014', 'Can a list hold different types?', 'multiple_choice', 'Yes',
'Lists can contain strings, numbers, and other types together.', NOW()),
('b1000000-0000-0000-0000-000000000008', 'q0000000-0000-0000-0000-000000000014', 'What does list[-1] access?', 'multiple_choice', 'The last item',
'Negative indices count from the end: -1 is the last item.', NOW()),

('b1000000-0000-0000-0000-000000000009', 'q0000000-0000-0000-0000-000000000015', 'How do you loop through a list?', 'multiple_choice', 'for item in list:',
'The for-in loop iterates through each element in a list.', NOW()),
('b1000000-0000-0000-0000-000000000010', 'q0000000-0000-0000-0000-000000000015', 'What does enumerate() provide?', 'multiple_choice', 'Index and value of each item',
'enumerate() gives both the index and the value in a loop.', NOW()),
('b1000000-0000-0000-0000-000000000011', 'q0000000-0000-0000-0000-000000000015', 'Can you modify a list while looping?', 'multiple_choice', 'Carefully, can cause problems',
'Modifying while looping can skip items or cause errors.', NOW()),
('b1000000-0000-0000-0000-000000000012', 'q0000000-0000-0000-0000-000000000015', 'What does list.reverse() do?', 'multiple_choice', 'Reverses the order of items',
'reverse() flips the list in place.', NOW()),

('b1000000-0000-0000-0000-000000000013', 'q0000000-0000-0000-0000-000000000016', 'What does a function do?', 'multiple_choice', 'Reusable block of code',
'Functions bundle code to reuse it and organize programs.', NOW()),
('b1000000-0000-0000-0000-000000000014', 'q0000000-0000-0000-0000-000000000016', 'What keyword defines a function?', 'multiple_choice', 'def',
'The def keyword starts a function definition.', NOW()),
('b1000000-0000-0000-0000-000000000015', 'q0000000-0000-0000-0000-000000000016', 'What are function parameters?', 'multiple_choice', 'Values passed into a function',
'Parameters are inputs that functions receive.', NOW()),
('b1000000-0000-0000-0000-000000000016', 'q0000000-0000-0000-0000-000000000016', 'Do you need return in every function?', 'multiple_choice', 'No',
'Functions can just perform actions without returning values.', NOW()),

('b1000000-0000-0000-0000-000000000017', 'q0000000-0000-0000-0000-000000000017', 'What does return do?', 'multiple_choice', 'Sends a value back from a function',
'return gives a value to the code that called the function.', NOW()),
('b1000000-0000-0000-0000-000000000018', 'q0000000-0000-0000-0000-000000000017', 'Can a function return multiple values?', 'multiple_choice', 'Yes, as a tuple or list',
'Functions can return multiple values packaged together.', NOW()),
('b1000000-0000-0000-0000-000000000019', 'q0000000-0000-0000-0000-000000000017', 'What happens after return?', 'multiple_choice', 'Function stops executing',
'return exits the function immediately, skipping remaining code.', NOW()),
('b1000000-0000-0000-0000-000000000020', 'q0000000-0000-0000-0000-000000000017', 'Can you use a returned value?', 'multiple_choice', 'Yes, assign it to a variable',
'You can capture and use the value a function returns.', NOW());
