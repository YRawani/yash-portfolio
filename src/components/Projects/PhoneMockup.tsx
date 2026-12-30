import {
  Activity,
  Bluetooth,
  Bot,
  CalendarClock,
  HeartPulse,
  MapPin,
  Package,
  PawPrint,
  Shirt,
  ShoppingBag,
  Truck,
  Video,
  Watch,
} from 'lucide-react'
import type { MockupVariant } from '../../types'

/** Abstract, representative device mockups – not real app screenshots. */
export function PhoneMockup({ variant }: { variant: MockupVariant }) {
  if (variant === 'web') return <BrowserMockup />
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[250px] w-[128px] rounded-[26px] border-[5px] border-midnight bg-deep shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7),0_0_0_1px_rgba(5,200,245,0.35)]"
    >
      <div className="absolute left-1/2 top-1.5 h-1.5 w-10 -translate-x-1/2 rounded-full bg-midnight" />
      <div className="absolute inset-0 overflow-hidden rounded-[20px] px-2.5 pb-3 pt-6">
        {variant === 'enterprise' && <Enterprise />}
        {variant === 'logistics' && <Logistics />}
        {variant === 'ecommerce' && <Ecommerce />}
        {variant === 'healthcare' && <Healthcare />}
        {variant === 'wearable' && <Wearable />}
        {variant === 'foodtruck' && <FoodTruck />}
        {variant === 'laundry' && <Laundry />}
      </div>
    </div>
  )
}

const Bar = ({ w = 'w-full', c = 'bg-white/15' }: { w?: string; c?: string }) => (
  <div className={`h-1.5 rounded-full ${w} ${c}`} />
)

function Enterprise() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between">
        <Bar w="w-10" c="bg-cyan" />
        <Bluetooth size={11} className="text-cyan" />
      </div>
      <div className="flex items-center gap-1.5 self-start rounded-lg rounded-bl-none bg-highlight px-2 py-1.5">
        <Bot size={11} className="text-cyan" />
        <Bar w="w-12" />
      </div>
      <div className="space-y-1 self-end rounded-lg rounded-br-none bg-electric/70 px-2 py-1.5">
        <Bar w="w-14" c="bg-white/70" />
        <Bar w="w-8" c="bg-white/50" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="h-12 rounded-lg bg-card" />
        <div className="h-12 rounded-lg bg-card" />
      </div>
      <div className="mt-auto h-6 rounded-full bg-midnight/80 ring-1 ring-cyan/40" />
    </div>
  )
}

function Logistics() {
  return (
    <div className="flex h-full flex-col gap-2">
      <Bar w="w-12" c="bg-cyan" />
      <div className="relative h-20 rounded-lg bg-card">
        <MapPin size={14} className="absolute left-5 top-4 text-cyan" />
        <Truck size={14} className="absolute bottom-3 right-4 text-electric" />
        <div className="absolute left-7 top-7 h-px w-12 rotate-[25deg] bg-cyan/60" />
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-1.5 rounded-lg bg-highlight/70 p-1.5">
          <Package size={11} className="text-cyan" />
          <div className="flex-1 space-y-1">
            <Bar w="w-12" />
            <Bar w="w-7" c="bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  )
}

function Ecommerce() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between">
        <PawPrint size={12} className="text-cyan" />
        <ShoppingBag size={12} className="text-white/70" />
      </div>
      <div className="h-16 rounded-lg bg-gradient-to-br from-cyan/50 to-electric/60" />
      <div className="grid grid-cols-2 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-1 rounded-lg bg-card p-1.5">
            <div className="h-8 rounded bg-highlight" />
            <Bar w="w-8" />
          </div>
        ))}
      </div>
      <div className="mt-auto h-6 rounded-full bg-cyan/80" />
    </div>
  )
}

