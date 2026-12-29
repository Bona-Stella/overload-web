import { defineMiddleware } from 'astro:middleware';

// During prerender only, let the browser keep the outgoing page until the
// destination's deferred Astro modules have prepared the initial UI.
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!context.isPrerendered || !response.headers.get('content-type')?.startsWith('text/html')) {
    return response;
  }

  const scripts: string[] = [];
  const html = (await response.text()).replace(
    /<script type="module" src="(\/_astro\/[^"]+\.js)"><\/script>/g,
    (_, src) => {
      scripts.push(`<script type="module" blocking="render" src="${src}"></script>`);
      return '';
    },
  );
  return new Response(html.replace('</head>', () => scripts.join('') + '</head>'), response);
});
