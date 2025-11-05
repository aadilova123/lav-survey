// Configuration - SIMPLE VERSION using direct Drive links
const CONFIG = {
    NUM_IMAGES: 10, // Number of images to show per survey
    // Using direct image links from your Google Drive
    DRIVE_FOLDER_ID: '1oa-kSs18iY93jZb30YjvycaOrLK9BGb5', // Your Google Drive folder ID
};

// Survey state
let surveyState = {
    images: [],
    currentIndex: 0,
    ratings: [],
    startTime: null,
    sessionId: generateSessionId()
};

// Hardcoded image list from your Drive (with direct links)
// These need to be updated with actual image IDs from your Drive
const DRIVE_IMAGE_IDS = [
    // TODO: Fill these with actual image IDs from your Drive
    'YOUR_IMAGE_ID_1',
    'YOUR_IMAGE_ID_2',
    // Add more...
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Update welcome screen
    document.getElementById('num-images-count').textContent = CONFIG.NUM_IMAGES;
    
    // Load images list
    loadImagesFromDriveSimple();
});

// Load images - Simple version
async function loadImagesFromDriveSimple() {
    console.log('Loading images (simple version)...');
    
    try {
        // Use a public Google Drive folder viewer
        // This will get the file list without API key
        const response = await fetch(
            `https://www.googleapis.com/drive/v3/files?q='${CONFIG.DRIVE_FOLDER_ID}' in parents and mimeType contains 'image/'&key=AIzaSyA3_xv_7-bvEhgau20NftUVJYCuFINeY94&fields=files(id,name)`
        );
        
        const data = await response.json();
        
        if (data.error) {
            console.error('API Error:', data.error);
            // Fall back to demo mode
            loadDemoImages();
            return;
        }
        
        if (data.files && data.files.length > 0) {
            console.log(`Found ${data.files.length} images`);
            
            // Randomly select images for this survey
            const shuffled = data.files.sort(() => 0.5 - Math.random());
            surveyState.images = shuffled.slice(0, CONFIG.NUM_IMAGES).map(file => ({
                id: file.id,
                name: file.name,
                url: `https://lh3.googleusercontent.com/d/${file.id}`
            }));
            
            console.log(`Selected ${surveyState.images.length} images for survey`);
        } else {
            console.error('No images found in Drive folder');
            loadDemoImages();
        }
    } catch (error) {
        console.error('Error loading images:', error);
        loadDemoImages();
    }
}

// Fallback to demo images if Drive fails
function loadDemoImages() {
    console.log('Loading demo images as fallback');
    surveyState.images = [
        {
            id: 'demo_1',
            name: 'Sample Image 1',
            url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'
        },
        {
            id: 'demo_2',
            name: 'Sample Image 2',
            url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800'
        },
        {
            id: 'demo_3',
            name: 'Sample Image 3',
            url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800'
        },
        {
            id: 'demo_4',
            name: 'Sample Image 4',
            url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'
        },
        {
            id: 'demo_5',
            name: 'Sample Image 5',
            url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800'
        },
        {
            id: 'demo_6',
            name: 'Sample Image 6',
            url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800'
        },
        {
            id: 'demo_7',
            name: 'Sample Image 7',
            url: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800'
        },
        {
            id: 'demo_8',
            name: 'Sample Image 8',
            url: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800'
        },
        {
            id: 'demo_9',
            name: 'Sample Image 9',
            url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800'
        },
        {
            id: 'demo_10',
            name: 'Sample Image 10',
            url: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=800'
        }
    ].slice(0, CONFIG.NUM_IMAGES);
}

// Start survey
function startSurvey() {
    surveyState.startTime = Date.now();
    surveyState.currentIndex = 0;
    surveyState.ratings = [];
    
    document.getElementById('welcome-screen').classList.remove('active');
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('survey-screen').classList.remove('hidden');
    document.getElementById('survey-screen').classList.add('active');
    
    displayCurrentImage();
}

// Display current image
function displayCurrentImage() {
    const currentImage = surveyState.images[surveyState.currentIndex];
    const imgElement = document.getElementById('current-image-display');
    
    // Reset state
    document.querySelectorAll('.rating-btn').forEach(btn => btn.classList.remove('selected'));
    document.getElementById('next-btn').disabled = true;
    
    // Load image
    imgElement.src = currentImage.url;
    
    // Update progress
    const progress = ((surveyState.currentIndex + 1) / surveyState.images.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('current-image').textContent = surveyState.currentIndex + 1;
    document.getElementById('total-images').textContent = surveyState.images.length;
    
    console.log(`Displaying image ${surveyState.currentIndex + 1}/${surveyState.images.length}`);
}

// Select rating
function selectRating(rating) {
    // Remove previous selection
    document.querySelectorAll('.rating-btn').forEach(btn => btn.classList.remove('selected'));
    
    // Mark selected button
    document.querySelector(`[data-rating="${rating}"]`).classList.add('selected');
    
    // Store rating
    surveyState.ratings[surveyState.currentIndex] = {
        imageId: surveyState.images[surveyState.currentIndex].id,
        imageName: surveyState.images[surveyState.currentIndex].name,
        rating: rating,
        timestamp: Date.now()
    };
    
    // Enable next button
    document.getElementById('next-btn').disabled = false;
}

// Next image
function nextImage() {
    if (surveyState.ratings[surveyState.currentIndex] === undefined) {
        alert('Please select a rating before continuing.');
        return;
    }
    
    surveyState.currentIndex++;
    
    if (surveyState.currentIndex < surveyState.images.length) {
        displayCurrentImage();
    } else {
        completeSurvey();
    }
}

// Complete survey
function completeSurvey() {
    const endTime = Date.now();
    const duration = endTime - surveyState.startTime;
    
    // Save survey results
    const results = {
        sessionId: surveyState.sessionId,
        timestamp: new Date().toISOString(),
        duration: duration,
        numImages: surveyState.images.length,
        ratings: surveyState.ratings
    };
    
    // Save to localStorage
    const allResults = JSON.parse(localStorage.getItem('surveyResults') || '[]');
    allResults.push(results);
    localStorage.setItem('surveyResults', JSON.stringify(allResults));
    
    // Show completion screen
    document.getElementById('survey-screen').classList.remove('active');
    document.getElementById('survey-screen').classList.add('hidden');
    document.getElementById('completion-screen').classList.remove('hidden');
    document.getElementById('completion-screen').classList.add('active');
    
    console.log('Survey completed!', results);
}

// Download results
function downloadResults() {
    const allResults = JSON.parse(localStorage.getItem('surveyResults') || '[]');
    
    // Convert to CSV
    let csv = 'Session ID,Timestamp,Duration (ms),Image ID,Image Name,Rating\n';
    
    allResults.forEach(result => {
        result.ratings.forEach(rating => {
            csv += `${result.sessionId},${result.timestamp},${result.duration},${rating.imageId},"${rating.imageName}",${rating.rating}\n`;
        });
    });
    
    // Download file
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aesthetic_survey_results_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Reset survey
function resetSurvey() {
    surveyState.sessionId = generateSessionId();
    surveyState.currentIndex = 0;
    surveyState.ratings = [];
    
    // Randomize images again
    loadImagesFromDriveSimple();
    
    // Show welcome screen
    document.getElementById('completion-screen').classList.remove('active');
    document.getElementById('completion-screen').classList.add('hidden');
    document.getElementById('welcome-screen').classList.remove('hidden');
    document.getElementById('welcome-screen').classList.add('active');
}

// Generate unique session ID
function generateSessionId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

