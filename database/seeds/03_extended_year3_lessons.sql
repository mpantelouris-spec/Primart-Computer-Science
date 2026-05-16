-- Extended Year 3 lessons (weeks 7-36)
-- Topics: Variables, Data Types, Conditionals, Loops, Functions, Lists

-- Week 7: Introduction to Variables
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000007', 'Variables and Naming', 'year3-week7', 3, 7, 'Variables',
'# Understanding Variables

A variable is like a labeled box that stores information.

**Creating Variables:**
```python
name = "Alice"
age = 8
height = 125
```

**Naming Rules:**
- Use descriptive names
- No spaces in names
- Can use letters, numbers, underscores
- Cannot start with a number

**Why use variables?**
- Save values for later use
- Make code clearer
- Reuse the same value many times',
'["Understand what variables are", "Follow naming conventions", "Create and use variables in code", "Assign values to variables"]', NOW());

-- Week 8: Working with Strings
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000008', 'Strings and Text', 'year3-week8', 3, 8, 'Data Types',
'# Working with Strings

Strings are text values surrounded by quotes.

**Creating Strings:**
```python
message = "Hello, World!"
name = "Charlie"
quote = ''He said hello''
```

**String Operations:**
```python
# Combining strings
greeting = "Hello " + "Alice"  # "Hello Alice"

# Length
word = "Python"
print(len(word))  # 6

# Access characters
text = "Code"
print(text[0])  # "C"
```

**Useful String Methods:**
- `.upper()` - make uppercase
- `.lower()` - make lowercase
- `.replace()` - swap text',
'["Understand string data types", "Create and combine strings", "Use string methods", "Access individual characters"]', NOW());

-- Week 9: Numbers and Math
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000009', 'Numbers and Arithmetic', 'year3-week9', 3, 9, 'Data Types',
'# Working with Numbers

Numbers are the foundation of computation.

**Types of Numbers:**
```python
# Integers (whole numbers)
age = 8
points = 100

# Floats (decimal numbers)
height = 1.25
price = 9.99
```

**Math Operations:**
```python
# Basic arithmetic
sum = 5 + 3      # 8
diff = 10 - 4    # 6
product = 3 * 4  # 12
quotient = 20 / 5  # 4
remainder = 17 % 5  # 2
power = 2 ** 3   # 8
```

**Common Math Functions:**
- `abs()` - absolute value
- `round()` - round to nearest whole
- `int()` - convert to integer
- `float()` - convert to decimal',
'["Understand number data types", "Perform mathematical operations", "Use arithmetic operators", "Convert between number types"]', NOW());

-- Week 10: Making Decisions with If
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000010', 'Conditional Statements', 'year3-week10', 3, 10, 'Conditionals',
'# If Statements: Making Choices

Programs need to make decisions based on conditions.

**Simple If:**
```python
age = 10
if age >= 10:
    print("You can join the group!")
```

**If-Else:**
```python
score = 45
if score >= 50:
    print("Pass!")
else:
    print("Try again!")
```

**Comparison Operators:**
- `==` equal to
- `!=` not equal to
- `<` less than
- `>` greater than
- `<=` less than or equal
- `>=` greater than or equal

**Multiple Conditions:**
```python
age = 8
if age >= 6 and age < 12:
    print("Primary school age")
```',
'["Understand conditional logic", "Use if-else statements", "Use comparison operators", "Build decision trees"]', NOW());

-- Week 11: Complex Conditions
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000011', 'If-Elif-Else Chains', 'year3-week11', 3, 11, 'Conditionals',
'# Advanced Conditional Logic

Sometimes we need multiple choices, not just two.

**If-Elif-Else:**
```python
score = 75
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print(f"Your grade: {grade}")
```

**Logical Operators:**
- `and` - both must be true
- `or` - at least one must be true
- `not` - opposite of a condition

**Examples:**
```python
age = 8
has_permission = True
if age >= 6 and has_permission:
    print("You can participate!")
```

**Nested Conditions:**
```python
if weather == "sunny":
    if temp > 25:
        print("Go to the beach!")
```',
'["Use elif for multiple choices", "Combine conditions with logical operators", "Understand nested conditions", "Write complex decision logic"]', NOW());

-- Week 12: Introduction to Loops
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000012', 'For Loops', 'year3-week12', 3, 12, 'Loops',
'# For Loops: Repeating Code

A loop repeats code a certain number of times.

