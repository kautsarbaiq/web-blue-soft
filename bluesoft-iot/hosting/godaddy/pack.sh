#!/bin/sh
# Builds the site and packs it for GoDaddy Node.js Hosting: release/bluesoft-iot-godaddy.zip
set -e
cd "$(dirname "$0")/../.."
npm run typecheck
npm run build
rm -rf release
mkdir -p release/app
cp -R dist hosting/godaddy/server.js hosting/godaddy/package.json release/app/
(cd release/app && zip -qr ../bluesoft-iot-godaddy.zip . -x '*.DS_Store')
echo "Ready: release/bluesoft-iot-godaddy.zip"
