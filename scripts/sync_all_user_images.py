import os
import glob
import json
import zipfile
import shutil

# Root directories
PROJECT_ROOT = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
IMAGES_DIR = os.path.join(PROJECT_ROOT, 'images')
ZIP_DIR = os.path.join(IMAGES_DIR, 'zip files')
PUBLIC_DIR = os.path.join(PROJECT_ROOT, 'public')
DATA_DIR = os.path.join(PROJECT_ROOT, 'src', 'data')

# Category definition: (category_name, data_file, list_key, catalog_file, zip_keyword_hints)
CATEGORIES = [
    ('fruits', 'fruitsData.json', 'fruitsList', 'fruitsCatalog.json', ['fruit']),
    ('vegetables', 'vegetablesData.json', 'vegetablesList', 'vegetablesCatalog.json', ['veg']),
    ('nuts-seeds', 'nutsSeedsData.json', 'nutsSeedsList', 'nutsSeedsCatalog.json', ['dry_fruits', 'nuts', 'seeds']),
    ('eggs', 'eggsData.json', 'eggsList', 'eggsCatalog.json', ['egg']),
    ('fishes', 'fishesData.json', 'fishesList', 'fishesCatalog.json', ['fish', 'other_non_veg']),
    ('meats', 'meatsData.json', 'meatsList', 'meatsCatalog.json', ['meat', 'other_non_veg']),
    ('grains-cereals', 'grainsCerealsData.json', 'grainsCerealsList', 'grainsCerealsCatalog.json', ['grain', 'cereal']),
    ('millets', 'milletsData.json', 'milletsList', 'milletsCatalog.json', ['millet']),
    ('pulses', 'pulsesData.json', 'pulsesList', 'pulsesCatalog.json', ['pulse', 'dal', 'legume']),
    ('dairy', 'dairyData.json', 'dairyList', 'dairyCatalog.json', ['milk', 'dairy']),
    ('cooking-oils', 'cookingOilsData.json', 'cookingOilsList', 'cookingOilsCatalog.json', ['oil', 'cooking']),
    ('beverages', 'beveragesData.json', 'beveragesList', 'beveragesCatalog.json', ['bev']),
    ('breakfast', 'breakfastData.json', 'breakfastList', 'breakfastCatalog.json', ['breakfast']),
    ('bakery', 'bakeryData.json', 'bakeryList', 'bakeryCatalog.json', ['bakery', 'bread']),
    ('seeds', 'seedsData.json', 'seedsList', 'seedsCatalog.json', ['seed']),
    ('snacks', 'snacksData.json', 'snacksList', 'snacksCatalog.json', ['snack']),
    ('spices', 'spicesData.json', 'spicesList', 'spicesCatalog.json', ['spice', 'herb']),
    ('sweeteners', 'sweetenersData.json', 'sweetenersList', 'sweetenersCatalog.json', ['sweetener']),
    ('groceries', 'groceriesData.json', 'groceriesList', 'groceriesCatalog.json', ['groc']),
]

# Explicit aliases for filenames that differ from item IDs
ALIASES = {
    'honeydew': 'honeydew-melon',
    'salak': 'snake-fruit',
    'dragon-fruit-yellow': 'yellow-dragon-fruit',
    'aronia': 'aronia-berry',
}

