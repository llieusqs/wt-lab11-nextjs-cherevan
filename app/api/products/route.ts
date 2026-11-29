import { NextResponse } from 'next/server';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export async function GET() {
  try {
    const result = await pool.query(
      'SELECT id, name, price, image, category, description, in_stock FROM products_lab11 ORDER BY id ASC'
    );
    
        const products = result.rows.map((row: Record<string, unknown>) => ({
      ...row,
      price: Number(row.price),
      in_stock: row.in_stock === true
    }));

    return NextResponse.json(products);
  } catch (error) {
    console.error('Ошибка базы данных:', error);
    return NextResponse.json({ error: 'Ошибка при получении данных из БД' }, { status: 500 });
  }
}