# Visual style guide (matches user's reference videos in `references/`)
Reference: 2D painted storybook cartoon (Hindi moral-story channels). Rules every render must follow:

- **2D flat-painted, not 3D.** Dark warm outline (4px), soft radial-gradient volume, rim highlight, blush cheeks, big glossy eyes with highlights. All characters/items share this style - never mix emoji with vector art.
- **Characters** stand upright, real-animal proportions, expressive faces (happy/open, sad+tear, worry, surprise, determined, sneeze), limbs rigged (arms swing/raise by action), blink every ~3s, mouth flaps while narrating.
- **Background** is layered for depth: sky gradient + glowing sun with slow rotating rays, drifting soft clouds (constant speed), far hills (atmospheric, desaturated), tree line (round + pine), mid ground, painted ground with grass patches, flowers, dirt path, river with moving highlights (bg `river`), swaying foreground grass blades in front of everything. Night: moon + twinkling stars.
- **Trees**: trunk with bark gradient + branches, multi-blob canopy with light/dark tone and leaf highlights, gentle sway.
- **Physics (always)**: gravity g=9.8 scaled to character size. Hops = parabola with take-off stretch + landing squash; falls accelerate and bounce (restitution 0.3-0.4) with impact thud sfx; shadows shrink/fade with height; helium balloons accelerate to terminal velocity with sway; tossed objects follow a parabola and spin; stacked characters wobble then collapse. No floating without cause.
- **Framing**: characters ~45-50% of frame height, feet on ground line with contact shadow, name labels below, captions bold white with dark stroke (Shorts: raised above the UI-safe zone).
- Scene bg values: `garden | park | forest | river | night`. Indoor bgs are not supported yet.
