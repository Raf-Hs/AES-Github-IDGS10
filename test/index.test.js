const hash = require("./testindex");

test("Verifica Hash", () => {
  const mensaje = "testmessage";
  const hashresult = hash(mensaje);
  expect(hashresult).toEqual(
    "4209d1b6e775efbc9cddb255a84fe1252d7a61283d3e02a2766f3d16ed49b9b2"
  );
});
