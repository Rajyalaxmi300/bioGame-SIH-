import React, { useState, useEffect } from 'react';
import { Heart, Zap, Target, Trophy, ArrowRight, RotateCcw } from 'lucide-react';

interface TissueType {
  id: string;
  name: string;
  color: string;
  icon: string;
  description: string;
}

interface Level {
  id: number;
  title: string;
  injury: string;
  bodyPart: string;
  correctTissue: string;
  description: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  bodyImage: string;
}

const tissueTypes: TissueType[] = [
  {
    id: 'epithelial',
    name: 'Epithelial Tissue',
    color: '#10B981',
    icon: '🛡️',
    description: 'Protective covering and lining tissue'
  },
  {
    id: 'muscular',
    name: 'Muscular Tissue',
    color: '#DC2626',
    icon: '💪',
    description: 'Contractile tissue for movement'
  },
  {
    id: 'nervous',
    name: 'Nervous Tissue',
    color: '#7C3AED',
    icon: '⚡',
    description: 'Electrical signal transmission tissue'
  },
  {
    id: 'bone',
    name: 'Bone Tissue',
    color: '#F3F4F6',
    icon: '🦴',
    description: 'Structural support connective tissue'
  },
  {
    id: 'cartilage',
    name: 'Cartilage Tissue',
    color: '#3B82F6',
    icon: '🔵',
    description: 'Flexible connective tissue'
  },
  {
    id: 'adipose',
    name: 'Adipose Tissue',
    color: '#F59E0B',
    icon: '🟡',
    description: 'Fat storage connective tissue'
  },
  {
    id: 'blood',
    name: 'Blood Tissue',
    color: '#EF4444',
    icon: '🩸',
    description: 'Liquid connective tissue'
  }
];

const levels: Level[] = [
  {
    id: 1,
    title: 'Skin Wound Repair',
    injury: 'Deep cut on forearm',
    bodyPart: 'arm',
    correctTissue: 'epithelial',
    description: 'A patient has a deep cut that needs skin regeneration',
    explanation: 'Epithelial tissue forms the protective outer layer of skin and heals wounds by cell division and migration.',
    difficulty: 'easy',
    bodyImage: '👤'
  },
  {
    id: 2,
    title: 'Muscle Tear Recovery',
    injury: 'Torn muscle fibers in thigh',
    bodyPart: 'leg',
    correctTissue: 'muscular',
    description: 'An athlete has torn muscle fibers that need repair',
    explanation: 'Muscular tissue repairs through satellite cell activation and protein synthesis to rebuild muscle fibers.',
    difficulty: 'easy',
    bodyImage: '🦵'
  },
  {
    id: 3,
    title: 'Bone Fracture Healing',
    injury: 'Fractured radius bone',
    bodyPart: 'arm',
    correctTissue: 'bone',
    description: 'A broken bone needs proper tissue to mend the fracture',
    explanation: 'Bone tissue heals through callus formation and remodeling by osteoblasts and osteoclasts.',
    difficulty: 'medium',
    bodyImage: '🦴'
  },
  {
    id: 4,
    title: 'Cartilage Restoration',
    injury: 'Damaged knee cartilage',
    bodyPart: 'knee',
    correctTissue: 'cartilage',
    description: 'Knee joint cartilage is worn and needs restoration',
    explanation: 'Cartilage provides smooth joint surfaces and shock absorption, healing slowly through chondrocyte activity.',
    difficulty: 'medium',
    bodyImage: '🦵'
  },
  {
    id: 5,
    title: 'Fat Layer Replenishment',
    injury: 'Depleted subcutaneous fat',
    bodyPart: 'torso',
    correctTissue: 'adipose',
    description: 'The protective fat layer under the skin needs replenishment',
    explanation: 'Adipose tissue provides insulation, energy storage, and cushioning for organs.',
    difficulty: 'medium',
    bodyImage: '👤'
  },
  {
    id: 6,
    title: 'Nerve Reconnection',
    injury: 'Severed nerve in hand',
    bodyPart: 'hand',
    correctTissue: 'nervous',
    description: 'A cut nerve needs precise reconnection for function',
    explanation: 'Nervous tissue transmits electrical signals and can regenerate through Schwann cell guidance.',
    difficulty: 'hard',
    bodyImage: '✋'
  },
  {
    id: 7,
    title: 'Blood Loss Recovery',
    injury: 'Severe bleeding wound',
    bodyPart: 'torso',
    correctTissue: 'blood',
    description: 'Critical blood loss needs immediate replenishment',
    explanation: 'Blood tissue transports nutrients, oxygen, and removes waste while maintaining homeostasis.',
    difficulty: 'hard',
    bodyImage: '❤️'
  }
];

