#!/usr/bin/env bash
# Publish dist/client/ to the master branch, which GitHub Pages serves.
#
# master contains only the built site (plus CNAME). This script checks out
# origin/master (detached) in a temporary git worktree, replaces its contents
# with dist/client/, commits and pushes to origin/master. Your local branches
# are never touched.
#
# Usage: scripts/deploy.sh            (normally via `make deploy`)
# Env:   ALLOW_DIRTY=1  deploy even with uncommitted changes
#        DRY_RUN=1      show what would change, don't commit or push
set -euo pipefail

BRANCH=master
REMOTE=origin
BUILD_DIR=dist/client
KEEP=(CNAME) # files on master that are not part of the build

cd "$(git rev-parse --show-toplevel)"

if [[ ! -f "$BUILD_DIR/index.html" ]]; then
  echo "error: $BUILD_DIR/index.html not found, run 'make build' first" >&2
  exit 1
fi

if [[ -z "${ALLOW_DIRTY:-}" && -n "$(git status --porcelain)" ]]; then
  echo "error: working tree has uncommitted changes." >&2
  echo "       Commit them first, or run with ALLOW_DIRTY=1." >&2
  exit 1
fi

SRC_BRANCH=$(git rev-parse --abbrev-ref HEAD)
SRC_SHA=$(git rev-parse --short HEAD)
DIRTY=$([[ -n "$(git status --porcelain)" ]] && echo " (dirty)" || true)

WORKTREE=$(mktemp -d "${TMPDIR:-/tmp}/staglaberget-deploy.XXXXXX")
cleanup() {
  git worktree remove --force "$WORKTREE" 2>/dev/null || rm -rf "$WORKTREE"
  git worktree prune
}
trap cleanup EXIT

echo "==> Fetching $REMOTE/$BRANCH"
git fetch "$REMOTE" "$BRANCH"

echo "==> Checking out $REMOTE/$BRANCH in $WORKTREE"
git worktree add --quiet --detach "$WORKTREE" "$REMOTE/$BRANCH"

echo "==> Replacing site contents with $BUILD_DIR"
find "$WORKTREE" -mindepth 1 -maxdepth 1 ! -name .git \
  $(printf -- '! -name %s ' "${KEEP[@]}") -exec rm -rf {} +
cp -R "$BUILD_DIR"/. "$WORKTREE"/
# Serve files as-is; don't let Jekyll skip anything.
touch "$WORKTREE/.nojekyll"

git -C "$WORKTREE" add --all
if git -C "$WORKTREE" diff --cached --quiet; then
  echo "==> No changes, nothing to deploy"
  exit 0
fi

if [[ -n "${DRY_RUN:-}" ]]; then
  echo "==> DRY_RUN: these changes would be deployed:"
  git -C "$WORKTREE" --no-pager diff --cached --stat
  exit 0
fi

git -C "$WORKTREE" commit --quiet \
  -m "Deploy $SRC_BRANCH@$SRC_SHA$DIRTY" \
  -m "Built from $SRC_SHA on $(date -u +%Y-%m-%dT%H:%M:%SZ)."
git -C "$WORKTREE" --no-pager log --oneline -1

echo "==> Pushing to $REMOTE/$BRANCH"
git -C "$WORKTREE" push "$REMOTE" "HEAD:refs/heads/$BRANCH"
echo "==> Deployed: https://$(cat "$WORKTREE/CNAME")"