def load_image_sources():
    """
    Scans unzipped directories and zip files in images/.
    Returns a dict: (category_hint, clean_base_name) -> callable that returns bytes
    and a fallback dict: clean_base_name -> callable that returns bytes
    """
    category_sources = {}
    general_sources = {}

    # 1. Unzipped directories
    if os.path.exists(IMAGES_DIR):
        for entry in os.listdir(IMAGES_DIR):
            full_entry = os.path.join(IMAGES_DIR, entry)
            if os.path.isdir(full_entry) and entry != 'zip files':
                for fname in os.listdir(full_entry):
                    if fname.lower().endswith('.webp'):
                        base = os.path.splitext(fname.lower())[0]
                        file_path = os.path.join(full_entry, fname)
                        
                        def make_file_reader(fp):
                            return lambda: open(fp, 'rb').read()
                        
                        reader = make_file_reader(file_path)
                        category_sources[(entry.lower(), base)] = reader
                        general_sources[base] = reader

    # 2. Zip files
    if os.path.exists(ZIP_DIR):
        for zpath in glob.glob(os.path.join(ZIP_DIR, '*.zip')):
            zname = os.path.basename(zpath).lower()
            try:
                zf = zipfile.ZipFile(zpath, 'r')
                for zinfo in zf.infolist():
                    fname = os.path.basename(zinfo.filename)
                    if fname.lower().endswith('.webp'):
                        base = os.path.splitext(fname.lower())[0]
                        
                        def make_zip_reader(zp, internal_name):
                            def read():
                                with zipfile.ZipFile(zp, 'r') as archive:
                                    return archive.read(internal_name)
                            return read
                        
                        reader = make_zip_reader(zpath, zinfo.filename)
                        category_sources[(zname, base)] = reader
                        general_sources[base] = reader
            except Exception as e:
                print(f"Warning reading zip {zpath}: {e}")

    print(f"Loaded {len(category_sources)} category-specific image sources and {len(general_sources)} general sources.")
    return category_sources, general_sources

def find_image_bytes(item_id, category_hints, cat_sources, gen_sources):
    """
    Finds the image bytes for an item_id.
    Tries category hints first, then aliases, then general sources.
    """
    candidate_names = [item_id]
    if item_id in ALIASES:
        candidate_names.append(ALIASES[item_id])
    candidate_names.append(item_id.replace('-', '_'))
    candidate_names.append(item_id.replace('_', '-'))

    # Check category-specific sources first
    for cand in candidate_names:
        for (src_tag, base), reader in cat_sources.items():
            if base == cand and any(h in src_tag for h in category_hints):
                return reader()

    # Fallback to general sources
    for cand in candidate_names:
        if cand in gen_sources:
            return gen_sources[cand]()

    return None

