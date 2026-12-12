#!/usr/bin/env python3
"""Build or check the downloadable Reversible Scroll Motion Skill."""
import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[2]
SKILL = ROOT / "skills/reversible-scroll-motion"
ARCHIVE = SKILL.with_suffix(".zip")

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--check", action="store_true", help="check the committed ZIP")
args = parser.parse_args()

files = {
    path.relative_to(SKILL.parent).as_posix(): path.read_bytes()
    for path in sorted(SKILL.rglob("*"))
    if path.is_file()
    and not any(part.startswith(".") or part == "__pycache__" for part in path.relative_to(SKILL).parts)
}

if args.check:
    with ZipFile(ARCHIVE) as zipped:
        if sorted(zipped.namelist()) != sorted(files) or any(
            zipped.read(name) != content for name, content in files.items()
        ):
            raise SystemExit("ZIP differs from source. Re-run without --check.")
    print(f"Download matches all {len(files)} source files.")
else:
    with ZipFile(ARCHIVE, "w") as zipped:
        for name, content in files.items():
            info = ZipInfo(name)
            info.external_attr = 0o100644 << 16
            zipped.writestr(info, content, compress_type=ZIP_DEFLATED, compresslevel=9)
    print(f"Packaged {len(files)} source files.")
