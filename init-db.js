const { Pool } = require('pg');

const pool = new Pool({
  connectionString: "postgresql://wt_lab7_db_cherevan_user:rKLtIXsxEdnRl5t4VGGiuUSzvHoIbrYb@dpg-dbmf4cifngtc73f6rqn0-a.frankfurt-postgres.render.com/wt_lab7_db_cherevan",
  ssl: { rejectUnauthorized: false }
});

const alterTableQuery = `
  -- Добавляем недостающие колонки, если их нет
  ALTER TABLE products_lab11 
  ADD COLUMN IF NOT EXISTS category VARCHAR(100),
  ADD COLUMN IF NOT EXISTS description TEXT,
  ADD COLUMN IF NOT EXISTS in_stock BOOLEAN;

  -- Обновляем данные в существующих строках
  UPDATE products_lab11 SET category = 'Электроника', description = 'Мощный ноутбук для работы и учебы.', in_stock = true WHERE name = 'Ноутбук';
  UPDATE products_lab11 SET category = 'Аксессуары', description = 'Беспроводная мышь с тихим кликом.', in_stock = true WHERE name = 'Мышь';
  UPDATE products_lab11 SET category = 'Аксессуары', description = 'Механическая клавиатура с подсветкой.', in_stock = false WHERE name = 'Клавиатура';
`;

async function initDB() {
  try {
    console.log('Обновление структуры базы данных...');
    await pool.query(alterTableQuery);
    console.log('✅ Колонки category, description и in_stock успешно добавлены и заполнены!');
  } catch (error) {
    console.error('❌ Ошибка:', error.message);
  } finally {
    await pool.end();
  }
}

initDB();