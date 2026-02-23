/**
 * Form Builder Module
 * Responsible for building HTML forms from JSON schemas
 */

// Field Builders - Each returns an HTML string

function buildTextField(field) {
    const required = field.validation?.required ? 'required' : '';
    const disabled = field.ui?.disabled ? 'disabled' : '';
    const label = field.content?.label || '';

    return `
        <div style="margin-bottom: 15px;">
            <label for="${field.id}" style="display: block; margin-bottom: 5px; font-weight: bold;">
                ${label}${field.validation?.required ? ' <span style="color: red;">*</span>' : ''}
            </label>
            <input type="text" id="${field.id}" name="${field.id}" ${required} ${disabled}
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
        </div>
    `;
}

function buildEmailField(field) {
    const required = field.validation?.required ? 'required' : '';
    const disabled = field.ui?.disabled ? 'disabled' : '';
    const label = field.content?.label || '';

    return `
        <div style="margin-bottom: 15px;">
            <label for="${field.id}" style="display: block; margin-bottom: 5px; font-weight: bold;">
                ${label}${field.validation?.required ? ' <span style="color: red;">*</span>' : ''}
            </label>
            <input type="email" id="${field.id}" name="${field.id}" ${required} ${disabled}
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
        </div>
    `;
}

function buildFileField(field) {
    const required = field.validation?.required ? 'required' : '';
    const disabled = field.ui?.disabled ? 'disabled' : '';
    const label = field.content?.label || '';

    return `
        <div style="margin-bottom: 15px;">
            <label for="${field.id}" style="display: block; margin-bottom: 5px; font-weight: bold;">
                ${label}${field.validation?.required ? ' <span style="color: red;">*</span>' : ''}
            </label>
            <input type="file" id="${field.id}" name="${field.id}" ${required} ${disabled}
                style="width: 100%; padding: 8px;">
        </div>
    `;
}

function buildNumberField(field) {
    const required = field.validation?.required ? 'required' : '';
    const disabled = field.ui?.disabled ? 'disabled' : '';
    const label = field.content?.label || '';

    return `
        <div style="margin-bottom: 15px;">
            <label for="${field.id}" style="display: block; margin-bottom: 5px; font-weight: bold;">
                ${label}${field.validation?.required ? ' <span style="color: red;">*</span>' : ''}
            </label>
            <input type="number" id="${field.id}" name="${field.id}" ${required} ${disabled}
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
        </div>
    `;
}

function buildDateField(field) {
    const required = field.validation?.required ? 'required' : '';
    const disabled = field.ui?.disabled ? 'disabled' : '';
    const label = field.content?.label || '';

    return `
        <div style="margin-bottom: 15px;">
            <label for="${field.id}" style="display: block; margin-bottom: 5px; font-weight: bold;">
                ${label}${field.validation?.required ? ' <span style="color: red;">*</span>' : ''}
            </label>
            <input type="date" id="${field.id}" name="${field.id}" ${required} ${disabled}
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
        </div>
    `;
}

function buildSelectField(field) {
    const required = field.validation?.required ? 'required' : '';
    const disabled = field.ui?.disabled ? 'disabled' : '';
    const label = field.content?.label || '';
    const options = field.content?.options || [];

    let optionsHtml = '';
    for (const option of options) {
        optionsHtml += `<option value="${option.value}">${option.label}</option>`;
    }

    return `
        <div style="margin-bottom: 15px;">
            <label for="${field.id}" style="display: block; margin-bottom: 5px; font-weight: bold;">
                ${label}${field.validation?.required ? ' <span style="color: red;">*</span>' : ''}
            </label>
            <select id="${field.id}" name="${field.id}" ${required} ${disabled}
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
                ${optionsHtml}
            </select>
        </div>
    `;
}

function buildRadioField(field) {
    const required = field.validation?.required ? 'required' : '';
    const disabled = field.ui?.disabled ? 'disabled' : '';
    const label = field.content?.label || '';
    const options = field.content?.options || [];

    let radioButtonsHtml = '';
    for (const option of options) {
        radioButtonsHtml += `
            <label style="display: inline-flex; align-items: center; margin-right: 15px; margin-bottom: 5px;">
                <input type="radio" name="${field.id}" value="${option.value}" ${required} ${disabled}
                    style="margin-right: 5px;">
                ${option.label}
            </label>
        `;
    }

    return `
        <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 5px; font-weight: bold;">
                ${label}${field.validation?.required ? ' <span style="color: red;">*</span>' : ''}
            </label>
            <div style="margin-top: 5px;">
                ${radioButtonsHtml}
            </div>
        </div>
    `;
}

