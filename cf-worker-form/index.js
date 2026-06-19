/**
 * Vast Form Handler — Cloudflare Worker
 * Accepts JSON form submissions and relays them directly to the "Vast AVA Summit 2026 Leads" Notion Database
 */

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin');
    const allowedOrigins = [
      'https://vast-ava-mini-app.pages.dev',
      'https://vast-ethics-card.pages.dev',
      'https://vast.nolow.life',
      'http://localhost:5173',
      'http://localhost:3000',
    ];

    const corsHeaders = {
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (origin && (allowedOrigins.includes(origin) || origin.endsWith('.pages.dev'))) {
      corsHeaders['Access-Control-Allow-Origin'] = origin;
    } else {
      corsHeaders['Access-Control-Allow-Origin'] = 'https://vast.nolow.life';
    }

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ success: false, message: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ success: false, message: 'Invalid JSON' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    // Extract fields
    const source = body.source || 'unknown';
    const name = body.name || 'Anonymous';
    const email = body.email;
    const phone = body.phone;
    const linkedin = body.linkedin;
    const socials = body.socials;
    const affiliation = body.affiliation;
    const useCase = body.useCase;
    const met = body.met;
    
    // Parse checkbox values (either booleans or string Yes/No)
    const betaOptIn = body.beta === true || body.beta === 'Yes' || source === 'ava_summit_2026_landing' || source === 'ethics_in_action_waitlist';
    const networkOptIn = body.network_opt_in === true || body.network_opt_in === 'Yes';

    const sourceName = source === 'ethics_in_action_card' ? 'Ethics in Action' : source === 'ethics_in_action_waitlist' ? 'Ethics in Action' : source === 'ava_summit_2026_card' ? 'Card Ingestion' : 'Landing Waitlist';

    // Map to Notion properties dynamically
    const properties = {
      Name: {
        title: [
          {
            text: {
              content: name.trim()
            }
          }
        ]
      },
      Source: {
        select: {
          name: sourceName
        }
      },
      "Beta Opt-In": {
        checkbox: betaOptIn
      },
      "Network Opt-In": {
        checkbox: networkOptIn
      }
    };

    if (email && email.trim() !== 'not provided') {
      properties.Email = { email: email.trim() };
    }
    if (phone && phone.trim() !== 'not provided') {
      properties.Phone = { phone_number: phone.trim() };
    }
    if (linkedin && linkedin.trim() !== 'not provided') {
      properties.LinkedIn = {
        rich_text: [{ text: { content: linkedin.trim() } }]
      };
    }
    if (socials && socials.trim() !== 'not provided') {
      properties["Other Socials"] = {
        rich_text: [{ text: { content: socials.trim() } }]
      };
    }
    if (affiliation && affiliation.trim() !== 'not provided') {
      properties.Affiliation = {
        rich_text: [{ text: { content: affiliation.trim() } }]
      };
    }
    
    const notesValue = useCase || '';
    if (notesValue && notesValue.trim() !== 'not provided') {
      properties.Notes = {
        rich_text: [{ text: { content: notesValue.trim() } }]
      };
    }
    if (met && met.trim() !== 'not provided') {
      properties["Met At"] = {
        rich_text: [{ text: { content: met.trim() } }]
      };
    }

    const payload = {
      parent: {
        database_id: env.NOTION_DATABASE_ID
      },
      properties
    };

    try {
      const response = await fetch('https://api.notion.com/v1/pages', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.NOTION_TOKEN}`,
          'Notion-Version': '2022-06-28',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const resData = await response.json();

      if (response.ok) {
        return new Response(JSON.stringify({ success: true, message: 'Submission successfully saved to Notion!' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      } else {
        console.error('Notion API Error:', resData);
        return new Response(JSON.stringify({ success: false, message: resData.message || 'Notion integration error.' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      }
    } catch (err) {
      console.error('Fetch error:', err);
      return new Response(JSON.stringify({ success: false, message: 'Internal Server Error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }
  }
};
