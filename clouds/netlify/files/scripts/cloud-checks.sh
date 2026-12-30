#!/usr/bin/env bash
# Checks for the Netlify add-on. Run by scripts/ci-cloud.sh in CI.
set -euo pipefail
pip install --quiet pytest
pytest -q -p no:cacheprovider ops/feedback
python3 -c "
import tomllib
with open('netlify.toml', 'rb') as f:
    cfg = tomllib.load(f)
assert 'build' in cfg and 'publish' in cfg['build'], 'netlify.toml missing [build].publish'
"
