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

    const copyButton = code.closest('.code-toolbar')?.querySelector('.copy-to-clipboard-button');
    copyButton?.setAttribute('aria-live', 'polite');
  });
})();
