# Rachintosh

Open Rachintosh.blend in Blender to inspect the editable scene. The site uses the GLB mesh, a Cycles render for projected lighting, and a second render of the floor with shadows. The HTML screen stays interactive when WebGL is unavailable.

To regenerate the original assets from the procedural source, run these commands from the portfolio directory with Python 3.11 and uv. This overwrites the .blend file and the three web assets, so save manual edits separately first.

```sh
uv run --python 3.11 --with bpy==4.3.0 --with 'numpy<2' --with pillow python art/workstation.py
```

The camera projection is shared with src/app/model.js. If you move the screen, adjust the .crt geometry in src/app/globals.css and the rotation pivot in model.js. The renderer assumes the model uses Blender's Z-up coordinates.
