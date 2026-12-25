#!/usr/bin/env bash
# Makes ganesh-letters.zip, ready for Appearance > Themes > Upload.
set -e
cd "$(dirname "$0")/theme"
rm -f ../ganesh-letters.zip
zip -rqX ../ganesh-letters.zip ganesh-letters -x '*.DS_Store' '*/.git/*'
echo "Built ganesh-letters.zip"
