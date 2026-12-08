import os
import shutil
import json
from PIL import Image, ImageDraw, ImageFont

PROJECT_ROOT = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
SCRATCH_EXTRACTED = r'C:\Users\Anand\.gemini\antigravity\brain\371eac2a-38ba-4598-8394-600007c67f4a\scratch\extracted_all'
PUBLIC_MEATS_1 = os.path.join(PROJECT_ROOT, 'public', 'meats', 'images')
PUBLIC_MEATS_2 = os.path.join(PROJECT_ROOT, 'public', 'images', 'meats')

os.makedirs(PUBLIC_MEATS_1, exist_ok=True)
os.makedirs(PUBLIC_MEATS_2, exist_ok=True)

VERIFIED_MAPPINGS = {
    # 1. Chicken & Poultry cuts (meats_batch_1)
    'chicken': ('meats_batch_1', 'chicken.webp', 'Whole raw chicken'),
    'chicken-breast': ('meats_batch_1', 'chicken-breast.webp', 'Raw chicken breast with skin'),
    'chicken-thigh': ('meats_batch_1', 'chicken-thigh.webp', 'Raw chicken thigh'),
    'chicken-drumstick': ('meats_batch_1', 'chicken-drumstick.webp', 'Raw chicken drumsticks'),
    'chicken-wing': ('meats_batch_1', 'chicken-wing.webp', 'Raw chicken wings'),
    'chicken-leg': ('meats_batch_1', 'chicken-leg.webp', 'Raw chicken whole leg quarter'),
    'chicken-liver': ('meats_batch_1', 'chicken-liver.webp', 'Fresh raw chicken livers'),
    'chicken-gizzard': ('meats_batch_1', 'chicken-gizzard.webp', 'Raw chicken gizzards'),
    'chicken-heart': ('meats_batch_1', 'chicken-heart.webp', 'Raw chicken hearts'),

    # Poultry specialty
    'turkey': ('meats_batch_2', 'turkey-breast.webp', 'Whole dressed raw turkey bird'),
    'turkey-thigh': ('meats_batch_2', 'turkey-thigh.webp', 'Boneless raw poultry thigh roast'),
    'duck-breast': ('meats_batch_2', 'duck-breast.webp', 'Raw duck breast scored with cross-hatch cuts'),
    'duck-leg': ('meats_batch_2', 'lamb-leg.webp', 'Two raw duck legs (leg quarters)'),
    'quail-meat': ('meats_batch_5', 'pork-liver.webp', '8 whole dressed raw quails'),
    'pheasant': ('meats_batch_5', 'pork-kidney.webp', 'Whole dressed wild game bird / pheasant'),

    # 2. Red Meat & Beef (meats_batch_3 & batch_4)
    'beef': ('meats_batch_3', 'beef-sirloin.webp', 'Assortment board of fresh raw beef steak cuts'),
    'beef-tenderloin': ('meats_batch_3', 'beef-brisket.webp', 'Two tied raw beef tenderloin medallions (filet mignon)'),
    'beef-sirloin': ('meats_batch_3', 'beef-round.webp', 'Raw marbled beef sirloin steak'),
    'beef-ribeye': ('meats_batch_3', 'beef-tenderloin.webp', 'Raw heavily marbled beef ribeye steak'),
    'beef-brisket': ('meats_batch_3', 'lamb-liver.webp', 'Flat cut raw beef brisket with fat layer'),
    'beef-chuck': ('meats_batch_3', 'lamb-shoulder.webp', 'Raw beef chuck / shoulder steak'),
    'beef-round': ('meats_batch_3', 'beef-ribeye.webp', 'Raw lean cylindrical beef round roast'),
    'ground-beef': ('meats_batch_4', 'pork-belly.webp', 'Fresh raw ground beef mince'),
    'beef-oxtail': ('meats_batch_2', 'duck-leg.webp', 'Bone-in cross-cut beef oxtail segments with marrow bone'),
    'bison': ('meats_batch_5', 'buffalo-meat.webp', 'Deep red bison steaks with rosemary and peppercorns'),
    'buffalo-meat': ('meats_batch_5', 'quail-meat.webp', 'Four thick round lean red meat medallions'),
    'venison': ('meats_batch_5', 'buffalo-meat.webp', 'Deep red game venison steaks with rosemary and peppercorns'),

    # 3. Pork Cuts (meats_batch_4 & batch_5)
    'pork': ('meats_batch_4', 'beef-liver.webp', 'Assortment board of fresh raw pork cuts'),
    'pork-chop': ('meats_batch_4', 'beef-kidney.webp', 'Three raw bone-in pork loin chops'),
    'pork-loin': ('meats_batch_4', 'pork-shoulder.webp', 'Whole raw boneless cylindrical pork loin roast'),
    'pork-tenderloin': ('meats_batch_4', 'ground-beef.webp', 'Long raw whole pork tenderloin'),
    'pork-belly': ('meats_batch_4', 'pork-tenderloin.webp', 'Raw slab of pork belly with meat layers and rind'),
    'pork-shoulder': ('meats_batch_4', 'pork-chop.webp', 'Marbled raw pork shoulder / Boston butt roast'),
    'ground-pork': ('meats_batch_5', 'bison.webp', 'Plate of fresh raw ground pork mince'),
    'pork-liver': ('meats_batch_4', 'pork-loin.webp', 'Three thick cross-cut slices of raw liver'),
    'pork-heart': ('meats_batch_4', 'pork.webp', 'Anatomical whole raw pork heart'),
    'pork-kidney': ('other_non_veg_batch_2', 'pork-heart.webp', 'Two smooth bean-shaped raw pork kidneys'),

    # 4. Lamb, Mutton & Goat
    'lamb': ('meats_batch_3', 'beef-chuck.webp', 'French-trimmed rack of lamb and lamb cutlets'),
    'mutton-chops': ('meats_batch_2', 'turkey.webp', 'Raw lamb/mutton chops with rib bone and meat thermometer'),
    'lamb-leg': ('meats_batch_2', 'duck.webp', 'Whole bone-in raw leg of lamb / mutton shank'),
    'lamb-loin': ('meats_batch_3', 'lamb-loin.webp', 'Rolled and string-tied boneless lamb loin roast'),
    'goat-meat': ('meats_batch_2', 'lamb.webp', 'Oval platter of raw bone-in goat/mutton curry cuts'),
    'mutton': ('meats_batch_2', 'lamb.webp', 'Oval platter of raw bone-in mutton curry cuts'),

    # 5. Organ Meats & Cuts (other_non_veg_batch_1 & batch_2)
    'chicken-neck': ('other_non_veg_batch_1', 'mutton-kidney.webp', 'Four fresh raw chicken necks'),
    'chicken-feet': ('other_non_veg_batch_1', 'chicken-feet.webp', 'Clean raw chicken feet'),
    'beef-liver': ('other_non_veg_batch_2', 'beef-liver.webp', 'Thick dark red raw beef liver block'),
    'beef-heart': ('other_non_veg_batch_2', 'beef-heart.webp', 'Large whole raw beef heart'),
    'beef-kidney': ('meats_batch_4', 'beef-heart.webp', 'Whole multi-lobed raw bovine kidney'),
    'beef-tongue': ('other_non_veg_batch_2', 'beef-tongue.webp', 'Large whole raw beef tongue'),
    'mutton-liver': ('other_non_veg_batch_1', 'mutton-liver.webp', 'Two lobes of raw mutton liver'),
    'mutton-kidney': ('meats_batch_5', 'venison.webp', 'Tray of six smooth raw mutton kidneys'),
    'mutton-brain': ('other_non_veg_batch_1', 'chicken-heart.webp', 'Whole fresh raw mutton brain'),
    'mutton-heart': ('other_non_veg_batch_1', 'chicken-gizzard.webp', 'Whole raw sheep / mutton heart'),
    'mutton-tongue': ('other_non_veg_batch_1', 'chicken-liver.webp', 'Whole raw mutton tongue'),

    # 6. Game & Specialty Meat
    'rabbit': ('meats_batch_5', 'ground-pork.webp', 'Whole dressed raw rabbit carcass with herbs'),
    'frog-legs': ('other_non_veg_batch_4', 'frog-legs.webp', 'Clean raw skinned frog legs'),
}

