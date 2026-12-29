import test from 'node:test';
import assert from 'node:assert/strict';
import sitio from '../_worker.js';

test('La portada y los recursos mantienen la ruta, los parámetros y la respuesta de ASSETS', async () => {
  for (const ruta of ['/', '/script.js?v=2']) {
    const solicitud = new Request('https://ejemplo.test' + ruta);
    const recurso = new Response('contenido', { headers: { ETag: 'prueba' } });
    const respuesta = await sitio.fetch(solicitud, {
      ASSETS: {
        fetch(r) {
          assert.equal(r, solicitud);
          return recurso;
        },
      },
    });
    assert.equal(respuesta, recurso);
  }
});
