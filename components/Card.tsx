const Card = ({ children, className = "", hover = true }: any) => (
  <div className={`relative overflow-hidden bg-zinc-900/60 backdrop-blur-xl border border-white/5 rounded-3xl p-6 transition-all duration-300
    ${hover ? 'hover:bg-zinc-800/60 hover:scale-[1.01] hover:border-green-500/30 hover:shadow-[0_0_30px_-10px_rgba(29,185,84,0.3)]' : ''}
    ${className}`}
  >
    {children}
  </div>
);

export default Card;