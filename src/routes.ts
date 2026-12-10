export const docPaths = [
  "/mission",
  "/platform",
  "/ambient",
  "/compare",
  "/pricing",
  "/faq",
  "/privacy",
  "/terms",
  "/compliance",
] as const

export type DocPath = (typeof docPaths)[number]

export function isDocPath(path: string): path is DocPath {
  return (docPaths as readonly string[]).includes(path)
}
