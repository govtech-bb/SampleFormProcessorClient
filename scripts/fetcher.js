/**
 * Fetcher Module
 * Responsible for fetching form schemas from the API
 */

// API base URL
const API_BASE_URL = 'http://localhost:5000/api/forms';

// Download file helper function
function downloadFile(filename, content) {
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Update forms manifest in localStorage
function updateFormsManifest(formId, title) {
    let manifest = [];
    
    try {
        const stored = localStorage.getItem('formsManifest');
        if (stored) {
            manifest = JSON.parse(stored);
        }
    } catch (e) {
        manifest = [];
    }
    
    // Check if form already exists in manifest
    const existingIndex = manifest.findIndex(f => f.id === formId);
    
    if (existingIndex >= 0) {
        // Update existing entry
        manifest[existingIndex].title = title;
    } else {
        // Add new entry
        manifest.push({ id: formId, title: title });
    }
    
    localStorage.setItem('formsManifest', JSON.stringify(manifest));
    
    // Refresh the forms list display
    if (typeof initFormsDisplay === 'function') {
        initFormsDisplay();
    }
}

// Display error message
function displayError(message) {
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }
}

// Clear error message
function clearError() {
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.style.display = 'none';
    }
}

// Main fetch function
async function fetchForm(formId) {
    // Validate input
    if (!formId || formId.trim() === '') {
        displayError('Please enter a form ID.');
        return;
    }
    
    // Clear previous errors
    clearError();
    
    const trimmedId = formId.trim();
    const url = `${API_BASE_URL}/${trimmedId}`;
    
    try {
        const response = await fetch(url);
        
        if (response.status === 404) {
            displayError('Form not found. Please check the form ID and try again.');
            return;
        }
        
        if (!response.ok) {
            displayError(`Error fetching form: ${response.status} ${response.statusText}`);
            return;
        }
        
        const result = await response.json();
        
        if (!result.success) {
            displayError(result.message || 'Failed to fetch form.');
            return;
        }
        
        const schema = result.data;
        
        // Generate form page
        const formHtml = FormBuilder.generateFormPage(schema.id, schema);
        
        // Generate confirmation page
        const confirmationHtml = FormBuilder.generateConfirmationPage(schema.id, schema.confirmation);
        
        // Download the form page
        downloadFile(`${schema.id}.html`, formHtml);
        
        // Small delay before downloading confirmation page
        setTimeout(() => {
            downloadFile(`${schema.id}_Confirmation.html`, confirmationHtml);
        }, 500);
        
        // Update manifest
        updateFormsManifest(schema.id, schema.title);
        
        // Clear the input
        const input = document.getElementById('formIdInput');
        if (input) {
            input.value = '';
        }
        
    } catch (error) {
        console.error('Error fetching form:', error);
        
        if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
            displayError('Unable to connect to the server. Please make sure the API is running.');
        } else {
            displayError(`An error occurred: ${error.message}`);
        }
    }
}

// Export functions globally
window.fetchForm = fetchForm;
window.downloadFile = downloadFile;
window.updateFormsManifest = updateFormsManifest;
