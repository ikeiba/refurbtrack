// Pantalla de carga para categoría / marca / modelo / spec.
// Estas páginas son force-dynamic (consultan la API en cada visita). Sin este
// archivo, al pulsar una tarjeta Next se queda en la página actual hasta que el
// servidor responde, y si el origen va lento parece que el clic no hace nada.
// Con loading.tsx la navegación es instantánea y se muestra esto mientras tanto.
import { Spinner } from "@/components/ui/spinner"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-16 border-b border-border" />
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-4 w-64 mb-8" />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="aspect-square rounded-xl bg-secondary/60 flex items-center justify-center">
            <Spinner className="size-8 text-muted-foreground" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-9 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-12 w-40" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
