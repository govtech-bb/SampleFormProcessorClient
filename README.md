# Sample Form Processor Client

This application serves as an example for what a web client feeding from a Form Processor API could look like, to render forms.

Given it being a sample, this will be developed as a client side only website.

## Running the Website

To view the website, you can either start by opening the `index.html` file in your browser, or start an http server with:

```bash
python -m http.server
```

(Or any minimalist equivalent).

Which will serve the index page at http://localhost:8000.

## Website Goals

The goal of the website is to retrieve a schema from the From Processor API, create HTML Form based on the provided schema.

This is just a proof of concept.
