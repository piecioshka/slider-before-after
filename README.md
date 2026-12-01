# slider-before-after

[![node version](https://img.shields.io/node/v/slider-before-after.svg)](https://www.npmjs.com/package/slider-before-after)
[![npm version](https://badge.fury.io/js/slider-before-after.svg)](https://badge.fury.io/js/slider-before-after)
[![downloads count](https://img.shields.io/npm/dt/slider-before-after.svg)](https://www.npmjs.com/package/slider-before-after)
[![size](https://packagephobia.com/badge?p=slider-before-after)](https://packagephobia.com/result?p=slider-before-after)
[![license](https://img.shields.io/npm/l/slider-before-after.svg)](https://piecioshka.mit-license.org)

🔨 Lightweight and simple slider to present images in "before / after" style with no dependencies.

## Preview 🎉

<https://piecioshka.github.io/slider-before-after/demo>

or below:

![](./assets/demo.gif)

## Features

- ✅ Display images in before / after style
- ✅ Use CSS Level 4 (CSS Variables)
- ✅ Small size of package
- ✅ No dependencies
- ✅ Fully customizable

## Usage

Installation:

```bash
npm install slider-before-after
```

In HTML structure:

```html
<div class="slider-before-after">
    <div class="slider-before-image">
        <img src="https://picsum.photos/id/1015/400/250?grayscale" alt=""/>
    </div>
    <div class="slider-after-image">
        <img src="https://picsum.photos/id/1015/400/250" alt=""/>
    </div>
    <input type="range" class="slider-track"/>
</div>
```

and then attach files:

```html
<head>
    <link rel="stylesheet" href="node_modules/slider-before-after/src/styles/main.css"/>
    <link rel="stylesheet" href="node_modules/slider-before-after/src/styles/custom-range-input.css"/>
</head>
<body>
    ...
    <script src="node_modules/slider-before-after/src/scripts/slider-before-after.js"></script>
</body>
```

or in component:

```javascript
require('slider-before-after/src/styles/main.css');
require('slider-before-after/src/styles/custom-range-input.css');
const { setup, autorun } = require('slider-before-after');
```

In the browser every `.slider-before-after` element is set up automatically after the page loads. Requiring the package on the server (SSR) is safe: it does nothing without a DOM.

### API

- `setup({ $el, defaultValue = 33 })` - set up one slider element and return `{ destroy() }`. Calling it again for the same element returns the same instance.
- `autorun()` - set up every `.slider-before-after` element on the page, skipping the ones already set up. Call it after adding sliders dynamically (e.g. in an SPA).

With a `<script>` tag the same functions are available as `window.SliderBeforeAfter`.

## License

[The MIT License](https://piecioshka.mit-license.org) @ 2026
