const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 4173);
const ROOT = __dirname;
const BRAIN_DIR = 'C:\\Users\\sridh\\.gemini\\antigravity\\brain\\7949ab3b-8ddd-4ab6-9e7c-e3e2b5979957';
const WORK_ROOT = path.join(BRAIN_DIR, 'scratch', 'work_extracted', 'work');
const DB_JSON = path.join(ROOT, 'enquiries.json');
const DB_CSV = path.join(ROOT, 'enquiries.csv');

const STUDIO_MAP = {
  '/studio-media/hero-sculpture.jpg': path.join(BRAIN_DIR, 'agency_hero_sculpture_1798542586919.jpg'),
  '/studio-media/studio-team.jpg': path.join(BRAIN_DIR, 'agency_team_editorial_1798542591907.jpg'),
  '/studio-media/cta-botanical.jpg': path.join(BRAIN_DIR, 'cta_light_sculpture_1798542588193.jpg'),
  '/studio-media/services-art.jpg': path.join(BRAIN_DIR, 'agency_services_3d_abstract_1798563245323.jpg'),
  '/studio-media/avatar-rajesh.jpg': path.join(BRAIN_DIR, 'engineering_director_headshot_1798542607579.jpg'),
  '/studio-media/avatar-ananya.jpg': path.join(WORK_ROOT, 'cimmyt', 'Andrea.jpg'),
  '/studio-media/avatar-daniel.jpg': path.join(WORK_ROOT, 'cimmyt', 'satish.jpg'),
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

function ensureDatabase() {
  if (!fs.existsSync(DB_JSON)) fs.writeFileSync(DB_JSON, '[]\n', 'utf8');
  if (!fs.existsSync(DB_CSV)) {
    fs.writeFileSync(
      DB_CSV,
      'Reference ID,Submitted At,Full Name,Email,Company,Service Required,Timeline,Project Details\n',
      'utf8'
    );
  }
}

function readEnquiries() {
  ensureDatabase();
  try {
    const raw = fs.readFileSync(DB_JSON, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_err) {
    return [];
  }
}

function csvCell(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  return `"${s.replace(/"/g, '""')}"`;
}

function writeEnquiries(list) {
  ensureDatabase();
  fs.writeFileSync(DB_JSON, JSON.stringify(list, null, 2) + '\n', 'utf8');
  const header = 'Reference ID,Submitted At,Full Name,Email,Company,Service Required,Timeline,Project Details\n';
  const rows = list
    .map((item) =>
      [
        item.refId,
        item.submittedAt,
        item.name,
        item.email,
        item.company,
        item.service,
        item.timeline,
        item.details,
      ]
        .map(csvCell)
        .join(',')
    )
    .join('\n');
  fs.writeFileSync(DB_CSV, header + (rows ? rows + '\n' : ''), 'utf8');
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

ensureDatabase();

const server = http.createServer(async (req, res) => {
  const cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);

  /* ---------------- Enquiry Database API ---------------- */
  if (cleanUrl === '/api/enquiries') {
    if (req.method === 'GET') {
      return sendJson(res, 200, { ok: true, enquiries: readEnquiries() });
    }

    if (req.method === 'POST') {
      try {
        const raw = await readBody(req);
        const payload = JSON.parse(raw || '{}');
        const name = String(payload.name || '').trim();
        const email = String(payload.email || '').trim();
        const details = String(payload.details || '').trim();

        if (name.length < 2 || !email.includes('@') || details.length < 12) {
          return sendJson(res, 400, { ok: false, error: 'Invalid enquiry fields.' });
        }

        const record = {
          refId: String(payload.refId || `DP-2026-${Math.floor(1000 + Math.random() * 9000)}`),
          submittedAt: String(payload.submittedAt || new Date().toISOString()),
          date: String(payload.date || new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })),
          name,
          email,
          company: String(payload.company || '').trim(),
          service: String(payload.service || 'UI/UX Design').trim(),
          timeline: String(payload.timeline || 'ASAP (2-4 Weeks)').trim(),
          details,
        };

        const existing = readEnquiries();
        const updated = [record, ...existing];
        writeEnquiries(updated);

        return sendJson(res, 201, { ok: true, record, total: updated.length });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: String(err.message || err) });
      }
    }

    if (req.method === 'DELETE') {
      writeEnquiries([]);
      return sendJson(res, 200, { ok: true, enquiries: [] });
    }
  }

  if (cleanUrl === '/api/enquiries.csv' && req.method === 'GET') {
    ensureDatabase();
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="design-pettai-enquiries.csv"',
    });
    return fs.createReadStream(DB_CSV).pipe(res);
  }

  /* ---------------- Static & Media File Serving ---------------- */
  let filePath;
  if (STUDIO_MAP[cleanUrl]) {
    filePath = STUDIO_MAP[cleanUrl];
  } else if (cleanUrl.startsWith('/work-media/')) {
    const rel = cleanUrl.slice('/work-media/'.length);
    filePath = path.resolve(WORK_ROOT, rel);
    if (!filePath.startsWith(path.resolve(WORK_ROOT))) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
  } else {
    const rel = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
    filePath = path.resolve(ROOT, rel);
    if (!filePath.startsWith(path.resolve(ROOT))) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
  }

  fs.readFile(filePath, (err, buf) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(buf);
  });
});

server.listen(PORT, () => {
  console.log(`Design Pettai server running at http://localhost:${PORT}`);
  console.log(`Enquiry database: ${DB_JSON}`);
});
