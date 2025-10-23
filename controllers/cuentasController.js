const cuentas = require('../data/cuentas');

// ✅ Todas las cuentas
exports.getAllCuentas = (req, res) => {
  res.json({ count: cuentas.length, data: cuentas });
};

// ✅ Cuenta por ID
exports.getCuentaById = (req, res) => {
  const { id } = req.params;
  const cuenta = cuentas.find(c => c._id === id);
  res.json({ finded: !!cuenta, account: cuenta || null });
};

// ✅ Buscar por parámetro dinámico
exports.searchCuentas = (req, res) => {
  const { param, valor } = req.query;
  if (!param || !valor) return res.status(400).json({ error: 'Debe enviar param y valor' });

  const resultados = cuentas.filter(c => c[param] && String(c[param]).toLowerCase() === String(valor).toLowerCase());
  if (resultados.length === 1) return res.json({ finded: true, account: resultados[0] });
  if (resultados.length > 1) return res.json({ finded: true, data: resultados });
  res.json({ finded: false, data: [] });
};

// ✅ Balance total de cuentas activas
exports.getActiveBalance = (req, res) => {
  const cuentasActivas = cuentas.filter(c => c.isActive);
  const total = cuentasActivas.reduce((sum, c) => sum + Number(c.balance.replace(/[^0-9.-]+/g, "")), 0);
  res.json({ status: cuentasActivas.length > 0, accountBalance: `$${total}` });
  console.log("✅ Entró a la ruta /balance");

};
``