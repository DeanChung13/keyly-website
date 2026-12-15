import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '..');
const pasteSetupHtml = readFileSync(path.join(ROOT, 'paste-setup/index.html'), 'utf8');
const sitemapXml = readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');

describe('paste-setup 頁規格檢查', () => {
  it('設定 noindex, nofollow 且不納入 sitemap', () => {
    expect(pasteSetupHtml).toContain('content="noindex, nofollow"');
    expect(sitemapXml).not.toContain('paste-setup');
  });

  it('包含繁中與英文文案、範例句與 Deep Link', () => {
    expect(pasteSetupHtml).toContain("Hi! Nice to meet you. How's your day going?");
    expect(pasteSetupHtml).toContain('keyly://clipboard-setup');
    expect(pasteSetupHtml).toContain('複製並回到 Keyly');
    expect(pasteSetupHtml).toContain('Copy and return to Keyly');
    expect(pasteSetupHtml).toContain('請用 iPhone 從 Keyly App 打開這一頁');
    expect(pasteSetupHtml).toContain('◀ Keyly');
  });

  it('具備 GA4 hostname guard、paste_setup_view 與 paste_setup_copy 事件', () => {
    expect(pasteSetupHtml).toContain("hostname === 'keylyapp.com' || hostname === 'www.keylyapp.com'");
    expect(pasteSetupHtml).toContain("gtag('event', 'paste_setup_view'");
    expect(pasteSetupHtml).toContain("gtag('event', 'paste_setup_copy'");
  });
});
