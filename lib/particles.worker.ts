import { particles, type Scene } from "./particles";
let renderer: ReturnType<typeof particles> | undefined;
self.onmessage = ({
  data,
}: MessageEvent<{ surface?: OffscreenCanvas; scene: Scene }>) => {
  if (data.surface) renderer = particles(data.surface, data.scene);
  else renderer?.update(data.scene);
};