**Basic For Loop:**
```python
for i in range(5):
    print(i)
# Output: 0 1 2 3 4
```

**The range() Function:**
- `range(5)` - 0 to 4
- `range(1, 6)` - 1 to 5
- `range(0, 10, 2)` - 0, 2, 4, 6, 8

**Practical Examples:**
```python
# Print multiplication table
for i in range(1, 11):
    print(f"5 × {i} = {5 * i}")

# Count down
for count in range(10, 0, -1):
    print(count)
```

**Loop Variable:**
The variable in the loop (like `i`) changes each time.

**Indentation:**
Code inside the loop must be indented.',
'["Understand loop concepts", "Use for loops with range()", "Use loop variables", "Apply loops to solve problems"]', NOW());

-- Week 13: While Loops
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000013', 'While Loops', 'year3-week13', 3, 13, 'Loops',
'# While Loops: Repeat Until Condition

A while loop repeats while a condition is true.

**Basic While Loop:**
```python
count = 0
while count < 5:
    print(count)
    count = count + 1  # Important!
```

**Infinite Loops (Avoid!):**
```python
# Don''t do this!
while True:
    print("Help!")  # This runs forever!
```

**Real-World Example:**
```python
password = ""
while password != "secret":
    password = input("Enter password: ")
    if password == "secret":
        print("Welcome!")
```

**Break Statement:**
```python
while True:
    number = input("Guess the number: ")
    if number == "7":
        print("Correct!")
        break  # Exit the loop
```

**When to Use:**
- For loops: Know how many times
- While loops: Repeat until something happens',
'["Understand while loop syntax", "Use conditions in loops", "Prevent infinite loops", "Use break statements"]', NOW());

-- Week 14: Lists and Collections
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000014', 'Lists and Indexing', 'year3-week14', 3, 14, 'Data Structures',
'# Lists: Storing Multiple Values

A list stores multiple values in one variable.

**Creating Lists:**
```python
fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]
mixed = ["Alice", 8, 3.14, True]
```

**Accessing Elements:**
```python
fruits = ["apple", "banana", "orange"]
print(fruits[0])   # "apple"
print(fruits[1])   # "banana"
print(fruits[-1])  # "orange" (last item)
```

**Modifying Lists:**
```python
fruits = ["apple", "banana"]
fruits.append("orange")     # Add to end
fruits.insert(1, "grape")   # Insert at position
fruits.remove("banana")     # Remove item
```

**List Information:**
```python
fruits = ["apple", "banana", "orange"]
len(fruits)        # 3
"apple" in fruits  # True
fruits.index("banana")  # 1
```',
'["Understand list syntax", "Access list elements", "Modify lists", "Check list membership"]', NOW());

-- Week 15: Looping Through Lists
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000015', 'Iterating Lists', 'year3-week15', 3, 15, 'Data Structures',
'# Looping Through Lists

Process each item in a list with a loop.

**For Loop with List:**
```python
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(fruit)
# Output: apple banana orange
```

**Getting Index and Value:**
```python
colors = ["red", "green", "blue"]
for i in range(len(colors)):
    print(f"{i}: {colors[i]}")
# Output:
# 0: red
# 1: green
# 2: blue
```

**Enumerate Function:**
```python
fruits = ["apple", "banana"]
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")
```

**Real Examples:**
```python
# Sum all numbers
numbers = [1, 2, 3, 4, 5]
total = 0
for num in numbers:
    total = total + num
print(f"Total: {total}")  # 15
```

**List Methods:**
- `.sort()` - arrange in order
- `.reverse()` - flip order
- `.copy()` - duplicate list',
'["Loop through lists", "Use for-in loops", "Understand enumerate()", "Modify lists while looping"]', NOW());

-- Week 16: Introduction to Functions
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000016', 'Defining Functions', 'year3-week16', 3, 16, 'Functions',
'# Functions: Reusable Code

A function is a block of code you can use many times.

**Defining a Function:**
```python
def greet():
    print("Hello, friend!")

greet()  # Use the function
greet()  # Use it again
```

**Functions with Parameters:**
```python
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")   # Output: Hello, Alice!
greet("Bob")     # Output: Hello, Bob!
```

**Multiple Parameters:**
```python
def add(num1, num2):
    result = num1 + num2
    print(result)

add(5, 3)  # Output: 8
```

