-- Sample lessons for Year 3
INSERT INTO lessons (id, title, year_group, week, term, slug, objectives, keywords, content_markdown, difficulty_level, time_estimate_minutes, created_at, updated_at) VALUES

-- Year 3, Term 1
('550e8400-e29b-41d4-a716-446655440001', 'What is a Computer?', 3, 1, 1, 'year3-week1-what-is-computer',
  ARRAY['Understand what a computer is', 'Identify different types of devices'],
  ARRAY['computer', 'device', 'digital', 'technology'],
  '# What is a Computer?

A computer is a machine that can process information and follow instructions.

## Types of Computers
- **Desktop computers** - Large computers for home and office
- **Laptops** - Portable computers you can carry
- **Tablets** - Touchscreen devices for browsing and games
- **Smartphones** - Mobile computers in your pocket
- **Smartwatches** - Tiny computers you wear

## Learning Objectives
By the end of this lesson you will:
- Know what a computer is
- Be able to name different types of computers
- Understand that computers help us do many things

## Activity
Look around your classroom. How many different types of computers can you find?

',
  'Beginner', 30, NOW(), NOW()),

('550e8400-e29b-41d4-a716-446655440002', 'Parts of a Computer', 3, 2, 1, 'year3-week2-parts-of-computer',
  ARRAY['Identify the main parts of a computer', 'Understand what each part does'],
  ARRAY['hardware', 'monitor', 'keyboard', 'mouse', 'CPU'],
  '# Parts of a Computer

Every computer has parts that work together.

## Main Parts
- **Monitor** - Shows pictures and information
- **Keyboard** - For typing text
- **Mouse** - For pointing and clicking
- **CPU (Computer Brain)** - Does all the thinking
- **Hard Drive** - Stores your files and programs

## What Does Each Part Do?
The **monitor** is like a screen that shows you what the computer is doing. The **keyboard** and **mouse** let you give instructions to the computer. The **CPU** is like the brain - it thinks and makes decisions. The **hard drive** remembers everything!

## Activity
Label a picture of a computer with all the parts you learned about.

',
  'Beginner', 30, NOW(), NOW()),

('550e8400-e29b-41d4-a716-446655440003', 'Using a Keyboard and Mouse', 3, 3, 1, 'year3-week3-keyboard-mouse',
  ARRAY['Learn proper keyboard and mouse skills', 'Practice basic computer control'],
  ARRAY['keyboard', 'mouse', 'click', 'type', 'control'],
  '# Using a Keyboard and Mouse

Computers need you to communicate with them!

## Keyboard Skills
- **Letters and Numbers** - Type exactly what you see
- **Spacebar** - Creates spaces between words
- **Backspace** - Deletes the letter before the cursor
- **Enter** - Moves to a new line

## Mouse Skills
- **Click** - Press the left button once to select
- **Double-click** - Press twice quickly to open
- **Drag** - Hold and move the mouse to move things
- **Right-click** - Opens special menus

## Tips for Success
- Keep your hands relaxed
- Don''t press too hard
- Practice makes perfect!

## Challenge Activity
Type a sentence about your favorite animal. Use backspace to fix any mistakes!

',
  'Beginner', 30, NOW(), NOW()),

('550e8400-e29b-41d4-a716-446655440004', 'What is the Internet?', 3, 4, 1, 'year3-week4-what-is-internet',
  ARRAY['Understand what the internet is', 'Identify uses of the internet'],
  ARRAY['internet', 'web', 'network', 'connection', 'online'],
  '# What is the Internet?

The internet connects computers all around the world!

## How It Works
Imagine a giant web connecting millions of computers. When you connect to the internet, your computer joins this web. This lets you:
- Watch videos
- Play games
- Send messages
- Learn new things
- Share pictures

## Internet vs Computer
A **computer** is a single machine. The **internet** connects many computers together so they can share information.

## Safe Internet Use
- Always ask an adult before going online
- Never share personal information
- Be kind to others online
- Tell an adult if something makes you uncomfortable

## Fun Fact
The internet is used by billions of people every day!

',
  'Beginner', 30, NOW(), NOW()),

-- Year 3, Term 1, Week 5-8
('550e8400-e29b-41d4-a716-446655440005', 'Staying Safe Online (Part 1)', 3, 5, 1, 'year3-week5-staying-safe-online',
  ARRAY['Learn online safety basics', 'Understand internet dangers'],
  ARRAY['safety', 'privacy', 'danger', 'online', 'security'],
  '# Staying Safe Online

The internet is fun, but you need to stay safe!

## Important Rules
- **Never share passwords** - Not even with friends
- **Tell an adult** - If something seems wrong or scary
- **Don''t meet strangers** - You don''t know who''s really online
- **Be careful with photos** - Don''t share pictures without permission

## The Golden Rule
When in doubt, ask an adult!

## Quiz
What should you do if a stranger asks for your address online?
- Ask your parents or teacher first!

',
  'Beginner', 30, NOW(), NOW()),

