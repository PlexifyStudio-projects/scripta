/** Une clases CSS e ignora los valores vacíos. */
export function classNames(...values: (string | false | null | undefined)[]): string {
  return values.filter(Boolean).join(' ');
}
