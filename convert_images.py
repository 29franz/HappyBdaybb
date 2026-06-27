import os
from PIL import Image
from pillow_heif import register_heif_opener

register_heif_opener()

for f in os.listdir('.'):
    if f.lower().endswith(('.heif', '.heic')):
        img = Image.open(f)
        img = img.convert('RGB')
        new_name = os.path.splitext(f)[0] + '.jpg'
        img.save(new_name, 'JPEG')
        print(f"Converted {f} to {new_name}")
