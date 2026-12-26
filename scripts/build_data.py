"""Builds the compact lookup tables used by the website from the EDCS CSV files.
Usage: python scripts/build_data.py train_data.csv test_data.csv
Output: data/edcs-lookup.json, data/edcs-stats.json  (real aggregates of the dataset; no model involved)"""
import sys, json, pandas as pd
d = pd.concat([pd.read_csv(p) for p in sys.argv[1:3]])
W=[30,40,50,60]; H=[8,12,16]; O=[0,45,90,135,180,225,270,315]; R=[0.1,0.2,0.3,0.4]
out={"grid":{"WIDTH":W,"LENGTH":W,"HIGHT":H,"ORIENTATION":O,"WINDOWS_RATIO":R},"shapes":{}}
for s,g in d.groupby("SHAPE"):
    cells={}
    for (w,l,h,o,r),x in g.groupby(["WIDTH","LENGTH","HIGHT","ORIENTATION","WINDOWS_RATIO"]):
        k=f"{w}|{l}|{h}|{o}|{r}"
        cells[k]=[round(x.TOTAL_LOAD.mean(),4),round(x.TOTAL_LOAD.min(),4),round(x.TOTAL_LOAD.max(),4),len(x)]
    geo={f"{w}|{l}|{h}":[round(x.FORM_FACTOR.iloc[0],4),round(x.S_V_RATIO.iloc[0],4)] for (w,l,h),x in g.groupby(["WIDTH","LENGTH","HIGHT"])}
    out["shapes"][s]={"records":len(g),"cells":cells,"geometry":geo}
json.dump(out,open("data/edcs-lookup.json","w"),separators=(",",":"))
st={"total":len(d),"by_shape":d.SHAPE.value_counts().to_dict(),"shapes":{}}
for s,g in d.groupby("SHAPE"):
    st["shapes"][s]={"load":[round(g.TOTAL_LOAD.min(),2),round(g.TOTAL_LOAD.mean(),2),round(g.TOTAL_LOAD.max(),2)],
      "by_windows":[round(g[g.WINDOWS_RATIO==r].TOTAL_LOAD.mean(),3) for r in R],
      "by_height":[round(g[g.HIGHT==h].TOTAL_LOAD.mean(),3) for h in H],
      "by_orientation":[round(g[g.ORIENTATION==o].TOTAL_LOAD.mean(),3) for o in O],
      "by_width":[round(g[g.WIDTH==w].TOTAL_LOAD.mean(),3) for w in W]}
json.dump(st,open("data/edcs-stats.json","w"),indent=1)
