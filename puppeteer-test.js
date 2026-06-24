import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  page.on('pageerror', err => {
    console.log('PAGE ERROR:', err.message);
  });
  page.on('pageerror', err => {
    console.log('PAGE ERROR:', err.toString());
  });
  page.on('error', err => {
    console.log('ERROR:', err.toString());
  });
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('CONSOLE ERROR:', msg.text(), msg.location().url);
    }
  });
  try {
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => {
      localStorage.setItem('ls_profile', JSON.stringify({ name: "Test", activePetId: "1", pets: [{ id: "1", name: "Blob", type: "🐱", bond: 50, level: 1, xp: 0 }] }));
      localStorage.setItem('ls_tasks', JSON.stringify([{ id: "1", title: "Test", status: "pending", category: "work", priority: "high", createdAt: new Date().toISOString(), deadline: new Date(Date.now() + 1000).toISOString() }]));
    });
    await page.reload({ waitUntil: 'networkidle0' });
    console.log('Page loaded');
    await new Promise(r => setTimeout(r, 5000));
  } catch (err) {
    console.error('Failed to load page:', err);
  }
  await browser.close();
})();
