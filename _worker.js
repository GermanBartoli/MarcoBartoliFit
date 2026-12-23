const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      return json({ ok: false, error: 'Esta ruta se retiró. Usá el formulario de contacto del sitio.' }, 410);
    }
    return env.ASSETS.fetch(request);
  },
};
