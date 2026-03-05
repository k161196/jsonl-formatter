function normalize(value?: string | null): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function getAdSenseClient(value?: string | null): string | null {
  return normalize(value);
}

export function getAdSlotId(value?: string | null): string | null {
  return normalize(value);
}

export function isAdSenseEnabled(value?: string | null): boolean {
  return getAdSenseClient(value) !== null;
}
