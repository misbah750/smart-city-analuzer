-- Insert sample issues to demonstrate the platform
-- Note: Replace the user_id values with actual user IDs from your user_profiles table
-- Or run this after creating a test user

-- First, let's create a sample user if it doesn't exist
INSERT INTO auth.users (
  id,
  instance_id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_user_meta_data
)
VALUES (
  '00000000-0000-0000-0000-000000000001'::uuid,
  '00000000-0000-0000-0000-000000000000'::uuid,
  'authenticated',
  'authenticated',
  'demo@cityreporter.com',
  crypt('Demo123456!', gen_salt('bf')),
  NOW(),
  NOW(),
  NOW(),
  '{"name": "Demo User"}'::jsonb
)
ON CONFLICT (id) DO NOTHING;

-- Create profile for demo user
INSERT INTO user_profiles (id, email, name, role, points, total_reports)
VALUES (
  '00000000-0000-0000-0000-000000000001'::uuid,
  'demo@cityreporter.com',
  'Demo User',
  'citizen',
  250,
  5
)
ON CONFLICT (id) DO NOTHING;

-- Insert sample issues
INSERT INTO issues (title, description, category, status, location, images, reported_by, verifications, created_at, updated_at)
VALUES
  (
    'Large pothole on Main Street',
    'There is a dangerous pothole approximately 2 feet wide near the intersection of Main St and Oak Ave. Multiple vehicles have been damaged and it poses a safety hazard, especially at night.',
    'infrastructure',
    'in-progress',
    'Main Street',
    ARRAY[]::TEXT[],
    '00000000-0000-0000-0000-000000000001'::uuid,
    12,
    NOW() - INTERVAL '5 days',
    NOW() - INTERVAL '1 day'
  ),
  (
    'Overflowing garbage bins at Central Park',
    'The garbage bins near the playground have not been emptied for over a week. Trash is overflowing and attracting pests. This is creating an unsanitary environment for families visiting the park.',
    'sanitation',
    'under-review',
    'Central Park',
    ARRAY[]::TEXT[],
    '00000000-0000-0000-0000-000000000001'::uuid,
    8,
    NOW() - INTERVAL '3 days',
    NOW() - INTERVAL '3 days'
  ),
  (
    'Street light not working on Oak Avenue',
    'The street light between house numbers 45 and 51 has been out for two weeks. The area is very dark at night, making it unsafe for pedestrians and increasing crime risk.',
    'utilities',
    'resolved',
    'Oak Avenue',
    ARRAY[]::TEXT[],
    '00000000-0000-0000-0000-000000000001'::uuid,
    15,
    NOW() - INTERVAL '20 days',
    NOW() - INTERVAL '2 days'
  ),
  (
    'Broken sidewalk causing trip hazard',
    'Several concrete slabs on Pine Avenue sidewalk are cracked and raised up to 3 inches, creating a serious trip hazard for pedestrians, especially elderly residents and children.',
    'infrastructure',
    'reported',
    'Residential Area',
    ARRAY[]::TEXT[],
    '00000000-0000-0000-0000-000000000001'::uuid,
    5,
    NOW() - INTERVAL '2 days',
    NOW() - INTERVAL '2 days'
  ),
  (
    'Graffiti on Community Center wall',
    'Extensive graffiti has appeared on the south wall of the Community Center overnight. Some content is inappropriate and should be removed as soon as possible.',
    'public-safety',
    'reported',
    'Community Center',
    ARRAY[]::TEXT[],
    '00000000-0000-0000-0000-000000000001'::uuid,
    3,
    NOW() - INTERVAL '1 day',
    NOW() - INTERVAL '1 day'
  ),
  (
    'Leaking fire hydrant on Market Street',
    'Fire hydrant is constantly leaking water, creating a large puddle on the sidewalk. Water is being wasted and the puddle freezes in cold weather, making it slippery.',
    'utilities',
    'under-review',
    'Market Street',
    ARRAY[]::TEXT[],
    '00000000-0000-0000-0000-000000000001'::uuid,
    7,
    NOW() - INTERVAL '4 days',
    NOW() - INTERVAL '1 day'
  ),
  (
    'Illegal dumping in Industrial Zone',
    'Large amount of construction debris and furniture dumped illegally behind the old warehouse. This is attracting rats and creating a fire hazard.',
    'sanitation',
    'reported',
    'Industrial Zone',
    ARRAY[]::TEXT[],
    '00000000-0000-0000-0000-000000000001'::uuid,
    4,
    NOW() - INTERVAL '1 day',
    NOW() - INTERVAL '1 day'
  ),
  (
    'Damaged playground equipment at Sports Complex',
    'The swing set has broken chains and the slide has sharp edges. This is dangerous for children and the equipment should be repaired or removed immediately.',
    'public-safety',
    'in-progress',
    'Sports Complex',
    ARRAY[]::TEXT[],
    '00000000-0000-0000-0000-000000000001'::uuid,
    9,
    NOW() - INTERVAL '6 days',
    NOW() - INTERVAL '2 days'
  );

-- Add some sample comments
INSERT INTO comments (issue_id, author_id, text, created_at)
SELECT 
  i.id,
  '00000000-0000-0000-0000-000000000001'::uuid,
  'I saw the city crew surveying this area yesterday. Hopefully it will be fixed soon!',
  NOW() - INTERVAL '1 day'
FROM issues i
WHERE i.title = 'Large pothole on Main Street'
LIMIT 1;

INSERT INTO comments (issue_id, author_id, text, created_at)
SELECT 
  i.id,
  '00000000-0000-0000-0000-000000000001'::uuid,
  'This is a serious safety issue. Someone is going to get hurt if this isn''t fixed quickly.',
  NOW() - INTERVAL '2 days'
FROM issues i
WHERE i.title = 'Broken sidewalk causing trip hazard'
LIMIT 1;

-- Note: After running this, you can delete the demo user if you want:
-- DELETE FROM user_profiles WHERE id = '00000000-0000-0000-0000-000000000001';
-- This will cascade and delete all demo issues and comments
