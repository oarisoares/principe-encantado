#!/usr/bin/env python3
"""Read-only release sprite audit: chosen manifests, PNG, WebP, all 16 frames."""
import argparse, hashlib, json, re
from pathlib import Path
from PIL import Image, ImageDraw

CHARACTERS = ("sapo", "coelho", "raposa", "coruja", "bruxa")
SKINS = ((1,"real"),(2,"aventureiro"),(6,"dourado"),(9,"lunar"))
STATES = ("idle0","idle1","idle2","idle3","walk0","walk1","walk2","walk3",
          "launch","rise","apex","fall","land0","land1","rest","hurt")

def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def visible(im):
    b=bytearray(im.convert("RGBA").tobytes())
    for i in range(0,len(b),4):
        if b[i+3]==0: b[i:i+3]=b"\0\0\0"
    return bytes(b)

def load(p,size=None,fmt=None):
    with Image.open(p) as im:
        if size and im.size!=size: raise ValueError(f"{p.name}: {im.size} != {size}")
        if fmt and im.format!=fmt: raise ValueError(f"{p.name}: {im.format} != {fmt}")
        if "A" not in im.getbands(): raise ValueError(f"{p.name}: no alpha channel")
        return im.convert("RGBA").copy()

def check_hash(path,expected,errors):
    if expected and sha(path)!=expected: errors.append(f"SHA256 mismatch: {path.name}")

