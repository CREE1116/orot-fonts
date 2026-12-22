#!/usr/bin/env python3
"""사이트가 쓰는 데이터를 만든다. 사용: site_data.py  (build.sh가 묶음을 만든 뒤 부른다)
site/data/*.json: 활자 윤곽(체험용), site/sizes.js: 받기 칸의 용량"""
import glob
import json
import os
import shutil

for p in glob.glob("build/*.json"):
    shutil.copy(p, "site/data")
kb = {os.path.basename(p): round(os.path.getsize(p) / 1024) for p in sorted(glob.glob("web/*.woff2") + glob.glob("dist/*.zip"))}
open("site/sizes.js", "w").write("window.OROT_KB=" + json.dumps(kb) + ";\n")
