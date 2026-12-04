/**
 * Smart Dot · Cloudflare Worker 入口
 *
 * 职责只有一件事：把无扩展名的 /mobile 友好路径改写到 /mobile.html，
 * 其余请求全部交给静态资源绑定 ASSETS 处理。
 *
 * 不改写 /mobile.html 本身，避免出现 /mobile.html -> /mobile.html 的循环。
 */

const REWRITES = new Map([['/mobile', '/mobile.html']]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 只处理 GET / HEAD，其余方法直接交给静态资源层（这里没有写接口）
    if (request.method === 'GET' || request.method === 'HEAD') {
      const target = REWRITES.get(url.pathname);
      if (target) {
        const rewritten = new URL(url.toString());
        rewritten.pathname = target;
        return env.ASSETS.fetch(new Request(rewritten.toString(), request));
      }

      // 目录式访问 /mobile/ 同样归一
      if (url.pathname.endsWith('/') && url.pathname !== '/') {
        const trimmed = url.pathname.replace(/\/+$/, '');
        const target2 = REWRITES.get(trimmed);
        if (target2) {
          const rewritten = new URL(url.toString());
          rewritten.pathname = target2;
          return env.ASSETS.fetch(new Request(rewritten.toString(), request));
        }
      }
    }

    return env.ASSETS.fetch(request);
  },
};
