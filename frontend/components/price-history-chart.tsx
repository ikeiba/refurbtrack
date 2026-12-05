//? GRÁFICO DE HISTÓRICO DE PRECIOS CON (EN LA PÁGINA DE PRODUCTO)
"use client"

import { useEffect, useMemo, useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { format } from "date-fns"
import { dateFnsLocale } from "@/lib/date-locale"
import { X, MousePointerClick } from "lucide-react"
import { cn } from "@/lib/utils"
import { parseLocale, getLanguage, getCurrency } from "@/lib/i18n"
import { formatCurrency } from "@/lib/format"
import { t } from "@/lib/translations"
import { useIsMobile } from "@/hooks/use-mobile"

interface PricePoint {
  timestamp: string
  price: number
}

interface Series {
  name: string
  color?: string
  data: PricePoint[]
}

interface PriceHistoryChartProps {
  series: Series[]
  onRemoveSeries?: (seriesName: string) => void // Nueva prop para borrar
  locale?: string
  /** Clic en el área del gráfico (p. ej. abrir la oferta). Solo con ratón: en
   *  táctil el toque sirve para leer el tooltip y no debe sacar al usuario. */
  onPlotClick?: () => void
}

export default function PriceHistoryChart({ series, onRemoveSeries, locale, onPlotClick }: PriceHistoryChartProps) {
  const isMobile = useIsMobile()
  const [hasMouse, setHasMouse] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)")
    const update = () => setHasMouse(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])
  const plotClick = hasMouse ? onPlotClick : undefined
  const language = getLanguage(locale)
  const currency = getCurrency(locale)
  const dateLocale = dateFnsLocale(language)
  
  // 1. PROCESADO DE DATOS (Igual que antes, con agrupación por hora)
  const processedData = useMemo(() => {
    // 1. RECOLECTAR TODOS LOS TIMESTAMPS CRUDOS
    // Primero necesitamos ver todos los momentos en los que hubo precios
    // para poder ordenarlos y decidir cuáles van juntos.
    const allRawTimestamps = new Set<string>()
    series.forEach((s) => {
      s.data.forEach((p) => allRawTimestamps.add(p.timestamp))
    })
    
    // Ordenamos cronológicamente (de más viejo a más nuevo)
    const sortedTimestamps = Array.from(allRawTimestamps).sort(
      (a, b) => new Date(a).getTime() - new Date(b).getTime()
    )

    // 2. CREAR MAPA DE NORMALIZACIÓN (Clustering)
    // Este mapa dirá: "Si viene la fecha X, úsala como si fuera la fecha Y"
    const timeMap = new Map<string, string>()
    
    // Definimos el "Umbral de Tolerancia". 
    // Si dos scrapes ocurren con menos de 90 minutos de diferencia, son la misma ronda.
    const THRESHOLD_MS = 90 * 60 * 1000; 

    if (sortedTimestamps.length > 0) {
        // El primer dato siempre inaugura un grupo
        let currentAnchor = sortedTimestamps[0]; 
        timeMap.set(currentAnchor, currentAnchor);

        for (let i = 1; i < sortedTimestamps.length; i++) {
            const current = sortedTimestamps[i];
            const prev = sortedTimestamps[i-1]; // Comparamos con el inmediatamente anterior
            
            // Calculamos distancia con el ANCLA del grupo actual
            const diff = new Date(current).getTime() - new Date(currentAnchor).getTime();

            if (diff < THRESHOLD_MS) {
                // Está cerca del inicio del grupo -> Pertenece al mismo grupo
                timeMap.set(current, currentAnchor);
            } else {
                // Está lejos -> Es una nueva ronda de scraping
                currentAnchor = current;
                timeMap.set(current, currentAnchor);
            }
        }
    }

    // 3. CONSTRUIR LOS DATOS FINALES PARA RECHARTS
    // Ahora agrupamos los precios usando nuestro mapa inteligente
    const dataGroups = new Map<string, any>()

    series.forEach((s) => {
      s.data.forEach((point) => {
        // Traducimos la fecha real a la fecha del grupo (el Ancla)
        const groupKey = timeMap.get(point.timestamp) || point.timestamp;
        
        if (!dataGroups.has(groupKey)) {
            dataGroups.set(groupKey, { timestamp: groupKey })
        }
        
        const entry = dataGroups.get(groupKey)
        entry[s.name] = Number(point.price)
      })
    })

    // 4. DEVOLVER ARRAY ORDENADO
    return Array.from(dataGroups.values()).sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )

  }, [series])

  if (series.length === 0) return null

  return (
    <div className="flex flex-col h-full w-full">
      
      {/* 2. LEYENDA INTERACTIVA Y PERSONALIZADA (Para borrar) */}
      <div className="flex flex-wrap gap-2 mb-4 px-2">
        {series.map((s, index) => (
          <div 
            key={s.name}
            className="flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium shadow-sm transition-all"
            style={{ 
              borderColor: s.color, 
              backgroundColor: `${s.color}15`, // Un fondo muy suave del mismo color (15% opacidad)
              color: s.color 
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
            {s.name}
            
            {/* Solo mostramos la X si NO es el primer elemento (el dueño de la página) */}
            {index !== 0 && onRemoveSeries && (
              <button 
                onClick={() => onRemoveSeries(s.name)}
                className="ml-1 hover:bg-black/10 rounded-full h-8 w-8 flex items-center justify-center transition-colors"
                title={t("remove_from_comparison", language)}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* 3. GRÁFICO */}
      <div
        className={cn("flex-1 min-h-0 relative", plotClick && "cursor-pointer group/plot")} // min-h-0 es clave para flexbox anidados
        onClick={plotClick}
      >
        {plotClick && (
          <span className="pointer-events-none absolute right-2 top-0 z-10 hidden md:inline-flex items-center gap-1 rounded-md bg-background/80 px-2 py-1 text-[11px] text-muted-foreground opacity-0 group-hover/plot:opacity-100 transition-opacity">
            <MousePointerClick className="h-3 w-3" />
            {t("chart_click_hint", language)}
          </span>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={processedData} margin={{ top: 10, right: 10, bottom: 0, left: isMobile ? 0 : -20 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
            
            <XAxis
              dataKey="timestamp"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => {
                 try { return format(new Date(value), "d MMM", { locale: dateLocale }) } catch (e) { return "" }
              }}
              padding={{ left: 20, right: 20 }} // <--- AÑADIR ESTO
              minTickGap={30}
            />
            
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => formatCurrency(value, currency, language)}
              domain={['auto', 'auto']}
            />
            
            <Tooltip
              contentStyle={{ 
                backgroundColor: "hsl(var(--background))", 
                borderColor: "hsl(var(--border))",
                borderRadius: "8px" 
              }}
              labelFormatter={(label) => {
                try { return format(new Date(label), "d MMMM, HH:mm", { locale: dateLocale }) } catch { return label }
              }}
              formatter={(value: number) => [formatCurrency(value, currency, language), ""]}
              // 4. AQUÍ ESTÁ EL ORDENAMIENTO DE MAYOR A MENOR EN EL TOOLTIP
              itemSorter={(item) => (item.value as number) * -1}
              separator="" // <--- AÑADIR ESTO (Quita los dos puntos)
            />
            
            {/* Quitamos la Legend de aquí porque ya hemos hecho la nuestra arriba */}

            {series.map((s) => (
              <Line
                key={s.name}
                type="monotone"
                dataKey={s.name}
                stroke={s.color}
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, strokeWidth: 0 }}
                connectNulls={true} 
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}