// lib/categoriesRepo.js
import { getDb } from './db';

export function listCategories() {
  return getDb().prepare('SELECT * FROM categories ORDER BY id').all();
}

export function findCategoryById(id) {
  return getDb().prepare('SELECT * FROM categories WHERE id = ?').get(id);
}

export function createCategory({ name, type }) {
  const info = getDb()
    .prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
    .run(name.trim(), type);
  return findCategoryById(info.lastInsertRowid);
}