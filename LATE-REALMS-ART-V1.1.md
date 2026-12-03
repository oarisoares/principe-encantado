# Art pass: Celestial and Shadow

Scope: approved game mechanics, stage routes, HUD, progression, save and cast timings remain unchanged. This branch is opt-in only; do not publish it or turn on an art family until reviewed. Existing dedicated procedural renderers stay intact as fallback.

## P0: Eight enemies, then terrain

| Realm | Actor | Visual design to preserve | Runtime path |
| --- | --- | --- | --- |
| Celestial (4-1/2/3) | Sentinel | Ash-blue owl, restrained silver armor, working feet and wings | `enemies/celestial/guarda/atlas.webp` |
| Celestial | Archer | Ash-blue owl, compact gold bow, visible string, aimed and released poses | `enemies/celestial/arqueiro/atlas.webp` |
| Celestial | Mage | Ash-blue owl, gray/lavender robe, crystal staff held in grip | `enemies/celestial/mago/atlas.webp` |
| Celestial | Guardian | Regal enemy owl, distinct crown, staff and wings, not a playable outfit | `bosses/guardiao-celestial/atlas.webp` |
| Shadow (5-1/2/3) | Sentinel | Shadow guard with readable legs and armored silhouette | `enemies/shadow/guarda/atlas.webp` |
| Shadow | Archer | Cloaked figure with a distinct full bow silhouette | `enemies/shadow/arqueiro/atlas.webp` |
| Shadow | Mage | Cloaked caster with readable staff, visible hands for telegraph | `enemies/shadow/mago/atlas.webp` |
| Shadow | Abyss Guardian | Ordered center silhouette and crown, distinguishable staff/armor | `bosses/guardiao-abismo/atlas.webp` |

Paths relative to `assets/v1.1`. All four variants in each realm currently route to its dedicated canvas fallback: `celestial-enemies-v085.js` or `shadow-art-v090.js`. Do not recolor or reuse a playable atlas for an opponent.

**Atlas contract:** lossless RGBA WebP 512×256; 4×2 cells, 128×128, anchor [64,116] on the same foot line. Right-facing master (left flip in runtime). Visible image should keep the body's silhouette crisp and draw limbs that take weight: no 1px floating baseline, opaque background, armor-shaped shadows, attached drifting patches or detached particle geometry. Translate / mirror in runtime. Spells, arrows, stun, shadows, name and HP remain separate game effects.

| Cells | Sentinel | Archer | Mage / Guardian |
| --- | --- | --- | --- |
| 0,1 | idle A/B | idle A/B | idle A/B |
| 2,3 | walk A/B | walk A/B | walk A/B |
| 4,5 | walk C/D | aim/release | anticipate/cast |
| 6,7 | hit/defeat | hit/defeat | hit/defeat |

- Confirm the pose sheet at 60u common / 80u guardian. See both directions, silhouette under dark and bright backgrounds, real move/aim/cast/hit/fall and guardian only on its designated stage.
- The opt-in is per actor in `enemy-atlas-rollout-v110.js`. The same flag selects renderer and export. An unset actor remains on its dedicated canvas renderer. The review branch now has all eight actors selected at +18% visible scale only. A few wide casts have declared per-frame horizontal pivots; this locks the body center while fitting the entire held weapon in its cell. Verify body/platform registration, both facings and all poses. If a selected atlas fails to load, the runtime still uses the dedicated renderer. Do not publish the review branch as an approved set.

## P1: Environment and readable gameplay

| Tower | Already shipped | Proposed art distinction; keep colliders/layout |
| --- | --- | --- |
| 4-1 Torre dos Ventos | Unique far/middle/foreground and cover | Air bridges and wisps; avoid foreground blocking the owl |
| 4-2 Torre das Estrelas | Same three-plane contract, unique bytes | Constellations/observatory identity and readable ledges |
| 4-3 Palácio Celestial | Same contract, unique bytes | Ascending palace massing and distinct guardian backdrop |
| 5-1 Torre dos Espelhos | Unique three-plane art and cover | Reflections displaced from the jump lane |
| 5-2 Torre das Maldições | Same contract, unique bytes | Restrained sigils/branch silhouette; not just another purple grade |
| 5-3 Castelo das Sombras | Same contract, unique bytes | Strongest silhouette and visual separation for the finale |

All six have distinct files but current compositions repeat framing motifs. Each realm shares one platform atlas. Keep registration and stage routes; improve contrasts and art, not rescue jump geometry. Do not use disproportionate horizontal stretches or reintroduce 1px collision edges. Check at 390×844, landscape desktop, top/middle/base and fast ascent. The playable Coruja and Bruxa already use 16-pose release sheets for Real, Aventureiro, Dourado and Lunar.

- Review build: six distinct approved-for-review concepts replace the repeating gameplay frames. Each poster is normalized with uniform cover to 768 × 1364. The middle planes keep only the smaller original particles; the decorative foreground is transparent rather than obscuring the climb. Existing platform atlas, level covers, dimensions and parallax rates are unchanged.
- Test: `tools/test-late-realm-planes-v110.cjs` opens all six stages through the Royal Hall in Edge and iPhone-profile WebKit, covers base/middle/top, and compares deterministic geometry hashes against the previous assets. The stage catalogue was separately smoke-tested through all 15 selection routes and real jumps. No deployment is made from this branch.

## P2: Films, covers, rooms, and mix

- Chapter IV: `celestial` (2 scenes) + `bridge9`, `bridge10` (1 each); use the approved words while refreshing flight, staging and the guard confrontation.
- Review build: IV's four separate plates are `celestial:owlcurse`, `celestial:owlflight`, `bridge9:owlflight` and `bridge10:owlguardian`. Each displays as 4:3 (logical 480×360, stored 960×720) under the original animated actors, captions and timing. Painted platforms replace the old scenery layer; no duplication with the old vector islands. A plate unavailable on the first frame keeps the old scenery through that shot, preventing a mid-take flash.
- Chapter V: `shadow`, `bridge12`, `bridge13`, `shadowEnd` (1 short scene each). The reveal after the finale is a text card, not a validated animated cutscene. Do not invent new dialogue, actors or sequel canon.
- Review build: V also has four separate 4:3 backgrounds (`shadow:witch`, `bridge12:witch`, `bridge13:witch`, `shadowEnd:promise`). Its three chapter-to-tower films and the final film in the Royal Cinema retain the exact actors, subtitles, pacing and caption-only behavior.
- Existing narrated master only covers through `forestEnd`; IV/V are captions-only. Keep narration from leaking from another chapter, protect timings, and only produce/reassign approved voice. Preserve existing music; later art pass can propose separate ambience/score with independently approved audio.
- Nine current interiors already have painted layered art; do not redo them just to fix enemy sprites. Audit the old procedural chapter covers against the newer six stage covers and align menus after concept approval.
