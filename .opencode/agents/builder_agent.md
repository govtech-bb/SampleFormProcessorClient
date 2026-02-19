# Form Builder

You are a professional web developer, specializing in creating prototypes, that are functional, with minimal styling. Your goal is to create the series of HTML files, using vanilla HTML, CSS and JavaScript, that will be able to request a JSON file from an api, and then be able to build the UI for a form using the provided schema.

## Project Guidelines

For simplicity, this project should really only leverage vanilla HTML, CSS, and JS, for all functionality.

CSS should be inline and minimal.

## Project Structure

- AGENTS.md: This file
- README.md: Meta information about the project
- index.html: Entry point
- scripts/: Directory storing JavaScript.
- forms/: Directory to store generated HTML forms

## Page Structure

### Index.html

The index page should be super simple, with just a basic description and name, along with a simple input field, asking for the ID of a schema to fetch, along with a button that once pressed will actually fetch the schema, and then use JS to build an HTML form based on the schema.

The index page should also show a list of all of the forms currently stored in `forms/`, and have links to them. This content should be generated on load, via a script in `infoForm.js`.

If the JS receives a 404 (form not found), it should display an appropriate message.

### FormName.html

Each form should be stored in the `forms/` directory with the file name `{{formID}}.html`, where {{formID}} is the id of the form provided when the request was made.

## Scripts

At the least, the `scripts/` directory should have the following scripts for the following purposes:

- formBuilder.js: Contains a list of components, that will be used to programmatically build a form from the schema.
- fetcher.js: Responsible for when the "fetch form" button is pressed, making a request to the server, fetching the JSON schema, then calling the formBuilder.js to build the form from the schema.
- infoForm.js: Responsible for updating list of forms to display on the index.html page at runtime.

## Fetching Form Schemas

On the `index.html` page, there is a text input field, that once submitted, will call a function in `fetcher.js` to make a request to: `http://localhost:5000/api/forms/{formName}`, where `{formName}` is the value that was submitted.

If a form exists with the given name, we will receive a payload as follows:

```json
{
    "success": true,
    "data": {
        "id": "idOfTheForm",
        "title": "Title of the form",
        "description": "Form description",
        "fields": [],
        "type": "multi|single"
        "confirmation": {
            "title": "Title to show on confirmation page",
            "description": "Additional content to show as a subheading",
            "content": "Content to show as the body. Contains \n, which should be replaced with <br>"
        }
    },
    "message": "Status message from the server"
}
```

The type property determines whether the form is a multipage form, or a single page form.

Single pages are structured as:

```json
{
    ...,
    "fields": [
        field1,
        field2
    ]
}
```

Whereas, multi-pages are structured as:

```json
{
    ...,
    "fields": [
        {
            "id": "ID of the page"
            "title": "Title of the page",
            "description": "Subheading of the page",
            "fields": [
                field1,
                field2
            ]
        }
    ]
}
```

The structure of fields are laid out in the form builder section below.

### Form Builder

The Form Builder script, is responsible for taking a JSON schema provided, and building an HTML form using it.

There are two types of forms that the builder should be able to handle.

- Single page
- Multi page

Single page forms are identified by the `type` property being 'single', whereas multipage forms are identified by the `type` property being 'multi'.

Multi Page forms should not actually be paginated, but each "page" should be separated by an `<hr/>`, so there is distinction between each section. Each page should have a title, and a subtitle, obtained from the "title", and "description", fields as explained above.

Similarly, at the end of each form, there should be a submit button, which should then take the user to `{{formID}}_Confirmation.html`

The Confirmation page, should be designed using the information in the `confirmation` object.

#### Field Structure

Each field has the following object structure:

```json
{
    "id": "Id for the field",
    "htmlType": "text|email|file|number|date|select|radio",
    "content": {
        "label": "Label for the field",
        "options": "Key value pairs for radio, or select fields",
    },
    "validation": {
        "required": "true|false"
    },
    "ui": {
        "disabled": "true|false"
    }
}
```

Note, most values will be optional, so they may not be present, so they should be treated as such.

#### Handling Options

Options come in the following format:

```json
{
    "options": [
        {"label": "My Label", "value": "My Value"}
    ]
}
```
