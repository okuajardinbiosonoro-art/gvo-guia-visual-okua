import { resolve } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { InterstationQrReader } from "./InterstationQrReader";
import { validateInterstationQrPayload } from "./interstationQr";

async function cameraFrame(world: number, inverted: boolean) {
  const file = resolve(
    "docs/assets/qr/interstation",
    `gvo_qr_world${world - 1}_to_world${world}_v01.png`,
  );
  const image = sharp(file).resize(435, 435, { kernel: "nearest" });
  if (inverted) image.negate({ alpha: false });
  const { data, info } = await image
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return {
    width: info.width,
    height: info.height,
    getContext: () => ({ getImageData: () => ({ data }) }),
  } as unknown as HTMLCanvasElement;
}

describe("lector de carteles físicos", () => {
  it.each([
    [2, 3],
    [3, 2],
    [4, 4],
    [5, 5],
  ])(
    "conserva el QR canónico w%i y lee el destino del cartel invertido w%i",
    async (encoded, printed) => {
      const reader = new InterstationQrReader();
      const positive = await cameraFrame(encoded, false);
      const negative = await cameraFrame(encoded, true);
      const read = (canvas: HTMLCanvasElement) =>
        reader.stationPayload(reader.decodeFromCanvas(canvas).getText());
      expect(read(positive)).toBe(`/qr/w${encoded}`);
      expect(read(negative)).toBe(`/qr/w${printed}`);
    },
  );

  it("continúa tras un fotograma ilegible y mantiene el guard de la próxima sala", async () => {
    const reader = new InterstationQrReader();
    const salaIII = await cameraFrame(2, true);
    expect(() => reader.decodeFromCanvas(salaIII)).toThrow();
    const payload = reader.stationPayload(
      reader.decodeFromCanvas(salaIII).getText(),
    );
    expect(validateInterstationQrPayload(1, payload)).toBe("wrong");
    expect(validateInterstationQrPayload(2, payload)).toBe("valid");
  });
});
