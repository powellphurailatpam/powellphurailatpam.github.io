// Apply the same navigation rules to article links and dynamically added content.
(() => {
  function configure(link) {
    if (!(link instanceof HTMLAnchorElement)) return;
    if (link.protocol !== 'https:' && link.protocol !== 'http:') return;
    if (link.origin === location.origin) {
      link.removeAttribute('target');
      return;
    }
    link.target = '_blank';
    link.relList.remove('opener');
    link.relList.add('noopener');
  }

  const selector = 'a[href]';
  document.querySelectorAll(selector).forEach(configure);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes' && record.target.matches(selector)) {
        configure(record.target);
      }
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches(selector)) configure(node);
        node.querySelectorAll(selector).forEach(configure);
      }
    }
  });
  observer.observe(document.body, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['href']
  });
})();
