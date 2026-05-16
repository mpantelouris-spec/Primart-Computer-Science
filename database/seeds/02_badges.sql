-- Insert achievement badges
INSERT INTO badges (id, slug, name, description, icon_url, created_at) VALUES

('900e8400-e29b-41d4-a716-446655440001', 'first_code', 'First Code',
 'Complete your first lesson', '/badges/first-code.png', NOW()),

('900e8400-e29b-41d4-a716-446655440002', 'bug_buster', 'Bug Buster',
 'Submit and pass 5 quizzes', '/badges/bug-buster.png', NOW()),

('900e8400-e29b-41d4-a716-446655440003', 'creative_coder', 'Creative Coder',
 'Create 3 projects', '/badges/creative-coder.png', NOW()),

('900e8400-e29b-41d4-a716-446655440004', 'problem_solver', 'Problem Solver',
 'Complete 10 lessons', '/badges/problem-solver.png', NOW()),

('900e8400-e29b-41d4-a716-446655440005', 'week_warrior', 'Week Warrior',
 'Maintain a 7-day learning streak', '/badges/week-warrior.png', NOW()),

('900e8400-e29b-41d4-a716-446655440006', 'month_master', 'Month Master',
 'Maintain a 30-day learning streak', '/badges/month-master.png', NOW()),

('900e8400-e29b-41d4-a716-446655440007', 'persistence_master', 'Persistence Master',
 'Earn 1000+ XP points', '/badges/persistence-master.png', NOW());
