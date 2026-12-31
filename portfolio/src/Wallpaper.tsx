import { PixelText, Sparkle } from './pixel.tsx'

export const Wallpaper = () => (
  <div className="wallpaper" aria-hidden="true">
    <div className="wallpaper-name">
      <PixelText text="UNA" />
    </div>
    <div className="wallpaper-star">
      <Sparkle />
    </div>
  </div>
)
