/**
 * Edge entry point. The site itself is static (dist/); this only enforces
 * HTTPS, because Cloudflare's zone-level "Always Use HTTPS" doesn't apply to
 * this Worker's custom domain. Everything else is served from the assets.
 */
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
