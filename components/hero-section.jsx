export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/video/video1.mp4" type="video/mp4" />
      </video>
      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent sm:bg-gradient-to-l" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl ml-auto sm:ml-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight text-center sm:text-right">
            <span className="block">One Account.</span>
            <span className="text-primary block sm:inline sm:ml-2">Global Markets.</span>
          </h1>
        </div>
      </div>
    </section>
  )
}
