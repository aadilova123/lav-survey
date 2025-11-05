// Configuration
const CONFIG = {
    NUM_IMAGES: 10, // Number of images to show per survey
    DRIVE_FOLDER_ID: '1oa-kSs18iY93jZb30YjvycaOrLK9BGb5', // Your Google Drive folder ID
    DRIVE_API_KEY: 'AIzaSyA3_xv_7-bvEhgau20NftUVJYCuFINeY94', // Get from Google Cloud Console
};

// Survey state
let surveyState = {
    images: [],
    currentIndex: 0,
    ratings: [],
    startTime: null,
    sessionId: generateSessionId(),
    participantInfo: null
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Load configuration from localStorage or use defaults
    const savedConfig = localStorage.getItem('surveyConfig');
    if (savedConfig) {
        Object.assign(CONFIG, JSON.parse(savedConfig));
    }
    
    // Update welcome screen
    document.getElementById('num-images-count').textContent = CONFIG.NUM_IMAGES;
    
    // Load images list
    loadImagesFromDrive();
    
    // Handle participant form submission
    document.getElementById('participant-form').addEventListener('submit', handleParticipantFormSubmit);
    
    // Add styling to radio buttons when checked (for browser compatibility)
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            // Remove checked class from all radio labels
            document.querySelectorAll('.radio-label').forEach(label => {
                label.classList.remove('checked');
            });
            // Add checked class to parent label
            if (this.checked) {
                this.closest('.radio-label').classList.add('checked');
            }
        });
    });
});

// Navigate to participant info screen
function goToParticipantInfo() {
    document.getElementById('welcome-screen').classList.remove('active');
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('participant-info-screen').classList.remove('hidden');
    document.getElementById('participant-info-screen').classList.add('active');
}

// Go back to welcome screen
function goBackToWelcome() {
    document.getElementById('participant-info-screen').classList.remove('active');
    document.getElementById('participant-info-screen').classList.add('hidden');
    document.getElementById('welcome-screen').classList.remove('hidden');
    document.getElementById('welcome-screen').classList.add('active');
}

// Handle participant form submission
function handleParticipantFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    surveyState.participantInfo = {
        ageGroup: formData.get('age-group'),
        gender: formData.get('gender'),
        artExperience: formData.get('art-experience'),
        takesPhotos: formData.get('take-photos')
    };
    
    console.log('Participant info collected:', surveyState.participantInfo);
    
    // Start the survey
    startSurvey();
}

