const fs = require('fs');
const path = require('path');

function extractCleanText(filename, outputFilename) {
  const filePath = path.join(__dirname, filename);
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');

  // Strip scripts, styles, head, header, footer
  let cleanHtml = content
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<header[\s\S]*?<\/header>/gi, '')
    .replace(/<footer[\s\S]*?<\/footer>/gi, '');

  // Extract paragraphs, headers, and lists
  const matchTag = /<(h1|h2|h3|h4|h5|h6|p|li)[^>]*>([\s\S]*?)<\/\1>/g;
  let m;
  let outputText = `======================================================\n`;
  outputText += `=== CLEAN TEXT FROM ${filename} ===\n`;
  outputText += `======================================================\n\n`;

  while ((m = matchTag.exec(cleanHtml)) !== null) {
    const rawText = m[2].replace(/<[^>]*>/g, '').trim().replace(/\s+/g, ' ');
    if (rawText.length > 5) {
      outputText += `[${m[1].toUpperCase()}]: ${rawText}\n`;
    }
  }

  const outputPath = path.join(__dirname, outputFilename);
  fs.writeFileSync(outputPath, outputText, 'utf8');
  console.log(`Wrote clean text to: ${outputPath}`);
}

extractCleanText('about-us.html', 'about-us-clean.txt');
extractCleanText('pipeline.html', 'pipeline-clean.txt');
extractCleanText('journey.html', 'journey-clean.txt');
extractCleanText('../events_raw.html', 'events-clean.txt');
