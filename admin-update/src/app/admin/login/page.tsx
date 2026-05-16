"use client";

/**
 * Admin Giriş Sayfası
 *
 * Geçici giriş bilgileri: admin / admin123 (src/lib/auth.ts)
 * Üretimde NextAuth / Clerk / kendi JWT çözümünüze geçilmelidir.
 */

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Store } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { loginAdmin, isAdminAuthenticated } from "@/lib/auth";
import { siteConfig } from "@/lib/config";
import { useEffect } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Zaten giriş yapılmışsa direkt panele yönlendir
  useEffect(() => {
    if (isAdminAuthenticated()) {
      router.replace("/admin");
    }
  }, [router]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    // Küçük bir gecikme ile gerçek bir API çağrısı hissi
    setTimeout(() => {
      const ok = loginAdmin(username.trim(), password);
      if (ok) {
        toast.success("Giriş başarılı, yönlendiriliyorsunuz...");
        router.replace("/admin");
      } else {
        toast.error("Kullanıcı adı veya şifre hatalı.");
        setLoading(false);
      }
    }, 300);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 hero-gradient">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 backdrop-blur mb-4">
            <Store className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white">
            {siteConfig.name} Admin
          </h1>
          <p className="text-white/70 mt-1">Yönetim paneline giriş yapın</p>
        </div>

        <Card className="p-6 md:p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username">Kullanıcı Adı</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="pl-10"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Şifre</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-10"
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
            </Button>
          </form>

          <div className="mt-6 p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
            <strong>Demo Bilgileri:</strong>
            <div className="mt-1 font-mono text-xs">
              Kullanıcı: <b>admin</b> &nbsp;|&nbsp; Şifre: <b>admin123</b>
            </div>
          </div>
        </Card>

        <p className="text-center text-white/60 text-sm mt-6">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </div>
  );
}
