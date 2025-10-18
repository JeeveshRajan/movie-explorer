#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🎬 Movie Explorer - API Key Setup');
console.log('==================================');
console.log('');
console.log('To use real movie data, you need an OMDb API key.');
console.log('1. Visit: http://www.omdbapi.com/apikey.aspx');
console.log('2. Sign up for a free API key');
console.log('3. Enter your API key below');
console.log('');

rl.question('Enter your OMDb API key (or press Enter to skip): ', (apiKey) => {
  if (apiKey.trim()) {
    const envContent = `VITE_OMDB_API_KEY=${apiKey.trim()}`;
    const envPath = path.join(__dirname, '.env');
    
    try {
      fs.writeFileSync(envPath, envContent);
      console.log('✅ API key saved to .env file');
      console.log('🔄 Please restart your development server to use the new API key');
    } catch (error) {
      console.error('❌ Error saving API key:', error.message);
    }
  } else {
    console.log('⏭️  Skipped API key setup - using demo data');
    console.log('💡 You can run this script again anytime to add your API key');
  }
  
  rl.close();
});