('550e8400-e29b-41d4-a716-446655440006', 'Passwords and Privacy', 3, 6, 1, 'year3-week6-passwords-privacy',
  ARRAY['Create strong passwords', 'Understand digital privacy'],
  ARRAY['password', 'privacy', 'security', 'secret', 'protection'],
  '# Passwords and Privacy

Passwords are like secret keys to your accounts!

## What Makes a Good Password?
- Has CAPITAL LETTERS
- Has numbers
- Has symbols like ! or @
- Is NOT your name or birthday
- Is hard for others to guess

## Example Good Passwords
- `Banana42!Monkey`
- `Sunshine#Cloud9`
- `Piano&Rainbow2024`

## Never Do This
- ❌ Don''t use simple passwords like "123456"
- ❌ Don''t write it where others can see
- ❌ Don''t tell anyone your password
- ❌ Don''t use the same password everywhere

## Your Privacy Matters
Your private information like your name, address, and phone number should stay private!

',
  'Beginner', 30, NOW(), NOW());

-- Add more sample quizzes for lessons
INSERT INTO quizzes (id, lesson_id, title, created_at) VALUES
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'What is a Computer Quiz', NOW()),
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 'Parts of a Computer Quiz', NOW()),
('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 'Keyboard and Mouse Quiz', NOW()),
('660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 'Internet Basics Quiz', NOW()),
('660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', 'Online Safety Quiz', NOW()),
('660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440006', 'Passwords Quiz', NOW());

-- Add quiz questions
INSERT INTO quiz_questions (id, quiz_id, question_text, question_type, correct_answer, explanation, order_index, created_at) VALUES

-- Quiz 1: What is a Computer
('770e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001',
  'What is a computer?', 'multiple_choice', 'A',
  'A computer is a machine that processes information and follows instructions.', 1, NOW()),

('770e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001',
  'Which of these is a type of computer?', 'multiple_choice', 'C',
  'All of these are computers! Desktops, laptops, tablets, and smartphones are all computers.', 2, NOW()),

-- Quiz 2: Parts of a Computer
('770e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440002',
  'What is the CPU?', 'multiple_choice', 'B',
  'The CPU is like the brain of the computer - it does all the thinking!', 1, NOW()),

('770e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440002',
  'What does the monitor show you?', 'multiple_choice', 'A',
  'The monitor is the screen that displays pictures and information.', 2, NOW()),

-- Quiz 3: Keyboard and Mouse
('770e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440003',
  'What does a left mouse click do?', 'multiple_choice', 'A',
  'A left click selects things and opens programs.', 1, NOW()),

('770e8400-e29b-41d4-a716-446655440006', '660e8400-e29b-41d4-a716-446655440003',
  'What key deletes a letter?', 'multiple_choice', 'B',
  'The Backspace key deletes the letter before the cursor.', 2, NOW()),

-- Quiz 4: Internet
('770e8400-e29b-41d4-a716-446655440007', '660e8400-e29b-41d4-a716-446655440004',
  'What does the internet do?', 'multiple_choice', 'C',
  'The internet connects computers around the world!', 1, NOW()),

('770e8400-e29b-41d4-a716-446655440008', '660e8400-e29b-41d4-a716-446655440004',
  'Is the internet the same as a computer?', 'multiple_choice', 'B',
  'No! A computer is a single machine. The internet connects many computers together.', 2, NOW()),

-- Quiz 5: Online Safety
('770e8400-e29b-41d4-a716-446655440009', '660e8400-e29b-41d4-a716-446655440005',
  'What should you do if something scary happens online?', 'multiple_choice', 'A',
  'Always tell a trusted adult immediately!', 1, NOW()),

('770e8400-e29b-41d4-a716-446655440010', '660e8400-e29b-41d4-a716-446655440005',
  'Should you share your password with friends?', 'multiple_choice', 'B',
  'Never share your password with anyone!', 2, NOW()),

-- Quiz 6: Passwords
('770e8400-e29b-41d4-a716-446655440011', '660e8400-e29b-41d4-a716-446655440006',
  'Which is the BEST password?', 'multiple_choice', 'A',
  'Great password! It has capital letters, numbers, and symbols making it hard to guess.', 1, NOW()),

('770e8400-e29b-41d4-a716-446655440012', '660e8400-e29b-41d4-a716-446655440006',
  'What should NOT be in a password?', 'multiple_choice', 'B',
  'Avoid using birthdays and names as passwords - they''re easy to guess!', 2, NOW());

-- Add quiz options
INSERT INTO quiz_question_options (id, question_id, option_text, order_index) VALUES

-- Question 1 options
('880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', 'A machine that processes information and follows instructions', 1),
('880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440001', 'A toy for playing games', 2),
('880e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440001', 'A book for reading', 3),

-- Question 2 options
('880e8400-e29b-41d4-a716-446655440004', '770e8400-e29b-41d4-a716-446655440002', 'Only desktops', 1),
('880e8400-e29b-41d4-a716-446655440005', '770e8400-e29b-41d4-a716-446655440002', 'Only smartphones', 2),
('880e8400-e29b-41d4-a716-446655440006', '770e8400-e29b-41d4-a716-446655440002', 'All of these: desktops, laptops, tablets, and smartphones', 3);
