# Human Knee Joint · High-Resolution 3D Anatomy Studio

An interactive, photorealistic WebGL2 PBR 3D anatomical viewer of a human left knee joint featuring **16 high-resolution anatomical structures** (**188,552 triangles**, millimeter scale) in a bright clinical studio environment.

**Live Interactive Demo (GitHub Pages):** https://0x3m7m.github.io/3D-Anatomy-Studio/

## Highlights
- **High-Resolution 3D Anatomy (16 Structures, 188,552 Triangles):**
  - **Bones (4):** Femur, Tibia, Patella, Fibula
  - **Articular Cartilage (4):** Femoral, Medial Tibial, Lateral Tibial, Patellar
  - **Menisci (2):** Medial & Lateral Meniscus
  - **Ligaments (4):** ACL, PCL, MCL, LCL
  - **Tendons (2):** Patellar Ligament, Quadriceps Tendon
- **Studio-Grade WebGL2 Rendering (Zero External Dependencies):**
  - Physically Based Rendering (Cook-Torrance GGX + multi-softbox Studio IBL + ACES Filmic tone mapping)
  - Precomputed scene-wide Ambient Occlusion & surface curvature shading
  - Real-time 2048×2048 PCF soft shadow mapping onto a grounded studio floor plinth
  - Procedural anatomical micro-detail (cortical bone grain, glossy hyaline clearcoat, fibrous collagen striation)
- **Interactive Clinical Controls:**
  - Click/hover pixel-perfect 3D structure picking with **Isolate**, **Ghost Others**, and **Hide**
  - Dissection presets (**Full Joint**, **Open Capsule**, **Deep X-Ray**, **Osteology**)
  - **Natural Clinical** & **Color Atlas** material palettes + 4 studio lighting environments (**Pearl**, **Lab**, **Warm**, **Dark**)
  - Smooth **Exploded Anatomy** slider, **Sagittal / Coronal / Axial** 3D section slicer, **Mesh Wireframe** overlay, rotatable key light, PNG capture, and clean fullscreen mode (`H`)

## Anatomical Geometry Attribution
Derived from the **Open Knee(s)** specimen `oks003` dataset:
- Models DOI: [10.18735/b0zv-n395](https://doi.org/10.18735/b0zv-n395)
- Reference Publication DOI: [10.1007/s10439-022-03074-0](https://doi.org/10.1007/s10439-022-03074-0)
