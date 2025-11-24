import { SlideData, SlideType } from './types';

export const SLIDES: SlideData[] = [
  {
    id: 1,
    type: SlideType.COVER,
    title: "Ventas B2B: De Precio a Valor",
    subtitle: "Cómo dejar de competir por precio y multiplicar márgenes",
    image: "https://img.youtube.com/vi/VrGoQXTqdbk/maxresdefault.jpg",
    highlight: "Masterclass by InLight"
  },
  {
    id: 2,
    type: SlideType.CONTENT_SPLIT,
    title: "Resumen Ejecutivo",
    subtitle: "El cambio de paradigma",
    content: [
      "Problema: Competición por precio = Márgenes bajos y dificultad para escalar.",
      "Objetivo: Aumentar beneficios (x3 o x4) cambiando la oferta, no el producto.",
      "Solución: Posicionarse como autoridad y crear un sistema de valor intrínseco."
    ],
    highlight: "Vender Valor vs. Vender Precio"
  },
  {
    id: 3,
    type: SlideType.DIAGRAM_BRIDGE,
    title: "El Diagnóstico",
    subtitle: "La mentalidad del experto",
    content: [
      "El error común: Ofrecer 'lo mismo' que la competencia.",
      "Analogía del Cirujano: El valor no está en el esfuerzo visible, sino en la precisión y rapidez del corte.",
      "No vendas horas, vende la solución exacta."
    ],
    extra: {
      left: "Generalista (Esfuerzo)",
      right: "Especialista (Resultado)"
    }
  },
  {
    id: 4,
    type: SlideType.CONTENT_LIST,
    title: "Ingeniería de la Oferta",
    subtitle: "Entendiendo el Dolor Real",
    content: [
      "No busques datos demográficos, busca la conversación mental del cliente.",
      "Identifica el impacto real: Rotación, estrés, pérdidas.",
      "Cuantifica el problema en EUROS. Si el problema cuesta 30.000€, tu solución de 5.000€ es barata."
    ],
    highlight: "Ancla el precio al coste del problema."
  },
  {
    id: 5,
    type: SlideType.DIAGRAM_BRIDGE,
    title: "Tu Método Único",
    subtitle: "Farmacéutica vs. Gimnasio",
    content: [
      "Situación A (Actual) -> BRECHA -> Situación B (Deseada).",
      "Tu método son los pasos para cruzar la brecha con mínimo riesgo.",
      "Se como una farmacéutica (rápido/fácil) no un gimnasio (lento/esfuerzo)."
    ],
    highlight: "Velocidad = Valor"
  },
  {
    id: 6,
    type: SlideType.CONTENT_SPLIT,
    title: "Psicología de Ventas",
    subtitle: "Elegibilidad y Escasez",
    content: [
      "No eres para todo el mundo. Filtra a tus clientes.",
      "Crea escasez real (ej. Cohortes del día 1 al 7).",
      "El cliente debe sentir que está pasando un proceso de selección.",
      "Coste de Inacción: ¿Qué pasa si NO compran? (Urgencia real)."
    ],
    highlight: "Si trabajas con los que eliges, cobras lo que quieres."
  },
  {
    id: 7,
    type: SlideType.EQUATION,
    title: "La Ecuación del Valor",
    subtitle: "El modelo de Alex Hormozi",
    content: [],
    extra: {
      numerator: ["Sueño Deseado", "Probabilidad de Éxito"],
      denominator: ["Demora (Tiempo)", "Esfuerzo y Sacrificio"]
    }
  },
  {
    id: 8,
    type: SlideType.CONTENT_LIST,
    title: "Finanzas y Cierre",
    subtitle: "Cashflow es Rey",
    content: [
      "Inversión de Riesgo: Garantías que eliminen el miedo a comprar.",
      "Cambia el modelo de cobro: Elimina pagos a 60/90 días.",
      "Cobra por adelantado o Setup Fee. El primer cliente debe financiar la adquisición de los siguientes."
    ],
    highlight: "Crecimiento sin deuda."
  },
  {
    id: 9,
    type: SlideType.CLOSING,
    title: "Plan de Acción",
    subtitle: "Implementación Inmediata",
    content: [
      "Auditoría: ¿Vendes pastillas o gimnasio?",
      "Reducción: Corta el tiempo de entrega a la mitad.",
      "Finanzas: Cambia a cobro por adelantado hoy.",
      "Oferta: Cuantifica el problema de tu cliente en euros."
    ],
    highlight: "IN LIGHT"
  },
  {
    id: 10,
    type: SlideType.VIDEO_CTA,
    title: "Ver Masterclass Completa",
    subtitle: "Profundiza en la estrategia High Ticket con Marcel",
    image: "https://img.youtube.com/vi/VrGoQXTqdbk/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=VrGoQXTqdbk",
    highlight: "IN LIGHT"
  }
];