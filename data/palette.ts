export const iconGrad = [
  "icon-grad-0",
  "icon-grad-1",
  "icon-grad-2",
  "icon-grad-3",
  "icon-grad-4",
  "icon-grad-5",
];

export function iconGradAt(index: number): string {
  return iconGrad[index % iconGrad.length];
}