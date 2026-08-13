import { chromium } from 'playwright';
import { execSync } from 'child_process';
import fs from 'fs';

async function recordApp() {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: './videos/', size: { width: 1280, height: 800 } }
  });

  const page = await context.newPage();
  console.log('Navigating to http://127.0.0.1:3000/...');
  await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Click Apply Recommended Window if button exists
  console.log('Clicking Apply Recommended Window...');
  const applyBtn = page.getByRole('button', { name: /Apply Recommended Window/i });
  if (await applyBtn.count() > 0) {
    await applyBtn.click();
    await page.waitForTimeout(2000);
  }

  // Scroll down to see charts and insights
  console.log('Scrolling page...');
  await page.evaluate(() => window.scrollBy({ top: 450, behavior: 'smooth' }));
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.scrollBy({ top: 450, behavior: 'smooth' }));
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await page.waitForTimeout(2000);

  await page.close();
  await context.close();
  await browser.close();

  // Find recorded video file
  const videoFiles = fs.readdirSync('./videos/').filter(f => f.endsWith('.webm'));
  if (videoFiles.length > 0) {
    // Pick newest file
    const latestVideo = videoFiles.map(f => ({ name: f, time: fs.statSync(`./videos/${f}`).mtimeMs }))
      .sort((a, b) => b.time - a.time)[0].name;

    const videoPath = `./videos/${latestVideo}`;
    console.log(`Recorded video saved to ${videoPath}`);
    
    // Create assets directory
    fs.mkdirSync('./assets', { recursive: true });
    fs.mkdirSync('./roth-conversion-app/assets', { recursive: true });

    // Convert to optimized looping GIF with ffmpeg
    console.log('Converting video to optimized looping GIF with palette generation...');
    execSync(`ffmpeg -y -i "${videoPath}" -vf "fps=12,scale=800:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" -loop 0 assets/demo.gif`);
    fs.copyFileSync('assets/demo.gif', 'roth-conversion-app/assets/demo.gif');
    console.log('Successfully generated assets/demo.gif and roth-conversion-app/assets/demo.gif!');
  }
}

recordApp().catch(err => {
  console.error('Error recording app:', err);
  process.exit(1);
});
