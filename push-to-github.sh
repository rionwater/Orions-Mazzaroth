#!/bin/sh
set -eu

REMOTE_URL="https://github.com/rionwater/Orions-Mazzaroth.git"
PROJECT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)

confirm() {
  printf "%s [y/N] " "$1"
  IFS= read -r answer
  case "$answer" in
    y|Y|yes|YES) return 0 ;;
    *) return 1 ;;
  esac
}

cd "$PROJECT_DIR"

if git rev-parse --show-toplevel >/dev/null 2>&1; then
  git_root=$(git rev-parse --show-toplevel)
  if [ "$git_root" != "$PROJECT_DIR" ]; then
    printf "This script must run from the project root, not inside another Git repository.\n" >&2
    exit 1
  fi
else
  printf "This folder has no Git history (it may be a ZIP copy).\n"
  if ! confirm "Initialize Git here and connect it to $REMOTE_URL?"; then
    printf "Stopped without changing the folder.\n"
    exit 0
  fi
  git init -b main
  git remote add origin "$REMOTE_URL"
  if remote_head=$(git ls-remote --symref "$REMOTE_URL" HEAD 2>&1); then
    remote_branch=$(printf "%s\n" "$remote_head" | awk '$1 == "ref:" && $3 == "HEAD" { sub("^refs/heads/", "", $2); print $2 }')
  else
    printf "Could not inspect the GitHub repository:\n%s\n" "$remote_head" >&2
    printf "Check the repository URL and your GitHub access, then try again.\n" >&2
    exit 1
  fi
  if [ -n "$remote_branch" ]; then
    printf "Attaching this working copy to the existing '%s' branch without overwriting project files.\n" "$remote_branch"
    git fetch origin "$remote_branch:refs/remotes/origin/$remote_branch"
    git branch -M "$remote_branch"
    git reset --mixed "origin/$remote_branch"
    git branch --set-upstream-to="origin/$remote_branch" "$remote_branch"
  fi
fi

if git remote get-url origin >/dev/null 2>&1; then
  current_remote=$(git remote get-url origin)
  if [ "$current_remote" != "$REMOTE_URL" ]; then
    printf "Current origin: %s\nExpected origin: %s\n" "$current_remote" "$REMOTE_URL"
    if confirm "Change origin to the expected repository?"; then
      git remote set-url origin "$REMOTE_URL"
    else
      printf "Stopped without changing the remote.\n"
      exit 1
    fi
  fi
else
  git remote add origin "$REMOTE_URL"
fi

if command -v gh >/dev/null 2>&1; then
  if account=$(gh api user --jq .login 2>/dev/null); then
    printf "GitHub CLI account: %s\n" "$account"
    printf "The account needs write access to %s.\n" "$REMOTE_URL"
  else
    printf "GitHub CLI could not identify an account; Git will use its configured SSH or credential-manager login.\n"
  fi
else
  printf "GitHub CLI is not installed; Git will use its configured SSH or credential-manager login.\n"
fi

branch=$(git branch --show-current)
if [ -z "$branch" ]; then
  printf "No current branch is checked out. Check out a branch before running this script.\n" >&2
  exit 1
fi

git add -A
if ! git diff --cached --quiet; then
  printf "\nFiles staged for commit:\n"
  git diff --cached --name-only
  git diff --cached --check
  if ! confirm "Commit these staged files?"; then
    printf "Stopped. The files remain staged locally; nothing was pushed.\n"
    exit 0
  fi
  printf "Commit message: "
  IFS= read -r message
  if [ -z "$message" ]; then
    message="Update the Library of the Human Cosmos"
  fi
  git commit -m "$message"
else
  printf "No new changes to commit.\n"
fi

printf "\nReady to push branch '%s' to %s.\n" "$branch" "$REMOTE_URL"
if confirm "Push now?"; then
  git push --set-upstream origin "$branch"
else
  printf "Nothing was pushed. Your local commit, if any, is ready to push later.\n"
fi
