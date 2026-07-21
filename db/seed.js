/*
  Seed script for Supabase prompts using the Service Role key.
  Usage:
    - create a local env file with SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
    - run: `node db/seed.js`
*/

const fs = require('fs')
const path = require('path')
const { createClient } = require('@supabase/supabase-js')

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return

  const content = fs.readFileSync(filePath, 'utf8')
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const separatorIndex = trimmed.indexOf('=')
    if (separatorIndex === -1) continue

    const key = trimmed.slice(0, separatorIndex).trim()
    let value = trimmed.slice(separatorIndex + 1).trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }

    if (!process.env[key]) {
      process.env[key] = value
    }
  }
}

loadEnvFile(path.resolve(__dirname, '..', '.env.seed'))
loadEnvFile(path.resolve(__dirname, '..', '.env.local'))
loadEnvFile(path.resolve(__dirname, '..', '.env'))

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !serviceRole) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.')
  process.exit(1)
}

if (serviceRole.includes('sb_publishable_')) {
  console.error('The value in SUPABASE_SERVICE_ROLE_KEY looks like a publishable/anon key, not the service role key. Open Supabase Settings > API and copy the Service Role key instead.')
  process.exit(1)
}

const supabase = createClient(url, serviceRole)

async function seed() {
  try {
    const prompts = [
      {
        title: 'Design a URL shortener',
        description: 'Shorten long URLs and redirect users to the original URL. Consider high read traffic and abuse prevention.',
        category: 'scalability',
        difficulty: 'medium',
        tags: ['cache','read-heavy'],
        sample_solution: {
          nodes: [
            { id: '1', type: 'client', data: { label: 'Client' }, position: { x: 0, y: 0 } },
            { id: '2', type: 'loadbalancer', data: { label: 'LB' }, position: { x: 200, y: 0 } },
            { id: '3', type: 'api', data: { label: 'API' }, position: { x: 400, y: 0 } },
            { id: '4', type: 'db', data: { label: 'DB' }, position: { x: 600, y: 0 } }
          ],
          edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4' }
          ]
        },
        follow_up_questions: [
          'What are the functional requirements?',
          'How would you store the mappings?',
          'How would you scale reads?'
        ]
      },
      {
        title: 'Design a Chat Service',
        description: 'Design a real-time chat service supporting 1:1 and group chats with message ordering and delivery guarantees.',
        category: 'real-time',
        difficulty: 'hard',
        tags: ['messaging','realtime'],
        sample_solution: { nodes: [], edges: [] },
        follow_up_questions: [
          'How do you handle message ordering?',
          'How would you scale presence and typing indicators?'
        ]
      },
      {
        title: 'Design an Image Upload Service',
        description: 'Allow users to upload images, store them efficiently, and serve optimized thumbnails.',
        category: 'storage',
        difficulty: 'easy',
        tags: ['storage','cdn'],
        sample_solution: { nodes: [], edges: [] },
        follow_up_questions: [
          'Where do you store original images?',
          'How would you generate and cache thumbnails?'
        ]
      }
    ]

    let hadError = false

    for (const p of prompts) {
      const { data, error } = await supabase.from('prompts').insert(p)
      if (error) {
        hadError = true
        console.error('Insert error. If this is a 42501 permission error, your Supabase Service Role key is likely missing or incorrect:', error)
      } else {
        console.log('Inserted prompt:', data[0].id, data[0].title)
      }
    }

    if (hadError) {
      console.error('Seeding completed with one or more failures. Review the errors above.')
      process.exit(1)
    }

    console.log('Seeding complete')
  } catch (err) {
    console.error('Unexpected error', err)
    process.exit(1)
  }
}

seed()
