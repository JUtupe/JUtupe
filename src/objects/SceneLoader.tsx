const SceneLoader = () => (
  <div className="absolute inset-0 flex items-center justify-center z-10">
    <div className="relative h-16 w-16 flex items-center justify-center">
      <div className="absolute animate-spin-reverse rounded-full h-20 w-20 border-4 border-amber-300 border-b-transparent neon-glow-amber" style={{animationDuration: '1.2s'}} />
      <div className="absolute animate-spin rounded-full h-16 w-16 border-4 border-amber-300 border-t-transparent" style={{animationDuration: '1.2s'}} />
      <div className="absolute animate-spin-reverse rounded-full h-10 w-10 border-12 border-amber-300 border-b-transparent" style={{animationDuration: '1.2s'}} />
    </div>
  </div>
);

export default SceneLoader;
