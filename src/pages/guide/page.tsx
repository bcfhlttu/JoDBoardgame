
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { languageStore } from '../../store/languageStore';

const translations = {
  ko: {
    title: '규칙 가이드',
    subtitle: '헷갈리는 규칙과 상황을 빠르게 찾기',
    search: '규칙 검색...',
    categories: {
      specialCards: '특수 카드',
      bidding: '비딩 규칙',
      scoring: '점수 계산',
      gameplay: '게임 진행'
    },
    rules: {
      specialCards: [
        {
          q: '스컬킹 카드는 언제 이길 수 있나요?',
          a: '스컬킹은 모든 카드를 이길 수 있지만, 인어에게 집니다.'
        },
        {
          q: '해적 카드는 어떻게 사용하나요?',
          a: '해적은 인어와 모든 숫자 카드를 이깁니다. 하지만 스컬킹에게 집니다. 만약 해적이 여러 장 나온다면, 먼저 낸 해적이 이깁니다.'
        },
        {
          q: '인어 카드는 어떻게 사용하나요?',
          a: '인어는 스컬킹과 모든 숫자 카드를 이깁니다. 만약 인어가 여러 장 나왔다면 먼저 낸 인어가 이깁니다.\n만약 스컬킹, 해적, 인어가 한 트릭에 모두 등장했다면 인어가 이깁니다.'
        },
        {
          q: '티그리스는 어떻게 사용하나요?',
          a: '크라켄은 백고래를 잡아먹어 이깁니다. 백고래는 다른 모든 카드를 이기지만 크라켄에게만 집니다.'
        },
        {
          q: '탈출 카드는 어떻게 사용하나요?',
          a: '탈출 카드는 트릭에서 지고 싶을 때 사용합니다. 항상 가장 낮은 카드로 취급됩니다.'
        }
      ],
      bidding: [
        {
          q: '0 비딩은 어떻게 하나요?',
          a: '0 비딩은 한 트릭도 따지 않겠다는 의미입니다. 성공하면 라운드 수 × 10점을 얻고, 실패하면 같은 점수를 잃습니다.'
        },
        {
          q: '비딩 순서는 어떻게 되나요?',
          a: '딜러의 왼쪽부터 시계방향으로 비딩합니다. 딜러가 마지막에 비딩합니다.'
        },
        {
          q: '비딩 합계 제한이 있나요?',
          a: '딜러는 모든 플레이어의 비딩 합계가 라운드 수와 같아지지 않도록 비딩해야 합니다.'
        }
      ],
      scoring: [
        {
          q: '비딩에 성공했을 때 점수는?',
          a: '예측한 트릭 수 × 20점 + 보너스 점수를 얻습니다.'
        },
        {
          q: '비딩에 실패했을 때 점수는?',
          a: '(예측 트릭 수 - 실제 트릭 수)의 절댓값 × 10점을 잃습니다. 보너스는 받지 못합니다.'
        },
        {
          q: '보너스 점수는 언제 받나요?',
          a: '비딩에 성공했을 때만 보너스 점수를 받습니다. 실패하면 보너스는 0점입니다.'
        }
      ],
      gameplay: [
        {
          q: '리드 수트는 무엇인가요?',
          a: '첫 번째 플레이어가 낸 카드의 색깔입니다. 다른 플레이어들은 가능하면 같은 색깔을 내야 합니다.'
        },
        {
          q: '특수 카드로 리드할 때는 어떻게 되나요?',
          a: '선 플레이어가 특수 카드를 내면 카드 처리가 변경됩니다.\n\n탈출 카드로 리드: 선 플레이어가 탈출, 탈출을 선언한 티그리스, 약탈품을 냈을 경우, 다음 차례 플레이어가 낸 색상 카드가 리드 수트가 됩니다. 그 플레이어도 탈출 카드를 냈다면 그 다음 플레이어가 낸 카드가 리드 수트가 됩니다.\n\n캐릭터 카드로 리드: 선 플레이어가 인어, 해적, 스컬킹, 해적을 선언한 티그리스, 크라켄, 흰고래를 냈을 경우, 리드 수트는 없으며 이후 플레이어들은 아무 카드나 내도 됩니다.'
        },
        {
          q: '수트가 없을 때는 어떻게 하나요?',
          a: '해당 수트가 없으면 아무 카드나 낼 수 있습니다. 특수 카드나 다른 수트 카드 모두 가능합니다.'
        },
        {
          q: '트릭의 승자는 어떻게 정해지나요?',
          a: '특수 카드 우선순위를 먼저 확인하고, 그 다음 리드 수트의 가장 높은 숫자가 이깁니다.'
        }
      ]
    }
  },
  en: {
    title: 'Rule Guide',
    subtitle: 'Quick lookup for confusing rules and situations',
    search: 'Search rules...',
    categories: {
      specialCards: 'Special Cards',
      bidding: 'Bidding Rules',
      scoring: 'Scoring System',
      gameplay: 'Gameplay'
    },
    rules: {
      specialCards: [
        {
          q: 'When can Skulking cards win?',
          a: 'Skulking beats all cards except other Skulking and Pirates. When multiple Skulking cards are played, the first one played wins.'
        },
        {
          q: 'What is the Pirate card special ability?',
          a: 'Pirates are the only cards that can beat Skulking. However, they lose to all other cards.'
        },
        {
          q: 'How do you use Mermaid cards?',
          a: 'Mermaids beat the highest numbered card in the trick. If there are no numbered cards, Mermaids become the weakest card.'
        },
        {
          q: 'How do Kraken and White Whale interact?',
          a: 'Kraken devours White Whale and wins. White Whale beats all other cards but only loses to Kraken.'
        },
        {
          q: 'When do you use Escape cards?',
          a: 'Use Escape cards when you want to lose the trick. They are always treated as the lowest card.'
        }
      ],
      bidding: [
        {
          q: 'How do you make a 0 bid?',
          a: 'A 0 bid means you won\'t take any tricks. Success gives you round number × 10 points, failure loses the same amount.'
        },
        {
          q: 'What is the bidding order?',
          a: 'Bidding starts from the dealer\'s left and goes clockwise. The dealer bids last.'
        },
        {
          q: 'Are there bidding total restrictions?',
          a: 'The dealer must ensure that the total of all bids does not equal the round number.'
        }
      ],
      scoring: [
        {
          q: 'What points do you get for successful bidding?',
          a: 'You get predicted tricks × 20 points + bonus points.'
        },
        {
          q: 'What happens when bidding fails?',
          a: 'You lose |predicted tricks - actual tricks| × 10 points. No bonus is awarded.'
        },
        {
          q: 'When do you receive bonus points?',
          a: 'Bonus points are only awarded when bidding is successful. Failed bids receive 0 bonus.'
        }
      ],
      gameplay: [
        {
          q: 'What is the lead suit?',
          a: 'The suit of the card played by the first player. Other players must follow suit if possible.'
        },
        {
          q: 'What if you don\'t have the suit?',
          a: 'If you don\'t have the required suit, you can play any card - special cards or other suits.'
        },
        {
          q: 'How is the trick winner determined?',
          a: 'Check special card priorities first, then the highest number of the lead suit wins.'
        }
      ]
    }
  },
  ja: {
    title: 'ルールガイド',
    subtitle: '混乱しやすいルールと状況を素早く検索',
    search: 'ルール検索...',
    categories: {
      specialCards: '特殊カード',
      bidding: 'ビッドルール',
      scoring: 'スコアシステム',
      gameplay: 'ゲームプレイ'
    },
    rules: {
      specialCards: [
        {
          q: 'スカルキングカードはいつ勝てますか？',
          a: 'スカルキングは他のスカルキングと海賊以外のすべてのカードに勝ちます。複数のスカルキングが出された場合、最初に出されたスカルキングが勝ちます。'
        },
        {
          q: '海賊カードの特殊能力は何ですか？',
          a: '海賊はスカルキングに勝てる唯一のカードです。ただし、他のすべてのカードには負けます。'
        },
        {
          q: '人魚カードはどう使いますか？',
          a: '人魚はトリック内の最高の数字カードに勝ちます。数字カードがない場合、人魚は最弱のカードになります。'
        },
        {
          q: 'クラーケンと白鯨の相互作用は？',
          a: 'クラーケンは白鯨を飲み込んで勝ちます。白鯨は他のすべてのカードに勝ちますが、クラーケンにのみ負けます。'
        },
        {
          q: 'エスケープカードはいつ使いますか？',
          a: 'トリックで負けたいときにエスケープカードを使います。常に最低のカードとして扱われます。'
        }
      ],
      bidding: [
        {
          q: '0ビッドはどうやってしますか？',
          a: '0ビッドは一つもトリックを取らないという意味です。成功するとラウンド数×10点を得て、失敗すると同じ点数を失います。'
        },
        {
          q: 'ビッドの順序はどうなりますか？',
          a: 'ディーラーの左から時計回りにビッドします。ディーラーが最後にビッドします。'
        },
        {
          q: 'ビッド合計の制限はありますか？',
          a: 'ディーラーはすべてのプレイヤーのビッド合計がラウンド数と等しくならないようにビッドする必要があります。'
        }
      ],
      scoring: [
        {
          q: 'ビッド成功時の点数は？',
          a: '予測したトリック数×20点＋ボーナス点を得ます。'
        },
        {
          q: 'ビッド失敗時はどうなりますか？',
          a: '|予測トリック数-実際トリック数|×10点を失います。ボーナスは受け取れません。'
        },
        {
          q: 'ボーナス点はいつ受け取れますか？',
          a: 'ボーナス点はビッドが成功したときのみ受け取れます。失敗したビッドは0ボーナスです。'
        }
      ],
      gameplay: [
        {
          q: 'リードスートとは何ですか？',
          a: '最初のプレイヤーが出したカードのスートです。他のプレイヤーは可能であれば同じスートを出す必要があります。'
        },
        {
          q: 'スートがない場合はどうしますか？',
          a: '必要なスートがない場合、任意のカード（特殊カードや他のスート）を出すことができます。'
        },
        {
          q: 'トリックの勝者はどう決まりますか？',
          a: '特殊カードの優先順位を最初に確認し、次にリードスートの最高数字が勝ちます。'
        }
      ]
    }
  },
  zh: {
    title: '规则指南',
    subtitle: '快速查找令人困惑的规则和情况',
    search: '搜索规则...',
    categories: {
      specialCards: '特殊卡牌',
      bidding: '竞标规则',
      scoring: '计分系统',
      gameplay: '游戏玩法'
    },
    rules: {
      specialCards: [
        {
          q: '骷髅王卡牌何时能获胜？',
          a: '骷髅王能击败除其他骷髅王和海盗外的所有卡牌。当出现多张骷髅王时，最先出的骷髅王获胜。'
        },
        {
          q: '海盗卡牌的特殊能力是什么？',
          a: '海盗是唯一能击败骷髅王的卡牌。但是，它们会输给所有其他卡牌。'
        },
        {
          q: '如何使用美人鱼卡牌？',
          a: '美人鱼击败技巧中最高的数字卡牌。如果没有数字卡牌，美人鱼成为最弱的卡牌。'
        },
        {
          q: '海妖和白鲸如何互动？',
          a: '海妖吞噬白鲸并获胜。白鲸击败所有其他卡牌，但只输给海妖。'
        },
        {
          q: '何时使用逃脱卡牌？',
          a: '当你想在技巧中失败时使用逃脱卡牌。它们总是被视为最低的卡牌。'
        }
      ],
      bidding: [
        {
          q: '如何进行0竞标？',
          a: '0竞标意味着你不会拿任何技巧。成功给你回合数×10分，失败失去相同分数。'
        },
        {
          q: '竞标顺序是什么？',
          a: '从庄家左侧开始顺时针竞标。庄家最后竞标。'
        },
        {
          q: '竞标总数有限制吗？',
          a: '庄家必须确保所有竞标的总和不等于回合数。'
        }
      ],
      scoring: [
        {
          q: '竞标成功时得到什么分数？',
          a: '你得到预测技巧数×20分+奖励分数。'
        },
        {
          q: '竞标失败时会发生什么？',
          a: '你失去|预测技巧数-实际技巧数|×10分。不会获得奖励。'
        },
        {
          q: '何时获得奖励分数？',
          a: '只有竞标成功时才会获得奖励分数。失败的竞标获得0奖励。'
        }
      ],
      gameplay: [
        {
          q: '什么是主花色？',
          a: '第一个玩家出的卡牌的花色。其他玩家如果可能必须跟花色。'
        },
        {
          q: '如果没有该花色怎么办？',
          a: '如果你没有所需花色，可以出任何卡牌-特殊卡牌或其他花色。'
        },
        {
          q: '技巧获胜者如何确定？',
          a: '首先检查特殊卡牌优先级，然后主花色的最高数字获胜。'
        }
      ]
    }
  }
};

