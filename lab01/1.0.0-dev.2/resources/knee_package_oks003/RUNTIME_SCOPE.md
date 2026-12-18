# Runtime scope of the Open Knee(s) specimen

The specimen is the unmirrored **left knee oks003**, frozen Phase 2 version **1.0.0**. The owner-authorized Phase 2 record applies to that static package. Dynamic presentation requires separate review.

[ATTRIBUTION.md](ATTRIBUTION.md), the licence and acknowledgements, the full [source manifest](manifest.json), [landmarks](landmarks.json), [metadata](meta.json) and all 18 selected GLBs are unedited copies. Recompute their digests against the inventory in the original manifest. The local source snapshot digest is `67450092b20876dd600c63e512dccb8e6861a51fd654724d422e1bf78530a257`. The release manifest digest is `2a338617af8b3ec9a84ec79d9ea9fc0da7a410d4952ca17fa2e0868e05e7b0c7`.

## Files used by the lab

- Five quality surfaces provide the fixed femur, moving tibia, intact ACL and the pre-cut femoral and tibial ACL stumps.
- Thirteen optional context surfaces provide the other ligaments, menisci, cartilage, adjacent bones and extensor structures. Only the ACL carries load. Optional anatomy appears at zero displacement and is restored from the selection.
- The independent SDK integration manifest defines the rendering resources, material reference defaults and relative paths. The assets use glTF metres. The SDK converts positions and node translations once to mm. Positions in the landmark file are already in mm.
- No source coordinate, acquired insertion offset, rest area, stump, UV map, material or triangle has been re-exported. The active renderer transports the visible tissue, colours stress, generates a shared relief on the two tear faces and moves the displayed cut references to maintain clearance. These presentation steps never modify the source bytes. The force law always uses the straight attachment separation.

## What belongs to the source archive

The frozen manifest is also an inventory of reference artefacts. Alternate tiers, STL files, static showcase assemblies, historical review packets, source-only validation records and processing logs are not runtime dependencies. The change-log link in the unchanged attribution refers to `assets/knee_package_oks003/qa/DATA_PROVENANCE_AND_CHANGELOG.md` in the full project. See [the SDK changelog](../../CHANGELOG.md) for this build and the external QA report for the dynamic changes. Use the full source checkout for the original Phase 2 release verifier and the ZIP's own `SHA256SUMS` for this runtime subset.
