# VBL LAB-01 · Interactive ACL experiment

[**Run the interactive lab**](https://0x3m7m.github.io/3D-Anatomy-Studio/) · [Archived RC1 static viewer](https://0x3m7m.github.io/3D-Anatomy-Studio/rc1/)

**Faculty review build 1.0.0-dev.2** · Open Knee(s) oks003 · Left knee · Anatomy package 1.0.0

Use a WebGL 2 browser. A desktop screen and mouse are recommended for the side-by-side review. The lab runs in the browser without an installation or external runtime dependencies.

> Isolated-ACL tensile experiment — displacements are not clinical Lachman values.

## Suggested review

1. In Literature mode, inspect the attachment markers, switch views and open Layers at rest. Move to 8 mm and return to zero.
2. Reset. Move to 17.6 mm and unload to 8 mm. Check the damaged unloading label, remaining fibres and the three chart tabs.
3. Select the ACL close-up and advance past 19.75 mm with the default parameters. Watch the separation at 0.25×, replay the recoil and inspect both tear faces.
4. Return to zero and verify that damage persists. Reset restores a fresh specimen. Check Help and About for model limits and attribution.

The surface relief, wrapping and recoil illustrate teaching assumptions. Bone clearance changes the rendered tip endpoints relative to the straight analytical reference. Review of the moving build and strict frame timing remain open. The simulation is for education only.

## Deployment

GitHub Pages serves the repository root. The entry page loads the original preview module and runtime from [lab01/1.0.0-dev.2](lab01/1.0.0-dev.2). All paths are relative to the project site. The [runtime checksums](lab01/1.0.0-dev.2/SHA256SUMS) cover the deployed subset of the verified SDK. The original transport archive has SHA-256 `7a35b7682efffe19aca14acfc9491b2bc2063ec3db708b602be5302b4f32258a`.

For a local preview run `python -m http.server 8080 --bind 127.0.0.1` from this directory and open [the loopback site](http://127.0.0.1:8080/). The site does not collect or submit faculty decisions.

[Specimen attribution](lab01/1.0.0-dev.2/resources/knee_package_oks003/ATTRIBUTION.md) · [Runtime scope](lab01/1.0.0-dev.2/resources/knee_package_oks003/RUNTIME_SCOPE.md) · [Three.js](lab01/1.0.0-dev.2/licenses/three.txt) · [Matplotlib](lab01/1.0.0-dev.2/licenses/matplotlib.txt)
