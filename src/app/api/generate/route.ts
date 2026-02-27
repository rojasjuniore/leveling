import { NextResponse } from "next/server";

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

interface FormData {
  companyName: string;
  sector: string;
  activity: string;
  problem: string;
  metric: string;
  previousAttempts: string;
  teamSize: string;
  motivation: string;
  techLevel: string;
  budget: string;
  rewards: string;
  admin: string;
  timeline: string;
  restrictions: string;
}

function buildPrompt(data: FormData): string {
  return `Eres un experto en gamificación empresarial. Basándote en los siguientes datos de diagnóstico, genera un plan de gamificación completo y estructurado.

DATOS DEL CLIENTE:
- Empresa: ${data.companyName}
- Sector: ${data.sector}
- Actividad: ${data.activity}
- Problema a resolver: ${data.problem}
- Métrica de éxito: ${data.metric}
- Intentos previos: ${data.previousAttempts}
- Equipo objetivo: ${data.teamSize}
- Motivación principal: ${data.motivation}
- Nivel tecnológico: ${data.techLevel}
- Presupuesto para recompensas: ${data.budget}
- Recompensas posibles: ${data.rewards}
- Administrador del programa: ${data.admin}
- Timeline esperado: ${data.timeline}
- Restricciones: ${data.restrictions}

Genera un plan de gamificación en formato JSON con la siguiente estructura:
{
  "companyName": "nombre de la empresa",
  "diagnosis": {
    "problem": "descripción del problema",
    "objective": "objetivo del programa",
    "playerProfile": "perfil del jugador basado en Bartle types"
  },
  "mechanics": [
    {
      "name": "nombre de la mecánica",
      "description": "descripción",
      "icon": "emoji relevante"
    }
  ],
  "pointsSystem": [
    {
      "action": "acción que otorga puntos",
      "points": número de puntos (positivo o negativo),
      "frequency": "frecuencia"
    }
  ],
  "levels": [
    {
      "name": "nombre del nivel",
      "pointsRequired": número,
      "color": "color hex"
    }
  ],
  "rewards": [
    {
      "name": "nombre de la recompensa",
      "description": "cómo obtenerla",
      "icon": "emoji"
    }
  ],
  "timeline": [
    {
      "phase": "nombre de la fase",
      "duration": "duración",
      "activities": "actividades principales"
    }
  ],
  "kpis": [
    {
      "metric": "nombre de la métrica",
      "target": "objetivo",
      "current": "baseline o N/A"
    }
  ],
  "nextSteps": ["paso 1", "paso 2", "paso 3", "paso 4", "paso 5"]
}

Responde SOLO con el JSON válido, sin explicaciones adicionales. Asegúrate de que el plan sea:
1. Específico para el problema y sector del cliente
2. Alineado con las motivaciones del equipo
3. Realista según el presupuesto disponible
4. Respetuoso de las restricciones mencionadas
5. Basado en frameworks probados (Octalysis, SDT, Bartle)`;
}

export async function POST(request: Request) {
  try {
    const data: FormData = await request.json();

    if (!ANTHROPIC_API_KEY) {
      // Fallback: generate a template-based plan without AI
      return NextResponse.json(generateFallbackPlan(data));
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        messages: [
          {
            role: "user",
            content: buildPrompt(data),
          },
        ],
      }),
    });

    const result = await response.json();
    
    if (result.content && result.content[0]) {
      const planText = result.content[0].text;
      // Parse JSON from response
      const plan = JSON.parse(planText);
      return NextResponse.json(plan);
    }

    // Fallback if AI fails
    return NextResponse.json(generateFallbackPlan(data));
  } catch (error) {
    console.error("Error generating plan:", error);
    return NextResponse.json(
      { error: "Failed to generate plan" },
      { status: 500 }
    );
  }
}

function generateFallbackPlan(data: FormData) {
  const motivationMap: Record<string, string> = {
    competir: "Achiever - Motivado por ganar y superar a otros",
    colaborar: "Socializer - Motivado por trabajo en equipo",
    reconocimiento: "Achiever/Socializer - Motivado por reconocimiento público",
    mixto: "Híbrido - Responde a múltiples motivadores",
  };

  const budgetRewards: Record<string, string[]> = {
    si_alto: ["Bonos en efectivo", "Viajes/experiencias", "Días libres", "Gift cards premium"],
    si_moderado: ["Gift cards", "Medio día libre", "Reconocimiento público", "Almuerzo con el equipo"],
    si_bajo: ["Reconocimiento público", "Certificados", "Parking preferencial", "Salir temprano"],
    no: ["Reconocimiento público", "Certificados", "Menciones en reuniones", "Trofeo rotativo"],
  };

  return {
    companyName: data.companyName,
    diagnosis: {
      problem: data.problem,
      objective: `Mejorar ${data.metric} mediante un programa de gamificación estructurado`,
      playerProfile: motivationMap[data.motivation] || "Perfil mixto",
    },
    mechanics: [
      { name: "Sistema de Puntos", description: "Acumula puntos por acciones positivas", icon: "⭐" },
      { name: "Niveles", description: "Progresa a través de niveles según tus puntos", icon: "🏆" },
      { name: "Leaderboard", description: "Ranking semanal visible para el equipo", icon: "📊" },
      { name: "Badges", description: "Insignias por logros especiales", icon: "🎖️" },
    ],
    pointsSystem: [
      { action: "Cumplir objetivo principal", points: 100, frequency: "Por tarea" },
      { action: "Superar expectativas", points: 150, frequency: "Por tarea" },
      { action: "Ayudar a un compañero", points: 50, frequency: "Por ayuda" },
      { action: "Semana perfecta", points: 200, frequency: "Semanal" },
      { action: "Incumplimiento", points: -50, frequency: "Por falta" },
    ],
    levels: [
      { name: "Bronce", pointsRequired: 0, color: "#CD7F32" },
      { name: "Plata", pointsRequired: 500, color: "#C0C0C0" },
      { name: "Oro", pointsRequired: 1500, color: "#FFD700" },
      { name: "Platino", pointsRequired: 3000, color: "#667eea" },
    ],
    rewards: (budgetRewards[data.budget] || budgetRewards.no).map((r, i) => ({
      name: r,
      description: `Disponible al alcanzar nivel ${["Bronce", "Plata", "Oro", "Platino"][i] || "Platino"}`,
      icon: ["🎁", "🌴", "🏆", "🚀"][i] || "🎯",
    })),
    timeline: [
      { phase: "Lanzamiento", duration: "Semana 1", activities: "Presentación, setup de herramientas, kick-off" },
      { phase: "Adopción", duration: "Semanas 2-4", activities: "Tracking diario, primeros reconocimientos" },
      { phase: "Optimización", duration: "Mes 2", activities: "Ajustes según feedback, primeras recompensas" },
      { phase: "Evaluación", duration: "Mes 3", activities: "Medición de resultados, celebración, siguiente fase" },
    ],
    kpis: [
      { metric: "Mejora en métrica principal", target: "+30%", current: "Baseline" },
      { metric: "Participación del equipo", target: "100%", current: "N/A" },
      { metric: "Satisfacción con el programa", target: ">8/10", current: "N/A" },
    ],
    nextSteps: [
      "Aprobar el plan y definir fecha de lanzamiento",
      "Configurar herramienta de tracking (Notion, spreadsheet, o app)",
      "Comunicar el programa al equipo en reunión de kick-off",
      "Iniciar tracking desde el primer sprint/semana",
      "Revisar métricas semanalmente y ajustar según feedback",
    ],
  };
}
