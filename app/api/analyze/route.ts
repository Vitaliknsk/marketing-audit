import { NextRequest, NextResponse } from 'next/server';
import { parseWebsite } from '../../../lib/parser';
import { runMarketingAudit } from '../../../services/ai';

export async function POST(req: NextRequest) {
  try {
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'Некорректный формат запроса. Ожидался JSON.' },
        { status: 400 }
      );
    }

    const { url } = body;
    if (!url || typeof url !== 'string' || url.trim() === '') {
      return NextResponse.json(
        { error: 'Пожалуйста, введите URL-адрес сайта для анализа.' },
        { status: 400 }
      );
    }

    console.log(`Starting analysis for URL: ${url}`);
    
    // Step 1: Scrape website HTML
    const siteData = await parseWebsite(url);
    
    // Step 2: Run AI marketing audit on scraped data
    const auditReport = await runMarketingAudit(siteData);
    
    return NextResponse.json(auditReport);
  } catch (error: any) {
    console.error('API Error during site analysis:', error);
    
    const errorMessage = error.message || 'Произошла непредвиденная ошибка при анализе сайта.';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
