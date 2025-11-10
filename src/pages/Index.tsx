import { useNavigate } from "react-router-dom";
import { Gift, Volume2, VolumeX } from "lucide-react";
import Confetti from "@/components/Confetti";
import { Button } from "@/components/ui/button";
import { useSoundManager } from "@/hooks/useSoundManager";
import { useEffect } from "react";
const Index = () => {
  const navigate = useNavigate();
  const { toggle, isPlaying } = useSoundManager("/sounds/yippee-cat.mp3", false);
  
  const handleGiftClick = () => {
    navigate("/gift");
  };
  return <div className="relative min-h-screen overflow-hidden">
      {/* Background GIF */}
      <div className="fixed inset-0 z-0" style={{
      backgroundImage: "url('https://media1.tenor.com/m/kqWk7ezzSEYAAAAd/hai.gif')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "repeat"
    }}>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Confetti Animation */}
      <Confetti />

      {/* Sound Toggle Button */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          onClick={toggle}
          variant="secondary"
          size="icon"
          className={`rounded-full backdrop-blur-sm border transition-all duration-300 ${
            isPlaying 
              ? 'bg-green-500/30 border-green-400/50 hover:bg-green-500/40 animate-pulse' 
              : 'bg-white/20 border-white/30 hover:bg-white/30'
          }`}
          title={isPlaying ? 'Sound ON - Click to mute' : 'Sound OFF - Click to play'}
        >
          {isPlaying ? <Volume2 className="h-5 w-5 text-green-300" /> : <VolumeX className="h-5 w-5 text-white" />}
        </Button>
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div className="text-center space-y-8 animate-bounce-in">
          {/* Birthday Title */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white animate-float" style={{
          textShadow: "0 0 30px rgba(0,0,0,0.8), 0 0 60px rgba(236,72,153,0.6)",
          background: "linear-gradient(135deg, hsl(330 85% 55%), hsl(45 95% 60%), hsl(25 95% 55%))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundSize: "200% 200%",
          animation: "shimmer 2s linear infinite, float 3s ease-in-out infinite"
        }}>Joyeux Anniversaire!
            <br />
            <span className="text-5xl md:text-6xl lg:text-7xl">mon coeur ❤️</span>
          </h1>

          {/* Gift Box */}
          <div className="flex justify-center animate-float" style={{
          animationDelay: "0.5s"
        }}>
            <Button onClick={handleGiftClick} size="lg" className="group relative overflow-hidden bg-gradient-to-r from-primary via-secondary to-accent text-white text-xl px-12 py-8 rounded-2xl shadow-[0_0_40px_rgba(236,72,153,0.5)] hover:shadow-[0_0_60px_rgba(236,72,153,0.8)] transition-all duration-300 hover:scale-110" style={{
            transition: "var(--transition-bounce)"
          }}>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
              <Gift className="w-12 h-12 mr-4 inline-block animate-bounce" />
              <span className="relative z-10 font-bold">
                Ouvre ton Cadeau!
              </span>
            </Button>
          </div>

          {/* Decorative elements */}
          <div className="flex justify-center gap-4 text-4xl md:text-6xl animate-float" style={{
          animationDelay: "1s"
        }}>
            <span className="animate-bounce">🎉</span>
            <span className="animate-bounce" style={{
            animationDelay: "0.2s"
          }}>🎂</span>
            <span className="animate-bounce" style={{
            animationDelay: "0.4s"
          }}>🎈</span>
            <span className="animate-bounce" style={{
            animationDelay: "0.6s"
          }}>🎊</span>
          </div>
        </div>
      </div>
    </div>;
};
export default Index;