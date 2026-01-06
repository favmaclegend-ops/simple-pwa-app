// Create placeholder icons using canvas
const fs = require('fs');
const canvas = require('canvas');

function createIcon(size, filename) {
    const c = canvas.createCanvas(size, size);
    const ctx = c.getContext('2d');
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    
    // White text
    ctx.fillStyle = 'white';
    ctx.font = `bold ${size/2}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('T', size/2, size/2);
    
    // Save
    const buffer = c.toBuffer('image/png');
    fs.writeFileSync(filename, buffer);
    console.log(`Created ${filename}`);
}

createIcon(192, 'icon-192.png');
createIcon(512, 'icon-512.png');
