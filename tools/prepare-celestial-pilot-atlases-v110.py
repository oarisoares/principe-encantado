from __future__ import annotations
from pathlib import Path
from PIL import Image, ImageOps
import numpy as np
import hashlib, json, argparse

parser=argparse.ArgumentParser(description='Pack the two archived Celestial pilot pose sheets. Requires Pillow 11.3 and NumPy 2.1.')
parser.add_argument('sources',type=Path,help='Directory containing the two source PNGs at their original names')
parser.add_argument('destination',type=Path,help='New output directory, not the source or game directory')
args=parser.parse_args()
D=args.sources.resolve()
out=args.destination.resolve()
assert D!=out and not out.exists(), 'The destination must be a new directory'
out.mkdir(parents=True)
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources={
  'mago':(['idle0','idle1','walk0','walk1','anticipate','cast','hurt','defeat'], [.285]*8, [[218,660,1107,1552],[223,702,1110,1539]]),
  'arqueiro':(['idle0','idle1','walk0','walk1','aim','release','hurt','defeat'], [.254]*8, [[229,673,1117,1558],[232,668,1115,1543]])
}
proof=Image.new('RGBA',(1024,302),'#252237')
for rr,(kind,(states,scales,pelvis)) in enumerate(sources.items()):
 p=D/f'poses-{kind}-celestial.png'
 source=Image.open(p).convert('RGBA')
 assert source.size==(1774,887)
 a=np.array(source)
 fringe=(a[:,:,3]>0)&(a[:,:,3]<=3)
 a[fringe]=0
 atlas=Image.new('RGBA',(512,256))
 actor=out/kind
 (actor/'frames').mkdir(parents=True,exist_ok=True)
 check=[]
 for j,(top,bottom) in enumerate([(0,443),(443,887)]):
  density=(a[top:bottom,:,3]>45).sum(0)
  edges=[0]
  for k in range(1,4):
   center=round(1774*k/4)
   x=min(range(center-55,center+56),key=lambda i:(int(density[i-2:i+3].sum()),abs(i-center)))
   assert max(density[x-2:x+3])<16,(kind,j,k,x)
   edges.append(x)
  edges.append(1774)
  for k,(start,end) in enumerate(zip(edges,edges[1:])):
   i=j*4+k
   region=a[top:bottom,start:end,:].copy()
   # Pelvis is the stable horizontal anchor, not the walking toe or tip of a weapon.
   focus=end-1-pelvis[j][k]
   # Source faces left. Flip each frame clockwise along the horizontal axis only, preserving the order.
   flipped=np.flip(region,axis=1).copy()
   yy,xx=np.nonzero(flipped[:,:,3]>3)
   l,r,t,b=int(xx.min()),int(xx.max())+1,int(yy.min()),int(yy.max())+1
   fy=int(np.nonzero(flipped[:,:,3]>=72)[0].max())+1
   scale=min(scales[i],124/(r-l),111/(fy-t),10/max(1,b-fy))
   cell=Image.new('RGBA',(128,128)); crop=Image.fromarray(flipped[t:b,l:r])
   dw,dh=round(crop.width*scale),round(crop.height*scale)
   relative_focus=round((focus-l)*scale)
   px,py=min(126-dw,max(2,64-relative_focus)),117-round((fy-t)*scale)
   assert px>=0 and py>=0 and px+dw<=128 and py+dh<=128,(kind,states[i],px,py,dw,dh)
   scaled=crop.resize((dw,dh),Image.Resampling.LANCZOS)
   ar=np.array(scaled);ar[ar[:,:,3]<=3]=0
   cell.alpha_composite(Image.fromarray(ar),(px,py))
   assert cell.getbbox(),(kind,i)
   atlas.alpha_composite(cell,(k*128,j*128))
   picture=actor/'frames'/f'{i:02d}-{states[i]}.webp'
   cell.save(picture,format='WEBP',lossless=True,method=4,exact=True)
   proof.alpha_composite(cell,(i*128,rr*150))
   check.append({'cell':i,'pose':states[i],'frame':picture.name,'frame_sha256':sha(picture),'size':list(cell.size),'alpha_bbox':list(cell.getbbox()),'source_x_anchor':pelvis[j][k],'draw_pivot_x':px+relative_focus,'normalized_y_baseline':116,'scale':round(scale,4)})
 dest=actor/'atlas.webp'
 atlas.save(dest,format='WEBP',lossless=True,method=4,exact=True)
 decoded=Image.open(dest).convert('RGBA')
 for c in check:
  i=c['cell'];x=(i%4)*128;y=(i//4)*128
  assert np.array_equal(np.asarray(decoded.crop((x,y,x+128,y+128))),np.asarray(Image.open(actor/'frames'/c['frame']).convert('RGBA')))
 label={'role':kind,'realm':'celestial','status':'pilot_pending_personal_review','atlas_sha256':sha(dest),'source_sha256':sha(p),'source_file':p.name,'low_alpha_pixels_removed':int(fringe.sum()),'cell_size':[128,128],'canvas_size':[512,256],'anchor':[64,116],'draw_pivot_x':[v['draw_pivot_x'] for v in check],'source_facing':'left','atlas_facing':'right','frames':check}
 (actor/'actor.json').write_text(json.dumps(label,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 print(kind,sha(dest),int(fringe.sum()),'fringe px cleared',[v['scale'] for v in check])
proof.convert('RGB').save(out/'celestial-pilot-atlases.png')
