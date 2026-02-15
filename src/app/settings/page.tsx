"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Globe, MapPin, FolderOpen, SunMedium, CheckCircle2, XCircle } from "lucide-react"

type Language = "en" | "hi" | "es" | "fr" | "de"

type SettingsState = {
  fileAccessEnabled: boolean
  locationEnabled: boolean
  uiBrightness: number // 0.7 - 1.2
  language: Language
}

const DEFAULTS: SettingsState = {
  fileAccessEnabled: false,
  locationEnabled: false,
  uiBrightness: 1,
  language: "en",
}

const LS_KEY = "rfp_studio_settings_v1"

function loadSettings(): SettingsState {
  if (typeof window === "undefined") return DEFAULTS
  const raw = localStorage.getItem(LS_KEY)
  if (!raw) return DEFAULTS
  try {
    return { ...DEFAULTS, ...(JSON.parse(raw) as Partial<SettingsState>) }
  } catch {
    return DEFAULTS
  }
}

function saveSettings(s: SettingsState) {
  localStorage.setItem(LS_KEY, JSON.stringify(s))
}

function setCssBrightness(v: number) {
  document.documentElement.style.setProperty("--ui-brightness", String(v))
}

export default function SettingsPage() {
  const [s, setS] = useState<SettingsState>(DEFAULTS)
  const [locationStatus, setLocationStatus] = useState<"unknown" | "granted" | "denied">("unknown")
  const [fsStatus, setFsStatus] = useState<"unknown" | "supported" | "unsupported">("unknown")
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null)

  useEffect(() => {
    const loaded = loadSettings()
    setS(loaded)
    setCssBrightness(loaded.uiBrightness)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return
    setFsStatus("showOpenFilePicker" in window ? "supported" : "unsupported")
  }, [])

  function update(next: Partial<SettingsState>) {
    setS((prev) => {
      const merged = { ...prev, ...next }
      saveSettings(merged)
      setCssBrightness(merged.uiBrightness)
      return merged
    })
  }

  const languageLabel = useMemo(() => {
    const map: Record<Language, string> = {
      en: "English",
      hi: "Hindi",
      es: "Spanish",
      fr: "French",
      de: "German",
    }
    return map[s.language]
  }, [s.language])

  async function requestFileAccess() {
    // This does not grant background filesystem access.
    // It opens a picker and grants access to the chosen file(s).
    try {
      const anyWin = window as any
      if (!("showOpenFilePicker" in anyWin)) {
        toast.error("Not supported", { description: "Your browser doesn’t support file picker access." })
        return
      }

      const handles = await anyWin.showOpenFilePicker({
        multiple: false,
        types: [{ description: "PDF files", accept: { "application/pdf": [".pdf"] } }],
      })

      if (handles?.length) {
        update({ fileAccessEnabled: true })
        toast.success("File access enabled", { description: "You can now pick PDFs from your system." })
      }
    } catch (e) {
      toast.error("File access not granted", { description: "User cancelled or permission denied." })
    }
  }

  function disableFileAccess() {
    update({ fileAccessEnabled: false })
    toast.message("Disabled", { description: "File access toggle turned off." })
  }

  async function requestLocation() {
    try {
      if (!navigator.geolocation) {
        toast.error("Not supported", { description: "Geolocation is not available in this environment." })
        return
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocationStatus("granted")
          setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude })
          update({ locationEnabled: true })
          toast.success("Location enabled")
        },
        () => {
          setLocationStatus("denied")
          update({ locationEnabled: false })
          toast.error("Location denied", { description: "Permission was not granted." })
        },
        { enableHighAccuracy: false, timeout: 8000 }
      )
    } catch {
      toast.error("Location failed")
    }
  }

  function disableLocation() {
    update({ locationEnabled: false })
    setCoords(null)
    toast.message("Disabled", { description: "Location toggle turned off." })
  }

  return (
    <div className="space-y-6">
      <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10">
        <div className="text-sm text-zinc-400">Settings</div>
        <div className="mt-1 text-2xl font-semibold">Preferences & Permissions</div>
        <div className="mt-2 text-sm text-zinc-400 max-w-2xl">
          Control app permissions and UI preferences. These settings are saved locally in your browser.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* File Access */}
        <Card className="glass soft-shadow rounded-3xl border-white/10">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold flex items-center gap-2">
                  <FolderOpen className="h-4 w-4 text-blue-300" /> File access
                </div>
                <div className="text-xs text-zinc-400 mt-1">
                  Allows picking PDFs from your system (browser-supported only).
                </div>
              </div>
              <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20">
                {fsStatus === "supported" ? "Supported" : fsStatus === "unsupported" ? "Limited" : "Checking"}
              </Badge>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/3 p-4">
              <div className="text-sm">Enable file picker</div>
              <div className="flex items-center gap-2">
                {s.fileAccessEnabled ? (
                  <CheckCircle2 className="h-4 w-4 text-blue-300" />
                ) : (
                  <XCircle className="h-4 w-4 text-zinc-500" />
                )}
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button
                className="rounded-2xl bg-blue-600/90 hover:bg-blue-600 flex-1"
                onClick={requestFileAccess}
                disabled={fsStatus === "unsupported"}
              >
                Enable
              </Button>
              <Button variant="secondary" className="rounded-2xl glass border-white/10" onClick={disableFileAccess}>
                Disable
              </Button>
            </div>

            <div className="mt-3 text-xs text-zinc-500">
              Note: browsers don’t allow full disk access. You can only access files you pick.
            </div>
          </CardContent>
        </Card>

        {/* Location */}
        <Card className="glass soft-shadow rounded-3xl border-white/10">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-300" /> Location
                </div>
                <div className="text-xs text-zinc-400 mt-1">
                  Used for geo-specific pricing assumptions and region compliance.
                </div>
              </div>
              <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20">
                {locationStatus === "granted" ? "Granted" : locationStatus === "denied" ? "Denied" : "Not set"}
              </Badge>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/3 p-4">
              <div className="text-sm">Location status</div>
              <div className="mt-2 text-xs text-zinc-400">
                {coords ? `Lat ${coords.lat.toFixed(4)}, Lon ${coords.lon.toFixed(4)}` : "No location stored."}
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button className="rounded-2xl bg-blue-600/90 hover:bg-blue-600 flex-1" onClick={requestLocation}>
                Request
              </Button>
              <Button variant="secondary" className="rounded-2xl glass border-white/10" onClick={disableLocation}>
                Disable
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* UI Brightness + Language */}
        <div className="space-y-4">
          <Card className="glass soft-shadow rounded-3xl border-white/10">
            <CardContent className="p-5">
              <div className="font-semibold flex items-center gap-2">
                <SunMedium className="h-4 w-4 text-blue-300" /> UI Brightness
              </div>
              <div className="text-xs text-zinc-400 mt-1">
                Adjusts app visuals. Does not change device brightness.
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/3 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm">Brightness</div>
                  <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20">
                    {Math.round(s.uiBrightness * 100)}%
                  </Badge>
                </div>

                <input
                  className="mt-3 w-full accent-blue-500"
                  type="range"
                  min={0.7}
                  max={1.2}
                  step={0.01}
                  value={s.uiBrightness}
                  onChange={(e) => update({ uiBrightness: Number(e.target.value) })}
                />
              </div>

              <div className="mt-3 flex gap-2">
                <Button
                  variant="secondary"
                  className="rounded-2xl glass border-white/10 flex-1"
                  onClick={() => update({ uiBrightness: 0.85 })}
                >
                  Dim
                </Button>
                <Button
                  variant="secondary"
                  className="rounded-2xl glass border-white/10 flex-1"
                  onClick={() => update({ uiBrightness: 1 })}
                >
                  Default
                </Button>
                <Button
                  variant="secondary"
                  className="rounded-2xl glass border-white/10 flex-1"
                  onClick={() => update({ uiBrightness: 1.12 })}
                >
                  Boost
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass soft-shadow rounded-3xl border-white/10">
            <CardContent className="p-5">
              <div className="font-semibold flex items-center gap-2">
                <Globe className="h-4 w-4 text-blue-300" /> Language
              </div>
              <div className="text-xs text-zinc-400 mt-1">
                Sets UI language preference. (Full translations later.)
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/3 p-4">
                <div className="text-xs text-zinc-400">Selected</div>
                <div className="mt-1 text-sm">{languageLabel}</div>
              </div>

              <div className="mt-4 flex gap-2">
                <select
                  className="glass border border-white/10 rounded-2xl px-3 py-2 text-sm bg-transparent text-zinc-100 flex-1"
                  value={s.language}
                  onChange={(e) => {
                    update({ language: e.target.value as Language })
                    toast.success("Language updated", { description: "We’ll wire real translations later." })
                  }}
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>

                <Button
                  variant="secondary"
                  className="rounded-2xl glass border-white/10"
                  onClick={() => {
                    // Example “apply” hook for later i18n
                    toast.message("Applied", { description: "Language preference saved." })
                  }}
                >
                  Apply
                </Button>
              </div>

              <div className="mt-3 text-xs text-zinc-500">
                Later we’ll connect this to Next.js i18n routing and translation files.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
