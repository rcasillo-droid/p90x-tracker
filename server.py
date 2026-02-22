#!/usr/bin/env python3
"""
Simple HTTP server for P90X Tracker
Run this script and access the app from your phone's browser
"""

import http.server
import socketserver
import socket
import os

# Change to the script's directory
os.chdir(os.path.dirname(os.path.abspath(__file__)))

PORT = 8080

Handler = http.server.SimpleHTTPRequestHandler

# Get local IP address
def get_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    ip = get_ip()
    print("=" * 60)
    print("🏋️  P90X Tracker Server Running!")
    print("=" * 60)
    print(f"\n📱 Access from your phone at:")
    print(f"   http://{ip}:{PORT}")
    print(f"\n💻 Access from this computer at:")
    print(f"   http://localhost:{PORT}")
    print(f"\n⚠️  Make sure your phone is on the same WiFi network!")
    print(f"\n🛑 Press Ctrl+C to stop the server\n")
    print("=" * 60)
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n👋 Server stopped. Goodbye!")