def generate_placeholder(name, subtext, out_path_1, out_path_2):
    img = Image.new('RGB', (1024, 1024), color=(255, 255, 255))
    draw = ImageDraw.Draw(img)
    
    # Outer circle
    circle_bbox = [212, 212, 812, 812]
    draw.ellipse(circle_bbox, fill=(254, 245, 246), outline=(236, 207, 205), width=4)
    
    font_main = None
    font_sub = None
    font_pending = None
    for font_path in [
        "C:\\Windows\\Fonts\\arial.ttf",
        "C:\\Windows\\Fonts\\segoeui.ttf",
        "C:\\Windows\\Fonts\\calibri.ttf"
    ]:
        if os.path.exists(font_path):
            font_main = ImageFont.truetype(font_path, 28)
            font_sub = ImageFont.truetype(font_path, 20)
            font_pending = ImageFont.truetype(font_path, 22)
            break
            
    if not font_main:
        font_main = ImageFont.load_default()
        font_sub = ImageFont.load_default()
        font_pending = ImageFont.load_default()

    # Draw Name
    bbox_name = draw.textbbox((0, 0), name, font=font_main)
    w_name = bbox_name[2] - bbox_name[0]
    draw.text(((1024 - w_name) // 2, 470), name, fill=(122, 32, 33), font=font_main)

    # Draw Subtext
    if subtext:
        bbox_sub = draw.textbbox((0, 0), subtext, font=font_sub)
        w_sub = bbox_sub[2] - bbox_sub[0]
        draw.text(((1024 - w_sub) // 2, 525), subtext, fill=(130, 70, 70), font=font_sub)

    # Draw Pending
    pending_text = "Studio Photography Pending"
    bbox_pend = draw.textbbox((0, 0), pending_text, font=font_pending)
    w_pend = bbox_pend[2] - bbox_pend[0]
    draw.text(((1024 - w_pend) // 2, 595), pending_text, fill=(168, 50, 50), font=font_pending)

    img.save(out_path_1, 'WEBP', quality=90)
    shutil.copy2(out_path_1, out_path_2)

def main():
    meats_data_path = os.path.join(PROJECT_ROOT, 'src', 'data', 'meatsData.json')
    with open(meats_data_path, 'r', encoding='utf-8') as f:
        meats_data = json.load(f)

    items = meats_data['meatsList']
    print(f"Processing {len(items)} items in meatsList...")

    verified_count = 0
    placeholder_count = 0

    verified_list = []
    placeholder_list = []

    for item in items:
        iid = item['id']
        name = item['name']
        cat = item['category']
        dest_1 = os.path.join(PUBLIC_MEATS_1, f"{iid}.webp")
        dest_2 = os.path.join(PUBLIC_MEATS_2, f"{iid}.webp")

        if iid in VERIFIED_MAPPINGS:
            b_folder, b_file, desc = VERIFIED_MAPPINGS[iid]
            src = os.path.join(SCRATCH_EXTRACTED, b_folder, b_file)
            if not os.path.exists(src):
                raise RuntimeError(f"Source file not found: {src}")
            shutil.copy2(src, dest_1)
            shutil.copy2(src, dest_2)
            verified_count += 1
            verified_list.append((iid, name, cat, f"{b_folder}/{b_file}", desc, os.path.getsize(dest_1)))
        else:
            # Generate placeholder
            subtext = f"({cat})"
            generate_placeholder(name, subtext, dest_1, dest_2)
            placeholder_count += 1
            placeholder_list.append((iid, name, cat))

    print(f"\nExecution Summary:")
    print(f"Verified & Replaced: {verified_count}")
    print(f"Placeholders Created: {placeholder_count}")
    print(f"Total: {verified_count + placeholder_count}")

    # Update JSON datasets to make sure all paths point to /meats/images/<id>.webp
    # 1. meatsData.json
    for item in meats_data['meatsList']:
        item['image'] = f"/meats/images/{item['id']}.webp"
    with open(meats_data_path, 'w', encoding='utf-8') as f:
        json.dump(meats_data, f, indent=2, ensure_ascii=False)
        f.write('\n')

    # 2. meatsCatalog.json
    cat_path = os.path.join(PROJECT_ROOT, 'src', 'data', 'meatsCatalog.json')
    if os.path.exists(cat_path):
        with open(cat_path, 'r', encoding='utf-8') as f:
            cat_data = json.load(f)
        for rec in cat_data.get('records', []):
            rid = rec.get('id')
            rec['image'] = f"/meats/images/{rid}.webp"
            rec['images'] = {
                'thumbnail': f"/meats/images/{rid}.webp",
                'hero': f"/meats/images/{rid}.webp"
            }
        with open(cat_path, 'w', encoding='utf-8') as f:
            json.dump(cat_data, f, indent=2, ensure_ascii=False)
            f.write('\n')

    # 3. productDetailsData.json
    pdp_path = os.path.join(PROJECT_ROOT, 'src', 'data', 'productDetailsData.json')
    if os.path.exists(pdp_path):
        with open(pdp_path, 'r', encoding='utf-8') as f:
            pdp_data = json.load(f)
        for item in items:
            iid = item['id']
            if iid in pdp_data:
                pdp_data[iid]['image'] = f"/meats/images/{iid}.webp"
            for k, v in pdp_data.items():
                for sf in v.get('similarFoods', []):
                    if sf.get('id') == iid:
                        sf['image'] = f"/meats/images/{iid}.webp"
        with open(pdp_path, 'w', encoding='utf-8') as f:
            json.dump(pdp_data, f, indent=2, ensure_ascii=False)
            f.write('\n')

    # 4. searchResultsData.json
    search_path = os.path.join(PROJECT_ROOT, 'src', 'data', 'searchResultsData.json')
    if os.path.exists(search_path):
        with open(search_path, 'r', encoding='utf-8') as f:
            search_data = json.load(f)
        for s in search_data.get('results', []):
            sid = s.get('id')
            if any(it['id'] == sid for it in items):
                s['image'] = f"/meats/images/{sid}.webp"
        with open(search_path, 'w', encoding='utf-8') as f:
            json.dump(search_data, f, indent=2, ensure_ascii=False)
            f.write('\n')

    # Save summary json in scratch for reporting
    summary_file = os.path.join(PROJECT_ROOT, 'scripts', 'meats_reconciliation_summary.json')
    with open(summary_file, 'w', encoding='utf-8') as f:
        json.dump({
            'verified_count': verified_count,
            'placeholder_count': placeholder_count,
            'verified_items': verified_list,
            'placeholder_items': placeholder_list
        }, f, indent=2, ensure_ascii=False)
    print("Reconciliation complete!")

if __name__ == '__main__':
    main()
