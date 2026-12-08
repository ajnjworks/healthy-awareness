import os
import sys
import json
import glob
import shutil
from PIL import Image

PROJECT_ROOT = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
DATA_DIR = os.path.join(PROJECT_ROOT, 'src', 'data')
PUBLIC_DIR = os.path.join(PROJECT_ROOT, 'public')

# Real studio photos that happen to be small/minimalist on white background
REAL_PHOTO_ALLOWLIST = {
    '/cooking-oils/images/sesame-oil.webp',
    '/groceries/images/sesame-oil.webp',
    '/groceries/images/butter.webp',
    '/dairy/images/whole-milk.webp',
    '/dairy/images/low-fat-milk.webp',
    '/groceries/images/white-sugar.webp',
    '/sweeteners/images/white-sugar.webp',
    '/sweeteners/images/allulose.webp',
    '/sweeteners/images/erythritol.webp',
}


def collect_referenced_items():
    img_map = {}

    def scan(obj, cat_hint):
        if isinstance(obj, dict):
            img = obj.get('image')
            if isinstance(img, str) and not img.startswith('http') and '/images/' in img:
                entry = img_map.setdefault(img, {
                    'image': img,
                    'name': obj.get('name', ''),
                    'category': obj.get('category', cat_hint),
                    'botanicalName': obj.get('botanicalName', ''),
                    'subtitle': obj.get('subtitle', '') or obj.get('description', ''),
                    'id': obj.get('id', ''),
                })
                if not entry['botanicalName'] and obj.get('botanicalName'):
                    entry['botanicalName'] = obj.get('botanicalName', '')
                if not entry['subtitle'] and (obj.get('subtitle') or obj.get('description')):
                    entry['subtitle'] = obj.get('subtitle', '') or obj.get('description', '')
            for v in obj.values():
                scan(v, cat_hint)
        elif isinstance(obj, list):
            for x in obj:
                scan(x, cat_hint)

    for fp in sorted(glob.glob(os.path.join(DATA_DIR, '*.json'))):
        with open(fp, 'r', encoding='utf-8') as f:
            scan(json.load(f), os.path.basename(fp))
    return img_map


def is_graphic_placeholder(full_path):
    if not os.path.exists(full_path):
        return True, 'missing'
    sz = os.path.getsize(full_path)
    if sz < 10500:
        return True, f'tiny({sz}B)'
    if sz > 55000:
        return False, ''
    with Image.open(full_path) as im:
        rgb = im.convert('RGB')
        w, h = rgb.size
        px = rgb.load()
        flat_rows = 0
        for yy in range(h // 4, (3 * h) // 4, 8):
            run = 1
            max_run = 1
            prev = px[w // 4, yy]
            for xx in range(w // 4 + 1, (3 * w) // 4, 2):
                cur = px[xx, yy]
                if cur == prev:
                    run += 1
                    if run > max_run:
                        max_run = run
                else:
                    run = 1
                    prev = cur
            if max_run >= 60:
                flat_rows += 1
        if flat_rows >= 58:
            return True, f'card(flat={flat_rows})'
    return False, ''


def find_placeholders():
    img_map = collect_referenced_items()
    results = []
    for img_path, meta in sorted(img_map.items()):
        if img_path in REAL_PHOTO_ALLOWLIST:
            continue
        full = os.path.join(PUBLIC_DIR, img_path.lstrip('/'))
        is_ph, reason = is_graphic_placeholder(full)
        if is_ph:
            results.append({**meta, 'reason': reason})
    return results


def install_image(src_file, rel_webp_path):
    dest = os.path.join(PUBLIC_DIR, rel_webp_path.lstrip('/'))
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with Image.open(src_file) as im:
        rgb = im.convert('RGB')
        if rgb.size != (1024, 1024):
            rgb = rgb.resize((1024, 1024), Image.Resampling.LANCZOS)
        rgb.save(dest, 'WEBP', quality=88, method=6)
    # Also sync fruits mirror folder if applicable
    if rel_webp_path.startswith('/fruits/images/'):
        mirror_dir = os.path.join(PUBLIC_DIR, 'images', 'fruits')
        if os.path.isdir(mirror_dir):
            shutil.copy2(dest, os.path.join(mirror_dir, os.path.basename(dest)))
    print(f'Installed {rel_webp_path} ({os.path.getsize(dest)} bytes)')


if __name__ == '__main__':
    args = sys.argv[1:]
    if len(args) >= 3 and args[0] == '--install':
        install_image(args[1], args[2])
        sys.exit(0)

    limit = None
    if '--next' in args:
        idx = args.index('--next')
        if idx + 1 < len(args):
            limit = int(args[idx + 1])

    ph = find_placeholders()
    if '--summary' in args:
        by_cat = {}
        for item in ph:
            cat = item['image'].split('/')[1]
            by_cat[cat] = by_cat.get(cat, 0) + 1
        print(json.dumps({'remaining_total': len(ph), 'by_folder': by_cat}, indent=2))
    else:
        batch = ph[:limit] if limit else ph
        print(json.dumps({'remaining_total': len(ph), 'batch': batch}, indent=2))