def sync_all_images():
    cat_sources, gen_sources = load_image_sources()

    # Load shared data files
    pdp_path = os.path.join(DATA_DIR, 'productDetailsData.json')
    search_path = os.path.join(DATA_DIR, 'searchResultsData.json')
    foods_path = os.path.join(DATA_DIR, 'foodsData.json')

    with open(pdp_path, 'r', encoding='utf-8') as f:
        pdp_data = json.load(f)
    with open(search_path, 'r', encoding='utf-8') as f:
        search_data = json.load(f)
    with open(foods_path, 'r', encoding='utf-8') as f:
        foods_data = json.load(f)

    # Master index of item_id -> category
    id_to_cat = {}
    stats_per_cat = {}

    for cat_name, data_file, list_key, catalog_file, hints in CATEGORIES:
        data_path = os.path.join(DATA_DIR, data_file)
        catalog_path = os.path.join(DATA_DIR, catalog_file)

        if not os.path.exists(data_path):
            print(f"Skipping missing dataset: {data_path}")
            continue

        with open(data_path, 'r', encoding='utf-8') as f:
            cat_data = json.load(f)

        catalog_data = None
        if os.path.exists(catalog_path):
            with open(catalog_path, 'r', encoding='utf-8') as f:
                catalog_data = json.load(f)

        items = cat_data.get(list_key, [])
        cat_stats = {
            'total': len(items),
            'already_had': 0,
            'newly_copied': 0,
            'missing': []
        }

        # Destination folders
        dest_dir1 = os.path.join(PUBLIC_DIR, cat_name, 'images')
        dest_dir2 = os.path.join(PUBLIC_DIR, 'images', cat_name)
        os.makedirs(dest_dir1, exist_ok=True)
        os.makedirs(dest_dir2, exist_ok=True)

        for item in items:
            item_id = item['id']
            id_to_cat[item_id] = cat_name

            dest_file1 = os.path.join(dest_dir1, f'{item_id}.webp')
            dest_file2 = os.path.join(dest_dir2, f'{item_id}.webp')
            webp_rel = f'/{cat_name}/images/{item_id}.webp'

            # If file already exists and is not unsplash in item['image'] (e.g. our 62 studio fruits)
            has_existing = os.path.exists(dest_file1) and 'unsplash' not in item.get('image', '')
            
            # Special check: for the 15 fruits that were pending, we definitely want to write them!
            is_pending_fruit = (cat_name == 'fruits' and 'unsplash' in item.get('image', ''))

            if has_existing and not is_pending_fruit:
                cat_stats['already_had'] += 1
                item['image'] = webp_rel
            else:
                img_bytes = find_image_bytes(item_id, hints, cat_sources, gen_sources)
                if img_bytes:
                    with open(dest_file1, 'wb') as f_out:
                        f_out.write(img_bytes)
                    with open(dest_file2, 'wb') as f_out:
                        f_out.write(img_bytes)
                    cat_stats['newly_copied'] += 1
                    item['image'] = webp_rel
                else:
                    cat_stats['missing'].append(item_id)

            # Update PDP
            if item_id in pdp_data:
                pdp_data[item_id]['image'] = webp_rel
            # Update similarFoods in PDP
            for k, v in pdp_data.items():
                for sf in v.get('similarFoods', []):
                    if sf.get('id') == item_id:
                        sf['image'] = webp_rel

            # Update searchResults
            for s_item in search_data.get('results', []):
                if s_item.get('id') == item_id:
                    s_item['image'] = webp_rel

        # Update Catalog records
        if catalog_data:
            for rec in catalog_data.get('records', []):
                rec_id = rec.get('id')
                if rec_id in id_to_cat:
                    rec_rel = f'/{cat_name}/images/{rec_id}.webp'
                    rec_file = os.path.join(dest_dir1, f'{rec_id}.webp')
                    if os.path.exists(rec_file):
                        rec['image'] = rec_rel
                        rec['images'] = {'thumbnail': rec_rel, 'hero': rec_rel}

            with open(catalog_path, 'w', encoding='utf-8') as f:
                json.dump(catalog_data, f, indent=2, ensure_ascii=False)
                f.write('\n')

        # Save category dataset
        with open(data_path, 'w', encoding='utf-8') as f:
            json.dump(cat_data, f, indent=2, ensure_ascii=False)
            f.write('\n')

        stats_per_cat[cat_name] = cat_stats

    # Update trendingFoods and almondsData in foodsData.json
    for tf in foods_data.get('trendingFoods', []):
        tf_id = tf.get('id')
        if tf_id and tf_id in id_to_cat:
            c = id_to_cat[tf_id]
            tf['image'] = f'/{c}/images/{tf_id}.webp'

    if 'almondsData' in foods_data and 'almonds' in id_to_cat:
        foods_data['almondsData']['image'] = f'/nuts-seeds/images/almonds.webp'

    with open(foods_path, 'w', encoding='utf-8') as f:
        json.dump(foods_data, f, indent=2, ensure_ascii=False)
        f.write('\n')

    # Save PDP and search results
    with open(pdp_path, 'w', encoding='utf-8') as f:
        json.dump(pdp_data, f, indent=2, ensure_ascii=False)
        f.write('\n')

    with open(search_path, 'w', encoding='utf-8') as f:
        json.dump(search_data, f, indent=2, ensure_ascii=False)
        f.write('\n')

    print("\n=================== FINAL COVERAGE REPORT ===================")
    total_items = 0
    total_covered = 0
    total_missing = 0

    for cat_name, stats in stats_per_cat.items():
        covered = stats['already_had'] + stats['newly_copied']
        pct = (covered / stats['total'] * 100) if stats['total'] > 0 else 100
        total_items += stats['total']
        total_covered += covered
        total_missing += len(stats['missing'])

        status_str = "100% Complete" if pct == 100 else f"{pct:.1f}% ({len(stats['missing'])} missing)"
        print(f"{cat_name.upper():16} | Total: {stats['total']:3} | Existing: {stats['already_had']:3} | New Copied: {stats['newly_copied']:3} | Status: {status_str}")
        if stats['missing']:
            print(f"   Missing IDs: {stats['missing']}")

    overall_pct = (total_covered / total_items * 100) if total_items > 0 else 100
    print("-------------------------------------------------------------")
    print(f"OVERALL SUMMARY: {total_covered} / {total_items} items covered ({overall_pct:.2f}%)")
    print(f"TOTAL NEW IMAGES TRANSFERRED & CONVERTED: {sum(s['newly_copied'] for s in stats_per_cat.values())}")
    print(f"TOTAL MISSING ACROSS SITE: {total_missing}")
    print("=============================================================\n")

if __name__ == '__main__':
    sync_all_images()
