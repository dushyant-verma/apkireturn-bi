import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

interface ResourceEntry {
  filePath: string;
  fallbackPath?: string;
  contentType: string;
}

const REACT_ROOT = process.cwd();
const WORKSPACE_ROOT = path.resolve(REACT_ROOT, '..');
const WIREFRAMES_ROOT = path.join(WORKSPACE_ROOT, 'Apkireturn wireframes');
const BUNDLED_WIREFRAMES_ROOT = path.join(REACT_ROOT, 'design', 'wireframes');

const RESOURCE_ALLOWLIST: Record<string, ResourceEntry> = {
  'wf-homepage-standard': {
    filePath: path.join(WIREFRAMES_ROOT, '01_apkireturn_homepage', 'code.html'),
    fallbackPath: path.join(
      BUNDLED_WIREFRAMES_ROOT,
      '01_apkireturn_homepage',
      'code.html'
    ),
    contentType: 'text/html; charset=utf-8',
  },
  'wf-homepage-bento': {
    filePath: path.join(
      WIREFRAMES_ROOT,
      '01_apkireturn_homepage_bento_sidebar_layout',
      'code.html'
    ),
    fallbackPath: path.join(
      BUNDLED_WIREFRAMES_ROOT,
      '01_apkireturn_homepage_bento_sidebar_layout',
      'code.html'
    ),
    contentType: 'text/html; charset=utf-8',
  },
  'wf-homepage-split': {
    filePath: path.join(
      WIREFRAMES_ROOT,
      '01_apkireturn_homepage_split_layout',
      'code.html'
    ),
    fallbackPath: path.join(
      BUNDLED_WIREFRAMES_ROOT,
      '01_apkireturn_homepage_split_layout',
      'code.html'
    ),
    contentType: 'text/html; charset=utf-8',
  },
  'wf-master-ui-kit': {
    filePath: path.join(WIREFRAMES_ROOT, '02_apkireturn_master_ui_kit', 'code.html'),
    fallbackPath: path.join(
      BUNDLED_WIREFRAMES_ROOT,
      '02_apkireturn_master_ui_kit',
      'code.html'
    ),
    contentType: 'text/html; charset=utf-8',
  },
  'wf-itr-multi-step': {
    filePath: path.join(
      WIREFRAMES_ROOT,
      '03_itr_filing_multi_step_form',
      'code.html'
    ),
    fallbackPath: path.join(
      BUNDLED_WIREFRAMES_ROOT,
      '03_itr_filing_multi_step_form',
      'code.html'
    ),
    contentType: 'text/html; charset=utf-8',
  },
  'asset-hero-arch': {
    filePath: path.join(
      REACT_ROOT,
      'src',
      'assets',
      'images',
      'apkireturn_hero_architecture_1796802631635.jpg'
    ),
    contentType: 'image/jpeg',
  },
  'asset-advisory': {
    filePath: path.join(
      REACT_ROOT,
      'src',
      'assets',
      'images',
      'apkireturn_advisory_team_1796802633486.jpg'
    ),
    contentType: 'image/jpeg',
  },
  'asset-incorporation': {
    filePath: path.join(
      REACT_ROOT,
      'src',
      'assets',
      'images',
      'apkireturn_business_incorporation_1796802632283.jpg'
    ),
    contentType: 'image/jpeg',
  },
  'asset-gst': {
    filePath: path.join(
      REACT_ROOT,
      'src',
      'assets',
      'images',
      'apkireturn_gst_compliance_1796802632507.jpg'
    ),
    contentType: 'image/jpeg',
  },
  'asset-tax': {
    filePath: path.join(
      REACT_ROOT,
      'src',
      'assets',
      'images',
      'apkireturn_tax_consultation_1796802631940.jpg'
    ),
    contentType: 'image/jpeg',
  },
  'asset-trademark': {
    filePath: path.join(
      REACT_ROOT,
      'src',
      'assets',
      'images',
      'apkireturn_trademark_brand_1796802634641.jpg'
    ),
    contentType: 'image/jpeg',
  },
};

const FALLBACK_IMAGES = [
  '/api/design-resources?id=asset-hero-arch',
  '/api/design-resources?id=asset-gst',
  '/api/design-resources?id=asset-incorporation',
  '/api/design-resources?id=asset-tax',
  '/api/design-resources?id=asset-advisory',
  '/api/design-resources?id=asset-trademark',
];

function patchBrokenGoogleImages(html: string): string {
  let idx = 0;
  return html.replace(
    /https:\/\/lh3\.googleusercontent\.com\/[^\s"'<>]+/g,
    () => {
      const replacement = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
      idx += 1;
      return replacement;
    }
  );
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id');
  if (!id || !Object.prototype.hasOwnProperty.call(RESOURCE_ALLOWLIST, id)) {
    return NextResponse.json(
      { error: 'Design resource not found.' },
      { status: 404 }
    );
  }

  const entry = RESOURCE_ALLOWLIST[id];
  const readWithFallback = async (encoding?: BufferEncoding) => {
    try {
      return encoding
        ? await readFile(entry.filePath, encoding)
        : await readFile(entry.filePath);
    } catch {
      if (!entry.fallbackPath) throw new Error('Unavailable');
      return encoding
        ? await readFile(entry.fallbackPath, encoding)
        : await readFile(entry.fallbackPath);
    }
  };

  try {
    if (entry.contentType.startsWith('text/html')) {
      const rawHtml = (await readWithFallback('utf-8')) as string;
      const patchedHtml = patchBrokenGoogleImages(rawHtml);
      return new NextResponse(patchedHtml, {
        status: 200,
        headers: {
          'Content-Type': entry.contentType,
          'Cache-Control': 'no-store',
        },
      });
    }

    const fileBuffer = (await readWithFallback()) as Buffer;
    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        'Content-Type': entry.contentType,
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Design resource file is unavailable.' },
      { status: 404 }
    );
  }
}
