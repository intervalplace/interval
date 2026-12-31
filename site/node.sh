#!/bin/sh
# Run your own Interval node, on a Mac or on Linux.
#
#   curl -fsSL https://interval.place/node.sh | sh
#
# It puts everything in one folder, ~/interval-node, and nothing anywhere else:
#
#   node/    the program that runs it (Node.js), from nodejs.org
#   app/     Interval itself, from github.com/intervalplace/interval
#   data/    your node's own copy of the world. Kept when the rest is replaced
#
# It asks for no password and changes no setting. Delete the folder and it is
# gone. Run it again and it fetches whatever is newer, then starts.
set -eu

NODE_VERSION=v22.24.0
REPO=intervalplace/interval
DIR=${INTERVAL_NODE_DIR:-"$HOME/interval-node"}

say () { printf '\n  %s\n' "$*"; }
stop () { printf '\n  %s\n\n' "$*" >&2; exit 1; }

sha () {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -d' ' -f1
  else shasum -a 256 "$1" | cut -d' ' -f1; fi
}

get_node () {
  case "$(uname -s)-$(uname -m)" in
    Darwin-arm64) build=darwin-arm64 want=3c50870c74752340f1413be9b5005f1b1d71dbbe8e1a890a9425568614a75b5b ;;
    Darwin-x86_64) build=darwin-x64 want=c31d8e8e0312aa534472f9bbc08745cc00df11ec32038a29a52c34a486478741 ;;
    Linux-x86_64) build=linux-x64 want=041b90ba23e6cdf953295aa9eb437e4eba1e161eb492d52b63c1860ae428a463 ;;
    Linux-aarch64 | Linux-arm64) build=linux-arm64 want=c43161714546e5d65752727747aa2cec49248b03429bc26d406a8c1b097cee85 ;;
    *) stop "There is no ready-made Node.js for this machine ($(uname -s) $(uname -m)). See github.com/$REPO to run it by hand." ;;
  esac
  if [ "$(cat node/version 2>/dev/null)" = "$NODE_VERSION" ]; then return; fi
  say "Fetching Node.js, the program that runs it..."
  rm -rf node.new node.tar.gz
  curl -fL --progress-bar -o node.tar.gz "https://nodejs.org/dist/$NODE_VERSION/node-$NODE_VERSION-$build.tar.gz" \
    || stop "nodejs.org did not answer. Is this machine online? Try again in a while."
  [ "$(sha node.tar.gz)" = "$want" ] || { rm -f node.tar.gz; stop "The Node.js download did not arrive whole. Run the line again."; }
  mkdir node.new
  tar -xzf node.tar.gz -C node.new --strip-components=1
  node.new/bin/node -e 0 2>/dev/null || stop "Node.js does not run on this machine."
  echo "$NODE_VERSION" > node.new/version
  rm -rf node node.tar.gz
  mv node.new node
}

get_app () {
  have=$(cat app/version 2>/dev/null || true)
  newest=$(curl -fsS -m 20 -H 'Accept: application/vnd.github.sha' \
    "https://api.github.com/repos/$REPO/commits/main" 2>/dev/null || true)
  if [ -n "$have" ] && { [ -z "$newest" ] || [ "$have" = "$newest" ]; }; then return; fi
  if [ -n "$have" ]; then say "There is a newer Interval. Fetching it..."
  else say "Fetching Interval. It is about 125 MB, most of it music..."; fi
  if fetch_app "${newest:-main}"; then return; fi
  rm -rf app.new app.tar.gz
  [ -n "$have" ] || stop "Interval could not be fetched. Is this machine online? Run the line again in a while."
  say "It could not be fetched, so this starts the one you have."
}

# Put together beside the old one and swapped in whole, so a download that
# stops half way leaves the node that worked yesterday where it was.
fetch_app () {
  rm -rf app.new app.tar.gz
  curl -fL --progress-bar -o app.tar.gz "https://codeload.github.com/$REPO/tar.gz/$1" || return 1
  mkdir app.new || return 1
  tar -xzf app.tar.gz -C app.new --strip-components=1 || return 1
  rm -f app.tar.gz
  say "Putting it together..."
  (cd app.new && npm ci --omit=dev --no-audit --no-fund --loglevel=error) </dev/null || return 1
  echo "$1" > app.new/version
  rm -rf app.old
  if [ -d app ]; then mv app app.old; fi
  mv app.new app
  rm -rf app.old
}

main () {
  command -v curl >/dev/null 2>&1 || stop "This needs curl, and this machine does not have it."
  mkdir -p "$DIR/data"
  cd "$DIR"
  get_node
  PATH="$DIR/node/bin:$PATH" npm_config_update_notifier=false
  export PATH npm_config_update_notifier
  get_app
  # a copy to start it with, for the day the website is not there
  if [ -f app/site/node.sh ]; then cp app/site/node.sh start.new && mv start.new start.sh; fi
  say "Starting. The game opens in your browser."
  say "Next time, run the same line again, or: sh \"$DIR/start.sh\""
  cd data
  exec node --disable-warning=ExperimentalWarning ../app/door.mjs --open </dev/null
}

# All of it is read before any of it runs, so a line cut short does nothing.
main "$@"
