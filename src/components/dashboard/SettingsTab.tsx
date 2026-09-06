import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Bell,
  Shield,
  CreditCard,
  Globe,
  Trash2,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SettingsTab() {
  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl lg:text-3xl font-bold mb-1">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences</p>
      </div>

      {/* Profile Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden"
      >
        <div className="p-6 border-b border-border flex items-center gap-3">
          <User className="w-5 h-5 text-primary" />
          <h2 className="font-display text-lg font-semibold">Profile Information</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-2xl">
              P
            </div>
            <div>
              <Button variant="outline" size="sm">Change Photo</Button>
              <p className="text-xs text-muted-foreground mt-2">JPG, PNG. Max 2MB</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="Praveen" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="Kumar" className="mt-2" />
            </div>
          </div>
          <div>
            <Label htmlFor="bio">Bio</Label>
            <textarea
              id="bio"
              className="mt-2 w-full min-h-[100px] px-3 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Tell clients about yourself..."
              defaultValue="Full-stack developer with 3+ years of experience in React and Node.js. Passionate about building scalable web applications."
            />
          </div>
          <div>
            <Label htmlFor="skills">Skills</Label>
            <Input id="skills" defaultValue="React, TypeScript, Node.js, UI/UX" className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">Separate skills with commas</p>
          </div>
        </div>
      </motion.div>

      {/* Account Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden"
      >
        <div className="p-6 border-b border-border flex items-center gap-3">
          <Mail className="w-5 h-5 text-primary" />
          <h2 className="font-display text-lg font-semibold">Account Settings</h2>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue="praveenjsu@gmail.com" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="mt-2" />
          </div>
          <div className="flex items-center justify-between py-4 border-t border-border">
            <div>
              <p className="font-medium">Change Password</p>
              <p className="text-sm text-muted-foreground">Update your password regularly for security</p>
            </div>
            <Button variant="outline">
              <Lock className="w-4 h-4 mr-2" />
              Change
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Notification Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden"
      >
        <div className="p-6 border-b border-border flex items-center gap-3">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="font-display text-lg font-semibold">Notifications</h2>
        </div>
        <div className="p-6 space-y-4">
          {[
            { title: "Email Notifications", desc: "Receive email updates about your projects" },
            { title: "Task Alerts", desc: "Get notified when new tasks match your skills" },
            { title: "Payment Notifications", desc: "Receive alerts for payments and withdrawals" },
            { title: "Marketing Emails", desc: "News, tips, and platform updates" },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
              <Switch defaultChecked={index < 3} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Payment Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden"
      >
        <div className="p-6 border-b border-border flex items-center gap-3">
          <CreditCard className="w-5 h-5 text-primary" />
          <h2 className="font-display text-lg font-semibold">Payment Methods</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 rounded bg-gradient-to-r from-blue-600 to-blue-400 flex items-center justify-center text-white text-xs font-bold">
                VISA
              </div>
              <div>
                <p className="font-medium">•••• •••• •••• 4242</p>
                <p className="text-xs text-muted-foreground">Expires 12/25</p>
              </div>
            </div>
            <span className="px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">Default</span>
          </div>
          <Button variant="outline" className="w-full">
            <CreditCard className="w-4 h-4 mr-2" />
            Add Payment Method
          </Button>
        </div>
      </motion.div>

      {/* Privacy & Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden"
      >
        <div className="p-6 border-b border-border flex items-center gap-3">
          <Shield className="w-5 h-5 text-primary" />
          <h2 className="font-display text-lg font-semibold">Privacy & Security</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Button variant="outline" size="sm">Enable</Button>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Profile Visibility</p>
              <p className="text-sm text-muted-foreground">Make your profile visible to clients</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Show Earnings</p>
              <p className="text-sm text-muted-foreground">Display earnings on your public profile</p>
            </div>
            <Switch />
          </div>
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card rounded-2xl shadow-card border border-destructive/20 overflow-hidden"
      >
        <div className="p-6 border-b border-destructive/20 flex items-center gap-3">
          <Trash2 className="w-5 h-5 text-destructive" />
          <h2 className="font-display text-lg font-semibold text-destructive">Danger Zone</h2>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Delete Account</p>
              <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
            </div>
            <Button variant="destructive" size="sm">Delete Account</Button>
          </div>
        </div>
      </motion.div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button variant="hero" size="lg">
          <Save className="w-5 h-5 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
