/**
 * Flowbite's Tailwind plugin nests `&:hover` rules inside selectors that end
 * with the `::file-selector-button` pseudo-element. esbuild's CSS-nesting
 * lowering turns those into invalid `:is():hover` selectors, which browsers
 * ignore and Angular's critical-CSS inliner cannot parse.
 *
 * This plugin flattens such nested rules into valid selectors (and repairs any
 * already-lowered `:is()` leftovers).
 */
module.exports = () => ({
  postcssPlugin: 'postcss-fix-flowbite',

  OnceExit(root) {
    // 1. Flatten `&...` rules nested inside ::file-selector-button rules so the
    //    CSS minifier never has a chance to emit an invalid `:is()` selector.
    const nested = [];
    root.walkRules((rule) => {
      const parent = rule.parent;
      if (
        parent?.type === 'rule' &&
        parent.selector?.includes('::file-selector-button') &&
        rule.selector?.includes('&')
      ) {
        nested.push(rule);
      }
    });

    for (const rule of nested) {
      const parent = rule.parent;
      const flat = rule.clone({ selector: rule.selector.replace(/&/g, parent.selector) });
      rule.remove();
      parent.parent.insertAfter(parent, flat);
    }

    // 2. Safety net for selectors that were already lowered elsewhere.
    root.walkRules((rule) => {
      if (!rule.selector || !rule.selector.includes(':is()')) {
        return;
      }

      let previous = rule.prev();
      while (previous && previous.type !== 'rule') {
        previous = previous.prev();
      }

      if (previous && previous.selector.includes('::file-selector-button')) {
        rule.selector = rule.selector.replace(/:is\(\)/g, previous.selector);
      }
    });
  },
});

module.exports.postcss = true;
