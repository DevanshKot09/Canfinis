const fs = require('fs');
const path = require('path');

function extractCleanText(filename) {
  console.log(`\n======================================================`);
  console.log(`=== FULL SCRAPED TEXT FROM ${filename} ===`);
  console.log(`======================================================`);
  const filePath = path.join(__dirname, filename);
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');

  // Strip scripts, styles and head
  let cleanHtml = content
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<header[\s\S]*?<\/header>/gi, '')
    .replace(/<footer[\s\S]*?<\/footer>/gi, '');

  // Extract paragraphs, headers, and lists
  const matchTag = /<(h1|h2|h3|h4|h5|h6|p|li)[^>]*>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = matchTag.exec(cleanHtml)) !== null) {
    const rawText = m[2].replace(/<[^>]*>/g, '').trim().replace(/\s+/g, ' ');
    if (rawText.length > 5) {
      console.log(`[${m[1].toUpperCase()}]: ${rawText}`);
    }
  }
}

extractCleanText('about-us.html');
extractCleanText('pipeline.html');
extractCleanText('journey.html');