const koreanFAQ = [
  {
    q: '스컬킹은 어떻게 플레이하나요?',
    a: '스컬킹은 트릭테이킹 게임입니다. 각 라운드마다 자신이 몇 개의 트릭을 따낼지 예측하고, 정확히 맞추면 점수를 얻습니다.'
  },
  {
    q: '게임은 어떻게 진행되나요?',
    a: '각 라운드는 카드 배분 → 입찰 → 트릭 플레이 → 점수 계산 순으로 진행됩니다.'
  },
  {
    q: '입찰은 어떻게 하나요?',
    a: '자신이 따낼 트릭 수를 예측하여 입찰합니다. 0부터 손에 든 카드 수까지 입찰할 수 있습니다.'
  },
  {
    q: '트릭은 어떻게 따나요?',
    a: '선 플레이어가 카드를 내면, 시계방향으로 각자 카드를 냅니다. 가장 높은 카드를 낸 플레이어가 트릭을 따냅니다.'
  },
  {
    q: '색상 카드로 리드할 때는?',
    a: '선 플레이어가 색상 카드를 내면, 다른 플레이어들은 같은 색의 카드를 내야 합니다. 없다면 아무 카드나 낼 수 있습니다.'
  },
  {
    q: '탈출 카드로 리드할 때는?',
    a: '선 플레이어가 탈출, 탈출을 선언한 티그리스, 약탈품을 내면, 다음 플레이어가 낸 색상 카드가 리드 수트가 됩니다. 그 플레이어도 탈출 카드를 냈다면 그 다음 플레이어가 낸 카드가 리드 수트가 됩니다.'
  },
  {
    q: '캐릭터 카드로 리드할 때는?',
    a: '선 플레이어가 인어, 해적, 스컬킹, 해적을 선언한 티그리스, 크라켄, 흰고래를 내면, 리드 수트가 없어 모든 플레이어가 아무 카드나 낼 수 있습니다.'
  },
  {
    q: '0 입찰은 어떻게 하나요?',
    a: '0 입찰은 트릭을 하나도 따지 않겠다는 뜻입니다. 성공하면 라운드 수 × 10점을 얻고, 실패하면 그만큼 잃습니다.'
  },
  {
    q: '티그리스는 어떻게 사용하나요?',
    a: '티그리스는 낼 때 탈출 또는 해적 중 하나를 선언해야 합니다. 선언에 따라 카드의 효과가 달라집니다.'
  },
  {
    q: '크라켄과 흰고래의 관계는?',
    a: '크라켄은 흰고래를 잡아먹어 이깁니다. 흰고래는 다른 모든 카드를 이기지만 크라켄에게만 집니다.'
  },
  {
    q: '점수는 어떻게 계산하나요?',
    a: '입찰을 정확히 맞추면 20 + 입찰 수만큼 점수를 얻습니다. 틀리면 차이만큼 점수를 잃습니다.'
  }
];

