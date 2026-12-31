/**
 * Before / after image slider.
 *
 * Works as a `<script>` (global `SliderBeforeAfter`) and as a CommonJS
 * module (`require('slider-before-after')`). In a browser every
 * `.slider-before-after` element is set up automatically after page load.
 */
(function (root, factory) {
    'use strict';

    const api = factory();

    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    } else {
        root.SliderBeforeAfter = api;
    }

    // Nothing to do without a DOM, e.g. during server-side rendering.
    if (typeof document === 'undefined') {
        return;
    }

    if (document.readyState === 'complete') {
        api.autorun();
    } else {
        root.addEventListener('load', api.autorun);
    }
}(typeof window === 'undefined' ? {} : window, () => {
    'use strict';

    const DEFAULT_CONFIG = {
        $el: null,
        defaultValue: 33
    };

    const DEFAULT_LABEL = 'Before and after comparison';

    const instances = new WeakMap();

    /**
     * Keep the slider as big as the rendered "after" image.
     *
     * @param {HTMLElement} $slider
     * @param {HTMLImageElement|null} $image
     * @returns {Function} Stops watching.
     */
    function watchSize($slider, $image) {
        function sync() {
            if ($image && $image.offsetWidth && $image.offsetHeight) {
                $slider.style.width = `${$image.offsetWidth}px`;
                $slider.style.height = `${$image.offsetHeight}px`;
            }
        }

        const observer = $image && typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver(sync)
            : null;

        sync();
        if ($image) {
            $image.addEventListener('load', sync);
        }
        if (observer) {
            observer.observe($image);
        }

        return function stop() {
            if ($image) {
                $image.removeEventListener('load', sync);
            }
            if (observer) {
                observer.disconnect();
            }
        };
    }

    /**
     * Move the "after" image together with the range input.
     *
     * @param {HTMLInputElement} $track
     * @param {HTMLElement} $after
     * @param {number} defaultValue
     * @returns {Function} Stops following the input.
     */
    function followTrack($track, $after, defaultValue) {
        function onInput() {
            $after.style.width = `${Number($track.value)}%`;
        }

        if (!$track.hasAttribute('aria-label')) {
            $track.setAttribute('aria-label', DEFAULT_LABEL);
        }

        $track.addEventListener('input', onInput);
        $track.value = String(defaultValue);
        onInput();

        return function stop() {
            $track.removeEventListener('input', onInput);
        };
    }

    /**
     * Set up one before/after slider. Calling it again for the same element
     * returns the existing instance.
     *
     * @param {Object} options
     * @param {HTMLElement} options.$el - The `.slider-before-after` element.
     * @param {number} [options.defaultValue=33] - Start position in percent.
     * @returns {{ destroy: Function }}
     */
    function setup(options) {
        const config = Object.assign({}, DEFAULT_CONFIG, options);
        const $slider = config.$el;

        if (instances.has($slider)) {
            return instances.get($slider);
        }

        const $after = $slider.querySelector('.slider-after-image');
        const stopSize = watchSize($slider, $after.querySelector('img'));
        const stopTrack = followTrack(
            $slider.querySelector('.slider-track'),
            $after,
            config.defaultValue
        );

        const instance = {
            destroy() {
                if (instances.get($slider) !== instance) {
                    return;
                }
                stopTrack();
                stopSize();
                instances.delete($slider);
            }
        };
        instances.set($slider, instance);
        return instance;
    }

    /**
     * Set up every `.slider-before-after` element in the document.
     * Already initialized elements are skipped, so it is safe to call it again
     * after adding new sliders.
     */
    function autorun() {
        document.querySelectorAll('.slider-before-after').forEach(($el) => {
            setup({ $el });
        });
    }

    return { setup, autorun };
}));
