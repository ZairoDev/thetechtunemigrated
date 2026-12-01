function b64ToUint8Array(b64: string): Uint8Array {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export async function loadRawScript(publicPath: string): Promise<void> {
  const key = publicPath.replace(/^\//, "");
  const existing = document.querySelector(`script[data-brk-src="${key}"]`);
  if (existing) return;

  const res = await fetch(`/api/raw?path=${encodeURIComponent(key)}`);
  if (!res.ok) throw new Error(`Failed to fetch ${key}`);
  const payload = (await res.json()) as { b64?: string; error?: string };
  if (!payload.b64) throw new Error(payload.error || `No data for ${key}`);

  const bytes = b64ToUint8Array(payload.b64);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "text/javascript" });
  const url = URL.createObjectURL(blob);

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.dataset.brkSrc = key;
    script.src = url;
    script.onload = () => {
      URL.revokeObjectURL(url);
      resolve();
    };
    script.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to execute ${key}`));
    };
    document.body.appendChild(script);
  });
}
