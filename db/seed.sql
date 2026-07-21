-- SQL-only seed data for prompts
-- Run this in the Supabase SQL Editor.

insert into public.prompts (title, description, category, difficulty, tags, sample_solution, follow_up_questions)
values
(
  'Design a URL shortener',
  'Design a service that shortens long URLs and redirects users to the original URL.',
  'scalability',
  'medium',
  ARRAY['cache','read-heavy'],
  '{"nodes":[{"id":"1","type":"client","data":{"label":"Client"},"position":{"x":0,"y":0}},{"id":"2","type":"loadbalancer","data":{"label":"LB"},"position":{"x":200,"y":0}},{"id":"3","type":"api","data":{"label":"API"},"position":{"x":400,"y":0}},{"id":"4","type":"db","data":{"label":"DB"},"position":{"x":600,"y":0}}],"edges":[{"id":"e1-2","source":"1","target":"2"},{"id":"e2-3","source":"2","target":"3"},{"id":"e3-4","source":"3","target":"4"}]}'::jsonb,
  '["What are the functional requirements?","How would you store the mappings?","How would you scale reads?"]'::jsonb
),
(
  'Design a Chat Service',
  'Design a real-time chat service supporting 1:1 and group chats with message ordering and delivery guarantees.',
  'real-time',
  'hard',
  ARRAY['messaging','realtime'],
  '{"nodes":[],"edges":[]}'::jsonb,
  '["How do you handle message ordering?","How would you scale presence and typing indicators?"]'::jsonb
),
(
  'Design an Image Upload Service',
  'Allow users to upload images, store them efficiently, and serve optimized thumbnails.',
  'storage',
  'easy',
  ARRAY['storage','cdn'],
  '{"nodes":[],"edges":[]}'::jsonb,
  '["Where do you store original images?","How would you generate and cache thumbnails?"]'::jsonb
),
(
  'Design a Notification System',
  'Design a system that can send notifications to millions of users without overwhelming downstream services.',
  'reliability',
  'medium',
  ARRAY['queue','fanout'],
  '{"nodes":[],"edges":[]}'::jsonb,
  '["How would you handle retries?","How would you prevent duplicate delivery?"]'::jsonb
),
(
  'Design a Social Feed',
  'Design a feed service that shows posts from followed accounts in near real time.',
  'scalability',
  'hard',
  ARRAY['feed','cache'],
  '{"nodes":[],"edges":[]}'::jsonb,
  '["How would you support large fan-out?","How would you keep the feed fresh?"]'::jsonb
);
