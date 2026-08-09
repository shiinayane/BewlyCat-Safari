let svgIconsPromise: Promise<string> | undefined

/** 雪碧图中硬编码了 chrome-extension://<id>/，替换为当前运行时的扩展基址（Safari 为 safari-web-extension://）。 */
function rewriteExtensionUrls(svgIcons: string): string {
  const api: any = (globalThis as any).browser ?? (globalThis as any).chrome
  const base: string | undefined = api?.runtime?.getURL?.('')
  return base ? svgIcons.replace(/chrome-extension:\/\/[a-z]{32}\//g, base) : svgIcons
}

/** 按需动态加载 156 kB 的频道/小组件 SVG 雪碧图，避免打入内容脚本与设置页首屏主包。 */
export function loadSvgIcons(): Promise<string> {
  svgIconsPromise ??= import('~/utils/svgIcons')
    .then((mod) => rewriteExtensionUrls(mod.SVG_ICONS))
    .catch((error) => {
      svgIconsPromise = undefined
      throw error
    })
  return svgIconsPromise
}
