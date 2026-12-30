import { siteConfig } from '../../config/site'
import { floatingBadges } from '../../data/skills'

/** Positions (percent of container) for the floating badges around the portrait. */
const positions = [
  'left-[-2%] top-[14%]',
  'right-[-2%] top-[8%]',
  'left-[-6%] bottom-[22%]',
  'right-[-4%] bottom-[18%]',
  'left-[22%] bottom-[-4%]',
  'right-[20%] top-[-4%]',
]

export function ProfilePortrait() {
  return (
    <div className="relative aspect-square w-[min(78vw,430px)]">
      {/* ambient glow */}
      <div aria-hidden="true" className="absolute inset-[-8%] rounded-full bg-[radial-gradient(circle,rgba(5,200,245,0.28),transparent_68%)]" />

      {/* rotating dashed outer ring */}
      <div
        aria-hidden="true"
        className="absolute inset-[-5%] rounded-full border-2 border-dashed border-cyan/40 will-change-transform [animation:spin-slow_40s_linear_infinite]"
      />
      {/* pulsing ring */}
      <div
        aria-hidden="true"
        className="absolute inset-[-1%] rounded-full border border-electric/60 will-change-transform [animation:pulse-ring_4s_ease-in-out_infinite]"
      />

      {/* portrait */}
      <div className="absolute inset-[3%] overflow-hidden rounded-full border-4 border-cyan bg-gradient-to-b from-cyan to-electric shadow-[0_0_60px_rgba(5,200,245,0.55),inset_0_0_30px_rgba(5,200,245,0.4)]">
        <img
          src={siteConfig.images.profile}
          alt="Portrait of Yash Kumar"
          width={430}
          height={430}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>

      {/* floating badges */}
      {floatingBadges.map((b, i) => {
        const Icon = b.icon
        return (
          <div
            key={b.label}
            style={{ animation: `float-y ${4 + i * 0.6}s ease-in-out ${i * -0.7}s infinite` }}
            className={`glass absolute ${positions[i]} hidden items-center gap-2 rounded-2xl px-3 py-2 text-xs font-medium will-change-transform sm:flex`}
          >
            <Icon className="text-cyan" size={18} />
            <span>{b.label}</span>
          </div>
        )
      })}
    </div>
  )
}
