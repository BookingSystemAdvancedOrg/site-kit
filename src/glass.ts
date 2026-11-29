// Glasmotorn för sajten. Fristående site-kit pekar på den vendrade källan med relativ
// sökväg: tsc skriver inte om path-alias i .d.ts, och @booqy/brand publiceras inte.
export { installLiquidGlass } from './vendor/brand/effects/liquidGlass'
export type { GlassRegistryEntry, GlassVariant, LiquidGlass, LiquidGlassOptions } from './vendor/brand/effects/liquidGlass'