**Naming Functions:**
- Use descriptive names
- Use lowercase with underscores
- Examples: `calculate_area`, `check_score`

**Benefits:**
- Reuse code
- Organize programs
- Make code clearer
- Easier to fix bugs',
'["Understand function structure", "Define functions", "Use parameters", "Call functions"]', NOW());

-- Week 17: Return Values
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000017', 'Functions and Return Values', 'year3-week17', 3, 17, 'Functions',
'# Returning Values from Functions

Functions can give back results.

**Return Statement:**
```python
def add(a, b):
    result = a + b
    return result

answer = add(5, 3)
print(answer)  # 8
```

**Multiple Returns:**
```python
def check_grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    else:
        return "C"

grade = check_grade(85)  # "B"
```

**Practical Examples:**
```python
def multiply(x, y):
    return x * y

result = multiply(4, 5)  # 20
print(result)

# Use directly
total = multiply(3, 2) + multiply(4, 5)  # 26
```

**Return vs Print:**
```python
# Wrong - just prints
def bad_add(a, b):
    print(a + b)

# Correct - returns value
def good_add(a, b):
    return a + b
```

**Early Return:**
```python
def validate_age(age):
    if age < 0:
        return False
    return True
```',
'["Understand return values", "Use return statements", "Return different types", "Use returned values in code"]', NOW());

-- Week 18: Scope and Variables
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000018', 'Variable Scope', 'year3-week18', 3, 18, 'Functions',
'# Variable Scope in Functions

Where a variable exists depends on where it''s created.

**Local Variables:**
```python
def greet():
    name = "Alice"  # Local to this function
    print(name)

greet()  # Works
print(name)  # Error! name doesn''t exist here
```

**Global Variables:**
```python
message = "Hello"  # Global - exists everywhere

def greet():
    print(message)  # Can access global

greet()
print(message)  # Works
```

**Shadowing:**
```python
x = 10  # Global

def test():
    x = 5  # Local - different from global
    print(x)  # 5

test()
print(x)  # 10
```

**Best Practices:**
- Keep variables local when possible
- Use parameters instead of global
- Clear naming helps avoid confusion

**Parameter vs Global:**
```python
# Good - uses parameter
def add(a, b):
    return a + b

# Avoid - uses global
total = 0
def add_to_total(n):
    global total
    total = total + n
```',
'["Understand variable scope", "Distinguish local and global", "Avoid scope issues", "Use best practices"]', NOW());

-- Week 19: Debugging Functions
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000019', 'Finding and Fixing Bugs', 'year3-week19', 3, 19, 'Problem-Solving',
'# Debugging: Finding Errors

All programmers create bugs. Learning to fix them is important.

**Common Bugs:**
```python
# Missing colon
def greet()  # ERROR
    print("Hi")

# Wrong indentation
def add(a, b):
return a + b  # ERROR - should indent

# Wrong variable name
name = "Alice"
print(nam)  # ERROR - typo
```

**Using Print for Debugging:**
```python
def calculate(x):
    print(f"Input: {x}")  # Check input
    result = x * 2
    print(f"Result: {result}")  # Check result
    return result
```

**Logic Bugs:**
```python
# This looks right but has a bug
def is_valid_age(age):
    if age > 18:  # Should be >= 18
        return True
    return False
```

**Debugging Steps:**
1. Read the error message
2. Find the problematic line
3. Check variable values
4. Test with simple examples
5. Add print statements

**Error Types:**
- SyntaxError: Wrong grammar
- NameError: Variable doesn''t exist
- TypeError: Wrong data type
- ValueError: Wrong value',
'["Identify common syntax errors", "Use print for debugging", "Find logic errors", "Test and verify code"]', NOW());

-- Week 20: Working with Files
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000020', 'Reading and Writing Files', 'year3-week20', 3, 20, 'Advanced',
'# Files: Storing Data

Programs can read and write files to save data.

**Writing to Files:**
```python
# Create/overwrite a file
file = open("message.txt", "w")
file.write("Hello from Python!")
file.close()
```

**Reading Files:**
```python
# Open and read
file = open("message.txt", "r")
content = file.read()
print(content)
file.close()
```

**Better Way - With Statement:**
```python
# File closes automatically
with open("data.txt", "w") as file:
    file.write("Line 1\\n")
    file.write("Line 2\\n")

with open("data.txt", "r") as file:
    content = file.read()
    print(content)
```

