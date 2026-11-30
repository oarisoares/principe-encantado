#!/usr/bin/env python3
"""Verify and import the two reviewed V1.1 castle asset packs; no game code changes."""
import argparse, hashlib, json, subprocess, zipfile
from pathlib import Path, PurePosixPath

BRANCH = 'codex/v1.1-raposa-gelado'
PACKS = {
    'hall': ('7611a57380aacbe80ade3866a68329c63ff046136d545bade7d2a1948e5d290d',72),
    'rooms': ('1cfa07090db99631ab35a47c30db66f6c229b87f3d31ff3fc285f50de9075441',30),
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
        records = m['assets'] if kind == 'hall' else [f for r in m['rooms'] for f in r['layers']]
        if len(records) != count: raise ValueError(f'{kind}: unexpected asset count')
        declared = {prefix+r['file'] for r in records}
        if len(declared) != count or declared != {n for n in files if n.endswith('.webp')}:
            raise ValueError(f'{kind}: manifest coverage mismatch')
        for r in records:
            data = files[prefix+r['file']]
            if sha(data) != r['sha256'] or len(data) != r['bytes']:
                raise ValueError(f"{kind}: invalid asset {r['file']}")
            if data[:4] != b'RIFF' or data[8:12] != b'WEBP': raise ValueError('invalid WebP')
        extras = set(files)-declared-{prefix+'manifest.json'}
        if kind == 'hall':
            lp = prefix+'layout.json'
            if extras != {lp} or sha(files[lp]) != m['layout_sha256']: raise ValueError('layout mismatch')
            layout = json.loads(files[lp]); assert len(layout['rooms']) == 14 and len(layout['layers']) == 5
        elif extras or len(m['rooms']) != 10: raise ValueError('room manifest mismatch')
    return files

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--hall',type=Path,required=True); p.add_argument('--rooms',type=Path,required=True)
    p.add_argument('--root',type=Path,default=Path.cwd()); p.add_argument('--apply',action='store_true')
    a=p.parse_args(); root=a.root.resolve()
    data=read_pack(a.hall,'hall'); data.update(read_pack(a.rooms,'rooms'))
    for name,raw in data.items():
        dst=root/name
        if not dst.resolve().is_relative_to(root): raise ValueError(f'Unsafe destination {name}')
        if dst.exists() and (not dst.is_file() or dst.read_bytes()!=raw): raise FileExistsError(f'Refusing to overwrite {dst}')
    print(f'PASS: 102 WebP, 3 JSON, {len(data)} files; exact SHA-256 and CRC checked.')
    if not a.apply: print('Dry run only; no files changed.'); return
    branch=subprocess.check_output(['git','-C',str(root),'branch','--show-current'],text=True).strip()
    if branch!=BRANCH: raise ValueError(f'Expected {BRANCH}; found {branch!r}')
    for name,raw in data.items():
        dst=root/name
        if not dst.exists():dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(raw)
    print('Imported verified files into the development worktree. Review and commit assets/v1.1/hall and assets/v1.1/rooms only.')
if __name__=='__main__':main()
