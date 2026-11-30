#!/usr/bin/env python3
"""Export existing witch candidate atlases without inventing missing artwork."""
from pathlib import Path
import argparse, hashlib, json, shutil, tempfile
from PIL import Image

SKINS = ['real','aventureiro','ninja','mago','gelado','dourado','rubi','esmeralda','lunar','solar','nebulosa','tesoureiro','sentinela','conquistador','lenda']
STATES = ['idle0','idle1','idle2','idle3','walk0','walk1','walk2','walk3','launch','rise','apex','fall','land0','land1','rest','hurt']

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def rgba_visible(im):
    data = bytearray(im.convert('RGBA').tobytes())
    for i in range(0, len(data), 4):
        if data[i+3] == 0: data[i:i+3] = b'\x00\x00\x00'
    return bytes(data)

def validate_and_export(root, skin):
    n = SKINS.index(skin)+1
    stem = f'bruxa-{n:02d}-{skin}-16-poses-candidate-v2'
    folder = root / 'assets/v1.1/sprites/bruxa'
    source = folder / f'{stem}-source.png'
    atlas = folder / f'{stem}-atlas.png'
    manifest = folder / f'{stem}-manifest.json'
    dest = folder / f'{stem}-runtime-final'
    if not source.is_file() or not atlas.is_file():
        raise FileNotFoundError(f'{skin}: source/atlas not available')
    if manifest.exists() or dest.exists():
        raise FileExistsError(f'{skin}: refusing to overwrite previous export')
    with Image.open(source) as check:
        check.verify()
    with Image.open(atlas) as im:
        if im.size != (512,512) or im.mode != 'RGBA':
            raise ValueError(f'{skin}: expected RGBA 512x512, got {im.mode} {im.size}')
        a = im.copy()
    frames=[]; hashes=[]; bounds=[]
    for i,state in enumerate(STATES):
        x=(i%4)*128;y=(i//4)*128
        frame=a.crop((x,y,x+128,y+128))
        bb=frame.getchannel('A').getbbox()
        if bb is None or bb[3]-1 != 116:
            raise ValueError(f'{skin} {i} {state}: empty or wrong anchor, bounds={bb}')
        h=hashlib.sha256(rgba_visible(frame)).hexdigest()
        if h in hashes: raise ValueError(f'{skin} {i} {state}: exact duplicate')
        hashes.append(h);frames.append(frame);bounds.append(list(bb))
    temp=Path(tempfile.mkdtemp(prefix=f'.{stem}-',dir=folder))
    try:
        (temp/'frames').mkdir()
        a.save(temp/'atlas.webp',format='WEBP',lossless=True,exact=True,method=6)
        with Image.open(temp/'atlas.webp') as out:
            if out.size!=a.size or rgba_visible(out)!=rgba_visible(a): raise ValueError('atlas WebP mismatch')
        records=[]
        for i,(state,frame) in enumerate(zip(STATES,frames)):
            path=temp/'frames'/f'{i:02d}-{state}.webp'
            frame.save(path,format='WEBP',lossless=True,exact=True,method=6)
            with Image.open(path) as out:
                if out.size!=(128,128) or rgba_visible(out)!=rgba_visible(frame): raise ValueError(f'frame {i} mismatch')
            records.append({'index':i,'state':state,'file':f'frames/{path.name}','sha256':sha(path),'bounds':bounds[i],'support_y':116})
        data={'schema_version':2,'status':'candidate_prepared_pending_engine_validation','character':'bruxa','skin_id':skin,'skin_order':n,'source':{'sha256':sha(source)},'png_atlas':{'sha256':sha(atlas),'width':512,'height':512,'columns':4,'rows':4,'anchor_y':116},'runtime_export':{'directory':dest.name,'atlas_sha256':sha(temp/'atlas.webp'),'frame_count':16,'lossless':True,'pixel_match_with_png_atlas':True,'comparison':'all visible RGBA pixels and alpha; invisible RGB canonicalized','frames':records},'validation':{'nonempty_frames':16,'duplicate_frame_groups':0,'anchor_failures':0,'engine_tested':False,'approved_for_runtime':False}}
        temp.rename(dest)
        try: manifest.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        except Exception:
            shutil.rmtree(dest);raise
    finally:
        if temp.exists():shutil.rmtree(temp)
    return data

def main():
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=Path.cwd());p.add_argument('--skins',nargs='+',choices=SKINS,required=True);args=p.parse_args()
    result={}
    for skin in args.skins:
        result[skin]=validate_and_export(args.root.resolve(),skin)['validation']
    print(json.dumps(result,indent=2))
if __name__=='__main__':main()
