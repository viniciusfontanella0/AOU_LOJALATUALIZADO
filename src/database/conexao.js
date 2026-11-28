import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { URL, fileURLToPath } from "node:url";

const caminhoPadrao = fileURLToPath(new URL("../../loja_nova.db", import.meta.url));
const banco = new DatabaseSync(process.env.DB_PATH || caminhoPadrao);

banco.exec("PRAGMA foreign_keys = ON");

const sql = readFileSync(new URL("../../banco.sql", import.meta.url), "utf8");

banco.exec("BEGIN IMMEDIATE");

try {
    const possuiProdutos = banco.prepare(
        "SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = 'produtos'"
    ).get();

    banco.exec(sql);

    if (!possuiProdutos) {
        const dadosIniciais = new URL("./produtos-iniciais.sql", import.meta.url);
        banco.exec(readFileSync(dadosIniciais, "utf8"));
    }

    const colunasUsuarios = banco.prepare("PRAGMA table_info(usuarios)").all();
    if (!colunasUsuarios.some(coluna => coluna.name === "admin")) {
        banco.exec(`
            ALTER TABLE usuarios
            ADD COLUMN admin INTEGER NOT NULL DEFAULT 0
            CHECK (admin IN (0, 1))
        `);
    }

    banco.exec("COMMIT");
} catch (erro) {
    banco.exec("ROLLBACK");
    throw erro;
}

export default banco;
