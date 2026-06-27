import http.server
import socketserver
import socket
import qrcode
import os
import webbrowser

PORT = 8000

def get_local_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # doesn't even have to be reachable
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

ip = get_local_ip()
url = f"http://{ip}:{PORT}/"

print(f"Server is running!")
print(f"You can access it locally at: http://localhost:{PORT}")
print(f"Your girlfriend can access it on her phone via: {url}")
print(f"Make sure you are both connected to the same WiFi network.")

# Generate QR code
qr = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_L, # type: ignore
    box_size=10,
    border=4,
)
qr.add_data(url)
qr.make(fit=True)

img = qr.make_image(fill_color="black", back_color="white")
img.save("scan_me.png") # type: ignore
print("QR code saved as 'scan_me.png'. Opening it now...")

# Open the image automatically
os.startfile("scan_me.png")

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print("Serving HTTP on port", PORT)
    httpd.serve_forever()
