"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { getGlobalSettings, updateGlobalSettings } from "@/lib/firebase-helpers"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  
  // সেটিংস স্টেট
  const [settings, setSettings] = useState({
    siteName: "LocalDeals",
    contactEmail: "contact@localdeals.bd",
    contactPhone: "+880 1XXX-XXXXXX",
    hotDealsEnabled: true,
    storeLocatorEnabled: true,
    onlineOrderingEnabled: true,
  })

  // ডাটাবেস থেকে সেটিংস লোড করা
  useEffect(() => {
    async function loadSettings() {
      const data = await getGlobalSettings()
      if (data) {
        setSettings(prev => ({ ...prev, ...data }))
      }
      setLoading(false)
    }
    loadSettings()
  }, [])

  // সেটিংস সেভ করার ফাংশন
  const handleSave = async () => {
    setSaving(true)
    try {
      await updateGlobalSettings(settings)
      toast({
        title: "Settings Updated",
        description: "Your platform configuration has been saved successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update settings. Please try again.",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-8 text-center">Loading settings...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground lg:text-3xl">Settings</h1>
        <p className="text-muted-foreground">Configure your LocalDeals platform settings</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
            <CardDescription>Basic configuration for your platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="siteName">Site Name</Label>
              <Input 
                id="siteName" 
                value={settings.siteName} 
                onChange={(e) => setSettings({...settings, siteName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input 
                id="contactEmail" 
                type="email" 
                value={settings.contactEmail}
                onChange={(e) => setSettings({...settings, contactEmail: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input 
                id="contactPhone" 
                value={settings.contactPhone}
                onChange={(e) => setSettings({...settings, contactPhone: e.target.value})}
              />
            </div>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </CardContent>
        </Card>

        {/* Feature Toggles */}
        <Card>
          <CardHeader>
            <CardTitle>Feature Toggles</CardTitle>
            <CardDescription>Enable or disable platform features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label className="text-base font-medium">Hot Deals Section</Label>
                <p className="text-sm text-muted-foreground">Show featured deals on homepage</p>
              </div>
              <Switch 
                checked={settings.hotDealsEnabled} 
                onCheckedChange={(val) => setSettings({...settings, hotDealsEnabled: val})}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label className="text-base font-medium">Store Locator</Label>
                <p className="text-sm text-muted-foreground">Enable GPS-based store finder</p>
              </div>
              <Switch 
                checked={settings.storeLocatorEnabled}
                onCheckedChange={(val) => setSettings({...settings, storeLocatorEnabled: val})}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label className="text-base font-medium">Online Ordering</Label>
                <p className="text-sm text-muted-foreground">Allow users to order products online</p>
              </div>
              <Switch 
                checked={settings.onlineOrderingEnabled}
                onCheckedChange={(val) => setSettings({...settings, onlineOrderingEnabled: val})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Database Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Database Connection</CardTitle>
            <CardDescription>Firebase status and configuration</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-dashed border-primary bg-primary/5 p-6 text-center">
              <p className="text-sm font-medium text-primary italic">
                Firebase is connected and syncing real-time settings.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}