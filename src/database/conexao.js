import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

const banco = new DatabaseSync("loja_nova.db");

banco.exec("PRAGMA foreign_keys = ON");

const sql = readFileSync("banco.sql", "utf8");

banco.exec(sql);

export default banco;