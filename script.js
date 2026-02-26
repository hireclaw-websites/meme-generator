/**
 * MemeGenerator - Create epic memes with classic templates
 */

// Classic meme templates using placeholder images
const templates = [
    {
        id: 'drake',
        name: 'Drake',
        url: 'https://i.imgflip.com/30b1gx.jpg',
        aspectRatio: 1
    },
    {
        id: 'distracted',
        name: 'Distracted Boyfriend',
        url: 'https://i.imgflip.com/1ur9b0.jpg',
        aspectRatio: 1.5
    },
    {
        id: 'twobuttons',
        name: 'Two Buttons',
        url: 'https://i.imgflip.com/1yxkcp.jpg',
        aspectRatio: 1.3
    },
    {
        id: 'change',
        name: 'Change My Mind',
        url: 'https://i.imgflip.com/24y43o.jpg',
        aspectRatio: 1.5
    },
    {
        id: 'doge',
        name: 'Doge',
        url: 'https://i.imgflip.com/4t0m5.jpg',
        aspectRatio: 1
    },
    {
        id: 'fine',
        name: 'This is Fine',
        url: 'https://i.imgflip.com/wxica.jpg',
        aspectRatio: 1.3
    },
    {
        id: 'rollsafe',
        name: 'Roll Safe',
        url: 'https://i.imgflip.com/1h7in3.jpg',
        aspectRatio: 1
    },
    {
        id: 'blink',
        name: 'Blinking Guy',
        url: 'https://i.imgflip.com/1bij.jpg',
        aspectRatio: 1.8
    },
    {
        id: 'pikachu',
        name: 'Surprised Pikachu',
        url: 'https://i.imgflip.com/2kbn1e.jpg',
        aspectRatio: 1.3
    },
    {
        id: 'yoda',
        name: 'Baby Yoda',
        url: 'https://i.imgflip.com/4vds8k.jpg',
        aspectRatio: 1
    }
];

// App state
let currentTemplate = templates[0];
let customImage = null;
let canvas, ctx;

// DOM elements
const elements = {};

// Initialize the app
function init() {
    // Get DOM elements
    elements.canvas = document.getElementById('memeCanvas');
    elements.templateGrid = document.getElementById('templateGrid');
    elements.topText = document.getElementById('topText');
    elements.bottomText = document.getElementById('bottomText');
    elements.fontSize = document.getElementById('fontSize');
    elements.fontSizeValue = document.getElementById('fontSizeValue');
    elements.textColor = document.getElementById('textColor');
    elements.outlineColor = document.getElementById('outlineColor');
    elements.allCaps = document.getElementById('allCaps');
    elements.imageUpload = document.getElementById('imageUpload');
    elements.uploadArea = document.getElementById('uploadArea');
    elements.downloadBtn = document.getElementById('downloadBtn');
    elements.resetBtn = document.getElementById('resetBtn');
    elements.randomMemeBtn = document.getElementById('randomMemeBtn');

    // Setup canvas
    canvas = elements.canvas;
    ctx = canvas.getContext('2d');

    // Render template grid
    renderTemplateGrid();

    // Setup event listeners
    setupEventListeners();

    // Load initial template
    loadTemplate(currentTemplate);
}

// Render template selection grid
function renderTemplateGrid() {
    elements.templateGrid.innerHTML = '';
    
    templates.forEach(template => {
        const item = document.createElement('div');
        item.className = 'template-item' + (template.id === currentTemplate.id ? ' active' : '');
        item.dataset.id = template.id;
        
        const img = document.createElement('img');
        img.src = template.url;
        img.alt = template.name;
        img.loading = 'lazy';
        
        const label = document.createElement('span');
        label.className = 'label';
        label.textContent = template.name;
        
        item.appendChild(img);
        item.appendChild(label);
        
        item.addEventListener('click', () => {
            selectTemplate(template);
        });
        
        elements.templateGrid.appendChild(item);
    });
}

// Select a template
function selectTemplate(template) {
    currentTemplate = template;
    customImage = null;
    
    // Update active state in grid
    document.querySelectorAll('.template-item').forEach(item => {
        item.classList.toggle('active', item.dataset.id === template.id);
    });
    
    loadTemplate(template);
}

// Load template image onto canvas
function loadTemplate(template) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
        // Calculate canvas size maintaining aspect ratio
        const maxWidth = 600;
        const maxHeight = 600;
        
        let width = img.width;
        let height = img.height;
        
        // Scale down if needed
        if (width > maxWidth || height > maxHeight) {
            const scale = Math.min(maxWidth / width, maxHeight / height);
            width *= scale;
            height *= scale;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        drawMeme();
    };
    
    img.onerror = () => {
        // Fallback: draw placeholder
        canvas.width = 600;
        canvas.height = 400;
        drawMeme();
    };
    
    img.src = template.url;
}

