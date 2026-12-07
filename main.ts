import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = `1 TPL [STYLE][CHAR][ACT][CAM] STYLE=Pixar-style 3D, soft warm light, 9:16, 24fps NEG blur,flicker. 2 FLOW 1FLUX sheet 2stills 3Kling img2vid5s 4Topaz x2 5ElevenLabs voice/SFX/music 6CapCut export. 3 CHAR LOCK sheet F/S/B+3expr fur#E8872A eyes#2E9E4F scarf#2563EB seed7 ref.85 den.35 verbatim; drift>ref.95 den.25 seed+1. 4 SET 1080x1920 CFG7 st26 den.33 mot.38 shutter180 5s upx2. 5 SOUND LOCK Milo1 stab.65 sim.85 S1 rain/steps S2 click/sparkles S3 umbrella 92BPM C C-Am-F-G sparse>lift>warm -14LUFS rain-22 SFX-18dB; shift>reuseID,duck-6dB. 6 QUALITY LOCK STYLE x1 interp x3; flicker>mot.25+interp x3; QA sim<.92 seed+1 eyes/scarf/lantern f1+last golden seedlog 3s-silent. 7 MILO small orange tabby cat,big green eyes,blue knit scarf,paper lantern,rain. S1 alone gentle rain unlit dim push-in 0% dry>damp; S2 warm gold sparkles awe orbit 0>100% unlit>lit; S3 shares light 3 friends big umbrella warm pull-back solo>group. 8 CARRY last=next 1st blend6f; scarf,wet fur,lantern hold; locks same.`;

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry);