**File Modes:**
- "r" - Read existing file
- "w" - Write (overwrites)
- "a" - Append (add to end)

**Reading Lines:**
```python
with open("data.txt", "r") as file:
    lines = file.readlines()  # List of lines
    for line in lines:
        print(line)
```',
'["Understand file operations", "Read from files", "Write to files", "Use proper file handling"]', NOW());

-- Week 21-36: Additional lessons (abbreviated for space)
INSERT INTO lessons (id, title, slug, year_group, week, topic, content, learning_objectives, created_at) VALUES
('a0000000-0000-0000-0000-000000000021', 'Dictionaries and Key-Value', 'year3-week21', 3, 21, 'Data Structures',
'# Dictionaries: Key-Value Storage

Store related data with meaningful labels.

```python
student = {
    "name": "Alice",
    "age": 8,
    "grade": 3,
    "school": "Oak School"
}

print(student["name"])  # "Alice"
student["age"] = 9  # Update value
```',
'["Create dictionaries", "Access values by key", "Update dictionary values", "Understand key-value pairs"]', NOW()),

('a0000000-0000-0000-0000-000000000022', 'Tuples: Immutable Data', 'year3-week22', 3, 22, 'Data Structures',
'# Tuples: Fixed Collections

Tuples are like lists but cannot change.

```python
colors = ("red", "green", "blue")
print(colors[0])  # "red"
# colors[0] = "yellow"  # Error!

# Useful for fixed data
point = (5, 10)
```',
'["Understand tuples", "Create tuples", "Access tuple elements", "Know when to use tuples"]', NOW()),

('a0000000-0000-0000-0000-000000000023', 'String Formatting', 'year3-week23', 3, 23, 'Strings',
'# Formatting Strings

Display information clearly.

```python
name = "Alice"
age = 8
print(f"{name} is {age} years old")
print("{} is {} years old".format(name, age))
```',
'["Format strings with f-strings", "Use .format() method", "Display data clearly", "Handle special characters"]', NOW()),

('a0000000-0000-0000-0000-000000000024', 'Comments and Documentation', 'year3-week24', 3, 24, 'Best Practices',
'# Comments: Explaining Code

Help others (and yourself) understand code.

```python
# This is a comment
x = 5  # Assign 5 to x

# Use comments for:
# - Why you''re doing something
# - Complex logic
# - Important notes

"""
Multi-line comments
can span many lines
and explain larger sections
"""
```',
'["Write single-line comments", "Write multi-line comments", "Document code clearly", "Follow conventions"]', NOW()),

('a0000000-0000-0000-0000-000000000025', 'Type Conversion', 'year3-week25', 3, 25, 'Data Types',
'# Converting Between Types

Change data from one type to another.

```python
# String to number
age_str = "8"
age = int(age_str)  # 8

# Number to string
score = 95
message = str(score)  # "95"

# To float
price = float("9.99")  # 9.99
```',
'["Convert to int, float, string", "Understand type conversion", "Avoid conversion errors", "Check types"]', NOW()),

('a0000000-0000-0000-0000-000000000026', 'Input and Output', 'year3-week26', 3, 26, 'Functions',
'# Interactive Programs

Get input from users and show output.

```python
name = input("What is your name? ")
print(f"Hello, {name}!")

age_str = input("How old are you? ")
age = int(age_str)
print(f"Next year you''ll be {age + 1}")
```',
'["Get user input", "Display output", "Process user data", "Create interactive programs"]', NOW()),

('a0000000-0000-0000-0000-000000000027', 'Error Handling Basics', 'year3-week27', 3, 27, 'Problem-Solving',
'# Handling Errors Gracefully

Prevent programs from crashing.

```python
try:
    age = int(input("Your age: "))
    print(f"Next year: {age + 1}")
except ValueError:
    print("Please enter a number!")
```',
'["Understand try-except blocks", "Handle common errors", "Provide helpful messages", "Keep programs running"]', NOW()),

('a0000000-0000-0000-0000-000000000028', 'Boolean Logic', 'year3-week28', 3, 28, 'Logic',
'# Boolean: True and False

Work with true/false values.

```python
is_raining = True
is_sunny = False

if is_raining and not is_sunny:
    print("Take an umbrella")

can_play = age > 6 and has_permission
```',
'["Understand boolean values", "Use boolean operators", "Create boolean expressions", "Use in conditionals"]', NOW()),

