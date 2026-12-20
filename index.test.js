const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("./index");

test("Consultas de TurnoDental con las ofertas de ejemplo", async t => {
    const server = app.listen(0, "127.0.0.1");
    t.after(() => server.close());
    await require("node:events").once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    async function consultar(ruta, estado = 200) {
        const respuesta = await fetch(base + "/api/" + ruta);
        assert.equal(respuesta.status, estado, ruta);
        return respuesta.json();
    }
    assert.equal((await fetch(base)).status, 200);
    const todas = await consultar("ofertas");
    assert.equal(todas.length, 3);
    assert.deepEqual(await consultar("ofertas/urgentes"), [todas[0], todas[2]]);
    assert.deepEqual(await consultar("ofertas/ciudad/VALENCIA"), todas.slice(0, 2));
    assert.deepEqual(await consultar("ofertas/ciudad/Toledo"), []);
    assert.deepEqual(await consultar("ofertas/2"), todas[1]);
    assert.deepEqual(await consultar("ofertas/999", 404), { error: "Oferta no encontrada" });
    assert.deepEqual(await consultar("ciudades"), ["Valencia", "Alzira"]);
    assert.deepEqual(await consultar("resumen"), { total: 3, urgentes: 2, noUrgentes: 1 });
});
