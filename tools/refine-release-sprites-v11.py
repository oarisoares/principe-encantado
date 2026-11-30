#!/usr/bin/env python3
"""Re-extract release sprites from original full sheets, preserving all old candidates."""
import argparse, hashlib, json, re
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageOps

cv2.setNumThreads(1)
CHARACTERS=('sapo','coelho','raposa','coruja','bruxa')
SKINS=((1,'real'),(2,'aventureiro'),(6,'dourado'),(9,'lunar'))
STATES=('idle0','idle1','idle2','idle3','walk0','walk1','walk2','walk3','launch','rise','apex','fall','land0','land1','rest','hurt')
FLIP={'bruxa':{1,5,6,7}}

def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def visible(im):
    a=np.array(im.convert('RGBA')); a[a[:,:,3]==0,:3]=0; return a.tobytes()

def extract(path,character):
    rgba=np.array(Image.open(path).convert('RGBA')); alpha=rgba[:,:,3]; h,w=alpha.shape
    n,labels,stats,centers=cv2.connectedComponentsWithStats((alpha>=64).astype(np.uint8),8)
    order=sorted(range(1,n),key=lambda i:int(stats[i,4]),reverse=True)
    primary=order[:16]
    if len(primary)!=16 or stats[primary[-1],4]<w*h/100: raise ValueError(f'{path.name}: incomplete 16-component grid')
    bycell={}
    for k in primary:
        x,y=centers[k]; col,row=int(x*4/w),int(y*4/h); idx=row*4+col
        if idx in bycell: raise ValueError(f'{path.name}: two main components in cell {idx}')
        bycell[idx]=k
    if len(bycell)!=16: raise ValueError('missing grid position')
    assigned={k:[k] for k in primary}
    for q in order[16:]:
        if stats[q,4]<8:continue
        x,y,ww,hh=stats[q,:4]; cx,cy=centers[q]
        if stats[q,4]>stats[primary[-1],4]*.15: raise ValueError(f'{path.name}: unexpected large component {q}')
        def gap(k):
            a,b,c,d=stats[k,:4];return max(a-(x+ww),x-(a+c),0)**2+max(b-(y+hh),y-(b+d),0)**2
        k=min(primary,key=lambda k:(gap(k),(centers[k,0]-cx)**2+(centers[k,1]-cy)**2))
        if gap(k)<(min(w,h)/4*.17)**2:assigned[k].append(q)
    results=[];records=[]
    for i in range(16):
        k=bycell[i]; seed=np.isin(labels,assigned[k]).astype(np.uint8)
        region=cv2.dilate(seed,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))>0
        other=(labels>0)&~(seed>0); region &= ~other
        im=rgba.copy(); im[~region,3]=0; im[im[:,:,3]==0,:3]=0
        out=Image.fromarray(im,'RGBA');bbox=out.getbbox();out=out.crop(bbox)
        if i in FLIP.get(character,set()):out=ImageOps.mirror(out)
        results.append(out);records.append({'index':i,'source_bbox':list(bbox),'mirrored':i in FLIP.get(character,set()),'main_component_area':int(stats[k,4]),'retained_effect_components':len(assigned[k])-1})
    return results,records

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--root',type=Path,default=Path.cwd());ap.add_argument('--out',type=Path,required=True);args=ap.parse_args()
    out=args.out.resolve();out.mkdir(parents=True,exist_ok=True)
    manifests=[]
    for ch in CHARACTERS:
        folder=args.root/'assets/v1.1/sprites'/ch
        sets=[]
        for num,skin in SKINS:
            ms=[p for p in folder.glob(f'{ch}-{num:02d}-{skin}-16-poses-*manifest.json') if 'study' not in p.name]
            if len(ms)!=1:raise ValueError(f'{ch}/{skin}: manifests {ms}')
            mf=ms[0];m=json.loads(mf.read_text());stem=re.sub(r'[.-]manifest\.json$','',mf.name);source=folder/m['source'].get('file',stem+'-source.png')
            if sha(source)!=m['source']['sha256']:raise ValueError(f'{source}: source checksum mismatch')
            poses,records=extract(source,ch);sets.append((num,skin,stem,mf,source,poses,records))
        maxw=max(p.width for *_,poses,records in sets for p in poses);maxh=max(p.height for *_,poses,records in sets for p in poses)
        scale=min(116/maxw,112/maxh)
        for num,skin,stem,mf,source,poses,records in sets:
            dest=out/ch/(stem+'-runtime-launch-v1');dest.mkdir(parents=True,exist_ok=True);(dest/'frames').mkdir(exist_ok=True)
            atlas=Image.new('RGBA',(512,512));framehash=[]
            for i,(im,r) in enumerate(zip(poses,records)):
                im=im.resize((max(1,round(im.width*scale)),max(1,round(im.height*scale))),Image.Resampling.LANCZOS)
                im=im.crop(im.getbbox());f=Image.new('RGBA',(128,128));f.alpha_composite(im,((128-im.width)//2,117-im.height));bb=f.getbbox()
                if bb is None or bb[3]!=117 or min(bb[0],bb[1],128-bb[2],128-bb[3])<1:raise ValueError(f'{stem} {i}: bad bounds {bb}')
                atlas.alpha_composite(f,((i%4)*128,(i//4)*128));p=dest/'frames'/f'{i:02d}-{STATES[i]}.webp';f.save(p,format='WEBP',lossless=True,exact=True,method=2)
                with Image.open(p) as dec:
                    if visible(dec)!=visible(f):raise ValueError('WebP frame pixel mismatch')
                pixelhash=hashlib.sha256(visible(f)).hexdigest();framehash.append(pixelhash);r.update({'state':STATES[i],'bounds':list(bb),'support_y':116,'sha256':sha(p),'file':f'frames/{p.name}'})
            if len(set(framehash))!=16:raise ValueError(f'{stem}: duplicate pose after cleanup')
            atlas.save(dest/'atlas.png');atlas.save(dest/'atlas.webp',format='WEBP',lossless=True,exact=True,method=2)
            with Image.open(dest/'atlas.webp') as dec:
                if visible(dec)!=visible(atlas):raise ValueError('WebP atlas mismatch')
            for i,state in enumerate(STATES):
                with Image.open(dest/'frames'/f'{i:02d}-{state}.webp') as dec:
                    x,y=(i%4)*128,(i//4)*128
                    if visible(dec)!=visible(atlas.crop((x,y,x+128,y+128))):raise ValueError('Atlas/frame mismatch')
            preview=Image.new('RGB',(512,544),'#252737');preview.paste(atlas,(0,32),atlas);ImageDraw.Draw(preview).text((6,8),f'{ch} / {skin} - corrected candidate',fill='white');preview.save(dest/'preview.png')
            m={'schema_version':1,'status':'release_candidate_pending_visual_and_engine_validation','character':ch,'skin_id':skin,'skin_order':num,'source':{'file':source.name,'sha256':sha(source),'dimensions':list(Image.open(source).size)},'original_manifest':{'file':mf.name,'sha256':sha(mf)},'method':'connected alpha components from original full source; 16 main components; no equal-cell cutting; antialias margin; selected left-facing witch poses mirrored','scale':scale,'anchor':[64,116],'atlas':{'width':512,'height':512,'columns':4,'rows':4,'png_sha256':sha(dest/'atlas.png'),'webp_sha256':sha(dest/'atlas.webp')},'frames':records,'validation':{'nonempty_frames':16,'duplicate_frame_groups':0,'anchor_failures':0,'pixel_match_visible_rgba':True,'engine_tested':False,'approved_for_runtime':False}}
            (dest/'manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');manifests.append({'character':ch,'skin_id':skin,'runtime':f'assets/v1.1/sprites/{ch}/{dest.name}','manifest':f'assets/v1.1/sprites/{ch}/{dest.name}/manifest.json','sha256':m['atlas']['webp_sha256'],'original_manifest':mf.name,'source_sha256':m['source']['sha256'],'engine_tested':False})
            print(f'REFINE {ch}/{skin} PASS {len(records)} frames scale={scale:.6f} {m["atlas"]["webp_sha256"]}')
    if len(manifests)!=20:raise ValueError('expected 20 sets')
    (out/'release-sprites.json').write_text(json.dumps({'schema_version':1,'status':'candidate_pending_engine_validation','sets':manifests,'pose_order':STATES,'anchor':[64,116]},ensure_ascii=False,indent=2)+'\n')
    print('REFINE_SUMMARY 20 sets / 320 distinct ordered frames; engine_tested=0')

if __name__=='__main__':main()
