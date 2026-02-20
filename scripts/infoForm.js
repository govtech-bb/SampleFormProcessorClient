/**
 * Info Form Module
 * Responsible for managing and displaying the list of available forms
 */

// Load forms manifest from localStorage
function loadFormsList() {
    try {
        const stored = localStorage.getItem('formsManifest');
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.error('Error loading forms manifest:', e);
    }
    return [];
}

// Render the forms list as HTML
function renderFormsList(forms) {
    const container = document.getElementById('formsList');
    
    if (!container) {
        return;
    }
    
    if (!forms || forms.length === 0) {
        container.innerHTML = '<p style="color: #666;">No forms available. Fetch a form to get started.</p>';
        return;
    }
    
    let html = '<ul style="list-style-type: none; padding: 0;">';
    
    for (const form of forms) {
        html += `
            <li style="padding: 10px; margin-bottom: 10px; background-color: #f8f9fa; border-radius: 4px; border: 1px solid #e9ecef;">
                <a href="forms/${form.id}.html" style="font-weight: bold; font-size: 16px;">${form.title || form.id}</a>
                <br>
                <small style="color: #666;">ID: ${form.id}</small>
            </li>
        `;
    }
    
    html += '</ul>';
    container.innerHTML = html;
}

// Initialize forms display on page load
function initFormsDisplay() {
    const forms = loadFormsList();
    renderFormsList(forms);
}

// Clear all stored forms from localStorage
function clearForms() {
    localStorage.removeItem('formsManifest');
    renderFormsList([]);
    console.log('Forms manifest cleared from localStorage');
}

// Export functions globally
window.loadFormsList = loadFormsList;
window.renderFormsList = renderFormsList;
window.initFormsDisplay = initFormsDisplay;
window.clearForms = clearForms;