// Draw the meme on canvas
function drawMeme() {
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);
        drawText();
    };
    
    img.onerror = () => {
        // Draw placeholder background
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        // Draw placeholder text
        ctx.fillStyle = 'white';
        ctx.font = 'bold 30px Fredoka';
        ctx.textAlign = 'center';
        ctx.fillText('🖼️ Image loading...', width / 2, height / 2);
        
        drawText();
    };
    
    img.src = customImage || currentTemplate.url;
}

// Draw text on canvas
function drawText() {
    const width = canvas.width;
    const height = canvas.height;
    
    let topText = elements.topText.value;
    let bottomText = elements.bottomText.value;
    
    // Apply ALL CAPS if enabled
    if (elements.allCaps.checked) {
        topText = topText.toUpperCase();
        bottomText = bottomText.toUpperCase();
    }
    
    const fontSize = parseInt(elements.fontSize.value);
    const textColor = elements.textColor.value;
    const outlineColor = elements.outlineColor.value;
    
    // Configure text style
    ctx.font = `bold ${fontSize}px Impact, sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = fontSize / 8;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    
    // Draw top text
    if (topText) {
        drawTextWithOutline(topText, width / 2, fontSize + 15, textColor, outlineColor);
    }
    
    // Draw bottom text
    if (bottomText) {
        drawTextWithOutline(bottomText, width / 2, height - 20, textColor, outlineColor);
    }
}

// Draw text with outline
function drawTextWithOutline(text, x, y, fillColor, strokeColor) {
    // Draw outline
    ctx.strokeStyle = strokeColor;
    ctx.strokeText(text, x, y);
    
    // Draw fill
    ctx.fillStyle = fillColor;
    ctx.fillText(text, x, y);
}

// Setup event listeners
function setupEventListeners() {
    // Text inputs
    elements.topText.addEventListener('input', drawMeme);
    elements.bottomText.addEventListener('input', drawMeme);
    
    // Font size slider
    elements.fontSize.addEventListener('input', () => {
        elements.fontSizeValue.textContent = elements.fontSize.value;
        drawMeme();
    });
    
    // Color pickers
    elements.textColor.addEventListener('input', drawMeme);
    elements.outlineColor.addEventListener('input', drawMeme);
    
    // ALL CAPS checkbox
    elements.allCaps.addEventListener('change', drawMeme);
    
    // Image upload
    elements.imageUpload.addEventListener('change', handleImageUpload);
    
    // Drag and drop
    elements.uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.uploadArea.classList.add('dragover');
    });
    
    elements.uploadArea.addEventListener('dragleave', () => {
        elements.uploadArea.classList.remove('dragover');
    });
    
    elements.uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });
    
    // Download button
    elements.downloadBtn.addEventListener('click', downloadMeme);
    
    // Reset button
    elements.resetBtn.addEventListener('click', resetMeme);
    
    // Random meme button
    elements.randomMemeBtn.addEventListener('click', generateRandomMeme);
}

// Handle image upload
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

// Handle file (upload or drop)
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file!');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        customImage = e.target.result;
        
        // Clear template selection
        document.querySelectorAll('.template-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const img = new Image();
        img.onload = () => {
            const maxWidth = 600;
            const maxHeight = 600;
            
            let width = img.width;
            let height = img.height;
            
            if (width > maxWidth || height > maxHeight) {
                const scale = Math.min(maxWidth / width, maxHeight / height);
                width *= scale;
                height *= scale;
            }
            
            canvas.width = width;
            canvas.height = height;
            
            drawMeme();
        };
        img.src = customImage;
    };
    reader.readAsDataURL(file);
}

// Download meme as PNG
function downloadMeme() {
    // Create a temporary link
    const link = document.createElement('a');
    link.download = `meme-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// Reset meme to defaults
function resetMeme() {
    elements.topText.value = '';
    elements.bottomText.value = '';
    elements.fontSize.value = 40;
    elements.fontSizeValue.textContent = '40';
    elements.textColor.value = '#ffffff';
    elements.outlineColor.value = '#000000';
    elements.allCaps.checked = true;
    
    customImage = null;
    currentTemplate = templates[0];
    
    renderTemplateGrid();
    loadTemplate(currentTemplate);
}

// Generate random meme
function generateRandomMeme() {
    // Random template
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    selectTemplate(randomTemplate);
    
    // Random text presets
    const topTexts = [
        'WHEN YOU',
        'ME:',
        'NO ONE:',
        'FRIEND:',
        '2025 BE LIKE',
        'MY BRAIN:',
        'EXPECTATION',
        'TEACHER:',
        'BOSS:',
        'MOM:'
    ];
    
    const bottomTexts = [
        'BUT THEN THIS HAPPENS',
        'REALITY HITS',
        'IT BE LIKE THAT',
        'SAME THO',
        'CAN RELATE',
        'STONKS',
        'NOT STONKS',
        'BIG BRAIN TIME',
        'PANIC',
        'CALM'
    ];
    
    elements.topText.value = topTexts[Math.floor(Math.random() * topTexts.length)];
    elements.bottomText.value = bottomTexts[Math.floor(Math.random() * bottomTexts.length)];
    
    drawMeme();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
