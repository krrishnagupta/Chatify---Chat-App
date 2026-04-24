// How to make animated gradient border 👇
// https://cruip-tutorials.vercel.app/animated-gradient-border/
function BorderAnimatedContainer({ children }) {
  return (
    <div className="w-full h-full [background:linear-gradient(45deg,theme(colors.neutral.950),theme(colors.neutral.900)_50%,theme(colors.neutral.950))_padding-box,conic-gradient(from_var(--border-angle),theme(colors.neutral.800/.48)_80%,_theme(colors.violet.500)_86%,_theme(colors.indigo.400)_90%,_theme(colors.violet.500)_94%,_theme(colors.neutral.800/.48))_border-box] rounded-2xl border border-transparent animate-border flex overflow-hidden shadow-2xl shadow-violet-900/20">
      {children}
    </div>
  );
}
export default BorderAnimatedContainer;
