"""Vendor only the Three.js modules the small avatar player uses."""
from pathlib import Path
import shutil
import re
import sys
src = Path(sys.argv[1]).resolve()
out = Path(__file__).resolve().parents[1] / 'assets/avatar/vendor/three'
pending = [
    'build/three.module.js', 'examples/jsm/loaders/GLTFLoader.js',
    'examples/jsm/loaders/DRACOLoader.js', 'examples/jsm/controls/OrbitControls.js',
    'LICENSE',
]
visited = set()
while pending:
    key = pending.pop()
    if key in visited:
        continue
    visited.add(key)
    file = src / key
    if not file.is_file():
        raise FileNotFoundError(file)
    dest = out / key
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(file, dest)
    if file.suffix != '.js' or file.name in ('draco_decoder.js', 'draco_wasm_wrapper.js'):
        continue
    src_text = file.read_text()
    dynamic = re.findall(r'new URL\(\s*[\'"](\.[^\'"]+)[\'"]\s*,\s*import\.meta\.url', src_text)
    imports = re.findall(r'(?:\bfrom|\bimport)\s*[\'"](\.[^\'"]+)[\'"]', src_text)
    for relative in set(dynamic + imports):
        target = (file.parent / relative).resolve()
        if target.is_relative_to(src):
            pending.append(str(target.relative_to(src)))
