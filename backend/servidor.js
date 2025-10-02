// Rota para listar todos os cadastros
app.get("/cadastros", (req, res) => {
  const query = `SELECT * FROM usuarios`;

  db.all(query, [], (err, rows) => {
    if (err) {
      console.error(err.message);
      res.status(500).json({ erro: "Erro ao buscar cadastros." });
    } else {
      res.json(rows);
    }
  });
});
