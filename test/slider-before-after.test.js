// @vitest-environment happy-dom
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const SCRIPT = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    '../src/scripts/slider-before-after.js'
);

const MARKUP = `
    <div class="slider-before-image"><img alt="" /></div>
    <div class="slider-after-image"><img alt="" /></div>
    <input type="range" class="slider-track" />
`;

function createSlider() {
    const $el = document.createElement('div');
    $el.className = 'slider-before-after';
    $el.innerHTML = MARKUP;
    document.body.appendChild($el);
    return $el;
}

function move($el, value) {
    const $track = $el.querySelector('.slider-track');
    $track.value = String(value);
    $track.dispatchEvent(new Event('input'));
}

const after = ($el) => $el.querySelector('.slider-after-image').style.width;

describe('slider-before-after', () => {
    let slider;

    beforeEach(() => {
        slider = require(SCRIPT);
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('exports setup() and autorun()', () => {
        expect(typeof slider.setup).toBe('function');
        expect(typeof slider.autorun).toBe('function');
    });

    it('is the main entry of the package', () => {
        expect(require('../package.json').main).toBe(
            './src/scripts/slider-before-after.js'
        );
        expect(require('..')).toBe(slider);
    });

    it('sets the default position and follows the range input', () => {
        const $el = createSlider();
        slider.setup({ $el });

        expect(after($el)).toBe('33%');
        move($el, 70);
        expect(after($el)).toBe('70%');
    });

    it('accepts a custom default value', () => {
        const $el = createSlider();
        slider.setup({ $el, defaultValue: 50 });

        expect(after($el)).toBe('50%');
    });

    it('initializes sliders added after page load with autorun()', () => {
        const $el = createSlider();
        slider.autorun();

        expect(after($el)).toBe('33%');
    });

    it('does not set up the same element twice', () => {
        const $el = createSlider();
        const first = slider.setup({ $el });
        const second = slider.setup({ $el });

        expect(second).toBe(first);
    });

    it('stops following the input after destroy()', () => {
        const $el = createSlider();
        const instance = slider.setup({ $el });
        instance.destroy();
        move($el, 90);

        expect(after($el)).toBe('33%');
        expect(slider.setup({ $el })).not.toBe(instance);
    });

    it('does not destroy a replacement instance through a stale handle', () => {
        const $el = createSlider();
        const first = slider.setup({ $el });
        first.destroy();
        const replacement = slider.setup({ $el, defaultValue: 50 });
        first.destroy();

        expect(slider.setup({ $el })).toBe(replacement);
        move($el, 90);
        expect(after($el)).toBe('90%');
        replacement.destroy();
        move($el, 70);
        expect(after($el)).toBe('90%');
    });

    it('gives the range input an accessible name', () => {
        const $el = createSlider();
        slider.setup({ $el });

        expect(
            $el.querySelector('.slider-track').getAttribute('aria-label')
        ).toBeTruthy();
    });

    it('keeps an existing aria-label', () => {
        const $el = createSlider();
        $el.querySelector('.slider-track').setAttribute('aria-label', 'Roof');
        slider.setup({ $el });

        expect(
            $el.querySelector('.slider-track').getAttribute('aria-label')
        ).toBe('Roof');
    });

    it('can be required without a browser (SSR)', () => {
        const output = execFileSync(
            process.execPath,
            [
                '-e',
                'const s = require(process.argv[1]); console.log(typeof s.setup)',
                SCRIPT
            ],
            { encoding: 'utf8' }
        );
        expect(output.trim()).toBe('function');
    });
});