const englishFAQ = [
  {
    q: 'How do you play Skull King?',
    a: 'Skull King is a trick-taking game. Each round, predict how many tricks you\'ll take, and score points for exact predictions.'
  },
  {
    q: 'How does the game progress?',
    a: 'Each round follows: Deal cards → Bidding → Trick play → Score calculation.'
  },
  {
    q: 'How do you bid?',
    a: 'Predict the number of tricks you\'ll take. You can bid from 0 to the number of cards in your hand.'
  },
  {
    q: 'How do you take tricks?',
    a: 'The lead player plays a card, then others play clockwise. The highest card wins the trick.'
  },
  {
    q: 'Leading with colored cards?',
    a: 'When the lead player plays a colored card, others must follow suit if possible. If not, they can play any card.'
  },
  {
    q: 'Leading with escape cards?',
    a: 'When the lead player plays Escape, Tigress declaring Escape, or Loot, the next player\'s colored card becomes the lead suit. If that player also plays an escape card, the following player\'s card becomes the lead suit.'
  },
  {
    q: 'Leading with character cards?',
    a: 'When the lead player plays Mermaid, Pirate, Skull King, Tigress declaring Pirate, Kraken, or White Whale, there\'s no lead suit and all players can play any card.'
  },
  {
    q: 'How do you make a 0 bid?',
    a: 'A 0 bid means you won\'t take any tricks. Success gives you round number × 10 points, failure loses the same amount.'
  },
  {
    q: 'How do you use Tigress?',
    a: 'When playing Tigress, you must declare either Escape or Pirate. The card\'s effect changes based on your declaration.'
  },
  {
    q: 'What\'s the Kraken and White Whale relationship?',
    a: 'Kraken devours White Whale to win. White Whale beats all other cards but loses only to Kraken.'
  },
  {
    q: 'How is scoring calculated?',
    a: 'Exact bids score 20 + bid amount. Incorrect bids lose points equal to the difference.'
  }
];