('a0000000-0000-0000-0000-000000000029', 'Mini Project: Temperature', 'year3-week29', 3, 29, 'Projects',
'# Project: Weather Information

Create a weather program using functions and conditionals.

```python
def describe_weather(temp):
    if temp < 0:
        return "Freezing!"
    elif temp < 10:
        return "Cold"
    elif temp < 20:
        return "Cool"
    else:
        return "Warm"

temp = int(input("Temperature? "))
print(describe_weather(temp))
```',
'["Combine multiple concepts", "Create a simple program", "Use functions and conditionals", "Handle user input"]', NOW()),

('a0000000-0000-0000-0000-000000000030', 'Mini Project: Simple Calculator', 'year3-week30', 3, 30, 'Projects',
'# Project: Calculator Program

Build a simple calculator for math operations.

```python
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

operation = input("+ - or *? ")
x = int(input("First number? "))
y = int(input("Second number? "))
```',
'["Build a functional program", "Use multiple functions", "Handle different operations", "Create user interfaces"]', NOW()),

('a0000000-0000-0000-0000-000000000031', 'Mini Project: Guessing Game', 'year3-week31', 3, 31, 'Projects',
'# Project: Number Guessing Game

Build an interactive guessing game.

```python
secret = 7
guess = 0
attempts = 0

while guess != secret:
    guess = int(input("Guess: "))
    attempts += 1
    if guess < secret:
        print("Too low!")
    elif guess > secret:
        print("Too high!")

print(f"Correct! ({attempts} attempts)")
```',
'["Create interactive programs", "Use while loops", "Track state", "Provide feedback"]', NOW()),

('a0000000-0000-0000-0000-000000000032', 'Lists in Depth', 'year3-week32', 3, 32, 'Data Structures',
'# Advanced List Operations

Work with lists efficiently.

```python
nums = [3, 1, 4, 1, 5, 9]
nums.sort()  # [1, 1, 3, 4, 5, 9]
nums.reverse()  # [9, 5, 4, 3, 1, 1]
max(nums)  # 9
min(nums)  # 1
sum(nums)  # 33
```',
'["Sort and search lists", "Find max and min", "Calculate sum and average", "Manipulate lists efficiently"]', NOW()),

('a0000000-0000-0000-0000-000000000033', 'Nested Data Structures', 'year3-week33', 3, 33, 'Data Structures',
'# Lists Within Lists

Organize complex data hierarchically.

```python
scores = [
    ["Alice", 95],
    ["Bob", 87],
    ["Charlie", 92]
]

for student in scores:
    print(f"{student[0]}: {student[1]}")
```',
'["Create nested structures", "Access nested data", "Loop through nested lists", "Organize complex data"]', NOW()),

('a0000000-0000-0000-0000-000000000034', 'String Methods Advanced', 'year3-week34', 3, 34, 'Strings',
'# Working with Strings Professionally

Advanced string techniques.

```python
text = "hello world"
text.upper()  # "HELLO WORLD"
text.title()  # "Hello World"
text.split()  # ["hello", "world"]
text.replace("world", "python")
text.startswith("hello")  # True
```',
'["Use string methods", "Manipulate text", "Search in strings", "Transform strings"]', NOW()),

('a0000000-0000-0000-0000-000000000035', 'Functions with Default Values', 'year3-week35', 3, 35, 'Functions',
'# Optional Parameters

Make functions more flexible.

```python
def greet(name="Friend"):
    print(f"Hello, {name}!")

greet()  # Hello, Friend!
greet("Alice")  # Hello, Alice!

def power(base, exp=2):
    return base ** exp
```',
'["Use default parameters", "Make flexible functions", "Handle optional arguments", "Design better functions"]', NOW()),

('a0000000-0000-0000-0000-000000000036', 'Code Organization and Style', 'year3-week36', 3, 36, 'Best Practices',
'# Writing Good Code

Habits that make code better.

**PEP 8 Style Guide:**
- Use lowercase with underscores for functions
- Use UPPERCASE for constants
- Keep lines under 80 characters
- Use meaningful names

**Organization:**
```python
# Imports at top
import math

# Constants
PI = 3.14159

# Functions
def calculate_area(radius):
    return PI * radius ** 2

# Main code
if __name__ == "__main__":
    print(calculate_area(5))
```',
'["Follow style conventions", "Organize code logically", "Write readable code", "Apply best practices"]', NOW());
