(() => {
  const prism = window.Prism;
  if (!prism?.plugins.lineNumbers || !prism.plugins.toolbar) return;

  document.querySelectorAll('#main-content pre > code').forEach(code => {
    // Run the plugins on Eleventy's existing tokens without highlighting again.
    prism.hooks.run('complete', {
      element: code,
      code: code.textContent,
      language: prism.util.getLanguage(code)
    });

    const wrapper = code.closest('.code-toolbar');
    wrapper?.classList.add('position-relative');
    wrapper?.querySelector('.toolbar')?.classList.add('position-absolute', 'top-0', 'end-0', 'm-2', 'z-1');

    const copyButton = wrapper?.querySelector('.copy-to-clipboard-button');
    copyButton?.classList.add('btn', 'btn-outline-primary', 'btn-sm', 'text-nowrap');
    copyButton?.setAttribute('aria-live', 'polite');
  });
})();
