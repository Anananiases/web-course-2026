import { NextResponse } from 'next/server';
import { listCategories, createCategory } from '@/lib/categoriesRepo';
import { validateCategoryPayload } from '@/lib/validators';

export async function GET() {
  try {
    return NextResponse.json(listCategories());
  } catch (err) {
    console.error('[GET /api/categories]', err);
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const check = validateCategoryPayload(body);
    if (!check.ok) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }
    const created = createCategory(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('[POST /api/categories]', err);
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
  }
}