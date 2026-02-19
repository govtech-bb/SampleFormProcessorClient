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

// Build multi page form
function buildMultiPageForm(schema) {
    let fieldsHtml = '';
    const pages = schema.fields || [];

    for (let i = 0; i < pages.length; i++) {
        const page = pages[i];

        // Add page header
        fieldsHtml += `
            <div style="margin-bottom: 20px;">
                <h2 style="margin-bottom: 5px;">${page.title || ''}</h2>
                ${page.description ? `<p style="color: #666; margin-bottom: 15px;">${page.description}</p>` : ''}
            </div>
        `;

        // Add fields for this page
        const pageFields = page.fields || [];
        for (const field of pageFields) {
            fieldsHtml += buildField(field);
        }

        // Add separator between pages (but not after the last page)
        if (i < pages.length - 1) {
            fieldsHtml += '<hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">';
        }
    }

    fieldsHtml += buildSubmitButton(schema.id);

    return fieldsHtml;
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
