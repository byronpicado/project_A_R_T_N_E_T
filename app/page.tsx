const logoUrl =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-459GMgL3yQGYljAxuX5lJsxH4eFTdu.png";

const categories = [
  { name: "Textiles", detail: "Tejidos con historia", tone: "teal" },
  { name: "Cerámica", detail: "Barro y fuego", tone: "orange" },
  { name: "Joyería", detail: "Detalles que perduran", tone: "magenta" },
  { name: "Madera", detail: "Formas naturales", tone: "green" },
];

const products = [
  { name: "Huipil de Masaya", maker: "Taller Las Marías", price: "$68", tone: "sand", accent: "teal" },
  { name: "Vasija Tierra Viva", maker: "Cerámica El Calero", price: "$32", tone: "orange", accent: "sand" },
  { name: "Aretes Flor de Caña", maker: "Luz de Luna", price: "$24", tone: "magenta", accent: "orange" },
  { name: "Canasto de palma", maker: "Manos de Nindirí", price: "$42", tone: "green", accent: "teal" },
];

const toneClasses: Record<string, string> = {
  sand: "bg-sand",
  orange: "bg-orange",
  magenta: "bg-magenta",
  green: "bg-green",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border bg-navy text-primary-foreground">
        <p className="mx-auto max-w-7xl px-5 py-2 text-center font-mono text-[10px] uppercase tracking-[0.2em] sm:text-xs">
          Hecho en Masaya, hecho con el alma
        </p>
      </div>

      <header className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 lg:px-8">
        <a href="#inicio" aria-label="ArtiNet, inicio" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-background ring-1 ring-border">
            <img src={logoUrl} alt="ArtiNet" className="h-[170px] w-[170px] max-w-none object-contain" />
          </div>
          <div className="hidden sm:block">
            <span className="font-serif text-2xl font-bold tracking-tight text-navy">Artinet</span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-teal">arte con origen</span>
          </div>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Navegación principal">
          <a className="text-navy transition-colors hover:text-teal" href="#explorar">Explorar</a>
          <a className="text-navy transition-colors hover:text-teal" href="#artesanos">Artesanos</a>
          <a className="text-navy transition-colors hover:text-teal" href="#historia">Nuestra historia</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden rounded-full px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-sand/40 sm:block">Ingresar</button>
          <button aria-label="Abrir carrito" className="flex size-10 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:border-teal hover:text-teal">
            <span aria-hidden="true" className="text-lg">⌑</span>
          </button>
        </div>
      </header>

      <section id="inicio" className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-16">
        <div className="max-w-2xl">
          <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-orange">Mercado de creación local</p>
          <h1 className="text-balance font-serif text-5xl font-bold leading-[0.98] tracking-tight text-navy sm:text-7xl">Lo que se hace con el alma, <span className="text-teal">se comparte.</span></h1>
          <p className="mt-7 max-w-lg text-pretty text-base leading-7 text-muted-foreground sm:text-lg">Descubre piezas únicas creadas por manos nicaragüenses. Cada compra celebra una historia, una tradición y un futuro más creativo.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#explorar" className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Explorar artesanía <span className="ml-3" aria-hidden="true">→</span></a>
            <a href="#artesanos" className="inline-flex items-center justify-center rounded-full border border-navy/25 px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal">Conoce a los creadores</a>
          </div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-sand p-7 sm:min-h-[440px] lg:min-h-[500px]">
          <div className="absolute right-6 top-6 rounded-full bg-background px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-navy">Colección 2026</div>
          <div className="absolute inset-x-8 bottom-8 top-24 rounded-[1.5rem] border border-background/70 bg-orange/80 p-7 shadow-sm">
            <div className="flex h-full flex-col justify-between">
              <p className="max-w-[190px] font-serif text-3xl font-bold leading-tight text-background">Formas que cuentan nuestra tierra.</p>
              <div className="flex items-end justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-widest text-background/80">Masaya · Nicaragua</span>
                <span className="text-5xl leading-none text-navy" aria-hidden="true">✦</span>
              </div>
            </div>
          </div>
          <div className="absolute bottom-10 left-8 h-20 w-20 rounded-full bg-magenta/90" />
          <div className="absolute right-10 top-28 h-14 w-14 rounded-full bg-green/90" />
        </div>
      </section>

      <section id="explorar" className="border-y border-border bg-card px-5 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[0.22em] text-teal">Encuentra tu pieza</p><h2 className="mt-3 font-serif text-4xl font-bold text-navy sm:text-5xl">Explora por oficio</h2></div>
            <a href="#productos" className="text-sm font-semibold text-orange hover:text-navy">Ver todo el catálogo →</a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {categories.map((category) => <a key={category.name} href="#productos" className={`group ${toneClasses[category.tone]} flex min-h-36 flex-col justify-between rounded-2xl p-5 text-background transition-transform hover:-translate-y-1`}><span className="text-3xl" aria-hidden="true">✦</span><span><strong className="block font-serif text-xl">{category.name}</strong><small className="mt-1 block text-sm opacity-85">{category.detail}</small></span></a>)}
          </div>
        </div>
      </section>

      <section id="productos" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="mb-10 flex items-end justify-between gap-5"><div><p className="font-mono text-xs uppercase tracking-[0.22em] text-orange">Selección ArtiNet</p><h2 className="mt-3 font-serif text-4xl font-bold text-navy sm:text-5xl">Piezas con historia</h2></div><button className="hidden rounded-full border border-border px-4 py-2 text-sm text-muted-foreground sm:block">Filtrar y ordenar</button></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <article key={product.name} className="group"><div className={`relative flex aspect-[4/5] items-end overflow-hidden rounded-2xl ${toneClasses[product.tone]} p-5`}><div className="absolute inset-5 rounded-xl border border-background/50" /><div className={`absolute right-8 top-8 size-20 rounded-full ${toneClasses[product.accent]} opacity-90 transition-transform duration-500 group-hover:scale-125`} /><span className="relative font-serif text-6xl font-bold text-background/90" aria-hidden="true">✦</span><button aria-label={`Agregar ${product.name} al carrito`} className="absolute bottom-5 right-5 flex size-10 items-center justify-center rounded-full bg-background text-navy opacity-0 shadow-sm transition-opacity group-hover:opacity-100">+</button></div><div className="flex items-start justify-between gap-3 pt-4"><div><h3 className="font-serif text-lg font-bold text-navy">{product.name}</h3><p className="mt-1 text-sm text-muted-foreground">{product.maker}</p></div><strong className="font-mono text-sm text-orange">{product.price}</strong></div></article>)}
        </div>
      </section>

      <section id="artesanos" className="bg-teal px-5 py-16 text-primary-foreground lg:px-8 lg:py-20"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div className="max-w-xl"><p className="font-mono text-xs uppercase tracking-[0.22em] text-sand">Para manos creadoras</p><h2 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">Tu oficio merece un lugar donde brillar.</h2><p className="mt-5 max-w-lg leading-7 text-primary-foreground/80">Únete a la comunidad de artesanos que están llevando la tradición nicaragüense a nuevos hogares.</p></div><a href="#contacto" className="rounded-full bg-orange px-6 py-3.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">Vender en ArtiNet →</a></div></section>

      <footer id="historia" className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8"><span className="font-serif text-xl font-bold text-navy">Artinet<span className="text-orange">.</span></span><p>Artesanía nicaragüense, compartida con el mundo.</p><span className="font-mono text-xs uppercase tracking-widest">© 2026 ArtiNet</span></footer>
    </main>
  );
}
