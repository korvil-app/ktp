-- K-TP em SQL — memória e registros do foco: treinamento personalizado e Projeto Transformação
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K-TP',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K-TP');
SELECT * FROM registros WHERE ia = 'K-TP';
