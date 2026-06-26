"use client";

import * as React from "react";
import { useLeadStore } from "@/lib/lead-store";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Sparkles, MapPin } from "lucide-react";

export function LeadModal() {
  const { open, city, closeModal } = useLeadStore();
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [selectedCity, setSelectedCity] = React.useState<string>(city ?? "");
  const [submitting, setSubmitting] = React.useState(false);
  const [done, setDone] = React.useState(false);

  // Sync the preselected city whenever the modal opens
  React.useEffect(() => {
    if (open) {
      setSelectedCity(city ?? "");
      setDone(false);
      setEmail("");
    }
  }, [open, city]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !selectedCity) {
      toast({
        title: "Faltan datos",
        description: "Por favor ingresa tu correo y selecciona tu ciudad.",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, city: selectedCity }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "No pudimos registrar tu correo.");
      }
      setDone(true);
      toast({
        title: "¡Gracias por sumarte!",
        description: `Te avisaremos en cuanto Family Farm Bolivia llegue a ${selectedCity}.`,
      });
    } catch (err) {
      toast({
        title: "Algo salió mal",
        description:
          err instanceof Error ? err.message : "Intenta de nuevo en un momento.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) closeModal();
      }}
    >
      <DialogContent
        className="sm:max-w-md bg-card border-border"
        aria-describedby={undefined}
      >
        {done ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/20">
              <Sparkles className="h-7 w-7 text-sage" />
            </div>
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-2xl text-terracotta">
                ¡Estás en la lista!
              </DialogTitle>
              <DialogDescription className="text-base">
                Te escribiremos a <span className="font-semibold text-foreground">{email}</span> cuando
                Family Farm Bolivia llegue a{" "}
                <span className="font-semibold text-foreground">{selectedCity}</span>.
                <br />
                Mientras tanto, ¡ya puedes pedir envíos a todo el país!
              </DialogDescription>
            </DialogHeader>
            <Button
              onClick={closeModal}
              className="bg-terracotta text-terracotta-foreground hover:bg-terracotta/90"
            >
              Seguir explorando
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <DialogHeader className="space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/10">
                <MapPin className="h-6 w-6 text-terracotta" />
              </div>
              <DialogTitle className="text-center text-2xl text-terracotta">
                Sé de los primeros
              </DialogTitle>
              <DialogDescription className="text-center text-base">
                Pronto llegamos a <strong>La Paz</strong> y{" "}
                <strong>Cochabamba</strong>. Déjanos tu correo y te avisamos el
                día del lanzamiento.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-6">
              <div className="grid gap-2">
                <Label htmlFor="lead-email" className="text-sm font-medium">
                  Correo electrónico
                </Label>
                <Input
                  id="lead-email"
                  type="email"
                  placeholder="tucorreo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lead-city" className="text-sm font-medium">
                  Tu ciudad
                </Label>
                <Select
                  value={selectedCity}
                  onValueChange={setSelectedCity}
                  required
                >
                  <SelectTrigger id="lead-city" className="bg-background">
                    <SelectValue placeholder="Selecciona tu ciudad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="La Paz">La Paz</SelectItem>
                    <SelectItem value="Cochabamba">Cochabamba</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-terracotta text-terracotta-foreground hover:bg-terracotta/90"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Avísame cuando llegue"
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
