"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-20">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Leveling
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 mb-8 max-w-2xl mx-auto">
            Transforma tu empresa con gamificacion.
            <br />
            Responde 12 preguntas, recibe un plan completo.
          </p>
          <Link href="/wizard">
            <Button size="lg" className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-6 text-lg">
              Crear mi plan de gamificacion
            </Button>
          </Link>
        </div>

        {/* How it works */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <Card className="bg-white/10 border-purple-500/30 p-6 text-center">
            <div className="text-4xl mb-4">1</div>
            <h3 className="text-xl font-semibold text-white mb-2">Diagnostico</h3>
            <p className="text-purple-200">
              Respondemos preguntas sobre tu empresa y objetivos
            </p>
          </Card>
          
          <Card className="bg-white/10 border-purple-500/30 p-6 text-center">
            <div className="text-4xl mb-4">2</div>
            <h3 className="text-xl font-semibold text-white mb-2">Analisis AI</h3>
            <p className="text-purple-200">
              Nuestra IA diseña un plan personalizado
            </p>
          </Card>
          
          <Card className="bg-white/10 border-purple-500/30 p-6 text-center">
            <div className="text-4xl mb-4">3</div>
            <h3 className="text-xl font-semibold text-white mb-2">Plan Listo</h3>
            <p className="text-purple-200">
              Descarga tu plan de gamificacion en PDF
            </p>
          </Card>
        </div>

        {/* Stats */}
        <div className="mt-20 text-center">
          <p className="text-purple-300 text-sm">
            Basado en frameworks de gamificacion probados: Octalysis, Bartle Types, Self-Determination Theory
          </p>
        </div>
      </div>
    </main>
  );
}
