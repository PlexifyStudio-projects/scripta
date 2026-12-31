import { useEffect } from 'react';

const WAITING = '[data-reveal]:not([data-reveal="open"])';

/**
 * Marca con `data-revealed` cada pieza `data-reveal` cuando entra en pantalla. El SCSS
 * (`base/_motion.scss`) hace el resto. Vigila también lo que llega después: otra página,
 * o una parte que se descarga aparte.
 */
export function useReveal(): void {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;

    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target, boundingClientRect }) => {
          if (isIntersecting) target.setAttribute('data-revealed', '');
          // Al subir, lo que vuelve a quedar por debajo se esconde para entrar otra vez.
          else if (boundingClientRect.top > window.innerHeight * 0.9)
            target.removeAttribute('data-revealed');
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    const watch = (scope: ParentNode) => {
      scope.querySelectorAll(WAITING).forEach((element) => {
        seen.observe(element);
      });
    };
    const added = new MutationObserver((records) => {
      records.forEach(({ addedNodes }) => {
        addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(WAITING)) seen.observe(node);
          watch(node);
        });
      });
    });

    watch(document);
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      seen.disconnect();
      added.disconnect();
    };
  }, []);
}
