import fs from 'fs';
import path from 'path';
import * as dotenv from 'dotenv';

const envPath = path.resolve(process.cwd(), '.env');

console.log('--- Deep Diagnostic ---');
console.log('CWD:', process.cwd());
console.log('Looking for .env at:', envPath);
console.log('File exists:', fs.existsSync(envPath));

if (fs.existsSync(envPath)) {
  try {
    const content = fs.readFileSync(envPath, 'utf8');
    console.log('File size:', content.length, 'characters');
    console.log('First 5 characters (to check for BOM/encoding):', JSON.stringify(content.substring(0, 5)));
    
    // Check for common formatting issues
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      if (line.trim()) {
        const parts = line.split('=');
        console.log(`Line ${i + 1} key:`, parts[0].trim());
        console.log(`Line ${i + 1} has value:`, !!parts[1]?.trim());
      }
    });

    const result = dotenv.config({ path: envPath });
    if (result.error) {
      console.error('Dotenv error:', result.error);
    } else {
      console.log('Dotenv parsed keys:', Object.keys(result.parsed || {}));
    }
  } catch (err) {
    console.error('Read error:', err.message);
  }
}
console.log('-----------------------');