// Load images from Google Drive
async function loadImagesFromDrive() {
    console.log('Loading images from Google Drive...');
    
    try {
        // Fetch file list from Google Drive
        const response = await fetch(
            `https://www.googleapis.com/drive/v3/files?q='${CONFIG.DRIVE_FOLDER_ID}' in parents and mimeType contains 'image/'&key=${CONFIG.DRIVE_API_KEY}&fields=files(id,name)`
        );
        
        const data = await response.json();
        
        if (data.error) {
            console.error('API Error:', data.error.message);
            // Fall back to demo images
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
    alert('Could not load images from Drive. Using demo images. Check your browser console for details.');
    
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
    
    // Hide participant info screen and show survey screen
    document.getElementById('participant-info-screen').classList.remove('active');
    document.getElementById('participant-info-screen').classList.add('hidden');
    document.getElementById('survey-screen').classList.remove('hidden');
    document.getElementById('survey-screen').classList.add('active');
    
    displayCurrentImage();
}

// Display current image
function displayCurrentImage() {
    const currentImage = surveyState.images[surveyState.currentIndex];
    const imgElement = document.getElementById('current-image-display');
    
    // Reset state - clear all selections
    document.querySelectorAll('.emotion-btn').forEach(btn => btn.classList.remove('selected'));
    document.querySelectorAll('.aesthetic-btn').forEach(btn => btn.classList.remove('selected'));
    document.getElementById('next-btn').disabled = true;
    
    // Restore previous selections if they exist
    const existingRating = surveyState.ratings[surveyState.currentIndex];
    if (existingRating) {
        if (existingRating.emotion) {
            document.querySelector(`[data-emotion="${existingRating.emotion}"]`)?.classList.add('selected');
        }
        if (existingRating.aestheticRating) {
            document.querySelector(`[data-aesthetic="${existingRating.aestheticRating}"]`)?.classList.add('selected');
        }
        // Enable next button if both are filled
        checkIfComplete();
    }
    
    // Load image
    imgElement.src = currentImage.url;
    
    // Update progress
    const progress = ((surveyState.currentIndex + 1) / surveyState.images.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('current-image').textContent = surveyState.currentIndex + 1;
    document.getElementById('total-images').textContent = surveyState.images.length;
    
    console.log(`Displaying image ${surveyState.currentIndex + 1}/${surveyState.images.length}`);
}

// Select emotion
function selectEmotion(emotion) {
    // Remove previous selection
    document.querySelectorAll('.emotion-btn').forEach(btn => btn.classList.remove('selected'));
    
    // Mark selected button
    document.querySelector(`[data-emotion="${emotion}"]`).classList.add('selected');
    
    // Initialize or update rating for current image
    if (!surveyState.ratings[surveyState.currentIndex]) {
        surveyState.ratings[surveyState.currentIndex] = {
            imageId: surveyState.images[surveyState.currentIndex].id,
            imageName: surveyState.images[surveyState.currentIndex].name,
            emotion: null,
            aestheticRating: null,
            timestamp: Date.now()
        };
    }
    
    // Store emotion
    surveyState.ratings[surveyState.currentIndex].emotion = emotion;
    
    // Check if both are filled and enable next button
    checkIfComplete();
}

// Select aesthetic rating
function selectAesthetic(rating) {
    // Remove previous selection
    document.querySelectorAll('.aesthetic-btn').forEach(btn => btn.classList.remove('selected'));
    
    // Mark selected button
    document.querySelector(`[data-aesthetic="${rating}"]`).classList.add('selected');
    
    // Initialize or update rating for current image
    if (!surveyState.ratings[surveyState.currentIndex]) {
        surveyState.ratings[surveyState.currentIndex] = {
            imageId: surveyState.images[surveyState.currentIndex].id,
            imageName: surveyState.images[surveyState.currentIndex].name,
            emotion: null,
            aestheticRating: null,
            timestamp: Date.now()
        };
    }
    
    // Store aesthetic rating
    surveyState.ratings[surveyState.currentIndex].aestheticRating = rating;
    
    // Check if both are filled and enable next button
    checkIfComplete();
}

// Check if both emotion and aesthetic rating are selected
function checkIfComplete() {
    const currentRating = surveyState.ratings[surveyState.currentIndex];
    if (currentRating && currentRating.emotion && currentRating.aestheticRating) {
        document.getElementById('next-btn').disabled = false;
    } else {
        document.getElementById('next-btn').disabled = true;
    }
}

// Next image
function nextImage() {
    const currentRating = surveyState.ratings[surveyState.currentIndex];
    if (!currentRating || !currentRating.emotion || !currentRating.aestheticRating) {
        alert('Please select both an emotion and aesthetic rating before continuing.');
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
        participantInfo: surveyState.participantInfo,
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
    
    // Convert to CSV with participant info, emotion, and aesthetic rating
    let csv = 'Session ID,Timestamp,Duration (ms),Age Group,Gender,Art Experience,Takes Photos,Image ID,Image Name,Emotion,Aesthetic Rating\n';
    
    allResults.forEach(result => {
        const participantInfo = result.participantInfo || {};
        result.ratings.forEach(rating => {
            csv += `${result.sessionId},${result.timestamp},${result.duration},"${participantInfo.ageGroup || ''}","${participantInfo.gender || ''}","${participantInfo.artExperience || ''}","${participantInfo.takesPhotos || ''}",${rating.imageId},"${rating.imageName}","${rating.emotion || ''}",${rating.aestheticRating || ''}\n`;
        });
    });
    
    // Download file
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lav_survey_results_${Date.now()}.csv`;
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
    surveyState.participantInfo = null;
    
    // Reset form
    document.getElementById('participant-form').reset();
    
    // Randomize images again
    loadImagesFromDrive();
    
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