function Healthcare() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center gap-1.5">
        <HeartPulse size={13} className="text-cyan" />
        <Bar w="w-12" c="bg-cyan" />
      </div>
      <div className="relative h-14 rounded-lg bg-card">
        <MapPin size={13} className="absolute right-5 top-3 text-electric" />
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="flex items-center gap-1.5 rounded-lg bg-highlight/70 p-1.5">
          <div className="h-6 w-6 rounded-full bg-cyan/40" />
          <div className="flex-1 space-y-1">
            <Bar w="w-12" />
            <Bar w="w-8" c="bg-white/10" />
          </div>
        </div>
      ))}
      <div className="mt-auto flex h-7 items-center justify-center gap-1 rounded-full bg-electric/80">
        <Video size={11} />
      </div>
    </div>
  )
}

function Wearable() {
  const bars = ['h-5', 'h-8', 'h-4', 'h-10', 'h-7', 'h-12', 'h-6']
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between">
        <Bar w="w-10" c="bg-cyan" />
        <Watch size={12} className="text-cyan" />
      </div>
      <div className="flex items-center gap-1.5 rounded-lg bg-highlight/70 p-1.5">
        <Bluetooth size={11} className="text-electric" />
        <Bar w="w-12" />
      </div>
      <div className="flex h-16 items-end justify-between gap-1 rounded-lg bg-card p-2">
        {bars.map((h, i) => (
          <div key={i} className={`w-2 rounded-sm bg-gradient-to-t from-electric to-cyan ${h}`} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1">
        {['D', 'W', 'M'].map((t, i) => (
          <div
            key={t}
            className={`rounded-md py-1 text-center text-[8px] font-bold ${i === 0 ? 'bg-cyan text-midnight' : 'bg-card text-white/70'}`}
          >
            {t}
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-1.5 rounded-lg bg-card p-1.5">
        <Activity size={11} className="text-cyan" />
        <Bar w="w-14" />
      </div>
    </div>
  )
}

function FoodTruck() {
  return (
    <div className="flex h-full flex-col gap-2">
      <Bar w="w-14" c="bg-cyan" />
      <div className="relative h-20 rounded-lg bg-card">
        <MapPin size={14} className="absolute left-4 top-3 text-cyan" />
        <MapPin size={14} className="absolute bottom-3 right-5 text-electric" />
        <Truck size={14} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/80" />
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="flex items-center gap-1.5 rounded-lg bg-highlight/70 p-1.5">
          <CalendarClock size={11} className="text-cyan" />
          <div className="flex-1 space-y-1">
            <Bar w="w-12" />
            <Bar w="w-8" c="bg-white/10" />
          </div>
        </div>
      ))}
      <div className="mt-auto h-6 rounded-full bg-cyan/80" />
    </div>
  )
}

function Laundry() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between">
        <Shirt size={12} className="text-cyan" />
        <Bar w="w-8" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`flex h-12 items-center justify-center rounded-lg ${i === 1 ? 'bg-cyan/30 ring-1 ring-cyan' : 'bg-card'}`}>
            <Shirt size={13} className="text-white/70" />
          </div>
        ))}
      </div>
      <div className="space-y-1 rounded-lg bg-highlight/70 p-2">
        <Bar w="w-14" />
        <Bar w="w-9" c="bg-white/10" />
      </div>
      <div className="mt-auto h-6 rounded-full bg-electric/80" />
    </div>
  )
}

function BrowserMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[170px] w-[190px] max-w-full overflow-hidden rounded-xl border border-cyan/35 bg-deep shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)]"
    >
      <div className="flex items-center gap-1 border-b border-white/10 bg-midnight px-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
        <span className="h-1.5 w-1.5 rounded-full bg-electric" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <div className="ml-2 h-2 flex-1 rounded-full bg-white/10" />
      </div>
      <div className="grid grid-cols-[1.4fr_1fr] gap-2 p-2.5">
        <div className="relative h-24 rounded-lg bg-card">
          <MapPin size={13} className="absolute left-5 top-4 text-cyan" />
          <Truck size={13} className="absolute bottom-4 right-5 text-electric" />
          <div className="absolute left-8 top-8 h-px w-14 rotate-[20deg] bg-cyan/60" />
        </div>
        <div className="space-y-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-1 rounded-md bg-highlight/70 p-1.5">
              <Bar w="w-9" />
              <Bar w="w-6" c="bg-white/10" />
            </div>
          ))}
        </div>
      </div>
      <div className="mx-2.5 h-5 rounded-full bg-cyan/80" />
    </div>
  )
}
