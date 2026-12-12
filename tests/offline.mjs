import { chromium } from "playwright";
import assert from "node:assert/strict";
import * as file from "node:fs/promises";
const browser = await chromium.launch({executablePath:process.env.CHROMIUM});
try {
 for(const width of [390,1366]){
  const page = await browser.newPage({viewport:{width,height:900}, offline:true});
  const errors=[];
  page.on("pageerror",err=>errors.push(err.message));
  page.on("request",r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await page.setContent(await file.readFile("AquaEye.html","utf8"));// Offline HTML in memory
  assert.deepEqual(errors,[]);
  const title=()=>page.locator("#headline").innerText();
  assert.match(await title(),/A supera a B en .*4[.]000/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.click("#stress");
  assert.match(await title(),/B supera a A en .*4[.]000/);
  await page.click("#stress");
  assert.equal(await page.locator(".cBase").first().inputValue(),"24000");
  const [report]=await Promise.all([page.waitForEvent("download"),page.click("#report")]);
  assert.match(await file.readFile(await report.path(),"utf8"),/Sobrecosto ficticio/);
  await page.locator(".bLow").first().fill("");
  assert.equal(await page.locator(".scale").count(),0);
  await page.click("#restore");
  assert.match(await title(),/A supera a B/);
  assert.deepEqual(errors,[]);
  console.log(width+"px offline OK: base, shock, repeat, export, invalidation, reset");
  await page.close();
 }
} finally { await browser.close() }
