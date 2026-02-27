"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

interface Plan {
  companyName: string;
  diagnosis: {
    problem: string;
    objective: string;
    playerProfile: string;
  };
  mechanics: Array<{
    name: string;
    description: string;
    icon: string;
  }>;
  pointsSystem: Array<{
    action: string;
    points: number;
    frequency: string;
  }>;
  levels: Array<{
    name: string;
    pointsRequired: number;
    color: string;
  }>;
  rewards: Array<{
    name: string;
    description: string;
    icon: string;
  }>;
  timeline: Array<{
    phase: string;
    duration: string;
    activities: string;
  }>;
  kpis: Array<{
    metric: string;
    target: string;
    current: string;
  }>;
  nextSteps: string[];
}

export default function Result() {
  const [plan, setPlan] = useState<Plan | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("gamificationPlan");
    if (stored) {
      setPlan(JSON.parse(stored));
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (!plan) {
    return (
      <main className="min-h-[100dvh] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <Card className="bg-white/10 border-purple-500/30 p-8 text-center">
          <h2 className="text-2xl text-white mb-4">No hay plan generado</h2>
          <Link href="/wizard">
            <Button className="bg-purple-500 hover:bg-purple-600">
              Crear un plan
            </Button>
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <>
      {/* Print styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .no-print {
            display: none !important;
          }
          .print-container {
            background: white !important;
            padding: 20px !important;
          }
          .print-card {
            background: #f8f9ff !important;
            border: 1px solid #e2e8f0 !important;
            break-inside: avoid;
          }
        }
      `}</style>

      <main className="min-h-[100dvh] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 print-container">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header with actions */}
          <div className="flex justify-between items-center mb-8 no-print">
            <Link href="/">
              <Button variant="outline" className="border-purple-500/50 text-purple-200">
                Volver al inicio
              </Button>
            </Link>
            <Button onClick={handlePrint} className="bg-purple-500 hover:bg-purple-600">
              Descargar PDF
            </Button>
          </div>

          <div ref={printRef}>
            {/* Title */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-white mb-2">
                Plan de Gamificacion
              </h1>
              <p className="text-2xl text-purple-300">{plan.companyName}</p>
            </div>

            {/* Diagnosis */}
            <Card className="bg-white/10 border-purple-500/30 p-6 mb-6 print-card">
              <h2 className="text-xl font-semibold text-white mb-4">1. Diagnostico</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-500/20 p-4 rounded-lg">
                  <p className="text-red-200 text-sm font-medium">PROBLEMA</p>
                  <p className="text-white">{plan.diagnosis.problem}</p>
                </div>
                <div className="bg-green-500/20 p-4 rounded-lg">
                  <p className="text-green-200 text-sm font-medium">OBJETIVO</p>
                  <p className="text-white">{plan.diagnosis.objective}</p>
                </div>
              </div>
              <div className="mt-4 bg-purple-500/20 p-4 rounded-lg">
                <p className="text-purple-200 text-sm font-medium">PERFIL DEL JUGADOR</p>
                <p className="text-white">{plan.diagnosis.playerProfile}</p>
              </div>
            </Card>

            {/* Mechanics */}
            <Card className="bg-white/10 border-purple-500/30 p-6 mb-6 print-card">
              <h2 className="text-xl font-semibold text-white mb-4">2. Mecanicas de Juego</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {plan.mechanics.map((m, i) => (
                  <div key={i} className="bg-white/5 p-4 rounded-lg">
                    <span className="text-2xl">{m.icon}</span>
                    <h3 className="text-white font-medium mt-2">{m.name}</h3>
                    <p className="text-purple-200 text-sm">{m.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Points System */}
            <Card className="bg-white/10 border-purple-500/30 p-6 mb-6 print-card">
              <h2 className="text-xl font-semibold text-white mb-4">3. Sistema de Puntos</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-purple-500/30">
                      <th className="text-left text-purple-200 py-2">Accion</th>
                      <th className="text-center text-purple-200 py-2">Puntos</th>
                      <th className="text-right text-purple-200 py-2">Frecuencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plan.pointsSystem.map((p, i) => (
                      <tr key={i} className="border-b border-purple-500/20">
                        <td className="text-white py-3">{p.action}</td>
                        <td className={`text-center font-bold py-3 ${p.points >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {p.points >= 0 ? '+' : ''}{p.points} pts
                        </td>
                        <td className="text-purple-200 text-right py-3">{p.frequency}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Levels */}
            <Card className="bg-white/10 border-purple-500/30 p-6 mb-6 print-card">
              <h2 className="text-xl font-semibold text-white mb-4">4. Niveles</h2>
              <div className="flex flex-wrap gap-4 justify-center">
                {plan.levels.map((l, i) => (
                  <div
                    key={i}
                    className="text-center p-4 rounded-lg text-white min-w-[120px]"
                    style={{ backgroundColor: l.color }}
                  >
                    <p className="font-bold">{l.name}</p>
                    <p className="text-sm opacity-90">{l.pointsRequired}+ pts</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Rewards */}
            <Card className="bg-white/10 border-purple-500/30 p-6 mb-6 print-card">
              <h2 className="text-xl font-semibold text-white mb-4">5. Recompensas</h2>
              <div className="space-y-3">
                {plan.rewards.map((r, i) => (
                  <div key={i} className="flex items-center bg-white/5 p-4 rounded-lg">
                    <span className="text-2xl mr-4">{r.icon}</span>
                    <div>
                      <h3 className="text-white font-medium">{r.name}</h3>
                      <p className="text-purple-200 text-sm">{r.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Timeline */}
            <Card className="bg-white/10 border-purple-500/30 p-6 mb-6 print-card">
              <h2 className="text-xl font-semibold text-white mb-4">6. Cronograma</h2>
              <div className="space-y-4">
                {plan.timeline.map((t, i) => (
                  <div key={i} className="flex items-start">
                    <div className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{t.phase} <span className="text-purple-300">({t.duration})</span></h3>
                      <p className="text-purple-200 text-sm">{t.activities}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* KPIs */}
            <Card className="bg-white/10 border-purple-500/30 p-6 mb-6 print-card">
              <h2 className="text-xl font-semibold text-white mb-4">7. Metricas de Exito</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {plan.kpis.map((k, i) => (
                  <div key={i} className="bg-purple-500/30 p-4 rounded-lg text-center">
                    <p className="text-3xl font-bold text-white">{k.target}</p>
                    <p className="text-purple-200 text-sm">{k.metric}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Next Steps */}
            <Card className="bg-white/10 border-purple-500/30 p-6 print-card">
              <h2 className="text-xl font-semibold text-white mb-4">8. Siguientes Pasos</h2>
              <ol className="space-y-2">
                {plan.nextSteps.map((step, i) => (
                  <li key={i} className="flex items-start text-purple-200">
                    <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </Card>

            {/* Footer */}
            <div className="text-center mt-8 text-purple-300 text-sm">
              <p>Generado por <span className="font-bold text-purple-200">Leveling</span></p>
              <p>{new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long' })}</p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center no-print">
            <Link href="/wizard">
              <Button variant="outline" className="border-purple-500/50 text-purple-200 mr-4">
                Crear otro plan
              </Button>
            </Link>
            <Button onClick={handlePrint} className="bg-purple-500 hover:bg-purple-600">
              Descargar PDF
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
