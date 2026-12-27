#!/bin/sh
set -eu

# Bootstrap outside the root manifest so npm doesn't enforce devEngines
# against the host Node before pnpm can install the project's runtime.
manager=$(node -p 'require("./package.json").packageManager')
exec npx --prefix scripts --yes "$manager" --dir "$PWD" "$@"
