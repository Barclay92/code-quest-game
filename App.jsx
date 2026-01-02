import React, { useState, useEffect, useCallback } from 'react';
import { Zap, Trophy, Lightbulb, ChevronRight, BookOpen, Play, Target, Home, RotateCcw, Star, Award, Flame, Clock, Volume2, VolumeX, Settings, X, Check, AlertCircle } from 'lucide-react';

const CodeQuest = () => {
  // États principaux
  const [currentLevel, setCurrentLevel] = useState(1);
  const [userCode, setUserCode] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lives, setLives] = useState(3);
  const [phase, setPhase] = useState('menu');
  const [lessonStep, setLessonStep] = useState(0);
  const [playgroundCode, setPlaygroundCode] = useState('');
  const [playgroundOutput, setPlaygroundOutput] = useState('');
  const [quizAnswer, setQuizAnswer] = useState('');
  const [practiceAttempts, setPracticeAttempts] = useState(0);
  const [completedLevels, setCompletedLevels] = useState([]);

  // Nouvelles fonctionnalités
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [achievements, setAchievements] = useState([]);
  const [showAchievement, setShowAchievement] = useState(null);
  const [dailyChallenge, setDailyChallenge] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [particles, setParticles] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [difficulty, setDifficulty] = useState('normal');
  const [codeHistory, setCodeHistory] = useState([]);
  const [showStats, setShowStats] = useState(false);

  // Timer pour le temps passé
  useEffect(() => {
    const timer = setInterval(() => {
      if (phase !== 'menu' && phase !== 'completed') {
        setTimeSpent(prev => prev + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  // Chargement des données sauvegardées
  useEffect(() => {
    const saved = localStorage.getItem('codequest_v2_progress');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCurrentLevel(data.currentLevel || 1);
        setScore(data.score || 0);
        setCompletedLevels(data.completedLevels || []);
        setMaxStreak(data.maxStreak || 0);
        setTotalXP(data.totalXP || 0);
        setAchievements(data.achievements || []);
        setTimeSpent(data.timeSpent || 0);
      } catch (e) {
        console.log('Erreur chargement sauvegarde');
      }
    }
  }, []);

  // Sauvegarde automatique
  useEffect(() => {
    const data = {
      currentLevel,
      score,
      completedLevels,
      maxStreak,
      totalXP,
      achievements,
      timeSpent
    };
    localStorage.setItem('codequest_v2_progress', JSON.stringify(data));
  }, [currentLevel, score, completedLevels, maxStreak, totalXP, achievements, timeSpent]);

  // Liste des achievements
  const achievementsList = {
    first_code: { id: 'first_code', name: 'Premier Pas', desc: 'Écrivez votre premier code', icon: '👶', xp: 50 },
    streak_3: { id: 'streak_3', name: 'En Feu!', desc: '3 bonnes réponses de suite', icon: '🔥', xp: 100 },
    streak_5: { id: 'streak_5', name: 'Inarrêtable', desc: '5 bonnes réponses de suite', icon: '⚡', xp: 200 },
    streak_10: { id: 'streak_10', name: 'Légendaire', desc: '10 bonnes réponses de suite', icon: '🌟', xp: 500 },
    python_master: { id: 'python_master', name: 'Maître Python', desc: 'Terminez tous les niveaux Python', icon: '🐍', xp: 300 },
    js_master: { id: 'js_master', name: 'Ninja JavaScript', desc: 'Terminez tous les niveaux JS', icon: '⚡', xp: 300 },
    sql_master: { id: 'sql_master', name: 'Sorcier SQL', desc: 'Terminez tous les niveaux SQL', icon: '🗄️', xp: 300 },
    boss_killer: { id: 'boss_killer', name: 'Chasseur de Boss', desc: 'Battez votre premier boss', icon: '🏆', xp: 200 },
    no_hints: { id: 'no_hints', name: 'Sans Filet', desc: 'Terminez un niveau sans indice', icon: '🎯', xp: 150 },
    speed_demon: { id: 'speed_demon', name: 'Speed Demon', desc: 'Terminez un niveau en moins de 60s', icon: '⏱️', xp: 200 },
    completionist: { id: 'completionist', name: 'Perfectionniste', desc: 'Terminez tous les niveaux', icon: '💎', xp: 1000 },
    xp_1000: { id: 'xp_1000', name: 'Apprenti Hackeur', desc: 'Gagnez 1000 XP', icon: '🎮', xp: 100 },
    xp_5000: { id: 'xp_5000', name: 'Hackeur Confirmé', desc: 'Gagnez 5000 XP', icon: '💻', xp: 250 },
  };

  // Fonction pour débloquer un achievement
  const unlockAchievement = useCallback((id) => {
    if (!achievements.includes(id) && achievementsList[id]) {
      const newAchievements = [...achievements, id];
      setAchievements(newAchievements);
      setShowAchievement(achievementsList[id]);
      setTotalXP(prev => prev + achievementsList[id].xp);
      
      // Effet de particules
      createParticles(20);
      
      setTimeout(() => setShowAchievement(null), 3000);
    }
  }, [achievements]);

  // Vérifier les achievements
  useEffect(() => {
    if (streak >= 3) unlockAchievement('streak_3');
    if (streak >= 5) unlockAchievement('streak_5');
    if (streak >= 10) unlockAchievement('streak_10');
    if (totalXP >= 1000) unlockAchievement('xp_1000');
    if (totalXP >= 5000) unlockAchievement('xp_5000');
    
    const pythonLevels = [1,2,3,4,5,6,7,8,9,10];
    const jsLevels = [11,12,13];
    const sqlLevels = [14,15];
    
    if (pythonLevels.every(l => completedLevels.includes(l))) unlockAchievement('python_master');
    if (jsLevels.every(l => completedLevels.includes(l))) unlockAchievement('js_master');
    if (sqlLevels.every(l => completedLevels.includes(l))) unlockAchievement('sql_master');
    if (completedLevels.length === 15) unlockAchievement('completionist');
  }, [streak, totalXP, completedLevels, unlockAchievement]);

  // Créer des particules d'effet
  const createParticles = (count) => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: ['#00ffff', '#ff00ff', '#ffff00', '#00ff00', '#ff6b6b'][Math.floor(Math.random() * 5)],
        size: Math.random() * 10 + 5,
        duration: Math.random() * 1 + 0.5
      });
    }
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 2000);
  };

  // Formater le temps
  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) return `${hrs}h ${mins}m`;
    if (mins > 0) return `${mins}m ${secs}s`;
    return `${secs}s`;
  };

  // Calculer le niveau du joueur basé sur l'XP
  const getPlayerLevel = () => {
    if (totalXP < 500) return { level: 1, title: 'Novice', next: 500 };
    if (totalXP < 1500) return { level: 2, title: 'Apprenti', next: 1500 };
    if (totalXP < 3000) return { level: 3, title: 'Développeur', next: 3000 };
    if (totalXP < 5000) return { level: 4, title: 'Hackeur', next: 5000 };
    if (totalXP < 8000) return { level: 5, title: 'Expert', next: 8000 };
    return { level: 6, title: 'Maître', next: null };
  };

  const lessons = {
    1: {
      title: "Variables Python",
      language: "Python",
      icon: "📦",
      steps: [
        {
          type: 'text',
          content: "Bienvenue hackeur !\n\nUne VARIABLE est comme une boîte qui stocke des données.\n\nElle a un NOM et une VALEUR.",
          visual: "📦"
        },
        {
          type: 'text',
          content: "Syntaxe Python :\n\nnom_variable = valeur\n\nExemple : age = 25",
          visual: "age = 25"
        },
        {
          type: 'interactive',
          content: "À vous ! Créez une variable 'pseudo' avec votre pseudo :",
          example: "pseudo = 'Alex'",
          check: (code) => code.includes('pseudo') && code.includes('=') && (code.includes('"') || code.includes("'"))
        },
        {
          type: 'quiz',
          question: "Dans : score = 100\n\nQu'est-ce que 'score' ?",
          options: ["La valeur", "Le nom de la variable", "Un nombre"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique Variables",
        tasks: [
          { instruction: "Créez 'ville' avec votre ville entre guillemets", check: (code) => code.includes('ville') && code.includes('=') && (code.includes('"') || code.includes("'")) },
          { instruction: "Créez 'age' avec un nombre (sans guillemets)", check: (code) => code.includes('age') && code.includes('=') && /\d/.test(code) }
        ]
      },
      challenge: {
        title: "DÉFI Variables",
        description: "Maîtrisez les variables !",
        task: "Créez 3 variables :\n- 'nom' avec un texte\n- 'niveau' avec le nombre 1\n- 'langage' avec 'Python'",
        hint: "Texte entre guillemets, nombres sans guillemets",
        solution: (code) => {
          const hasNom = code.includes('nom') && code.includes('=');
          const hasNiveau = code.includes('niveau') && /niveau\s*=\s*1/.test(code);
          const hasLangage = code.includes('langage') && code.includes('Python');
          return hasNom && hasNiveau && hasLangage;
        }
      }
    },
    2: {
      title: "Fonction print()",
      language: "Python",
      icon: "📢",
      steps: [
        {
          type: 'text',
          content: "print() affiche des infos à l'écran.\n\nC'est votre haut-parleur !\n\nSyntaxe : print('message')",
          visual: "📢"
        },
        {
          type: 'text',
          content: "Exemples :\n\nprint('Bonjour')\nprint(42)\n\nnom = 'Alex'\nprint(nom)",
          visual: "print('Hello!')"
        },
        {
          type: 'interactive',
          content: "Affichez 'Bonjour Code Quest!' avec print() :",
          example: "print('Bonjour Code Quest!')",
          check: (code) => code.includes('print') && (code.includes('"') || code.includes("'"))
        },
        {
          type: 'quiz',
          question: "Quelle est la différence ?\n\nprint('nom') vs print(nom)",
          options: ["Aucune", "Le 1er affiche 'nom', le 2e affiche la variable nom", "Le 2e ne marche pas"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique print()",
        tasks: [
          { instruction: "Créez 'message' et affichez-le avec print()", check: (code) => code.includes('message') && code.includes('print') && code.includes('=') },
          { instruction: "Affichez directement 'Python rocks!' avec print()", check: (code) => code.includes('print') && (code.includes('Python') || code.includes('rocks')) }
        ]
      },
      challenge: {
        title: "DÉFI print()",
        description: "Combinez variables et affichage",
        task: "1. Créez 'prenom' avec votre prénom\n2. Affichez 'Bienvenue' avec print()\n3. Affichez votre variable prenom avec print()",
        hint: "Faites 3 lignes séparées",
        solution: (code) => {
          const hasPrenom = code.includes('prenom') && code.includes('=');
          const hasBienvenue = code.includes('print') && code.includes('Bienvenue');
          const hasPrint = (code.match(/print/g) || []).length >= 2;
          return hasPrenom && hasBienvenue && hasPrint;
        }
      }
    },
    3: {
      title: "Opérations Math",
      language: "Python",
      icon: "🧮",
      steps: [
        {
          type: 'text',
          content: "Python = super calculatrice !\n\nOpérateurs :\n+ addition\n- soustraction\n* multiplication\n/ division",
          visual: "🧮"
        },
        {
          type: 'interactive',
          content: "Calculez 42 + 58 et stockez dans 'total' :",
          example: "total = 42 + 58",
          check: (code) => code.includes('total') && code.includes('42') && code.includes('58') && code.includes('+')
        },
        {
          type: 'quiz',
          question: "Que vaut x après :\n\nx = 10 * 3",
          options: ["13", "30", "103"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique Math",
        tasks: [
          { instruction: "Calculez 100 - 25 dans 'resultat'", check: (code) => code.includes('resultat') && code.includes('100') && code.includes('25') && code.includes('-') },
          { instruction: "Multipliez 7 par 8 dans 'produit'", check: (code) => code.includes('produit') && code.includes('7') && code.includes('8') && code.includes('*') }
        ]
      },
      challenge: {
        title: "DÉFI Math",
        description: "Calculez votre score total",
        task: "Vous avez 3 missions :\n- Mission 1 : 150 points\n- Mission 2 : 200 points\n- Mission 3 : 250 points\n\nCalculez le total dans 'score_total'",
        hint: "score_total = 150 + 200 + 250",
        solution: (code) => code.includes('score_total') && code.includes('+') && code.includes('=')
      }
    },
    4: {
      title: "Types de Données",
      language: "Python",
      icon: "🎭",
      steps: [
        {
          type: 'text',
          content: "3 types principaux en Python :\n\nint (entier) : 42, 100\nstr (texte) : 'Hello', 'Python'\nfloat (décimal) : 3.14, 19.99",
          visual: "🎭"
        },
        {
          type: 'text',
          content: "RÈGLE IMPORTANTE :\n\nTexte = guillemets ' ' ou \" \"\nNombres = PAS de guillemets\n\nExemple :\nnom = 'Alex'\nage = 25\nprix = 19.99",
          visual: "nom = 'Alex'\nage = 25"
        },
        {
          type: 'interactive',
          content: "Créez 'prix' avec un nombre décimal (ex: 19.99) :",
          example: "prix = 19.99",
          check: (code) => code.includes('prix') && code.includes('.') && /\d+\.\d+/.test(code)
        },
        {
          type: 'quiz',
          question: "Lequel est CORRECT ?",
          options: ["age = 25", "age = '25'", "Les deux fonctionnent pareil"],
          correct: 0
        }
      ],
      practice: {
        title: "Pratique Types",
        tasks: [
          { instruction: "Créez 'nombre' avec un entier (ex: 42)", check: (code) => code.includes('nombre') && /\d/.test(code) && !code.includes('.') },
          { instruction: "Créez 'texte' avec du texte entre guillemets", check: (code) => code.includes('texte') && (code.includes('"') || code.includes("'")) }
        ]
      },
      challenge: {
        title: "DÉFI Types",
        description: "Maîtrisez tous les types",
        task: "Créez 3 variables :\n- 'nom' : votre nom (texte)\n- 'age' : votre âge (entier)\n- 'taille' : votre taille en mètres (décimal, ex: 1.75)",
        hint: "Attention aux guillemets et au point décimal",
        solution: (code) => {
          const hasNom = code.includes('nom') && (code.includes('"') || code.includes("'"));
          const hasAge = code.includes('age') && /\d/.test(code);
          const hasTaille = code.includes('taille') && code.includes('.');
          return hasNom && hasAge && hasTaille;
        }
      }
    },
    5: {
      title: "Conditions if",
      language: "Python",
      icon: "🤔",
      steps: [
        {
          type: 'text',
          content: "if permet de prendre des décisions !\n\nStructure :\nif condition:\n    action\n\nATTENTION : indentation obligatoire (4 espaces)",
          visual: "🤔"
        },
        {
          type: 'text',
          content: "Comparateurs :\n> plus grand\n< plus petit\n>= plus grand ou égal\n<= plus petit ou égal\n== égal\n\nExemple :\nif score >= 100:\n    print('Win!')",
          visual: "if age > 18:\n    print('Majeur')"
        },
        {
          type: 'interactive',
          content: "Créez une condition :\nSi points > 50, affichez 'Gagné!' :",
          example: "if points > 50:\n    print('Gagné!')",
          check: (code) => code.includes('if') && code.includes('points') && code.includes('>') && code.includes('50')
        },
        {
          type: 'quiz',
          question: "Que signifie >= ?",
          options: ["Plus grand seulement", "Plus grand OU égal", "Égal seulement"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique if",
        tasks: [
          { instruction: "Si score > 100, affichez 'Top joueur!'", check: (code) => code.includes('if') && code.includes('score') && code.includes('>') && code.includes('100') },
          { instruction: "Si niveau == 5, affichez 'Maximum!'", check: (code) => code.includes('if') && code.includes('niveau') && code.includes('==') && code.includes('5') }
        ]
      },
      challenge: {
        title: "🏆 BOSS Python Niveau 1",
        description: "Défi ultime du chapitre 1",
        task: "Créez un mini-programme :\n\n1. Variable score = 90\n2. Si score > 80, affichez 'Excellent!'\n3. Si score > 50, affichez 'Bien!'",
        hint: "Faites 2 conditions if séparées avec indentation",
        solution: (code) => {
          const hasScore = code.includes('score') && code.includes('90');
          const hasIf80 = code.includes('if') && code.includes('80') && code.includes('Excellent');
          const hasIf50 = code.includes('50') && code.includes('Bien');
          return hasScore && hasIf80 && hasIf50;
        }
      }
    },
    6: {
      title: "Boucle while",
      language: "Python",
      icon: "🔄",
      steps: [
        {
          type: 'text',
          content: "while répète tant que la condition est vraie !\n\nStructure :\nwhile condition:\n    action\n    incrémentation",
          visual: "🔄"
        },
        {
          type: 'text',
          content: "Exemple complet :\n\ni = 1\nwhile i <= 5:\n    print(i)\n    i = i + 1\n\nAffiche : 1, 2, 3, 4, 5",
          visual: "i = 1\nwhile i <= 5:\n    print(i)\n    i = i + 1"
        },
        {
          type: 'interactive',
          content: "Créez une boucle qui compte de 1 à 3 :",
          example: "i = 1\nwhile i <= 3:\n    print(i)\n    i = i + 1",
          check: (code) => code.includes('while') && code.includes('<=') && code.includes('print')
        },
        {
          type: 'quiz',
          question: "Pourquoi i = i + 1 est important ?",
          options: ["Pour afficher i", "Pour incrémenter i et éviter une boucle infinie", "Pour comparer i"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique while",
        tasks: [
          { instruction: "Boucle de 0 à 5 avec while", check: (code) => code.includes('while') && code.includes('<=') && code.includes('5') },
          { instruction: "Affichez chaque nombre dans la boucle", check: (code) => code.includes('while') && code.includes('print') }
        ]
      },
      challenge: {
        title: "DÉFI while",
        description: "Compteur intelligent",
        task: "Créez une boucle qui affiche les nombres pairs de 2 à 10\n(Résultat : 2, 4, 6, 8, 10)",
        hint: "Commencez à i = 2 et incrémentez par 2",
        solution: (code) => {
          const hasWhile = code.includes('while');
          const hasPrint = code.includes('print');
          const hasIncrement = code.includes('+ 2') || code.includes('+= 2');
          return hasWhile && hasPrint && hasIncrement;
        }
      }
    },
    7: {
      title: "Boucle for",
      language: "Python",
      icon: "➿",
      steps: [
        {
          type: 'text',
          content: "for parcourt une séquence automatiquement !\n\nPlus simple que while pour compter.\n\nStructure :\nfor i in range(n):\n    action",
          visual: "➿"
        },
        {
          type: 'text',
          content: "range() génère des nombres :\n\nrange(5) = 0, 1, 2, 3, 4\nrange(1, 6) = 1, 2, 3, 4, 5\nrange(0, 10, 2) = 0, 2, 4, 6, 8",
          visual: "for i in range(5):\n    print(i)"
        },
        {
          type: 'interactive',
          content: "Affichez les nombres de 0 à 4 avec for et range :",
          example: "for i in range(5):\n    print(i)",
          check: (code) => code.includes('for') && code.includes('range') && code.includes('print')
        },
        {
          type: 'quiz',
          question: "Combien de nombres génère range(10) ?",
          options: ["9 nombres", "10 nombres", "11 nombres"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique for",
        tasks: [
          { instruction: "Boucle for avec range(7)", check: (code) => code.includes('for') && code.includes('range') && code.includes('7') },
          { instruction: "Affichez chaque nombre i", check: (code) => code.includes('for') && code.includes('print') && code.includes('i') }
        ]
      },
      challenge: {
        title: "DÉFI for",
        description: "Table de multiplication",
        task: "Affichez la table de 5 de 1 à 10 :\n5 x 1 = 5\n5 x 2 = 10\n...\n5 x 10 = 50\n\nUtilisez : print(5 * i)",
        hint: "for i in range(1, 11): car range va de 1 à 10 inclus",
        solution: (code) => {
          const hasFor = code.includes('for');
          const hasRange = code.includes('range');
          const hasMult = code.includes('5 *') || code.includes('* 5');
          return hasFor && hasRange && hasMult;
        }
      }
    },
    8: {
      title: "Listes Python",
      language: "Python",
      icon: "📋",
      steps: [
        {
          type: 'text',
          content: "Les listes stockent plusieurs valeurs !\n\nSyntaxe :\nliste = [valeur1, valeur2, valeur3]\n\nExemple :\nfruits = ['pomme', 'banane', 'orange']",
          visual: "📋"
        },
        {
          type: 'text',
          content: "Accéder aux éléments avec [index] :\n\nfruits = ['pomme', 'banane', 'orange']\n\nfruits[0] = 'pomme'\nfruits[1] = 'banane'\nfruits[2] = 'orange'\n\nATTENTION : index commence à 0 !",
          visual: "liste[0]"
        },
        {
          type: 'interactive',
          content: "Créez une liste 'langages' avec Python, JavaScript, SQL :",
          example: "langages = ['Python', 'JavaScript', 'SQL']",
          check: (code) => code.includes('langages') && code.includes('[') && code.includes(']') && code.includes('Python')
        },
        {
          type: 'quiz',
          question: "Dans : notes = [10, 20, 30]\n\nQue vaut notes[1] ?",
          options: ["10", "20", "30"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique Listes",
        tasks: [
          { instruction: "Créez 'notes' avec 3 nombres", check: (code) => code.includes('notes') && code.includes('[') && code.includes(']') },
          { instruction: "Affichez le 1er élément avec [0]", check: (code) => code.includes('[0]') && code.includes('print') }
        ]
      },
      challenge: {
        title: "DÉFI Listes",
        description: "Manipulation complète",
        task: "1. Créez jeux = ['Zelda', 'Mario', 'Pokemon']\n2. Affichez le 2e jeu (index 1)\n3. Affichez le dernier jeu (index 2)",
        hint: "Utilisez print(jeux[1]) et print(jeux[2])",
        solution: (code) => {
          const hasJeux = code.includes('jeux') && code.includes('[') && code.includes('Zelda');
          const hasIndex1 = code.includes('[1]');
          const hasIndex2 = code.includes('[2]');
          return hasJeux && hasIndex1 && hasIndex2;
        }
      }
    },
    9: {
      title: "Fonctions Python",
      language: "Python",
      icon: "⚙️",
      steps: [
        {
          type: 'text',
          content: "Les fonctions = code réutilisable !\n\nStructure :\ndef nom_fonction():\n    code\n\nExemple :\ndef saluer():\n    print('Bonjour!')",
          visual: "⚙️"
        },
        {
          type: 'text',
          content: "Fonctions avec paramètres et return :\n\ndef doubler(x):\n    return x * 2\n\nresultat = doubler(5)\nprint(resultat)  # 10",
          visual: "def doubler(x):\n    return x * 2"
        },
        {
          type: 'interactive',
          content: "Créez fonction 'dire_bonjour' qui affiche 'Bonjour!' :",
          example: "def dire_bonjour():\n    print('Bonjour!')",
          check: (code) => code.includes('def') && code.includes('dire_bonjour') && code.includes('print')
        },
        {
          type: 'quiz',
          question: "Que fait return ?",
          options: ["Affiche la valeur", "Renvoie une valeur", "Arrête le programme"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique Fonctions",
        tasks: [
          { instruction: "Fonction 'carre' avec return x * x", check: (code) => code.includes('def') && code.includes('carre') && code.includes('return') },
          { instruction: "Fonction avec un paramètre", check: (code) => code.includes('def') && code.includes('(') && code.includes(')') }
        ]
      },
      challenge: {
        title: "DÉFI Fonctions",
        description: "Fonction complète avec calcul",
        task: "Créez 'calculer_moyenne' qui :\n- Prend 2 paramètres (a, b)\n- Return la moyenne : (a + b) / 2",
        hint: "def calculer_moyenne(a, b):\n    return (a + b) / 2",
        solution: (code) => {
          const hasDef = code.includes('def') && code.includes('calculer_moyenne');
          const hasParams = code.includes('(a') || code.includes('a,');
          const hasReturn = code.includes('return') && code.includes('/');
          return hasDef && hasParams && hasReturn;
        }
      }
    },
    10: {
      title: "Dictionnaires",
      language: "Python",
      icon: "📚",
      steps: [
        {
          type: 'text',
          content: "Dictionnaires = paires clé:valeur !\n\nStructure :\ndict = {'clé': 'valeur'}\n\nExemple :\njoueur = {\n    'nom': 'Alex',\n    'score': 100,\n    'niveau': 5\n}",
          visual: "📚"
        },
        {
          type: 'interactive',
          content: "Créez 'perso' avec nom et niveau :",
          example: "perso = {'nom': 'Hero', 'niveau': 5}",
          check: (code) => code.includes('perso') && code.includes('{') && code.includes(':') && code.includes('}')
        },
        {
          type: 'quiz',
          question: "Comment accéder à une valeur ?",
          options: ["dict[0]", "dict['clé']", "dict.clé"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique Dictionnaires",
        tasks: [
          { instruction: "Créez dict avec 2 paires clé:valeur", check: (code) => code.includes('{') && code.includes(':') && (code.match(/:/g) || []).length >= 2 },
          { instruction: "Affichez une valeur avec ['clé']", check: (code) => code.includes('[') && code.includes("'") && code.includes('print') }
        ]
      },
      challenge: {
        title: "🏆 BOSS Python Niveau 2",
        description: "Profil de joueur complet",
        task: "Créez dictionnaire 'profil' avec :\n- 'pseudo': votre pseudo\n- 'niveau': 10\n- 'points': 500\n\nPuis affichez le pseudo avec print(profil['pseudo'])",
        hint: "profil = {'pseudo': 'nom', 'niveau': 10, 'points': 500}",
        solution: (code) => {
          const hasProfil = code.includes('profil') && code.includes('{');
          const hasPseudo = code.includes('pseudo');
          const hasNiveau = code.includes('niveau');
          const hasPoints = code.includes('points');
          const hasPrint = code.includes('print') && code.includes('[');
          return hasProfil && hasPseudo && hasNiveau && hasPoints && hasPrint;
        }
      }
    },
    11: {
      title: "JavaScript Variables",
      language: "JavaScript",
      icon: "⚡",
      steps: [
        {
          type: 'text',
          content: "Bienvenue en JavaScript !\n\nLangage du web, syntaxe différente de Python.\n\nDéclarations :\nlet = variable modifiable\nconst = constante",
          visual: "⚡"
        },
        {
          type: 'text',
          content: "Exemples :\n\nlet age = 25;\nconst PI = 3.14;\nlet nom = 'Alex';\n\nATTENTION : point-virgule à la fin !",
          visual: "let nom = 'Alex';"
        },
        {
          type: 'interactive',
          content: "Créez variable 'pseudo' avec let :",
          example: "let pseudo = 'Gamer';",
          check: (code) => code.includes('let') && code.includes('pseudo') && code.includes('=')
        },
        {
          type: 'quiz',
          question: "Quelle déclaration pour une constante ?",
          options: ["let", "const", "var"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique JS Variables",
        tasks: [
          { instruction: "Créez let score = 0;", check: (code) => code.includes('let') && code.includes('score') && code.includes('0') },
          { instruction: "Créez const MAX = 100;", check: (code) => code.includes('const') && code.includes('MAX') && code.includes('100') }
        ]
      },
      challenge: {
        title: "DÉFI JS Variables",
        description: "Déclarations JavaScript",
        task: "Créez :\n- let joueur = 'nom';\n- const LIMITE = 50;\n- let points = 10;",
        hint: "Attention aux point-virgules et let/const",
        solution: (code) => {
          const hasJoueur = code.includes('let joueur') && code.includes('=');
          const hasLimite = code.includes('const LIMITE') && code.includes('50');
          const hasPoints = code.includes('let points') && code.includes('10');
          return hasJoueur && hasLimite && hasPoints;
        }
      }
    },
    12: {
      title: "Fonctions JS",
      language: "JavaScript",
      icon: "🚀",
      steps: [
        {
          type: 'text',
          content: "Fonctions JavaScript : 2 syntaxes\n\nClassique :\nfunction nom() { }\n\nFlèche (moderne) :\nconst nom = () => { }",
          visual: "🚀"
        },
        {
          type: 'text',
          content: "Exemples :\n\n// Classique\nfunction saluer() {\n  console.log('Hello');\n}\n\n// Flèche\nconst doubler = (x) => {\n  return x * 2;\n}\n\n// Flèche courte\nconst carre = x => x * x;",
          visual: "const add = (a,b) => a + b"
        },
        {
          type: 'interactive',
          content: "Créez fonction flèche 'addition' (a, b) => a + b :",
          example: "const addition = (a, b) => a + b;",
          check: (code) => code.includes('=>') && code.includes('addition') && code.includes('a') && code.includes('b')
        },
        {
          type: 'quiz',
          question: "Quelle syntaxe est moderne ?",
          options: ["function nom()", "const nom = () =>", "def nom()"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique Fonctions JS",
        tasks: [
          { instruction: "Fonction flèche 'carre' : x => x * x", check: (code) => code.includes('=>') && code.includes('carre') && code.includes('*') },
          { instruction: "Utilisez const pour la déclarer", check: (code) => code.includes('const') && code.includes('=>') }
        ]
      },
      challenge: {
        title: "DÉFI Fonctions JS",
        description: "Fonction complète",
        task: "Créez fonction flèche 'calculerScore' :\n- Paramètres : base, bonus\n- Return : base + bonus * 2",
        hint: "const calculerScore = (base, bonus) => base + bonus * 2;",
        solution: (code) => {
          const hasConst = code.includes('const') && code.includes('calculerScore');
          const hasArrow = code.includes('=>');
          const hasMult = code.includes('* 2') || code.includes('*2');
          return hasConst && hasArrow && hasMult;
        }
      }
    },
    13: {
      title: "Arrays JS",
      language: "JavaScript",
      icon: "📊",
      steps: [
        {
          type: 'text',
          content: "Arrays (tableaux) = comme les listes Python\n\nSyntaxe :\nlet arr = [1, 2, 3];\n\nExemple :\nlet fruits = ['pomme', 'banane'];",
          visual: "📊"
        },
        {
          type: 'text',
          content: "Méthodes utiles :\n\n.push(x) - ajoute x\n.pop() - retire dernier\n.length - taille\n\nExemple :\nlet nums = [1, 2];\nnums.push(3);  // [1,2,3]\nlet taille = nums.length;  // 3",
          visual: "arr.push(4)"
        },
        {
          type: 'interactive',
          content: "Créez array 'nombres' avec [1, 2, 3] :",
          example: "let nombres = [1, 2, 3];",
          check: (code) => code.includes('let') && code.includes('nombres') && code.includes('[') && code.includes(']')
        },
        {
          type: 'quiz',
          question: "Comment ajouter un élément ?",
          options: [".add()", ".push()", ".append()"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique Arrays",
        tasks: [
          { instruction: "Créez array avec 5 nombres", check: (code) => code.includes('[') && code.includes(']') && (code.match(/\d/g) || []).length >= 5 },
          { instruction: "Utilisez .push() pour ajouter", check: (code) => code.includes('.push') && code.includes('(') }
        ]
      },
      challenge: {
        title: "🏆 BOSS JavaScript",
        description: "Manipulation complète",
        task: "1. Créez vide : let stack = [];\n2. Ajoutez 3 nombres avec push\n3. Utilisez .length pour afficher la taille",
        hint: "stack.push(10);\nstack.push(20);\nstack.push(30);\nconsole.log(stack.length);",
        solution: (code) => {
          const hasStack = code.includes('stack') && code.includes('[]');
          const hasPush = (code.match(/\.push/g) || []).length >= 3;
          const hasLength = code.includes('.length');
          return hasStack && hasPush && hasLength;
        }
      }
    },
    14: {
      title: "SQL SELECT",
      language: "SQL",
      icon: "🗄️",
      steps: [
        {
          type: 'text',
          content: "SQL = langage des bases de données !\n\nSELECT récupère des données.\n\nSyntaxe de base :\nSELECT colonnes FROM table;",
          visual: "🗄️"
        },
        {
          type: 'text',
          content: "Exemples :\n\nSELECT * FROM users;\n(* = toutes les colonnes)\n\nSELECT nom, age FROM personnes;\n(colonnes spécifiques)",
          visual: "SELECT * FROM users;"
        },
        {
          type: 'interactive',
          content: "Sélectionnez tout de la table 'joueurs' :",
          example: "SELECT * FROM joueurs;",
          check: (code) => code.includes('SELECT') && code.includes('*') && code.includes('FROM') && code.includes('joueurs')
        },
        {
          type: 'quiz',
          question: "Que signifie * dans SELECT * ?",
          options: ["Rien", "Toutes les colonnes", "Multiplication"],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique SELECT",
        tasks: [
          { instruction: "SELECT nom FROM clients;", check: (code) => code.includes('SELECT') && code.includes('nom') && code.includes('FROM') && code.includes('clients') },
          { instruction: "SELECT avec 2 colonnes séparées par virgule", check: (code) => code.includes('SELECT') && code.includes(',') && code.includes('FROM') }
        ]
      },
      challenge: {
        title: "DÉFI SELECT",
        description: "Requête complète",
        task: "Sélectionnez pseudo, score, niveau\nde la table 'classement'",
        hint: "SELECT col1, col2, col3 FROM table;",
        solution: (code) => {
          const hasSelect = code.includes('SELECT');
          const hasPseudo = code.includes('pseudo');
          const hasScore = code.includes('score');
          const hasNiveau = code.includes('niveau');
          const hasFrom = code.includes('FROM') && code.includes('classement');
          return hasSelect && hasPseudo && hasScore && hasNiveau && hasFrom;
        }
      }
    },
    15: {
      title: "SQL WHERE + BOSS FINAL",
      language: "SQL",
      icon: "🏆",
      steps: [
        {
          type: 'text',
          content: "WHERE filtre les résultats !\n\nSyntaxe :\nSELECT * FROM table WHERE condition;\n\nExemple :\nSELECT * FROM users WHERE age > 18;",
          visual: "🏆"
        },
        {
          type: 'interactive',
          content: "Sélectionnez joueurs avec score > 100 :",
          example: "SELECT * FROM joueurs WHERE score > 100;",
          check: (code) => code.includes('SELECT') && code.includes('WHERE') && code.includes('score') && code.includes('>')
        },
        {
          type: 'quiz',
          question: "Opérateur pour 'égal' en SQL ?",
          options: ["==", "=", "==="],
          correct: 1
        }
      ],
      practice: {
        title: "Pratique WHERE",
        tasks: [
          { instruction: "WHERE avec opérateur >", check: (code) => code.includes('WHERE') && code.includes('>') },
          { instruction: "WHERE avec opérateur =", check: (code) => code.includes('WHERE') && code.includes('=') && !code.includes('==') }
        ]
      },
      challenge: {
        title: "🏆 BOSS FINAL CODE QUEST",
        description: "Défi ultime multi-langages !",
        task: "Prouvez votre maîtrise en combinant les 3 langages :\n\n1. Python: fonction calcul(a,b) qui return a+b\n2. JavaScript: const max = (x,y) => x>y ? x : y;\n3. SQL: SELECT * FROM winners WHERE score >= 1000;",
        hint: "3 sections séparées, chaque langage correct",
        solution: (code) => {
          const hasPython = code.includes('def') && code.includes('return') && code.includes('+');
          const hasJS = code.includes('const') && code.includes('=>');
          const hasSQL = code.includes('SELECT') && code.includes('WHERE') && code.includes('>=');
          return hasPython && hasJS && hasSQL;
        }
      }
    }
  };

  const currentLesson = lessons[currentLevel];

  const executePlayground = () => {
    const lines = playgroundCode.split('\n');
    const output = [];
    
    lines.forEach(line => {
      const trimmed = line.trim();
      if (trimmed.includes('print(') || trimmed.includes('console.log(')) {
        const match = trimmed.match(/print\((.*?)\)|console\.log\((.*?)\)/);
        if (match) {
          const content = (match[1] || match[2]).replace(/['"]/g, '').trim();
          output.push('>>> ' + content);
        }
      } else if (trimmed.includes('=') && !trimmed.includes('==') && !trimmed.startsWith('#') && !trimmed.startsWith('//')) {
        const parts = trimmed.split('=');
        if (parts.length >= 2) {
          const varName = parts[0].trim().replace(/let |const |var |def /g, '');
          output.push('✓ ' + varName + ' créé');
        }
      }
    });
    
    setPlaygroundOutput(output.join('\n') || '✅ Code exécuté sans erreur!');
  };

  const nextLessonStep = () => {
    setStreak(prev => prev + 1);
    if (streak + 1 > maxStreak) setMaxStreak(streak + 1);
    
    if (lessonStep < currentLesson.steps.length - 1) {
      setLessonStep(lessonStep + 1);
    } else {
      setPhase('practice');
      setLessonStep(0);
      setPlaygroundCode('');
    }
  };

  const checkQuizAnswer = () => {
    const currentStep = currentLesson.steps[lessonStep];
    if (parseInt(quizAnswer) === currentStep.correct) {
      setFeedback('✅ Parfait!');
      setTotalXP(prev => prev + 25);
      createParticles(10);
      setTimeout(() => {
        setFeedback('');
        setQuizAnswer('');
        nextLessonStep();
      }, 1000);
    } else {
      setFeedback('❌ Réessayez!');
      setStreak(0);
      setTimeout(() => setFeedback(''), 1500);
    }
  };

  const checkPractice = (taskIndex) => {
    const task = currentLesson.practice.tasks[taskIndex];
    if (task.check(playgroundCode)) {
      setFeedback('✅ Exercice réussi!');
      setTotalXP(prev => prev + 50);
      setStreak(prev => prev + 1);
      createParticles(15);
      setPracticeAttempts(practiceAttempts + 1);
      
      if (!achievements.includes('first_code')) {
        unlockAchievement('first_code');
      }
      
      if (practiceAttempts + 1 >= currentLesson.practice.tasks.length) {
        setTimeout(() => {
          setPhase('challenge');
          setPlaygroundCode('');
          setFeedback('');
        }, 1500);
      } else {
        setTimeout(() => {
          setPlaygroundCode('');
          setFeedback('');
        }, 1500);
      }
    } else {
      setFeedback('❌ Pas encore! Relisez la consigne.');
      setStreak(0);
      setTimeout(() => setFeedback(''), 2000);
    }
  };

  const checkChallenge = () => {
    if (!userCode.trim()) {
      setFeedback('❌ Écrivez du code d\'abord!');
      return;
    }

    if (currentLesson.challenge.solution(userCode)) {
      setShowSuccess(true);
      const isBoss = currentLevel === 5 || currentLevel === 10 || currentLevel === 13 || currentLevel === 15;
      const basePoints = currentLevel === 15 ? 500 : isBoss ? 300 : 200;
      const streakBonus = Math.min(streak * 10, 100);
      const totalPoints = basePoints + streakBonus;
      
      setScore(score + totalPoints);
      setTotalXP(prev => prev + totalPoints);
      setStreak(prev => prev + 1);
      createParticles(30);
      
      if (isBoss && !achievements.includes('boss_killer')) {
        unlockAchievement('boss_killer');
      }
      
      if (!showHint && !achievements.includes('no_hints')) {
        unlockAchievement('no_hints');
      }
      
      if (!completedLevels.includes(currentLevel)) {
        setCompletedLevels([...completedLevels, currentLevel]);
      }
      
      setCodeHistory(prev => [...prev, { level: currentLevel, code: userCode, date: new Date().toISOString() }]);
      
      setTimeout(() => {
        if (currentLevel < 15) {
          setCurrentLevel(currentLevel + 1);
          resetLevel();
        } else {
          setPhase('completed');
        }
      }, 3000);
    } else {
      setFeedback('❌ Pas tout à fait... Vérifiez votre code!');
      setStreak(0);
      setLives(lives - 1);
      if (lives <= 1) {
        setTimeout(() => {
          setFeedback('💔 Plus de vies! Recommencez le défi.');
          setLives(3);
        }, 1500);
      }
      setTimeout(() => setFeedback(''), 2000);
    }
  };

  const resetLevel = () => {
    setPhase('lesson');
    setLessonStep(0);
    setUserCode('');
    setPlaygroundCode('');
    setFeedback('');
    setShowSuccess(false);
    setLives(3);
    setPracticeAttempts(0);
    setQuizAnswer('');
    setShowHint(false);
  };

  const goToMenu = () => {
    setPhase('menu');
    resetLevel();
  };

  const selectLevel = (level) => {
    if (level <= currentLevel || completedLevels.includes(level - 1)) {
      setCurrentLevel(level);
      setPhase('lesson');
      resetLevel();
    }
  };

  const playerInfo = getPlayerLevel();

  // Composant Particules
  const ParticleEffect = () => (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full animate-ping"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDuration: `${p.duration}s`
          }}
        />
      ))}
    </div>
  );

  // Notification Achievement
  const AchievementNotification = () => {
    if (!showAchievement) return null;
    return (
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-4 rounded-xl shadow-2xl border-2 border-yellow-300">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{showAchievement.icon}</span>
            <div>
              <div className="text-sm text-yellow-100">Achievement Débloqué!</div>
              <div className="font-bold text-white text-lg">{showAchievement.name}</div>
              <div className="text-xs text-yellow-200">+{showAchievement.xp} XP</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Modal Settings
  const SettingsModal = () => {
    if (!showSettings) return null;
    return (
      <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
        <div className="bg-gray-900 border-2 border-cyan-500 rounded-2xl p-6 max-w-md w-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-cyan-400">⚙️ Paramètres</h2>
            <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-800 rounded-lg">
              <span>Effets visuels</span>
              <button 
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-lg ${soundEnabled ? 'bg-cyan-500' : 'bg-gray-600'}`}
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
            </div>
            
            <div className="p-3 bg-gray-800 rounded-lg">
              <div className="mb-2">Difficulté</div>
              <div className="flex gap-2">
                {['easy', 'normal', 'hard'].map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`flex-1 py-2 rounded-lg capitalize ${
                      difficulty === d ? 'bg-cyan-500' : 'bg-gray-700'
                    }`}
                  >
                    {d === 'easy' ? 'Facile' : d === 'normal' ? 'Normal' : 'Difficile'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Modal Stats
  const StatsModal = () => {
    if (!showStats) return null;
    return (
      <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
        <div className="bg-gray-900 border-2 border-purple-500 rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-purple-400">📊 Statistiques</h2>
            <button onClick={() => setShowStats(false)} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-cyan-400">{totalXP}</div>
                <div className="text-sm text-gray-400">XP Total</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-yellow-400">{score}</div>
                <div className="text-sm text-gray-400">Score</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-orange-400">{maxStreak}</div>
                <div className="text-sm text-gray-400">Meilleur Streak</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-green-400">{completedLevels.length}/15</div>
                <div className="text-sm text-gray-400">Niveaux</div>
              </div>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-sm text-gray-400 mb-2">Temps de jeu</div>
              <div className="text-2xl font-bold text-purple-400">{formatTime(timeSpent)}</div>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-sm text-gray-400 mb-3">Achievements ({achievements.length}/{Object.keys(achievementsList).length})</div>
              <div className="flex flex-wrap gap-2">
                {Object.values(achievementsList).map(a => (
                  <div 
                    key={a.id}
                    className={`text-2xl ${achievements.includes(a.id) ? '' : 'grayscale opacity-30'}`}
                    title={a.name}
                  >
                    {a.icon}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // MENU PRINCIPAL
  if (phase === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white p-3 sm:p-4 relative overflow-hidden">
        <ParticleEffect />
        <AchievementNotification />
        <SettingsModal />
        <StatsModal />
        
        {/* Effet de grille cyberpunk */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header avec profil */}
          <div className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 p-1 rounded-xl mb-6">
            <div className="bg-gray-900/95 p-4 rounded-xl">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    CODE QUEST
                  </h1>
                  <p className="text-gray-400 text-sm">Digital Frontier v2.0</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <button onClick={() => setShowStats(true)} className="bg-gray-800 hover:bg-gray-700 p-2 rounded-lg">
                    <Award className="w-5 h-5 text-purple-400" />
                  </button>
                  <button onClick={() => setShowSettings(true)} className="bg-gray-800 hover:bg-gray-700 p-2 rounded-lg">
                    <Settings className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>
              
              {/* Barre de niveau joueur */}
              <div className="mt-4 bg-gray-800 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center font-bold">
                      {playerInfo.level}
                    </div>
                    <div>
                      <div className="font-semibold">{playerInfo.title}</div>
                      <div className="text-xs text-gray-400">{totalXP} XP</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span>{streak}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      <span>{score}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-cyan-500" />
                      <span>{formatTime(timeSpent)}</span>
                    </div>
                  </div>
                </div>
                {playerInfo.next && (
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all"
                      style={{ width: `${(totalXP / playerInfo.next) * 100}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Niveaux Python */}
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-2xl">🐍</span>
              <span className="text-blue-400">Python</span>
              <span className="text-sm text-gray-500">(1-10)</span>
            </h2>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {[1,2,3,4,5,6,7,8,9,10].map(level => {
                const lesson = lessons[level];
                const isCompleted = completedLevels.includes(level);
                const isCurrent = level === currentLevel;
                const isLocked = level > currentLevel && !completedLevels.includes(level - 1);
                const isBoss = level === 5 || level === 10;
                
                return (
                  <button
                    key={level}
                    onClick={() => selectLevel(level)}
                    disabled={isLocked}
                    className={`relative aspect-square rounded-lg flex flex-col items-center justify-center transition-all ${
                      isCurrent ? 'bg-gradient-to-br from-cyan-500 to-blue-500 scale-110 shadow-lg shadow-cyan-500/50' :
                      isCompleted ? 'bg-green-700/80 hover:bg-green-600' :
                      isLocked ? 'bg-gray-800/50 cursor-not-allowed' :
                      'bg-blue-700/80 hover:bg-blue-600'
                    } ${isBoss ? 'ring-2 ring-yellow-400' : ''}`}
                  >
                    <span className="text-lg">{lesson.icon}</span>
                    <span className="text-xs font-bold">{level}</span>
                    {isCompleted && <Check className="absolute top-1 right-1 w-3 h-3 text-green-300" />}
                    {isBoss && !isCompleted && <Star className="absolute -top-1 -right-1 w-4 h-4 text-yellow-400 fill-yellow-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Niveaux JavaScript */}
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span className="text-yellow-400">JavaScript</span>
              <span className="text-sm text-gray-500">(11-13)</span>
            </h2>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {[11,12,13].map(level => {
                const lesson = lessons[level];
                const isCompleted = completedLevels.includes(level);
                const isCurrent = level === currentLevel;
                const isLocked = level > currentLevel && !completedLevels.includes(level - 1);
                const isBoss = level === 13;
                
                return (
                  <button
                    key={level}
                    onClick={() => selectLevel(level)}
                    disabled={isLocked}
                    className={`relative aspect-square rounded-lg flex flex-col items-center justify-center transition-all ${
                      isCurrent ? 'bg-gradient-to-br from-yellow-500 to-orange-500 scale-110 shadow-lg shadow-yellow-500/50' :
                      isCompleted ? 'bg-green-700/80 hover:bg-green-600' :
                      isLocked ? 'bg-gray-800/50 cursor-not-allowed' :
                      'bg-yellow-700/80 hover:bg-yellow-600'
                    } ${isBoss ? 'ring-2 ring-red-400' : ''}`}
                  >
                    <span className="text-lg">{lesson.icon}</span>
                    <span className="text-xs font-bold">{level}</span>
                    {isCompleted && <Check className="absolute top-1 right-1 w-3 h-3 text-green-300" />}
                    {isBoss && !isCompleted && <Star className="absolute -top-1 -right-1 w-4 h-4 text-red-400 fill-red-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Niveaux SQL */}
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-2xl">🗄️</span>
              <span className="text-purple-400">SQL</span>
              <span className="text-sm text-gray-500">(14-15)</span>
            </h2>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {[14,15].map(level => {
                const lesson = lessons[level];
                const isCompleted = completedLevels.includes(level);
                const isCurrent = level === currentLevel;
                const isLocked = level > currentLevel && !completedLevels.includes(level - 1);
                const isBoss = level === 15;
                
                return (
                  <button
                    key={level}
                    onClick={() => selectLevel(level)}
                    disabled={isLocked}
                    className={`relative aspect-square rounded-lg flex flex-col items-center justify-center transition-all ${
                      isCurrent ? 'bg-gradient-to-br from-purple-500 to-pink-500 scale-110 shadow-lg shadow-purple-500/50' :
                      isCompleted ? 'bg-green-700/80 hover:bg-green-600' :
                      isLocked ? 'bg-gray-800/50 cursor-not-allowed' :
                      'bg-purple-700/80 hover:bg-purple-600'
                    } ${isBoss ? 'ring-2 ring-pink-400 animate-pulse' : ''}`}
                  >
                    <span className="text-lg">{lesson.icon}</span>
                    <span className="text-xs font-bold">{level}</span>
                    {isCompleted && <Check className="absolute top-1 right-1 w-3 h-3 text-green-300" />}
                    {isBoss && !isCompleted && <span className="absolute -top-2 text-xs">👑</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="space-y-3">
            <button
              onClick={() => setPhase('lesson')}
              className="w-full bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-400 hover:via-emerald-400 hover:to-teal-400 py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3 shadow-lg shadow-green-500/30 transition-all hover:scale-[1.02]"
            >
              <Play className="w-6 h-6" />
              Continuer Niveau {currentLevel}
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowStats(true)}
                className="bg-purple-700/80 hover:bg-purple-600 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <Award className="w-5 h-5" />
                Achievements
              </button>
              <button
                onClick={() => {
                  if (confirm('Réinitialiser toute la progression ?')) {
                    localStorage.removeItem('codequest_v2_progress');
                    window.location.reload();
                  }
                }}
                className="bg-gray-700/80 hover:bg-gray-600 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LESSON MODE
  if (phase === 'lesson') {
    const currentStep = currentLesson.steps[lessonStep];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white p-2 sm:p-4">
        <ParticleEffect />
        <AchievementNotification />
        
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-0.5 rounded-xl mb-4">
            <div className="bg-gray-900/95 p-3 sm:p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <button onClick={goToMenu} className="bg-gray-700 p-2 rounded-lg hover:bg-gray-600 transition-colors">
                    <Home className="w-4 h-4" />
                  </button>
                  <BookOpen className="w-5 h-5 text-indigo-400" />
                  <h1 className="text-base sm:text-xl font-bold text-indigo-400">
                    Niv.{currentLevel} : {currentLesson.title}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  {streak > 0 && (
                    <div className="flex items-center gap-1 bg-orange-500/20 px-2 py-1 rounded-lg">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-bold text-orange-400">{streak}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-gray-300">Étape {lessonStep + 1}/{currentLesson.steps.length}</span>
                <span className="bg-purple-900 px-2 py-1 rounded text-purple-300">{currentLesson.language}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-gray-800/90 border border-indigo-500/50 rounded-xl p-4 sm:p-8 backdrop-blur">
            {currentStep.type === 'text' && (
              <div className="text-center">
                <div className="text-5xl sm:text-7xl mb-4 sm:mb-6 animate-bounce">{currentStep.visual}</div>
                <div className="text-base sm:text-xl text-gray-100 mb-4 sm:mb-6 whitespace-pre-line leading-relaxed">
                  {currentStep.content}
                </div>
                {currentStep.visual && (currentStep.visual.includes('=') || currentStep.visual.includes('SELECT')) && (
                  <div className="bg-black/80 p-4 sm:p-6 rounded-xl border border-green-500/30">
                    <code className="text-green-400 text-sm sm:text-2xl whitespace-pre font-mono">{currentStep.visual}</code>
                  </div>
                )}
              </div>
            )}

            {currentStep.type === 'interactive' && (
              <div>
                <p className="text-base sm:text-xl text-gray-100 mb-4 sm:mb-6 leading-relaxed">{currentStep.content}</p>
                <div className="bg-yellow-900/50 border border-yellow-500/50 p-3 sm:p-4 rounded-xl mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                    <span className="font-semibold text-sm sm:text-base text-yellow-300">Exemple :</span>
                  </div>
                  <code className="text-green-400 text-sm sm:text-lg block font-mono">{currentStep.example}</code>
                </div>
                <textarea
                  value={playgroundCode}
                  onChange={(e) => setPlaygroundCode(e.target.value)}
                  className="w-full h-32 sm:h-40 bg-black/80 text-green-400 text-sm sm:text-base font-mono p-3 sm:p-4 rounded-xl border border-indigo-500/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 resize-none"
                  placeholder="# Écrivez votre code ici..."
                />
                <button
                  onClick={() => {
                    if (currentStep.check(playgroundCode)) {
                      setFeedback('✅ PARFAIT! Vous avez compris!');
                      setTotalXP(prev => prev + 30);
                      createParticles(15);
                      setTimeout(() => {
                        setFeedback('');
                        setPlaygroundCode('');
                        nextLessonStep();
                      }, 1500);
                    } else {
                      setFeedback('❌ Pas encore! Relisez bien la consigne.');
                      setStreak(0);
                      setTimeout(() => setFeedback(''), 2000);
                    }
                  }}
                  className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all hover:scale-[1.02] active:scale-95"
                >
                  Vérifier mon code
                </button>
                {feedback && (
                  <div className={`mt-4 p-3 sm:p-4 rounded-xl text-center font-bold text-sm sm:text-base border ${feedback.includes('✅') ? 'bg-green-900/50 border-green-400' : 'bg-red-900/50 border-red-400'}`}>
                    {feedback}
                  </div>
                )}
              </div>
            )}

            {currentStep.type === 'quiz' && (
              <div>
                <div className="bg-purple-900/50 border border-purple-400/50 p-4 sm:p-6 rounded-xl mb-4 sm:mb-6">
                  <p className="text-lg sm:text-2xl font-semibold mb-2 flex items-center gap-2">
                    <AlertCircle className="w-6 h-6 text-purple-400" />
                    Question :
                  </p>
                  <p className="text-sm sm:text-xl whitespace-pre-line leading-relaxed">{currentStep.question}</p>
                </div>
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {currentStep.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => setQuizAnswer(idx.toString())}
                      className={`w-full p-3 sm:p-5 rounded-xl text-left text-sm sm:text-lg transition-all border ${
                        quizAnswer === idx.toString() 
                          ? 'bg-indigo-600 border-indigo-300 scale-[1.02]' 
                          : 'bg-gray-700/80 border-gray-600 hover:bg-gray-600'
                      }`}
                    >
                      <span className="font-semibold mr-2 sm:mr-3 text-indigo-300">{String.fromCharCode(65 + idx)}.</span>
                      {option}
                    </button>
                  ))}
                </div>
                <button
                  onClick={checkQuizAnswer}
                  disabled={!quizAnswer}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 disabled:opacity-50 disabled:cursor-not-allowed py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all"
                >
                  Valider ma réponse
                </button>
                {feedback && (
                  <div className={`mt-4 p-3 sm:p-4 rounded-xl text-center font-bold text-sm sm:text-base border ${feedback.includes('✅') ? 'bg-green-900/50 border-green-400' : 'bg-red-900/50 border-red-400'}`}>
                    {feedback}
                  </div>
                )}
              </div>
            )}

            {currentStep.type === 'text' && (
              <button
                onClick={nextLessonStep}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 px-4 sm:px-6 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg mt-6 transition-all hover:scale-[1.02] active:scale-95"
              >
                Continuer <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            {/* Progress Bar */}
            <div className="mt-4 sm:mt-6">
              <div className="flex justify-between text-xs sm:text-sm mb-2 text-gray-300">
                <span>Progression du cours</span>
                <span>{lessonStep + 1} / {currentLesson.steps.length}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 sm:h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full transition-all duration-500"
                  style={{ width: `${((lessonStep + 1) / currentLesson.steps.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PRACTICE MODE
  if (phase === 'practice') {
    const currentTask = currentLesson.practice.tasks[practiceAttempts];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-black text-white p-2 sm:p-4">
        <ParticleEffect />
        <AchievementNotification />
        
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-teal-500 p-0.5 rounded-xl mb-4">
            <div className="bg-gray-900/95 p-3 sm:p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <button onClick={goToMenu} className="bg-gray-700 p-2 rounded-lg hover:bg-gray-600">
                    <Home className="w-4 h-4" />
                  </button>
                  <Target className="w-5 h-5 text-green-400" />
                  <h1 className="text-base sm:text-xl font-bold text-green-400">
                    {currentLesson.practice.title}
                  </h1>
                </div>
                {streak > 0 && (
                  <div className="flex items-center gap-1 bg-orange-500/20 px-2 py-1 rounded-lg">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span className="text-sm font-bold text-orange-400">{streak}</span>
                  </div>
                )}
              </div>
              <div className="text-xs sm:text-sm text-gray-300">
                Exercice {practiceAttempts + 1}/{currentLesson.practice.tasks.length}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-gray-800/90 border border-green-500/50 rounded-xl p-4 sm:p-8 backdrop-blur">
            <div className="bg-green-900/50 border border-green-400/50 p-4 sm:p-6 rounded-xl mb-4 sm:mb-6">
              <h3 className="text-base sm:text-xl font-bold mb-2 sm:mb-3 text-green-300 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Exercice {practiceAttempts + 1} :
              </h3>
              <p className="text-sm sm:text-lg leading-relaxed">{currentTask && currentTask.instruction}</p>
            </div>

            <textarea
              value={playgroundCode}
              onChange={(e) => setPlaygroundCode(e.target.value)}
              className="w-full h-32 sm:h-40 bg-black/80 text-green-400 text-sm sm:text-base font-mono p-3 sm:p-4 rounded-xl border border-green-500/50 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 resize-none"
              placeholder="# Écrivez votre code..."
            />

            <div className="flex gap-2 sm:gap-3 mt-4 mb-4">
              <button
                onClick={executePlayground}
                className="flex-1 bg-gray-700 hover:bg-gray-600 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
              >
                <Play className="w-4 h-4" />
                Tester
              </button>
              <button
                onClick={() => checkPractice(practiceAttempts)}
                className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-400 hover:to-teal-400 py-2 sm:py-3 rounded-xl font-bold text-sm sm:text-lg transition-all hover:scale-[1.02] active:scale-95"
              >
                Valider
              </button>
            </div>

            {playgroundOutput && (
              <div className="bg-black/80 p-3 sm:p-4 rounded-xl mb-4 border border-green-500/30">
                <div className="text-xs text-gray-400 mb-2">Sortie :</div>
                <pre className="text-green-400 text-xs sm:text-sm font-mono">{playgroundOutput}</pre>
              </div>
            )}

            {feedback && (
              <div className={`p-3 sm:p-4 rounded-xl text-center font-bold text-sm sm:text-base border ${feedback.includes('✅') ? 'bg-green-900/50 border-green-400' : 'bg-red-900/50 border-red-400'}`}>
                {feedback}
              </div>
            )}

            {/* Progress Bar */}
            <div className="mt-4 sm:mt-6">
              <div className="flex justify-between text-xs sm:text-sm mb-2 text-gray-300">
                <span>Exercices réussis</span>
                <span>{practiceAttempts} / {currentLesson.practice.tasks.length}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 sm:h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-teal-400 rounded-full transition-all duration-500"
                  style={{ width: `${(practiceAttempts / currentLesson.practice.tasks.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CHALLENGE MODE
  if (phase === 'challenge') {
    const isBoss = currentLevel === 5 || currentLevel === 10 || currentLevel === 13 || currentLevel === 15;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-purple-900 to-black text-white p-2 sm:p-4 relative overflow-hidden">
        <ParticleEffect />
        <AchievementNotification />
        
        {/* Effet boss */}
        {isBoss && (
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-transparent to-red-500 animate-pulse" />
          </div>
        )}
        
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Header */}
          <div className={`bg-gradient-to-r p-0.5 rounded-xl mb-4 ${isBoss ? 'from-red-500 via-pink-500 to-red-500 animate-pulse' : 'from-orange-500 to-red-500'}`}>
            <div className="bg-gray-900/95 p-3 sm:p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <button onClick={goToMenu} className="bg-gray-700 p-2 rounded-lg hover:bg-gray-600">
                    <Home className="w-4 h-4" />
                  </button>
                  <Zap className={`w-5 h-5 ${isBoss ? 'text-red-400' : 'text-orange-400'}`} />
                  <h1 className={`text-base sm:text-xl font-bold ${isBoss ? 'text-red-400' : 'text-orange-400'}`}>
                    {currentLesson.challenge.title}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <span key={i} className={`text-lg sm:text-2xl ${i < lives ? '' : 'grayscale opacity-30'}`}>❤️</span>
                    ))}
                  </div>
                  {streak > 0 && (
                    <div className="flex items-center gap-1 bg-orange-500/20 px-2 py-1 rounded-lg">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-bold text-orange-400">x{streak}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-xs sm:text-sm text-yellow-300 font-semibold">
                {isBoss ? `🏆 +${currentLevel === 15 ? 500 : 300} points (BOSS)` : '⚔️ +200 points'}
                {streak > 0 && ` + ${Math.min(streak * 10, 100)} bonus streak`}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={`bg-gray-800/90 border rounded-xl p-4 sm:p-8 backdrop-blur ${isBoss ? 'border-red-500/50' : 'border-orange-500/50'}`}>
            <div className={`border p-4 sm:p-6 rounded-xl mb-4 sm:mb-6 ${isBoss ? 'bg-red-900/30 border-red-400/50' : 'bg-orange-900/30 border-orange-400/50'}`}>
              <h3 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-3">{currentLesson.challenge.description}</h3>
              <div className="bg-black/60 p-3 sm:p-4 rounded-xl">
                <p className="text-sm sm:text-lg whitespace-pre-line leading-relaxed font-mono">{currentLesson.challenge.task}</p>
              </div>
            </div>

            {showHint && (
              <div className="bg-yellow-900/50 border border-yellow-500/50 p-3 sm:p-4 rounded-xl mb-4 animate-fade-in">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                  <span className="font-semibold text-sm sm:text-base text-yellow-300">Indice :</span>
                </div>
                <p className="text-sm sm:text-base whitespace-pre-line font-mono">{currentLesson.challenge.hint}</p>
              </div>
            )}

            <textarea
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              className={`w-full h-40 sm:h-56 bg-black/80 text-green-400 text-sm sm:text-base font-mono p-3 sm:p-4 rounded-xl border focus:outline-none focus:ring-2 resize-none ${
                isBoss ? 'border-red-500/50 focus:border-pink-400 focus:ring-pink-500/30' : 'border-orange-500/50 focus:border-red-400 focus:ring-red-500/30'
              }`}
              placeholder="# Votre code ici..."
            />

            <div className="flex gap-2 sm:gap-3 mt-4 mb-4">
              <button
                onClick={() => setShowHint(!showHint)}
                className="bg-yellow-600 hover:bg-yellow-500 px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base flex items-center gap-2 transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                {showHint ? 'Masquer' : 'Indice'}
              </button>
              <button
                onClick={checkChallenge}
                className={`flex-1 bg-gradient-to-r py-2 sm:py-3 rounded-xl font-bold text-base sm:text-xl transition-all hover:scale-[1.02] active:scale-95 ${
                  isBoss ? 'from-red-500 to-pink-500 hover:from-red-400 hover:to-pink-400' : 'from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400'
                }`}
              >
                {isBoss ? '🏆 VAINCRE LE BOSS' : '⚔️ RELEVER LE DÉFI'}
              </button>
            </div>

            {feedback && !showSuccess && (
              <div className="p-3 sm:p-4 bg-red-900/50 border border-red-400 rounded-xl text-center font-bold text-sm sm:text-base">
                {feedback}
              </div>
            )}

            {showSuccess && (
              <div className="p-4 sm:p-6 bg-gradient-to-r from-green-900/80 to-emerald-900/80 border-2 border-green-400 rounded-xl">
                <div className="text-center">
                  <div className="text-5xl sm:text-6xl mb-3 sm:mb-4 animate-bounce">🎉</div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-green-300 mb-2 sm:mb-3">
                    {isBoss ? 'BOSS VAINCU !' : 'DÉFI RÉUSSI !'}
                  </h3>
                  <p className="text-lg sm:text-xl mb-3 sm:mb-4">Niveau {currentLevel} complété !</p>
                  <div className="text-xl sm:text-2xl text-yellow-300 font-bold">
                    +{currentLevel === 15 ? 500 : isBoss ? 300 : 200} points
                    {streak > 0 && <span className="text-orange-400 ml-2">+{Math.min(streak * 10, 100)} streak</span>}
                  </div>
                  {currentLevel < 15 && (
                    <p className="text-sm sm:text-base text-gray-300 mt-3">Niveau suivant dans 3s...</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // COMPLETED
  if (phase === 'completed') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 text-white p-4 flex items-center justify-center relative overflow-hidden">
        <ParticleEffect />
        
        {/* Confettis effect */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: ['#00ffff', '#ff00ff', '#ffff00', '#00ff00', '#ff6b6b'][i % 5],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            />
          ))}
        </div>
        
        <div className="max-w-2xl text-center px-4 relative z-10">
          <div className="text-6xl sm:text-8xl mb-4 sm:mb-6 animate-bounce">🏆</div>
          <h1 className="text-3xl sm:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-yellow-300 via-orange-300 to-red-300 bg-clip-text text-transparent">
            CODE QUEST TERMINÉ !
          </h1>
          <p className="text-lg sm:text-2xl mb-4 sm:mb-6">
            Félicitations, vous êtes maintenant un hackeur code !
          </p>
          <div className="bg-black/50 backdrop-blur p-6 sm:p-8 rounded-2xl mb-6 border border-yellow-400/50">
            <div className="text-3xl sm:text-4xl font-bold text-yellow-300 mb-4">
              Score Final : {score}
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-800/50 p-3 rounded-xl">
                <div className="text-2xl font-bold text-cyan-400">{totalXP}</div>
                <div className="text-sm text-gray-400">XP Total</div>
              </div>
              <div className="bg-gray-800/50 p-3 rounded-xl">
                <div className="text-2xl font-bold text-orange-400">{maxStreak}</div>
                <div className="text-sm text-gray-400">Meilleur Streak</div>
              </div>
              <div className="bg-gray-800/50 p-3 rounded-xl">
                <div className="text-2xl font-bold text-purple-400">{formatTime(timeSpent)}</div>
                <div className="text-sm text-gray-400">Temps Total</div>
              </div>
              <div className="bg-gray-800/50 p-3 rounded-xl">
                <div className="text-2xl font-bold text-green-400">{achievements.length}</div>
                <div className="text-sm text-gray-400">Achievements</div>
              </div>
            </div>
            <div className="space-y-2 text-sm sm:text-base text-gray-300">
              <p>✅ 10 niveaux Python maîtrisés</p>
              <p>✅ 3 niveaux JavaScript maîtrisés</p>
              <p>✅ 2 niveaux SQL maîtrisés</p>
              <p className="text-green-400 font-bold mt-4 text-lg">Vous maîtrisez Python, JavaScript et SQL !</p>
            </div>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => {
                setPhase('menu');
                resetLevel();
              }}
              className="w-full bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-400 hover:to-teal-400 py-3 sm:py-4 rounded-xl font-bold text-lg sm:text-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              <Home className="w-5 h-5" />
              Retour au Menu
            </button>
            <button
              onClick={() => {
                if (confirm('Recommencer tout le jeu ?')) {
                  localStorage.removeItem('codequest_v2_progress');
                  window.location.reload();
                }
              }}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 py-3 sm:py-4 rounded-xl font-bold text-lg sm:text-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              <RotateCcw className="w-5 h-5" />
              Rejouer
            </button>
          </div>
          <div className="text-base sm:text-xl text-orange-300 mt-6">
            Merci d'avoir joué à Code Quest ! 🎮
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default CodeQuest;