def audit(root,ch,number,skin):
    folder=root/"assets/v1.1/sprites"/ch
    prefix=f"{ch}-{number:02d}-{skin}-16-poses-"
    manifests=[p for p in folder.glob(prefix+"*.json") if "manifest" in p.name and "study" not in p.name]
    result={"character":ch,"skin":skin,"skin_order":number,"errors":[],"frame_count":0,"engine_tested":False,"visual_approved":False}
    err=result["errors"]
    if len(manifests)!=1:
        err.append("expected one candidate manifest, found "+str([p.name for p in manifests]));return result,None
    manifest=manifests[0]
    result["manifest"]=manifest.relative_to(root).as_posix()
    m=json.loads(manifest.read_text(encoding="utf-8-sig"))
    if m.get("character")!=ch or m.get("skin_id")!=skin or m.get("skin_order")!=number:
        err.append("manifest identity mismatch")
    src=m.get("source",{}); png=m.get("png_atlas",{}); rt=m.get("runtime_export",{})
    stem=re.sub(r"[.-]manifest\.json$","",manifest.name)
    srcpath=folder/src.get("file",stem+"-source.png")
    atlaspath=folder/png.get("file",stem+"-atlas.png")
    runtime=folder/rt["directory"]
    webp=runtime/rt.get("atlas","atlas.webp")
    frames=runtime/"frames"
    result.update({"source":srcpath.relative_to(root).as_posix(),"png":atlaspath.relative_to(root).as_posix(),"runtime":runtime.relative_to(root).as_posix(),"atlas":webp.relative_to(root).as_posix(),"frames":frames.relative_to(root).as_posix()})
    check_hash(srcpath,src.get("sha256"),err)
    check_hash(atlaspath,png.get("sha256"),err)
    check_hash(webp,rt.get("atlas_sha256"),err)
    with Image.open(srcpath) as srcim: srcim.verify()
    a=load(atlaspath,(512,512),"PNG")
    w=load(webp,(512,512),"WEBP")
    if visible(a)!=visible(w): err.append("PNG/runtime atlas visible pixel mismatch")
    expected={f"{i:02d}-{state}.webp" for i,state in enumerate(STATES)}
    actual={p.name for p in frames.glob("*.webp")}
    if actual!=expected: err.append(f"frame filename mismatch: missing={sorted(expected-actual)}, extra={sorted(actual-expected)}")
    hashes=[];bounds=[];preview=[]
    records={r["index"]:r for r in rt.get("frames",[]) if "index" in r}
    for i,state in enumerate(STATES):
        x,y=(i%4)*128,(i//4)*128
        crop=a.crop((x,y,x+128,y+128))
        alpha=crop.getchannel("A")
        bb=alpha.getbbox()
        bounds.append(list(bb) if bb else None)
        if not bb: err.append(f"{i:02d} empty")
        else:
            if bb[3]-1!=116: err.append(f"{i:02d} support_y={bb[3]-1}, expected 116")
            if bb[0]==0 or bb[1]==0 or bb[2]==128 or bb[3]==128: err.append(f"{i:02d} touches cell edge")
            if alpha.getextrema()[0]!=0: err.append(f"{i:02d} no transparent pixels")
        h=hashlib.sha256(visible(crop)).hexdigest()
        if h in hashes: err.append(f"{i:02d} duplicate of {hashes.index(h):02d}")
        hashes.append(h)
        p=frames/f"{i:02d}-{state}.webp"
        if not p.is_file(): continue
        f=load(p,(128,128),"WEBP")
        if visible(f)!=visible(crop): err.append(f"{i:02d} pixel mismatch")
        if p.read_bytes()[12:16] not in (b"VP8L",b"VP8X"):
            err.append(f"{i:02d} unexpected WebP header")
        check_hash(p,records.get(i,{}).get("sha256"),err)
        result["frame_count"]+=1
        preview.append(f)
    result["bounds"]=bounds
    result["visible_atlas_sha256"]=hashlib.sha256(visible(a)).hexdigest()
    result["png_sha256"]=sha(atlaspath)
    result["runtime_sha256"]=sha(webp)
    result["technical_pass"]=not err and result["frame_count"]==16
    return result,a

def main():
    p=argparse.ArgumentParser();p.add_argument("--root",type=Path,default=Path.cwd());p.add_argument("--out",type=Path,default=Path("release-audit-v11"));args=p.parse_args()
    root=args.root.resolve();out=args.out.resolve();out.mkdir(parents=True,exist_ok=True)
    results=[]
    for ch in CHARACTERS:
        for n,skin in SKINS:
            try:
                r,atlas=audit(root,ch,n,skin)
            except Exception as e:
                r={"character":ch,"skin":skin,"skin_order":n,"errors":[str(e)],"technical_pass":False,"frame_count":0,"visual_approved":False,"engine_tested":False};atlas=None
            results.append(r)
            if atlas:
                # Preview against a neutral solid background; never substitute for original.
                tile=Image.new("RGB",(512,544),"#252737")
                tile.paste(atlas,(0,32),atlas)
                ImageDraw.Draw(tile).text((10,10),f"{ch} / {skin} - {r['frame_count']} frames",fill="#ffffff")
                tile.save(out/f"{ch}-{skin}.png")
            print(f"AUDIT {ch}/{skin} {'PASS' if r.get('technical_pass') else 'FAIL'} frames={r['frame_count']} runtime={r.get('runtime','?')} errors={json.dumps(r['errors'],ensure_ascii=False)}")
    keys={}
    for r in results:
        h=r.get("visible_atlas_sha256")
        if not h: continue
        if h in keys:
            r["errors"].append("exact duplicate atlas of "+keys[h]);r["technical_pass"]=False
        else:keys[h]=r["character"]+"/"+r["skin"]
    report={"schema_version":1,"scope":"release_real_aventureiro_dourado_lunar","sets_expected":20,"frames_expected":320,
            "technical_pass":sum(bool(r.get("technical_pass")) for r in results),"frames_found":sum(r["frame_count"] for r in results),
            "visual_approved":0,"engine_tested":0,"sets":results}
    (out/"report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("AUDIT_SUMMARY "+json.dumps({k:v for k,v in report.items() if k!="sets"}))
    if report["technical_pass"]!=20: raise SystemExit(1)

if __name__=="__main__": main()
