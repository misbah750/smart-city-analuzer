-- Insert default badges
INSERT INTO badges (type, name, description, icon) VALUES
  ('first-reporter', 'First Reporter', 'Submitted your first issue report', '🎯'),
  ('civic-hero', 'Civic Hero', 'Reached 1000 points', '🦸'),
  ('community-champion', 'Community Champion', 'Active community member', '🏆'),
  ('street-guardian', 'Street Guardian', 'Reported 20+ issues', '🛡️'),
  ('verified-spotter', 'Verified Spotter', 'Verified 10+ issues', '✅'),
  ('problem-solver', 'Problem Solver', 'Helped resolve 5+ issues', '🔧')
ON CONFLICT (type) DO NOTHING;
