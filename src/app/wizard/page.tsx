"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";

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

const questions = [
  {
    id: "companyName",
    block: "DIAGNOSTICO",
    question: "Cual es el nombre de la empresa?",
    type: "text",
    placeholder: "Ej: Smart Solutions",
  },
  {
    id: "sector",
    block: "DIAGNOSTICO",
    question: "A que sector pertenece la empresa?",
    type: "text",
    placeholder: "Ej: Tecnologia, Retail, Manufactura",
  },
  {
    id: "activity",
    block: "DIAGNOSTICO",
    question: "Que hace la empresa?",
    type: "textarea",
    placeholder: "Describe brevemente la actividad principal",
  },
  {
    id: "problem",
    block: "DIAGNOSTICO",
    question: "Que problema especifico quieren resolver con gamificacion?",
    type: "textarea",
    placeholder: "Ej: Los vendedores no cumplen metas, alta rotacion, bajo engagement",
  },
  {
    id: "metric",
    block: "DIAGNOSTICO",
    question: "Cual seria la metrica de exito?",
    type: "text",
    placeholder: "Ej: +20% en ventas, -30% rotacion, 80% cumplimiento",
  },
  {
    id: "previousAttempts",
    block: "DIAGNOSTICO",
    question: "Han intentado resolver esto antes? Que paso?",
    type: "textarea",
    placeholder: "Describe intentos anteriores o escribe 'No' si es la primera vez",
  },
  {
    id: "teamSize",
    block: "AUDIENCIA",
    question: "A quien va dirigido y cuantos son?",
    type: "text",
    placeholder: "Ej: 15 vendedores, 4 desarrolladores, 50 operarios",
  },
  {
    id: "motivation",
    block: "AUDIENCIA",
    question: "Que los motiva mas?",
    type: "radio",
    options: [
      { value: "competir", label: "Competir entre ellos" },
      { value: "colaborar", label: "Colaborar en equipo" },
      { value: "reconocimiento", label: "Reconocimiento publico" },
      { value: "mixto", label: "Una mezcla de todo" },
    ],
  },
  {
    id: "techLevel",
    block: "AUDIENCIA",
    question: "Cual es el nivel tecnologico del grupo?",
    type: "radio",
    options: [
      { value: "alto", label: "Alto - Usan apps y tech diariamente" },
      { value: "medio", label: "Medio - Solo WhatsApp y basicos" },
      { value: "bajo", label: "Bajo - Resistentes a tecnologia" },
    ],
  },
  {
    id: "budget",
    block: "RECURSOS",
    question: "Hay presupuesto para recompensas?",
    type: "radio",
    options: [
      { value: "si_alto", label: "Si, presupuesto amplio" },
      { value: "si_moderado", label: "Si, presupuesto moderado" },
      { value: "si_bajo", label: "Si, pero muy limitado" },
      { value: "no", label: "No hay presupuesto" },
    ],
  },
  {
    id: "rewards",
    block: "RECURSOS",
    question: "Que recompensas podrian ofrecer?",
    type: "textarea",
    placeholder: "Ej: Bonos, dias libres, gift cards, reconocimiento publico, experiencias",
  },
  {
    id: "admin",
    block: "RECURSOS",
    question: "Quien administraria el programa?",
    type: "text",
    placeholder: "Ej: El dueno, RRHH, un lider de equipo",
  },
  {
    id: "timeline",
    block: "EJECUCION",
    question: "En cuanto tiempo esperan ver resultados?",
    type: "radio",
    options: [
      { value: "1mes", label: "1 mes" },
      { value: "3meses", label: "3 meses" },
      { value: "6meses", label: "6 meses" },
      { value: "1ano", label: "1 ano o mas" },
    ],
  },
  {
    id: "restrictions",
    block: "EJECUCION",
    question: "Hay algo que NO quieran incluir?",
    type: "textarea",
    placeholder: "Ej: No rankings publicos, no comparar salarios, no presion excesiva",
  },
];

export default function Wizard() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    companyName: "",
    sector: "",
    activity: "",
    problem: "",
    metric: "",
    previousAttempts: "",
    teamSize: "",
    motivation: "",
    techLevel: "",
    budget: "",
    rewards: "",
    admin: "",
    timeline: "",
    restrictions: "",
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleChange = (value: string) => {
    setFormData({ ...formData, [question.id]: value });
  };

  const handleSubmit = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      
      // Store result in sessionStorage and redirect
      sessionStorage.setItem("gamificationPlan", JSON.stringify(data));
      router.push("/result");
    } catch (error) {
      console.error("Error generating plan:", error);
      setIsGenerating(false);
    }
  };

  const currentValue = formData[question.id as keyof FormData];
  const isLastQuestion = currentQuestion === questions.length - 1;
  const canProceed = currentValue && currentValue.trim() !== "";

  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-purple-200 text-sm mb-2">
            <span>{question.block}</span>
            <span>{currentQuestion + 1} / {questions.length}</span>
          </div>
          <Progress value={progress} className="h-2 bg-purple-900" />
        </div>

        {/* Question Card */}
        <Card className="bg-white/10 border-purple-500/30 p-8">
          <h2 className="text-2xl font-semibold text-white mb-6">
            {question.question}
          </h2>

          {question.type === "text" && (
            <Input
              value={currentValue}
              onChange={(e) => handleChange(e.target.value)}
              placeholder={question.placeholder}
              className="bg-white/10 border-purple-500/50 text-white placeholder:text-purple-300"
            />
          )}

          {question.type === "textarea" && (
            <Textarea
              value={currentValue}
              onChange={(e) => handleChange(e.target.value)}
              placeholder={question.placeholder}
              rows={4}
              className="bg-white/10 border-purple-500/50 text-white placeholder:text-purple-300"
            />
          )}

          {question.type === "radio" && question.options && (
            <RadioGroup
              value={currentValue}
              onValueChange={handleChange}
              className="space-y-3"
            >
              {question.options.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
                >
                  <RadioGroupItem
                    value={option.value}
                    id={option.value}
                    className="border-purple-500 text-purple-500"
                  />
                  <Label
                    htmlFor={option.value}
                    className="text-white cursor-pointer flex-1"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
            >
              Atras
            </Button>

            {isLastQuestion ? (
              <Button
                onClick={handleSubmit}
                disabled={!canProceed || isGenerating}
                className="bg-purple-500 hover:bg-purple-600"
              >
                {isGenerating ? "Generando plan..." : "Generar mi plan"}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!canProceed}
                className="bg-purple-500 hover:bg-purple-600"
              >
                Siguiente
              </Button>
            )}
          </div>
        </Card>

        {/* Quick preview of answers */}
        {currentQuestion > 0 && (
          <div className="mt-8">
            <p className="text-purple-300 text-sm mb-2">Respuestas anteriores:</p>
            <div className="space-y-1">
              {questions.slice(0, currentQuestion).map((q, i) => (
                <div key={i} className="text-purple-400 text-xs">
                  <span className="font-medium">{q.question.slice(0, 30)}...</span>{" "}
                  <span className="text-purple-200">{formData[q.id as keyof FormData]?.slice(0, 20)}...</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