function App() {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'success' | 'wrong' | 'complete'>('playing');
  const [draggedTissue, setDraggedTissue] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);

  const currentLevelData = levels.find(l => l.id === currentLevel)!;

  const handleDragStart = (tissueId: string) => {
    setDraggedTissue(tissueId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedTissue) return;

    if (draggedTissue === currentLevelData.correctTissue) {
      setGameState('success');
      setScore(score + 100);
      setShowExplanation(true);
      setCompletedLevels([...completedLevels, currentLevel]);
      
      // Auto-advance to next level after 3 seconds
      setTimeout(() => {
        if (currentLevel < levels.length) {
          setCurrentLevel(currentLevel + 1);
          setGameState('playing');
          setShowExplanation(false);
        } else {
          setGameState('complete');
        }
      }, 3000);
    } else {
      setGameState('wrong');
      setTimeout(() => setGameState('playing'), 1500);
    }
    setDraggedTissue(null);
  };

  const resetGame = () => {
    setCurrentLevel(1);
    setScore(0);
    setGameState('playing');
    setShowExplanation(false);
    setCompletedLevels([]);
  };

  const nextLevel = () => {
    if (currentLevel < levels.length) {
      setCurrentLevel(currentLevel + 1);
      setGameState('playing');
      setShowExplanation(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-200 to-indigo-300 text-gray-800">
      {/* Header with Tissue Selection */}
      <header className="bg-white/30 backdrop-blur-md border-b border-white/20 p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-red-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Body Repair Challenge
              </h1>
            </div>
            <div className="bg-blue-500/20 px-4 py-2 rounded-full backdrop-blur-sm border border-blue-300">
              <span className="text-sm font-medium text-blue-700">Level {currentLevel}/7</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-yellow-400/30 px-4 py-2 rounded-full backdrop-blur-sm border border-yellow-400">
              <span className="text-sm font-bold text-yellow-700">Score: {score}</span>
            </div>
            <button
              onClick={resetGame}
              className="p-2 hover:bg-white/20 rounded-full transition-all duration-300 text-gray-600 hover:text-gray-800"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tissue Selection Panel */}
        <div className="max-w-6xl mx-auto mt-4">
          <h3 className="text-sm font-semibold text-blue-600 mb-3 text-center">
            🧬 Drag the correct tissue to heal the injury
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {tissueTypes.map((tissue) => (
              <div
                key={tissue.id}
                draggable
                onDragStart={() => handleDragStart(tissue.id)}
                className={`
                  bg-gradient-to-r from-white/40 to-white/60 backdrop-blur-md 
                  border border-white/40 rounded-xl p-3 cursor-move
                  hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30
                  transition-all duration-300 transform
                  ${draggedTissue === tissue.id ? 'scale-95 opacity-60' : ''}
                `}
                style={{ borderColor: tissue.color }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{tissue.icon}</span>
                  <div>
                    <div className="text-sm font-bold" style={{ color: tissue.color }}>
                      {tissue.name}
                    </div>
                    <div className="text-xs text-gray-600">{tissue.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Game Content */}
      <main className="max-w-6xl mx-auto p-8">
        {gameState === 'complete' ? (
          <div className="text-center py-16">
            <div className="animate-bounce mb-8">
              <Trophy className="w-24 h-24 text-yellow-400 mx-auto" />
            </div>
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              🎉 Congratulations, Master Healer! 🎉
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              You've completed all tissue repair challenges and mastered the art of healing!
            </p>
            <p className="text-2xl font-bold text-blue-600 mb-8">Final Score: {score}</p>
            <button
              onClick={resetGame}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 px-8 py-4 rounded-full font-bold text-lg text-white transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Play Again
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Level Information */}
            <div className="space-y-6">
              <div className="bg-white/50 backdrop-blur-md rounded-2xl p-8 border border-white/40 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`
                    px-3 py-1 rounded-full text-sm font-bold
                    ${currentLevelData.difficulty === 'easy' ? 'bg-green-500/30 text-green-700 border border-green-400' :
                      currentLevelData.difficulty === 'medium' ? 'bg-yellow-500/30 text-yellow-700 border border-yellow-400' :
                      'bg-red-500/30 text-red-700 border border-red-400'}
                  `}>
                    {currentLevelData.difficulty.toUpperCase()}
                  </div>
                  <Target className="w-5 h-5 text-blue-500" />
                </div>
                
                <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {currentLevelData.title}
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-orange-600">Injury:</p>
                      <p className="text-gray-700">{currentLevelData.injury}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-red-600">Mission:</p>
                      <p className="text-gray-700">{currentLevelData.description}</p>
                    </div>
                  </div>
                </div>

                {gameState === 'wrong' && (
                  <div className="mt-6 bg-red-500/30 border border-red-500 rounded-lg p-4 animate-pulse">
                    <p className="text-red-700 font-semibold">❌ Wrong tissue! Try again.</p>
                  </div>
                )}

                {showExplanation && (
                  <div className="mt-6 bg-green-500/30 border border-green-500 rounded-lg p-4 animate-fade-in">
                    <p className="text-green-700 font-semibold mb-2">✅ Excellent work!</p>
                    <p className="text-gray-700">{currentLevelData.explanation}</p>
                    {currentLevel < levels.length && (
                      <div className="mt-4 flex items-center gap-2 text-blue-600">
                        <ArrowRight className="w-4 h-4" />
                        <span className="text-sm">Advancing to next level...</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="bg-white/50 backdrop-blur-md rounded-xl p-4 border border-white/40 shadow-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-blue-600">Progress</span>
                  <span className="text-sm text-gray-600">{currentLevel}/7</span>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${(currentLevel / levels.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Interactive Body/Injury Visualization */}
            <div className="flex justify-center">
              <div
                className={`
                  relative bg-gradient-to-br from-white/60 to-white/40 backdrop-blur-md
                  rounded-3xl p-12 border-2 border-dashed transition-all duration-500
                  ${gameState === 'success' ? 'border-green-400 shadow-green-400/50 shadow-xl animate-pulse' :
                    gameState === 'wrong' ? 'border-red-400 shadow-red-400/50 shadow-xl animate-pulse' :
                    'border-blue-400/50 hover:border-blue-400 hover:shadow-blue-400/30 hover:shadow-lg'}
                `}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div className="text-center">
                  {/* Body Part Visualization */}
                  <div className="mb-6">
                    <div className={`
                      text-8xl mb-4 transition-all duration-500 transform
                      ${gameState === 'success' ? 'animate-bounce scale-110' :
                        gameState === 'wrong' ? 'animate-pulse scale-95' :
                        'hover:scale-105'}
                    `}>
                      {currentLevelData.bodyImage}
                    </div>
                  </div>

                  {/* Injury Indicator */}
                  <div className={`
                    relative inline-block p-6 rounded-2xl border-2 transition-all duration-500
                    ${gameState === 'success' ? 'bg-green-500/30 border-green-400 animate-pulse' :
                      gameState === 'wrong' ? 'bg-red-500/30 border-red-400 animate-pulse' :
                      'bg-red-500/40 border-red-500 animate-pulse'}
                  `}>
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-5 h-5 text-orange-500" />
                      <span className="font-bold text-orange-600">INJURY DETECTED</span>
                    </div>
                    <p className="text-lg font-semibold text-red-700">{currentLevelData.injury}</p>
                    
                    {gameState === 'success' ? (
                      <div className="absolute inset-0 bg-green-400/30 rounded-2xl flex items-center justify-center">
                        <div className="text-6xl animate-bounce">✅</div>
                      </div>
                    ) : (
                      <div className="absolute -top-2 -right-2">
                        <div className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-red-400 opacity-75"></div>
                        <div className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></div>
                      </div>
                    )}
                  </div>

                  {gameState === 'playing' && (
                    <p className="mt-6 text-sm text-gray-600 animate-pulse">
                      Drop the correct tissue here to heal
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}

export default App;