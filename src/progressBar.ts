export type ProgressVariant = "smooth" | "jerky";

interface ProgressBarConfig {
  label: string;
  variant: ProgressVariant;
}

/**
 * Builds a single progress bar. All motion lives in CSS: the variant class
 * drives both the fill width and the percentage label off one animated
 * `--p` custom property, so this only constructs DOM.
 */
export function createProgressBar({ label, variant }: ProgressBarConfig): HTMLElement {
  const root = document.createElement("div");
  // Variant lives on the root so the animated `--p` inherits to both the
  // fill width and the percentage label below.
  root.className = `bar bar--${variant}`;

  const caption = document.createElement("div");
  caption.className = "bar__caption";

  const name = document.createElement("span");
  name.className = "bar__label";
  name.textContent = label;

  const percent = document.createElement("span");
  percent.className = "bar__percent";

  caption.append(name, percent);

  const track = document.createElement("div");
  track.className = "bar__track";

  const fill = document.createElement("div");
  fill.className = "bar__fill";
  track.append(fill);

  root.append(caption, track);
  return root;
}
