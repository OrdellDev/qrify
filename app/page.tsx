"use client";

import { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Download, QrCode } from "lucide-react";

export default function Home() {
  const [url, setUrl] = useState("https://github.com/OrdellDev");
  const [debouncedUrl, setDebouncedUrl] = useState(url);
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [size, setSize] = useState([256]);
  const [margin, setMargin] = useState([2]);

  // Debounce URL to avoid spamming the API on every keystroke
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedUrl(url);
    }, 500);
    return () => clearTimeout(handler);
  }, [url]);

  // Construir la URL de nuestra propia API
  const fgClean = fg.replace("#", "");
  const bgClean = bg.replace("#", "");
  const apiUrl = `/api/qr?url=${encodeURIComponent(
    debouncedUrl || "https://github.com/OrdellDev"
  )}&size=${size[0]}&margin=${margin[0]}&fg=${fgClean}&bg=${bgClean}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-md sticky top-0 z-10 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <QrCode className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-bold text-xl tracking-tight">QRify</h1>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-8 grid gap-6 md:grid-cols-12 md:items-start">
        {/* Left Col: Setup & API */}
        <div className="space-y-6 md:col-span-7 lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Configuración</CardTitle>
              <CardDescription>
                Personalizá tu código QR y previsualizalo en vivo.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Contenido / URL */}
              <div className="space-y-2">
                <Label htmlFor="url">Destino (URL o Texto)</Label>
                <Input
                  id="url"
                  placeholder="https://tulink.com..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Color Primer Plano */}
                <div className="space-y-2">
                  <Label htmlFor="fg">Color Principal</Label>
                  <div className="flex gap-2">
                    <Input
                      id="fg"
                      type="color"
                      value={fg}
                      onChange={(e) => setFg(e.target.value)}
                      className="p-1 h-10 w-16 cursor-pointer"
                    />
                    <Input 
                      value={fg} 
                      onChange={(e) => setFg(e.target.value)} 
                      className="font-mono uppercase"
                    />
                  </div>
                </div>

                {/* Color Fondo */}
                <div className="space-y-2">
                  <Label htmlFor="bg">Color Fondo</Label>
                  <div className="flex gap-2">
                    <Input
                      id="bg"
                      type="color"
                      value={bg}
                      onChange={(e) => setBg(e.target.value)}
                      className="p-1 h-10 w-16 cursor-pointer"
                    />
                    <Input 
                      value={bg} 
                      onChange={(e) => setBg(e.target.value)} 
                      className="font-mono uppercase"
                    />
                  </div>
                </div>
              </div>

              {/* Sliders para márgenes y tamaños, opcionales pero lindos */}
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label>Tamaño ({size[0]}px)</Label>
                </div>
                <Slider
                  value={size}
                  onValueChange={setSize}
                  max={512}
                  min={128}
                  step={32}
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label>Margen ({margin[0]})</Label>
                </div>
                <Slider
                  value={margin}
                  onValueChange={setMargin}
                  max={10}
                  min={0}
                  step={1}
                />
              </div>
            </CardContent>
          </Card>

          {/* Tarjeta de API Independiente */}
          <Card className="border-indigo-500/20 bg-indigo-500/5 shadow-inner">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <QrCode className="w-5 h-5 text-indigo-500" />
                API Pública
              </CardTitle>
              <CardDescription>
                Podés usar este endpoint para generar QR en otras aplicaciones automagicamente.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">Estructura de consumo:</p>
                <div className="p-4 bg-zinc-950 dark:bg-zinc-950 border border-zinc-800 rounded-lg shadow-inner overflow-x-auto">
                  <pre className="font-mono text-xs text-green-400">
{`{
  "method": "GET",
  "url": "/api/qr",
  "params": {
    "url": "${debouncedUrl || 'https://tu-link.com'}",
    "fg": "${fgClean}",
    "bg": "${bgClean}",
    "size": ${size[0]},
    "margin": ${margin[0]}
  },
  "returns": "image/png"
}`}
                  </pre>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  La API devuelve la imagen renderizada (PNG) directamente. Podés inyectar la URL directo en la etiqueta <code>&lt;img src="..." /&gt;</code> de tus proyectos.
                </p>
                <div className="pt-2">
                  <p className="text-sm font-medium text-foreground mb-2">Endpoint Generado:</p>
                  <div className="p-3 bg-zinc-100 dark:bg-zinc-900 border rounded-md font-mono text-xs text-muted-foreground break-all shadow-sm">
                    {apiUrl}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: Preview */}
        <div className="sticky top-24 md:col-span-5 lg:col-span-4">
          <Card className="border-dashed border-2 bg-card">
            <CardHeader className="text-center pb-2">
              <CardTitle>Vista Previa</CardTitle>
              <CardDescription>Generador nativo</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6 py-6 border-t border-border/50 mx-4 mt-2">
              <div 
                className="rounded-xl overflow-hidden shadow-2xl transition-all p-2 bg-white" 
                style={{ backgroundColor: bg }} // Background to smooth out blending just in case
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={apiUrl}
                  alt="QR Code"
                  width={size[0]}
                  height={size[0]}
                  className="transition-all animate-in fade-in zoom-in duration-300"
                />
              </div>

              <div className="flex gap-2 w-full max-w-xs">
                <Button 
                  className="flex-1 gap-2 bg-indigo-600 hover:bg-indigo-700 text-white" 
                  asChild
                >
                  <a href={apiUrl} download="qrify-code.png" target="_blank" rel="noreferrer">
                    <Download className="w-4 h-4" />
                    Descargar PNG
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

    </div>
  );
}