function buildCheckboxField(field) {
    const required = field.validation?.required ? 'required' : '';
    const disabled = field.ui?.disabled ? 'disabled' : '';
    const label = field.content?.label || '';
    const options = field.content?.options || [];

    let checkboxesHtml = '';
    for (const option of options) {
        checkboxesHtml += `
            <label style="display: inline-flex; align-items: center; margin-right: 15px; margin-bottom: 5px;">
                <input type="checkbox" name="${field.id}" value="${option.value}" ${required} ${disabled}
                    style="margin-right: 5px;">
                ${option.label}
            </label>
        `;
    }

    return `
        <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 5px; font-weight: bold;">
                ${label}${field.validation?.required ? ' <span style="color: red;">*</span>' : ''}
            </label>
            <div style="margin-top: 5px;">
                ${checkboxesHtml}
            </div>
        </div>
    `;
}

// Build a single field - routes to appropriate builder
function buildField(field) {
    const htmlType = field.htmlType || 'text';

    switch (htmlType) {
        case 'text':
            return buildTextField(field);
        case 'email':
            return buildEmailField(field);
        case 'file':
            return buildFileField(field);
        case 'number':
            return buildNumberField(field);
        case 'date':
            return buildDateField(field);
        case 'select':
            return buildSelectField(field);
        case 'radio':
            return buildRadioField(field);
        case 'checkbox':
            return buildCheckboxField(field);
        default:
            return buildTextField(field);
    }
}

// Build submit button
function buildSubmitButton(formId) {
    return `
        <div style="margin-top: 20px;">
            <button type="button" onclick="window.location.href='${formId}_Confirmation.html'"
                style="padding: 10px 20px; background-color: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px;">
                Submit
            </button>
        </div>
    `;
}

// Build single page form
function buildSinglePageForm(schema) {
    let fieldsHtml = '';
    const fields = schema.fields || [];

    for (const field of fields) {
        fieldsHtml += buildField(field);
    }

    fieldsHtml += buildSubmitButton(schema.id);

    return fieldsHtml;
}

// Build multi page form with pagination
function buildMultiPageForm(schema) {
    const pages = schema.fields || [];
    const formId = schema.id;
    let html = '';

    // Add pagination controls at the top
    html += `
        <div id="pagination-controls" style="margin-bottom: 20px; padding: 15px; background-color: #f8f9fa; border-radius: 4px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <button type="button" id="prevBtn" onclick="changePage(-1)" disabled
                    style="padding: 8px 16px; background-color: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer;">
                    Previous
                </button>
                <span id="pageIndicator" style="font-weight: bold; color: #333;">
                    Page 1 of ${pages.length}
                </span>
                <button type="button" id="nextBtn" onclick="changePage(1)"
                    style="padding: 8px 16px; background-color: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">
                    Next
                </button>
            </div>
        </div>
    `;

    // Build each page as a separate container
    for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        const isActive = i === 0 ? '' : ' style="display: none;"';
        
        html += `<div id="page-${i}" class="form-page" data-page="${i}"${isActive}>`;
        
        // Add page header
        html += `
            <div style="margin-bottom: 20px;">
                <h2 style="margin-bottom: 5px;">${page.title || ''}</h2>
                ${page.description ? `<p style="color: #666; margin-bottom: 15px;">${page.description}</p>` : ''}
            </div>
        `;

        // Add fields for this page
        const pageFields = page.fields || [];
        for (const field of pageFields) {
            html += buildField(field);
        }

        html += '</div>';
    }

    // Add hidden submit button (will be shown on last page)
    html += `
        <div id="submitContainer" style="display: none; margin-top: 20px;">
            <button type="button" onclick="submitForm()"
                style="padding: 10px 20px; background-color: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px;">
                Submit
            </button>
        </div>
    `;

    // Add pagination JavaScript
    html += `
        <script>
            // Store form data in sessionStorage
            const FORM_ID = '${formId}';
            const TOTAL_PAGES = ${pages.length};
            let currentPage = 0;

            // Initialize on page load
            document.addEventListener('DOMContentLoaded', function() {
                restoreFormData();
            });

            function changePage(direction) {
                const newPage = currentPage + direction;
                
                if (newPage >= 0 && newPage < TOTAL_PAGES) {
                    // Save current page data before switching
                    saveFormData();
                    
                    // Hide current page
                    document.getElementById('page-' + currentPage).style.display = 'none';
                    
                    // Show new page
                    currentPage = newPage;
                    document.getElementById('page-' + currentPage).style.display = 'block';
                    
                    updatePaginationControls();
                    restoreFormData();
                }
            }

            function updatePaginationControls() {
                // Update page indicator
                document.getElementById('pageIndicator').textContent = 
                    'Page ' + (currentPage + 1) + ' of ' + TOTAL_PAGES;
                
                // Update buttons
                document.getElementById('prevBtn').disabled = (currentPage === 0);
                
                const nextBtn = document.getElementById('nextBtn');
                const submitContainer = document.getElementById('submitContainer');
                
                if (currentPage === TOTAL_PAGES - 1) {
                    // Last page - show submit, hide next
                    nextBtn.style.display = 'none';
                    submitContainer.style.display = 'block';
                } else {
                    // Not last page - show next, hide submit
                    nextBtn.style.display = 'inline-block';
                    submitContainer.style.display = 'none';
                }
            }

            function saveFormData() {
                const form = document.getElementById(FORM_ID);
                if (!form) return;
                
                const formData = new FormData(form);
                const data = {};
                
                for (let [key, value] of formData.entries()) {
                    // Handle multiple checkboxes with same name
                    if (data[key]) {
                        if (Array.isArray(data[key])) {
                            data[key].push(value);
                        } else {
                            data[key] = [data[key], value];
                        }
                    } else {
                        data[key] = value;
                    }
                }
                
                // Also save radio buttons that might not be in FormData if not selected
                const radioButtons = form.querySelectorAll('input[type="radio"]');
                radioButtons.forEach(function(radio) {
                    if (radio.checked) {
                        data[radio.name] = radio.value;
                    }
                });
                
                sessionStorage.setItem('form_' + FORM_ID, JSON.stringify(data));
            }

            function restoreFormData() {
                const stored = sessionStorage.getItem('form_' + FORM_ID);
                if (!stored) return;
                
                try {
                    const data = JSON.parse(stored);
                    const form = document.getElementById(FORM_ID);
                    if (!form) return;
                    
                    // Restore text, email, number, date, select values
                    for (const key in data) {
                        const element = form.querySelector('[name="' + key + '"]');
                        if (!element) continue;
                        
                        if (element.type === 'radio') {
                            if (element.value === data[key]) {
                                element.checked = true;
                            }
                        } else if (element.type === 'checkbox') {
                            if (Array.isArray(data[key])) {
                                element.checked = data[key].includes(element.value);
                            } else {
                                element.checked = data[key] === element.value;
                            }
                        } else {
                            element.value = data[key];
                        }
                    }
                } catch (e) {
                    console.error('Error restoring form data:', e);
                }
            }

            function submitForm() {
                // Save final data
                saveFormData();
                // Redirect to confirmation page
                window.location.href = FORM_ID + '_Confirmation.html';
            }
        </script>
    `;

    return html;
}

