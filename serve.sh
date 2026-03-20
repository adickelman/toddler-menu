#!/bin/bash
cd "$(dirname "$0")"
python3 -c "
import http.server, os
os.chdir('$(pwd)/toddler-menu' if not os.path.exists('index.html') else '.')
http.server.test(HandlerClass=http.server.SimpleHTTPRequestHandler, port=8090)
"
