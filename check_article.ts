import Database from "better-sqlite3";

const db = new Database("indeks.db");

const articles = db.prepare("SELECT title, content FROM articles LIMIT 2").all();
console.log(articles[0].content);
