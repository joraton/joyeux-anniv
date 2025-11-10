import { useNavigate } from "react-router-dom";
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import Confetti from "@/components/Confetti";
import { useSoundManager } from "@/hooks/useSoundManager";
import ticket1 from "@/assets/ticket1.png";
import ticket2 from "@/assets/ticket2.png";

const Gift = () => {
  const navigate = useNavigate();
  const { toggle, isPlaying } = useSoundManager("/sounds/yippee-cat.mp3", true);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background GIF */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: "url('https://media1.tenor.com/m/kqWk7ezzSEYAAAAd/hai.gif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "repeat",
        }}
      >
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
      <div className="relative z-10 min-h-screen p-4 md:p-8">
        {/* Back Button */}
        <Button
          onClick={() => navigate("/")}
          variant="secondary"
          className="mb-8"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>

        {/* Title */}
        <div className="text-center mb-12 animate-bounce-in">
          <h1 
            className="text-5xl md:text-7xl font-bold text-white mb-4 animate-float"
            style={{
              textShadow: "0 0 30px rgba(0,0,0,0.8), 0 0 60px rgba(236,72,153,0.6)",
              background: "linear-gradient(135deg, hsl(330 85% 55%), hsl(45 95% 60%), hsl(25 95% 55%))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundSize: "200% 200%",
              animation: "shimmer 2s linear infinite, float 3s ease-in-out infinite",
            }}
          >
            Ton Cadeau! 🎁
          </h1>
          <p className="text-xl md:text-2xl text-white font-semibold" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
            Concert Ghibli - Billets
          </p>
        </div>

        {/* Ticket Images Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 animate-bounce-in">
          {/* Ticket 1 */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-2xl hover:scale-105 transition-transform duration-300">
            <img 
              src={ticket1} 
              alt="Billet Concert Ghibli 1" 
              className="w-full h-auto rounded-xl"
            />
          </div>

          {/* Ticket 2 */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-2xl hover:scale-105 transition-transform duration-300">
            <img 
              src={ticket2} 
              alt="Billet Concert Ghibli 2" 
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>

        {/* Decorative elements */}
        <div className="flex justify-center gap-4 text-4xl md:text-6xl mt-12 animate-float">
          <span className="animate-bounce">🎵</span>
          <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>🎼</span>
          <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>🎶</span>
          <span className="animate-bounce" style={{ animationDelay: "0.6s" }}>✨</span>
        </div>
      </div>
    </div>
  );
};

export default Gift;
