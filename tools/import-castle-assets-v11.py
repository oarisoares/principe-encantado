#!/usr/bin/env python3
"""Verify and import reviewed V1.1 castle asset packs; no game code changes."""
import argparse, hashlib, json, subprocess, zipfile, xml.etree.ElementTree as ET
from pathlib import Path, PurePosixPath

BRANCH = 'codex/v1.1-raposa-gelado'
PACKS = {
    'hall': ('7611a57380aacbe80ade3866a68329c63ff046136d545bade7d2a1948e5d290d',72),
    'rooms': ('1cfa07090db99631ab35a47c30db66f6c229b87f3d31ff3fc285f50de9075441',30),
    'npcs': ('be6410bd92e33082925b03842635761de28ca345c6b0d789bdab1db76b471d93',20),
    'ui': ('1d5f305573223779c667131208e8f1cc85b0a3f87c38bef0c0669f403c935de6',32),
    'screens': ('357583aa6cadaed31cb74d685b710970d8e52df32ea8900e518d00179f69bd29',35),
}
def sha(data): return hashlib.sha256(data).hexdigest()

def read_pack(path, kind):
    expected_sha, count = PACKS[kind]
    if sha(path.read_bytes()) != expected_sha: raise ValueError(f'{path}: archive SHA-256 mismatch')
    prefix = f'assets/v1.1/{kind}/'
    with zipfile.ZipFile(path) as z:
        if z.testzip() is not None: raise ValueError(f'{path}: archive CRC failure')
        files = {}
        for name in z.namelist():
            p = PurePosixPath(name)
            if p.is_absolute() or '..' in p.parts: raise ValueError(f'Unsafe archive entry: {name}')
            if name.startswith(prefix) and not name.endswith('/'):
                if name in files: raise ValueError(f'Duplicate entry: {name}')
                files[name] = z.read(name)
        m = json.loads(files[prefix+'manifest.json'])
        if kind == 'screens':
            records=m['assets']
            declared={prefix+r['file'] for r in records}
            if len(records)!=count or len(declared)!=count or set(files)!=declared|{prefix+'manifest.json'}:
                raise ValueError('Screen manifest coverage mismatch')
            if m['screen_count']!=20 or len(set(m['screen_ids']))!=20 or m['preview_room_composites']!=10 or m['preview_portraits']!=20 or m['lunar_price_gems']!=1000:
                raise ValueError('Screen contract mismatch')
            if m['qa']['viewport_checks']!=80 or m['qa']['errors']!=0 or m['qa']['engine_tested'] is not False:
                raise ValueError('Screen QA contract mismatch')
            for r in records:
                data=files[prefix+r['file']]
                if sha(data)!=r['sha256'] or len(data)!=r['bytes']:
                    raise ValueError(f"Screen asset hash mismatch: {r['file']}")
            return files
        if kind == 'ui':
            records = m['assets']
            declared = {prefix+r['file'] for r in records}
            if len(records) != 35 or len(declared) != 35 or set(files) != declared|{prefix+'manifest.json'}:
                raise ValueError('UI manifest coverage mismatch')
            if len(m['icons']) != 32 or len(m['panels']) != 12 or len(m['button_families']) != 8 or m['button_states'] != ['normal','focus','pressed','disabled']:
                raise ValueError('UI component contract mismatch')
            if m['lunar_price_gems'] != 1000: raise ValueError('UI Lunar price mismatch')
            svg_paths = {prefix+'icons/'+name+'.svg' for name in m['icons']}
            if len(svg_paths) != count or svg_paths != {name for name in files if name.endswith('.svg')}:
                raise ValueError('UI icon coverage mismatch')
            for r in records:
                data=files[prefix+r['file']]
                if sha(data)!=r['sha256'] or len(data)!=r['bytes']:
                    raise ValueError(f"UI asset hash mismatch: {r['file']}")
                if r['file'].endswith('.svg') and ET.fromstring(data).tag != '{http://www.w3.org/2000/svg}svg':
                    raise ValueError(f"Invalid SVG: {r['file']}")
            return files
        if kind == 'npcs':
            characters = m['characters']
            if {r['id'] for r in characters} != {'merchant','guard'} or len(characters) != 2: raise ValueError('NPC identity mismatch')
            if m['frame_size'] != [128,128] or m['anchor'] != [64,116]: raise ValueError('NPC anchor mismatch')
            records, png_files = [], set()
            for r in characters:
                if len(r['frames']) != 8 or [f['index'] for f in r['frames']] != list(range(8)): raise ValueError('NPC frame sequence mismatch')
                if not all(f['support_y']==116 for f in r['frames']): raise ValueError('NPC support mismatch')
                records += r['frames'] + [{'file':r['atlas']['webp'],'sha256':r['atlas']['sha256']},r['portrait']]
                png_files.update((prefix+r['atlas']['png'],prefix+r['source']['file']))
                if sha(files[prefix+r['source']['file']])!=r['source']['sha256']: raise ValueError('NPC source hash mismatch')
            if any(not files[n].startswith(b'\x89PNG\r\n\x1a\n') for n in png_files): raise ValueError('NPC PNG invalid')
        else:
            records = m['assets'] if kind == 'hall' else [f for r in m['rooms'] for f in r['layers']]
        if len(records) != count: raise ValueError(f'{kind}: unexpected asset count')
        declared = {prefix+r['file'] for r in records}
        if len(declared) != count or declared != {n for n in files if n.endswith('.webp')}:
            raise ValueError(f'{kind}: manifest coverage mismatch')
        for r in records:
            data = files[prefix+r['file']]
            if sha(data) != r['sha256'] or ('bytes' in r and len(data) != r['bytes']):
                raise ValueError(f"{kind}: invalid asset {r['file']}")
            if data[:4] != b'RIFF' or data[8:12] != b'WEBP': raise ValueError('invalid WebP')
        extras = set(files)-declared-{prefix+'manifest.json'}
        if kind == 'hall':
            lp = prefix+'layout.json'
            if extras != {lp} or sha(files[lp]) != m['layout_sha256']: raise ValueError('layout mismatch')
            layout = json.loads(files[lp])
            if len(layout['rooms']) != 14 or len(layout['layers']) != 5: raise ValueError('hall layout mismatch')
        elif kind == 'rooms':
            if extras or len(m['rooms']) != 10: raise ValueError('room manifest mismatch')
        elif extras != png_files: raise ValueError('NPC PNG coverage mismatch')
    return files

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--hall',type=Path,required=True); p.add_argument('--rooms',type=Path,required=True)
    p.add_argument('--npcs',type=Path,help='Optional reviewed NPC pack')
    p.add_argument('--ui',type=Path,help='Optional reviewed UI kit')
    p.add_argument('--screens',type=Path,help='Optional reviewed 20-screen prototype')
    p.add_argument('--root',type=Path,default=Path.cwd()); p.add_argument('--apply',action='store_true')
    a=p.parse_args(); root=a.root.resolve()
    data=read_pack(a.hall,'hall'); data.update(read_pack(a.rooms,'rooms'))
    if a.npcs: data.update(read_pack(a.npcs,'npcs'))
    if a.ui: data.update(read_pack(a.ui,'ui'))
    if a.screens: data.update(read_pack(a.screens,'screens'))
    for name,raw in data.items():
        dst=root/name
        if not dst.resolve().is_relative_to(root): raise ValueError(f'Unsafe destination {name}')
        if dst.exists() and (not dst.is_file() or dst.read_bytes()!=raw): raise FileExistsError(f'Refusing to overwrite {dst}')
    counts={ext:sum(n.endswith(ext) for n in data) for ext in ('.webp','.png','.json','.svg','.css','.html','.md','.jpg','.js')}
    print(f'PASS: {len(data)} files; exact SHA-256 and CRC checked. {counts}')
    if not a.apply: print('Dry run only; no files changed.'); return
    branch=subprocess.check_output(['git','-C',str(root),'branch','--show-current'],text=True).strip()
    if branch!=BRANCH: raise ValueError(f'Expected {BRANCH}; found {branch!r}')
    for name,raw in data.items():
        dst=root/name
        if not dst.exists():dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(raw)
    print('Imported verified files into the development worktree. Review and commit only the imported folders under assets/v1.1, including screens (if included).')
if __name__=='__main__':main()