// Main form builder - routes to single/multi
function buildForm(schema) {
    const type = schema.type || 'single';

    if (type === 'multi') {
        return buildMultiPageForm(schema);
    } else {
        return buildSinglePageForm(schema);
    }
}

// Generate full form page HTML
function generateFormPage(formId, schema) {
    const formContent = buildForm(schema);
    const isMultiPage = schema.type === 'multi';

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${schema.title || 'Form'}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.6;
        }
        a {
            color: #007bff;
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
        /* Pagination styles */
        #pagination-controls {
            position: sticky;
            top: 0;
            background-color: #f8f9fa;
            z-index: 100;
            border-bottom: 1px solid #dee2e6;
        }
        #pagination-controls button:disabled {
            background-color: #ccc !important;
            cursor: not-allowed;
            opacity: 0.6;
        }
        #pagination-controls button:not(:disabled):hover {
            opacity: 0.9;
        }
        .form-page {
            padding: 10px 0;
        }
    </style>
</head>
<body>
    <nav style="margin-bottom: 20px;">
        <a href="../index.html">&larr; Back to Home</a>
    </nav>
    
    <h1>${schema.title || 'Form'}</h1>
    ${schema.description ? `<p style="color: #666; margin-bottom: 20px;">${schema.description}</p>` : ''}
    
    <form id="${formId}" onsubmit="return false;">
        ${formContent}
    </form>
</body>
</html>`;
}

// Generate confirmation page HTML
function generateConfirmationPage(formId, confirmation) {
    const title = confirmation?.title || 'Thank You';
    const description = confirmation?.description || '';
    const content = confirmation?.content || 'Your form has been submitted successfully.';

    // Replace \n with <br>
    const formattedContent = content.replace(/\\n/g, '<br>');

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.6;
        }
        a {
            color: #007bff;
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
        .confirmation-box {
            background-color: #d4edda;
            border: 1px solid #c3e6cb;
            border-radius: 4px;
            padding: 20px;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <nav style="margin-bottom: 20px;">
        <a href="../index.html">&larr; Back to Home</a>
    </nav>
    
    <div class="confirmation-box">
        <h1 style="color: #155724; margin-top: 0;">${title}</h1>
        ${description ? `<p style="color: #155724; font-size: 18px;">${description}</p>` : ''}
        <p style="margin-bottom: 0;">${formattedContent}</p>
    </div>
    
    <p><a href="../index.html">Return to Form List</a></p>
</body>
</html>`;
}

// Export functions globally
window.FormBuilder = {
    buildForm,
    buildField,
    buildTextField,
    buildEmailField,
    buildFileField,
    buildNumberField,
    buildDateField,
    buildSelectField,
    buildRadioField,
    buildCheckboxField,
    buildSinglePageForm,
    buildMultiPageForm,
    buildSubmitButton,
    generateFormPage,
    generateConfirmationPage
};