export default function Guide() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('specialCards');
  const [expandedRule, setExpandedRule] = useState<number | null>(null);
  const [languageState, setLanguageState] = useState(languageStore.getState());

  const t = translations[languageState.currentLanguage];

  useEffect(() => {
    const unsubscribe = languageStore.subscribe(() => {
      setLanguageState(languageStore.getState());
    });
    return unsubscribe;
  }, []);

  const categories = [
    { id: 'specialCards', name: t.categories.specialCards, icon: 'ri-magic-line', color: 'bg-purple-500' },
    { id: 'bidding', name: t.categories.bidding, icon: 'ri-hand-coin-line', color: 'bg-blue-500' },
    { id: 'scoring', name: t.categories.scoring, icon: 'ri-calculator-line', color: 'bg-green-500' },
    { id: 'gameplay', name: t.categories.gameplay, icon: 'ri-gamepad-line', color: 'bg-orange-500' }
  ];

  const filteredRules = t.rules[selectedCategory as keyof typeof t.rules].filter(rule =>
    rule.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rule.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-gray-700/50 sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-gray-700 flex items-center justify-center mr-3"
            >
              <i className="ri-arrow-left-line text-slate-600 dark:text-gray-300"></i>
            </button>
            <div>
              <h1 className="text-xl font-semibold text-slate-800 dark:text-white">{t.title}</h1>
              <p className="text-sm text-slate-600 dark:text-gray-300">{t.subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 pb-24">
        {/* Search */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-white/50 dark:border-gray-700/50 shadow-lg">
          <div className="relative">
            <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-gray-500"></i>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-5"
              placeholder={t.search}
            />
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setExpandedRule(null);
              }}
              className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/30'
                  : 'border-white/50 dark:border-gray-700/50 bg-white/70 dark:bg-gray-800/70 hover:border-green-300 dark:hover:border-green-600'
              }`}
            >
              <div className={`w-10 h-10 ${category.color} rounded-xl flex items-center justify-center mb-2`}>
                <i className={`${category.icon} text-white text-lg`}></i>
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-white text-sm">{category.name}</h3>
            </button>
          ))}
        </div>

        {/* Rules List */}
        <div className="space-y-3">
          {filteredRules.map((rule, index) => (
            <div
              key={index}
              className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-white/50 dark:border-gray-700/50 shadow-lg overflow-hidden"
            >
              <button
                onClick={() => setExpandedRule(expandedRule === index ? null : index)}
                className="w-full p-4 text-left flex items-center justify-between hover:bg-white/50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <h3 className="font-semibold text-slate-800 dark:text-white pr-4">{rule.q}</h3>
                <i className={`ri-arrow-${expandedRule === index ? 'up' : 'down'}-s-line text-slate-400 dark:text-gray-500 flex-shrink-0`}></i>
              </button>
              
              {expandedRule === index && (
                <div className="px-4 pb-4 border-t border-slate-200/50 dark:border-gray-700/50">
                  <p className="text-slate-600 dark:text-gray-300 leading-relaxed pt-3">{rule.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredRules.length === 0 && (
          <div className="text-center py-12">
            <i className="ri-search-line text-4xl text-slate-300 dark:text-gray-600 mb-4"></i>
            <p className="text-slate-500 dark:text-gray-400">검색 결과가 없습니다.</p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-t border-slate-200/50 dark:border-gray-700/50">
        <div className="grid grid-cols-4 h-16">
          <button
            onClick={() => navigate('/')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-500 active:text-blue-500 transition-colors"
          >
            <i className="ri-home-5-line text-lg"></i>
            <span className="text-xs mt-1">홈</span>
          </button>
          <button
            onClick={() => navigate('/theme')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-500 active:text-blue-500 transition-colors"
          >
            <i className="ri-palette-line text-lg"></i>
            <span className="text-xs mt-1">테마</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center justify-center text-slate-400 dark:text-gray-500 active:text-blue-5"
          >
            <i className="ri-settings-3-line text-lg"></i>
            <span className="text-xs mt-1">설정</span>
          </button>
          <button className="flex flex-col items-center justify-center text-blue-500">
            <i className="ri-book-open-fill text-lg"></i>
            <span className="text-xs mt-1 font-medium">가이드</span>
          </button>
        </div>
      </div>
    </div>
  );
}
