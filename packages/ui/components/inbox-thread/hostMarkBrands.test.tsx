// The Inbox draws OpenClaw and Cline with the vendors' own marks (the same
// files as the site's, inbox-launch.test.ts), never the drawn outlines.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { HostMark, hostHasMark } from './icons';
import { OPENCLAW_MARK_DATA_URI } from '../icons/openclawMark';
import { CLINE_BOT_PATHS } from '../icons/clineMark';

describe('vendor marks in the Inbox', () => {
  test('an OpenClaw agent, on this computer or in the cloud, shows the OpenClaw mascot', () => {
    for (const host of ['openclaw', 'cloud-openclaw']) {
      const html = renderToStaticMarkup(<HostMark host={host} />);
      expect(html, host).toContain(`src="${OPENCLAW_MARK_DATA_URI}"`);
      expect(html, host).not.toContain('ib-glyph');
    }
  });

  test('a Cline agent shows the Cline bot', () => {
    const html = renderToStaticMarkup(<HostMark host="cline" />);
    for (const d of CLINE_BOT_PATHS) expect(html).toContain(`d="${d}"`);
    expect(html).not.toContain('ib-glyph');
  });

  test('GitHub Copilot, Kimi and Oh My Pi each show a drawn mark, not the neutral glyph', () => {
    const neutral = renderToStaticMarkup(<HostMark host="some-new-agent" />);
    const seen = new Set<string>();
    for (const host of ['copilot-cli', 'copilot', 'kimi', 'oh-my-pi']) {
      expect(hostHasMark(host), host).toBe(true);
      const html = renderToStaticMarkup(<HostMark host={host} />);
      expect(html, host).toContain('class="ib-glyph"');
      expect(html, host).toContain('aria-hidden="true"');
      expect(html, host).not.toBe(neutral);
      seen.add(html);
    }
    expect(seen.size).toBe(3);
    expect(renderToStaticMarkup(<HostMark host="oh-my-pi" />)).not.toBe(renderToStaticMarkup(<HostMark host="pi" />));
  });
});
