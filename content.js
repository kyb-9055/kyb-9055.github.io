/*
 * 포트폴리오 콘텐츠 — 기획서 아래의 글은 notes.txt에서 관리합니다.
 * ko: 한국어 / en: 영어 / ja: 일본어
 * 프로젝트 추가: projects의 항목을 복사하고 고유한 id를 지정하세요.
 * 실제 프로젝트로 바꾸면 sample: false로 설정하세요.
 * links 예시: [{ label: { ko: '플레이', en: 'Play', ja: 'プレイ' }, url: 'https://...' }]
 * 문서 링크: url에 PDF 경로('./assets/documents/design.pdf')나 공개 URL을 넣으세요.
 */
const portfolioNavigation = {
  navGames: 'Game Project', navDesign: 'Design & Topics', navAbout: 'About'
};

window.PORTFOLIO = {
  defaultLanguage: 'ko',
  ui: {
    ko: {
      pageTitle: 'kyb-9055 — 게임과 기획 포트폴리오', description: 'kyb-9055의 게임 개발, 게임 기획, 그리고 그 과정의 기록을 모은 포트폴리오입니다.',
      skip: '본문으로 건너뛰기', eyebrow: '독립적인 생각, 플레이 가능한 이야기',
      intro: '게임을 만들고, 경험을 설계합니다.\n작은 아이디어가 하나의 세계가 되기까지의 기록.',
      ...portfolioNavigation,
      sampleNotice: '현재 작품과 경력은 레이아웃 확인을 위한 예시입니다. 실제 작업물로 채워질 예정입니다.',
      gamesTitle: '프로젝트들', gamesAside: '아이디어를 플레이로', designTitle: '기획서 및 노트', designIntro: '게임 기획서와 게임 리뷰, 다양한 주제의 글을 모았습니다.',
      recentNotes: '최근 글', viewAllNotes: '전체 글 보기', notesTitle: '전체 글 목록', sampleDate: '예시 글의 임시 날짜',
      notesError: '글을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.', noteMissing: '글을 찾을 수 없습니다.',
      aboutTitle: '프로필', aboutHeading: '기획한 규칙을 직접 만들어 봅니다.',
      aboutLead: '예상을 뒤엎고, 익숙한 경험을 새로운 방식으로 전달하는 게임들을 제작하고 있습니다.',
      aboutCopy: '‘열쇠를 돌리면 문 대신 방 전체가 돌아간다면?’ 같은 질문에서 기획을 시작합니다. 팀원들과 아이디어를 주고받으며 규칙을 정하고, 한 장면을 직접 구현합니다. 플레이어가 무엇을 먼저 시도하고 어디서 망설이는지 살펴 레벨과 기획서를 함께 다듬습니다.',
      experienceTitle: '경력',
      detailEyebrow: '작업 노트', close: '닫기', sample: '예시 프로젝트', sampleDoc: '예시 문서', sampleExperience: '가상 예시',
      projectDetail: '프로젝트 살펴보기', readDocument: '문서 읽기', openDocument: '원본 문서 열기 ↗', role: '담당 역할', tools: '사용 기술', platform: '플랫폼',
      sampleDetail: '이 프로젝트는 포트폴리오 레이아웃을 위한 가상 예시입니다. 제목, 설명, 역할, 이미지와 링크를 실제 작업물로 교체하세요.',
      sampleDocumentDetail: '이 문서는 구성 확인을 위한 예시입니다. 실제 기획 내용이나 PDF 링크로 교체할 수 있습니다.',
      languageChanged: '언어가 한국어로 변경되었습니다.', artwork: '프로젝트 콘셉트 이미지', workNotes: '기획과 개발 노트', navLabel: '포트폴리오 섹션', home: 'kyb-9055 홈'
    },
    en: {
      pageTitle: 'kyb-9055 — Games & Design Portfolio', description: 'A collection of games, design documents, and creative experiments by kyb-9055.',
      skip: 'Skip to content', eyebrow: 'Independent ideas. Playable stories.',
      intro: 'Making games. Designing experiences.\nA record of small ideas becoming worlds of their own.',
      ...portfolioNavigation,
      sampleNotice: 'Projects and experience are examples for this layout. Real work will find its home here soon.',
      gamesTitle: 'Projects', gamesAside: 'FROM IDEAS TO PLAY', designTitle: 'Design documents & notes', designIntro: 'Game design documents, reviews, and writing on other topics.',
      recentNotes: 'Recent posts', viewAllNotes: 'View all posts', notesTitle: 'All posts', sampleDate: 'Illustrative date for a sample post',
      notesError: 'Couldn’t load the posts. Please refresh the page in a moment.', noteMissing: 'Post not found.',
      aboutTitle: 'Profile', aboutHeading: 'I prototype the rules I design.',
      aboutLead: 'I make games that upend expectations and give players a fresh way to experience the familiar.',
      aboutCopy: 'I start with a question like “What if turning a key rotated the entire room instead of opening the door?” My teammates and I trade ideas and agree on the rules. I build a playable scene, watch what players try first and where they hesitate, then refine the level and update the design document.',
      experienceTitle: 'Experience',
      detailEyebrow: 'PROJECT NOTES', close: 'Close', sample: 'Sample project', sampleDoc: 'Sample document', sampleExperience: 'Fictional example',
      projectDetail: 'Explore project', readDocument: 'Read document', openDocument: 'Open original document ↗', role: 'Role', tools: 'Tools', platform: 'Platform',
      sampleDetail: 'This is a fictional project for the portfolio layout. Replace the title, description, role, artwork, and links with your own work.',
      sampleDocumentDetail: 'This document is a layout example. Replace it with your design notes or a link to a PDF.',
      languageChanged: 'Language changed to English.', artwork: 'project concept artwork', workNotes: 'DESIGN & DEVELOPMENT NOTES', navLabel: 'Portfolio sections', home: 'kyb-9055 home'
    },
    ja: {
      pageTitle: 'kyb-9055 — ゲーム・企画ポートフォリオ', description: 'kyb-9055のゲーム開発、ゲーム企画、そして制作過程の記録を集めたポートフォリオです。',
      skip: '本文へスキップ', eyebrow: '自由な発想から、遊べる物語へ。',
      intro: 'ゲームをつくり、体験をデザインする。\n小さなアイデアが、ひとつの世界になるまでの記録。',
      ...portfolioNavigation,
      sampleNotice: '掲載中の作品・経歴はレイアウト確認用のサンプルです。今後、実際の内容に更新する予定です。',
      gamesTitle: 'プロジェクト', gamesAside: 'アイデアを遊びに', designTitle: '企画書とノート', designIntro: 'ゲームの企画書やレビュー、さまざまなテーマの文章をまとめました。',
      recentNotes: '最近の記事', viewAllNotes: 'すべての記事を見る', notesTitle: '記事一覧', sampleDate: 'サンプル記事の仮の日付',
      notesError: '記事を読み込めませんでした。しばらくしてから再読み込みしてください。', noteMissing: '記事が見つかりません。',
      aboutTitle: 'プロフィール', aboutHeading: '考えたルールを自分の手で形にします。',
      aboutLead: '予想を裏切り、慣れ親しんだ体験を新しい形で楽しめるゲームを作っています。',
      aboutCopy: '「鍵を回すと、扉が開く代わりに部屋全体が回転するとしたら？」そんな問いから企画を始めます。チームでアイデアを出し合ってルールを決め、まずは一場面を自分で実装します。プレイヤーが最初に何を試し、どこで迷うのかを観察し、レベルと企画書の両方を練り直します。',
      experienceTitle: '経歴',
      detailEyebrow: '制作ノート', close: '閉じる', sample: 'サンプル作品', sampleDoc: 'サンプル文書', sampleExperience: '架空の例',
      projectDetail: 'プロジェクトを見る', readDocument: '文書を読む', openDocument: '元の文書を開く ↗', role: '担当', tools: '使用技術', platform: 'プラットフォーム',
      sampleDetail: 'このプロジェクトはレイアウト用の架空のサンプルです。タイトル、説明、担当、画像、リンクを実際の作品に置き換えてください。',
      sampleDocumentDetail: 'この文書は構成確認用のサンプルです。実際の企画内容やPDFへのリンクに置き換えられます。',
      languageChanged: '言語を日本語に変更しました。', artwork: 'コンセプト画像', workNotes: '企画・開発ノート', navLabel: 'ポートフォリオのセクション', home: 'kyb-9055 ホーム'
    }
  },
  projects: [
    {
      id: 'the-last-light', sample: true, number: '01', image: './assets/last-light.svg', year: '20XX',
      title: 'The Last Light',
      subtitle: { ko: '어둠 속에서 발견하는 작은 빛', en: 'A small light in a world gone quiet.', ja: '暗闇の中で見つける、小さな光。' },
      genre: { ko: '퍼즐 어드벤처', en: 'Puzzle adventure', ja: 'パズルアドベンチャー' },
      description: { ko: '불이 꺼진 숲에 홀로 남은 등대지기.\n작은 등불 하나로 길을 밝히고, 잊힌 세계의 조각들을 이어가는 2D 퍼즐 어드벤처입니다.', en: 'A lone keeper in a forest without light.\nCarry a little lantern, uncover forgotten paths, and piece together a quiet world in this 2D puzzle adventure.', ja: '光を失った森に、ひとり残された灯台守。\n小さなランタンで道を照らし、忘れられた世界のかけらをつなぐ2Dパズルアドベンチャーです。' },
      role: { ko: '게임 기획 · 프로그래밍', en: 'Game design · Programming', ja: 'ゲーム企画・プログラミング' },
      tools: ['Unity', 'C#'], platform: 'PC',
      links: [],
      notes: [
        { heading: { ko: '핵심 경험', en: 'Core experience', ja: 'コア体験' }, body: { ko: '빛이 닿는 곳에서만 나타나는 길을 탐색합니다. 제한된 빛의 범위로 플레이어가 호기심과 불안 사이를 오가도록 설계한 예시입니다.', en: 'Explore paths that appear only in the light. A limited lantern radius creates a rhythm between curiosity and uncertainty in this example concept.', ja: '光が届く場所にだけ現れる道を探索します。限られた照明範囲によって、好奇心と不安が交互に生まれる体験を想定しています。' } },
        { heading: { ko: '개발 포인트', en: 'Development focus', ja: '開発のポイント' }, body: { ko: '빛과 그림자를 활용한 퍼즐, 상호작용 시스템, 단계별 레벨 구성을 설명하는 공간입니다. 실제 구현 내용과 본인의 기여를 작성하세요.', en: 'A place to describe light-and-shadow puzzles, an interaction system, and level progression. Replace this with your actual implementation and contributions.', ja: '光と影を使ったパズル、インタラクション、段階的なレベル構成を説明する欄です。実際の実装内容や担当部分を記入してください。' } }
      ]
    },
    {
      id: 'small-orbit', sample: true, number: '02', image: './assets/small-orbit.svg', year: '20XX', title: 'Small Orbit',
      subtitle: { ko: '작은 행성, 무한한 가능성', en: 'A tiny planet. A universe of possibilities.', ja: '小さな惑星、無限の可能性。' },
      genre: { ko: '시뮬레이션 · 전략', en: 'Simulation · Strategy', ja: 'シミュレーション・戦略' },
      description: { ko: '나만의 궤도 위에 작은 생태계를 만들어 보세요.\n한정된 자원과 공간 속에서 균형을 찾아가는 작은 행성 시뮬레이션입니다.', en: 'Build a small ecosystem in an orbit of your own.\nFind a balance between limited resources and space in this miniature planet simulation.', ja: '自分だけの軌道に、小さな生態系をつくろう。\n限られた資源と空間の中でバランスを探す、小さな惑星のシミュレーションです。' },
      role: { ko: '시스템 기획 · 프로그래밍', en: 'Systems design · Programming', ja: 'システム企画・プログラミング' },
      tools: ['Godot', 'GDScript'], platform: 'PC / Web', links: [],
      notes: [
        { heading: { ko: '핵심 시스템', en: 'Core systems', ja: 'コアシステム' }, body: { ko: '탐사, 건설, 자원 생산이 하나의 순환을 이루는 예시입니다. 각 행동이 생태계에 미치는 영향을 이해하기 쉬운 피드백으로 전달합니다.', en: 'An example of exploration, construction, and production forming one connected loop. Clear feedback helps players understand how their decisions affect the ecosystem.', ja: '探索、建設、資源生産がひとつの循環を生むサンプルです。行動が生態系に与える影響を、わかりやすいフィードバックで伝えます。' } },
        { heading: { ko: '설계와 검증', en: 'Design and iteration', ja: '設計と検証' }, body: { ko: '실제 프로젝트의 밸런스 조정 과정, 테스트에서 발견한 문제, 개선한 내용을 기록하세요.', en: 'Document the balancing process, problems discovered in playtests, and improvements made in your real project.', ja: '実際の作品のバランス調整、テストで見つかった課題、改善内容を記録してください。' } }
      ]
    },
    {
      id: 'between-pages', sample: true, number: '03', image: './assets/between-pages.svg', year: '20XX', title: 'Between Pages',
      subtitle: { ko: '책장을 넘기면 시작되는 이야기', en: 'Every page is a place to begin.', ja: 'ページをめくると、物語が始まる。' },
      genre: { ko: '내러티브 · 탐험', en: 'Narrative · Exploration', ja: 'ナラティブ・探索' },
      description: { ko: '오래된 서점에 남겨진 편지 한 장.\n책 속의 단서를 모아 누군가의 미완성 이야기를 완성하는 내러티브 탐험 게임입니다.', en: 'A letter left behind in an old bookshop.\nCollect clues between the pages and finish someone’s unfinished story in this narrative exploration game.', ja: '古い書店に残された一通の手紙。\n本の中の手がかりを集め、誰かの未完の物語を紡ぐナラティブ探索ゲームです。' },
      role: { ko: '내러티브 기획 · 개발', en: 'Narrative design · Development', ja: 'ナラティブ企画・開発' },
      tools: ['Unity', 'C#'], platform: 'PC', links: [],
      notes: [
        { heading: { ko: '이야기의 구조', en: 'Story structure', ja: '物語の構成' }, body: { ko: '공간 탐색과 대화의 선택지를 통해 이야기가 조금씩 드러나는 구조입니다. 실제 시나리오의 분기, 대화 시스템과 연출 의도를 설명해 보세요.', en: 'A story revealed through exploration and dialogue choices. Describe the branching structure, dialogue system, and narrative intent of your actual project here.', ja: '探索と会話の選択肢を通じて、少しずつ物語が明らかになる構成です。実際の分岐、会話システム、演出意図を説明してください。' } },
        { heading: { ko: '만들며 배운 것', en: 'Lessons learned', ja: '制作から学んだこと' }, body: { ko: '플레이어의 선택에 의미를 부여하기 위해 어떤 방법을 시도했는지, 테스트 결과 무엇을 바꿨는지 적어 보세요.', en: 'Reflect on how you made player choices meaningful and what changed after testing.', ja: 'プレイヤーの選択に意味を持たせる工夫や、テスト後に変更した点を振り返る欄です。' } }
      ]
    },
    {
      id: 'one-more-delivery', sample: true, number: '04', image: './assets/delivery.svg', year: '20XX', title: 'One More Delivery',
      subtitle: { ko: '오늘의 마지막 배달, 아마도', en: 'One last delivery. Probably.', ja: '今日最後の配達。たぶん。' },
      genre: { ko: '아케이드 · 타임 어택', en: 'Arcade · Time attack', ja: 'アーケード・タイムアタック' },
      description: { ko: '잠들지 않는 도시의 자전거 배달부가 되어 보세요.\n복잡한 골목을 누비며 제한 시간 안에 소포를 전달하는 경쾌한 아케이드 게임입니다.', en: 'Ride through a city that never sleeps.\nWeave through busy streets and deliver parcels before time runs out in this playful arcade game.', ja: '眠らない街の自転車配達員になろう。\n入り組んだ路地を走り抜け、制限時間内に荷物を届ける軽快なアーケードゲームです。' },
      role: { ko: '게임 기획 · 개발', en: 'Game design · Development', ja: 'ゲーム企画・開発' },
      tools: ['Godot', 'GDScript'], platform: 'Web', links: [],
      notes: [
        { heading: { ko: '플레이의 리듬', en: 'The rhythm of play', ja: 'プレイのリズム' }, body: { ko: '짧은 플레이 안에 경로 선택, 장애물 회피, 배달 성공의 보상을 담은 예시입니다. 실제 조작 방식과 점수 시스템을 이곳에 소개하세요.', en: 'Short runs combine route choices, obstacle avoidance, and rewarding deliveries. Introduce your actual controls and scoring system here.', ja: '短いプレイにルート選択、障害物回避、配達成功の達成感を詰めたサンプルです。実際の操作やスコアシステムを紹介してください。' } },
        { heading: { ko: '프로토타입에서 완성까지', en: 'From prototype to release', ja: '試作から完成まで' }, body: { ko: '짧은 개발 기간의 우선순위, 팀 내 협업 방식, 플레이 테스트를 통한 개선 과정을 기록하세요.', en: 'Describe development priorities, team collaboration, and improvements informed by playtesting.', ja: '開発期間中の優先順位、チームでの協力、プレイテストを通じた改善を記録してください。' } }
      ]
    }
  ],
  documents: [
    { id: 'game-design', sample: true, number: '01', type: 'GAME DESIGN', url: '',
      title: { ko: '하나의 아이디어를 게임으로', en: 'From an idea to a game', ja: 'ひとつのアイデアをゲームに' },
      description: { ko: '게임 콘셉트 · 핵심 플레이 · 시스템 설계', en: 'Game concept · Core loop · System design', ja: 'コンセプト・コアループ・システム設計' },
      sections: [
        { heading: { ko: '01. 게임의 한 문장', en: '01. The one-sentence pitch', ja: '01. ゲームを一文で' }, body: { ko: '“작은 등불로 잊힌 숲의 길을 밝혀가는 퍼즐 어드벤처.” 게임의 핵심 경험을 한 문장으로 정리하는 예시입니다. 장르보다 플레이어가 하게 될 행동에 초점을 맞춥니다.', en: '“A puzzle adventure about lighting forgotten forest paths with a little lantern.” This example pitch focuses on what the player does, rather than the genre alone.', ja: '「小さなランタンで忘れられた森の道を照らすパズルアドベンチャー」。ジャンルだけでなく、プレイヤーの行動を軸にコア体験を一文で表す例です。' } },
        { heading: { ko: '02. 핵심 플레이 루프', en: '02. The core loop', ja: '02. コアループ' }, body: { ko: '탐색 → 단서 발견 → 빛을 활용한 퍼즐 → 새로운 길. 이 순환이 게임 전체에서 어떻게 확장되는지, 각 단계가 어떤 감정을 만드는지 설명합니다.', en: 'Explore → discover a clue → solve a light puzzle → reveal a new path. Explain how this loop develops throughout the game and what each step makes the player feel.', ja: '探索 → 手がかりの発見 → 光のパズル → 新しい道。それぞれの段階が生む感情と、ゲーム全体で循環がどう発展するかを説明します。' } },
        { heading: { ko: '03. 검증할 질문', en: '03. Questions to test', ja: '03. 検証したい問い' }, body: { ko: '플레이어는 설명 없이 빛의 규칙을 이해하는가? 다음 목표를 스스로 찾는가? 반복 플레이에서 새로운 선택이 생기는가? 실제 테스트 결과를 함께 기록하세요.', en: 'Do players understand the light rules without instructions? Can they find the next goal? Do repeated attempts create new choices? Add actual playtest observations here.', ja: '説明なしで光のルールが伝わるか？ 次の目標を自力で見つけられるか？ 繰り返し遊ぶことで新しい選択が生まれるか？ 実際のテスト結果も記録してください。' } }
      ]
    },
    { id: 'level-design', sample: true, number: '02', type: 'LEVEL DESIGN', url: '',
      title: { ko: '설명하지 않고 알려주기', en: 'Teaching without telling', ja: '説明せずに伝える' },
      description: { ko: '레벨 흐름 · 난이도 곡선 · 튜토리얼', en: 'Level flow · Difficulty curve · Tutorial', ja: 'レベルの流れ・難易度曲線・チュートリアル' },
      sections: [
        { heading: { ko: '01. 안전한 첫 경험', en: '01. A safe first encounter', ja: '01. 安全な最初の体験' }, body: { ko: '실패의 부담 없이 핵심 조작을 시도할 수 있는 공간을 설계합니다. 실제 레벨 이미지, 동선, 플레이어의 시선을 유도하는 장치를 여기에 설명하세요.', en: 'Design a space where players can try the main mechanic without the cost of failure. Add real level images, routes, and visual guidance here.', ja: '失敗の負担なく基本操作を試せる空間を設計します。実際のレベル画像、動線、視線誘導の工夫をここに説明してください。' } },
        { heading: { ko: '02. 익숙함 위에 새로운 규칙', en: '02. Building on familiarity', ja: '02. 慣れの上に新しいルールを' }, body: { ko: '소개 → 연습 → 변형 → 조합의 순서로 도전을 확장하는 예시입니다. 각 구간에서 기대하는 플레이어의 이해와 실제 반응을 비교합니다.', en: 'An example progression: introduce → practice → vary → combine. Compare the understanding you expect at each stage with actual player reactions.', ja: '導入 → 練習 → 変化 → 組み合わせの順で課題を広げる例です。各段階で期待する理解と、実際の反応を比較します。' } }
      ]
    },
    { id: 'postmortem', sample: true, number: '03', type: 'POST-MORTEM', url: '',
      title: { ko: '만들고 나서 알게 된 것들', en: 'Things learned along the way', ja: 'つくってみて、わかったこと' },
      description: { ko: '개발 회고 · 플레이 테스트 · 배운 점', en: 'Reflection · Playtesting · Lessons learned', ja: '開発の振り返り・プレイテスト・学び' },
      sections: [
        { heading: { ko: '01. 잘된 점과 아쉬운 점', en: '01. What worked and what didn’t', ja: '01. うまくいったこと、課題' }, body: { ko: '목표와 실제 결과를 비교해 프로젝트를 돌아봅니다. 관찰한 사실, 그 원인, 다음에 시도할 방법을 구분해 구체적인 사례로 기록하세요.', en: 'Compare your goals with the actual outcome. Record concrete examples, separating observations, likely causes, and what you would try next.', ja: '目標と実際の成果を比較して振り返ります。観察した事実、原因、次に試したい方法を分け、具体例とともに記録してください。' } },
        { heading: { ko: '02. 다음 프로젝트에 가져갈 것', en: '02. What comes next', ja: '02. 次の作品に活かすこと' }, body: { ko: '더 빠르게 검증할 가설, 유지할 협업 방식, 바꾸고 싶은 개발 습관을 작성합니다. 결과물뿐 아니라 성장 과정이 드러나는 문서로 완성하세요.', en: 'List assumptions to validate earlier, collaboration habits to keep, and processes to change. Show your growth alongside the finished work.', ja: '早期に検証すべき仮説、続けたい協力方法、変えたい開発習慣をまとめます。成果物だけでなく、成長の過程も伝えてください。' } }
      ]
    }
  ],
  sampleNotes: [
    {
      id: 'sample-shortcut', date: '2026-12-17', category: { ko: '리뷰', en: 'Review', ja: 'レビュー' },
      title: { ko: 'One More Delivery에서 가장 느린 지름길', en: 'The slowest shortcut in One More Delivery', ja: '『One More Delivery』で一番遅い近道' },
      body: {
        ko: '세 번째 배달에서 시장 골목을 발견했다. 지도에서는 두 블록을 통째로 건너뛸 수 있는 길이었다. 자신 있게 자전거를 꺾었다가 과일 상자를 두 번 들이받고 큰길보다 4초 늦게 도착했다.\n\n다음 판에도 그 골목으로 들어갔다. 이번에는 상자 사이를 빠져나가겠다는 오기가 생겼다. 다섯 번쯤 지나니 시장 입구의 빨간 천막이 보일 때부터 손이 먼저 브레이크를 잡았다.\n\n결국 큰길에서 세운 기록을 1초 앞당겼다. 배달료는 똑같았지만, 그날 가장 기분 좋은 1초였다.',
        en: 'On my third delivery I spotted a shortcut through the market. On the map it shaved off two whole blocks. I swung my bike into the alley, hit two crates of fruit, and arrived four seconds later than usual.\n\nI took the alley again on the next run. I wanted to squeeze between those crates. By the fifth try my fingers were already on the brakes at the sight of the red awning.\n\nEventually I beat my best time on the main road by one second. The pay was the same. It was still the best second of the day.',
        ja: '三件目の配達で市場の路地を見つけた。地図では二ブロックも省ける近道だ。勢いよく自転車で曲がったら、果物の木箱に二度ぶつかり、大通りを走るより四秒遅く着いた。\n\n次の回も路地に入った。どうしても木箱の間をすり抜けたくなった。五回目には、市場の赤い日よけが見えた途端、指が勝手にブレーキにかかっていた。\n\nようやく大通りで出した記録を一秒縮めた。報酬は同じだったけれど、その日いちばんうれしい一秒だった。'
      }
    },
    {
      id: 'sample-door', date: '2026-12-15', category: { ko: '개발 기록', en: 'Dev log', ja: '開発記録' },
      title: { ko: '열리는 문과 열어 보고 싶은 문', en: 'A door worth opening', ja: '開くドアと、開けたくなるドア' },
      body: {
        ko: '테스트를 부탁한 친구가 복도 끝의 문을 세 번이나 그냥 지나쳤다. 손잡이에 흰 테두리를 두르고, 가까이 가면 조작 키가 뜨게 해 두었는데도 그랬다.\n\n“저 방은 청소 도구 넣는 데 아니야?”\n\n다음에는 문 밑으로 종이 한 장이 삐져나오게 했다. 친구는 종이에 뭐라고 적혀 있는지 보려고 문 앞에서 웅크리는 키를 찾았다. 아직 웅크리기 기능은 없는데, 이제는 만들어야 할 것 같다.',
        en: 'A friend walked past the door at the end of the hall three times during a playtest. I’d outlined the handle in white and added a key prompt that appeared when you got close.\n\n“Isn’t that a broom closet?”\n\nFor the next test I left a sheet of paper sticking out from under the door. My friend tried to crouch to read it. The game doesn’t have a crouch button yet. I think it might need one.',
        ja: 'テストを頼んだ友人が、廊下の突き当たりのドアを三度も素通りした。取っ手を白く縁取り、近づけば操作キーも表示されるようにしておいたのに。\n\n「あそこって掃除用具入れでしょ？」\n\n次のテストでは、ドアの下から紙が一枚はみ出すようにした。友人は文字を読もうと、ドアの前でしゃがもうとした。まだしゃがむ機能はない。そろそろ作ろうと思う。'
      }
    },
    {
      id: 'sample-laundry', date: '2026-12-12', category: { ko: '일상', en: 'Everyday life', ja: '日々のこと' },
      title: { ko: '빨래방에서 보낸 마지막 1분', en: 'The last minute at the laundromat', ja: 'コインランドリーの最後の一分' },
      body: {
        ko: '건조기에 18분이 남았을 때는 책을 열두 쪽이나 읽었다. 남은 시간이 1분으로 바뀐 뒤로는 같은 문장만 세 번 읽었다.\n\n유리문 안에서 초록 양말이 한 바퀴 돌 때마다 숫자를 확인했다. 왠지 이번 바퀴가 마지막일 것 같았다.\n\n집에 와서 책을 펼쳤더니 주인공도 기차를 기다리는 중이었다. 그 사람은 아직도 승강장에 있다.',
        en: 'With eighteen minutes left on the dryer, I read twelve pages. Once the display said one minute, I read the same sentence three times.\n\nEvery time a green sock went past the glass I checked the number. Surely this would be the last spin.\n\nWhen I opened the book at home, I remembered that the main character was waiting for a train. He’s still on the platform.',
        ja: '乾燥機の残り時間が十八分のときは、本を十二ページも読めた。表示が残り一分に変わってからは、同じ一文を三度読んだ。\n\nガラスの向こうで緑の靴下が一周するたびに数字を確かめた。今度こそ最後の一周だと思った。\n\n帰宅して本を開くと、主人公もちょうど電車を待っているところだった。彼はまだホームにいる。'
      }
    },
    {
      id: 'sample-bookmark', date: '2026-12-10', category: { ko: '리뷰', en: 'Review', ja: 'レビュー' },
      title: { ko: 'Between Pages에서 끝내 빼지 못한 책갈피', en: 'The bookmark I left in Between Pages', ja: '『Between Pages』で抜けなかったしおり' },
      body: {
        ko: '오래된 서점에서 편지의 주인을 찾는 동안 책갈피를 세 개 쓸 수 있다. 처음 두 개는 주소와 날짜가 나온 쪽에 꽂았다. 마지막 하나는 누군가 연필로 고양이를 그려 둔 요리책에 꽂았다.\n\n나중에 중요한 단서가 하나 더 나왔다. 책갈피가 모자라서 한참 고민하다 주소를 종이에 옮겨 적고 그쪽 책갈피를 뺐다.\n\n엔딩을 보고 다시 서점에 들렀다. 고양이는 여전히 거기 있었다. 다시 찾아갈 수 있어서 다행이었다.',
        en: 'You get three bookmarks while searching an old bookshop for the owner of a letter. I used two to mark an address and a date. The third went into a cookbook where someone had pencilled a cat in the margin.\n\nWhen I found another clue, I spent a while deciding which bookmark to move. In the end I copied the address onto a scrap of paper and took that one out.\n\nAfter the credits I went back to the shop. The cat was still there. I was glad I knew where to look.',
        ja: '古い書店で手紙の持ち主を探す間、しおりを三枚使える。二枚は住所と日付のページに挟んだ。最後の一枚は、余白に誰かが鉛筆で猫を描いた料理本に挟んだ。\n\nその後、大事な手がかりがもう一つ見つかった。どのしおりを抜くかしばらく迷い、結局、住所を紙に書き写してそこの一枚を抜いた。\n\nエンディングのあとで書店に戻った。猫はまだそこにいた。また会いに行けてよかった。'
      }
    },
    {
      id: 'sample-retry', date: '2026-12-08', category: { ko: '게임 기획', en: 'Game design', ja: 'ゲーム企画' },
      title: { ko: '다시 시작 버튼을 누르기 전의 반 박자', en: 'A beat before the restart', ja: 'やり直す前の一拍' },
      body: {
        ko: '점프에 실패하면 곧바로 출발점으로 돌아가는 방을 만들었다. 열 번쯤 떨어지고 나서야 내가 발판에 못 미친 건지, 발판 끝에 머리를 부딪친 건지 모르겠다는 생각이 들었다.\n\n떨어질 때마다 점프를 시작한 자리에 발자국을 잠깐 남겨 봤다. 다음 점프에서는 발자국보다 한 걸음 더 가서 뛰었다. 이번에는 건너편에 닿았다.\n\n방을 통과하고 나서도 그 발자국이 눈에 밟혔다. 다음에는 열 번의 시도를 한꺼번에 남겨 보면 어떨까.',
        en: 'I built a room that sent me straight back to the start after every missed jump. Ten falls in, I still couldn’t tell whether I was falling short or hitting my head on the far ledge.\n\nI left a footprint at the takeoff point for a few seconds after each fall. On my next attempt I took one more step past the print before jumping. I made it across.\n\nI kept thinking about that footprint after I cleared the room. What would it look like if I kept all ten attempts on screen?',
        ja: 'ジャンプに失敗するとすぐにスタート地点へ戻る部屋を作った。十回ほど落ちたところで、距離が足りないのか、向こうの足場に頭をぶつけているのか、自分でも分からないことに気づいた。\n\n落ちたあと、踏み切った場所に数秒だけ足跡を残してみた。次は足跡より一歩先で跳んだ。今度は向こう岸に届いた。\n\n部屋を抜けてからも足跡のことが気になった。十回分の足跡を全部残したらどうなるだろう。'
      }
    },
    {
      id: 'sample-last-light', date: '2026-12-04', category: { ko: '리뷰', en: 'Review', ja: 'レビュー' },
      title: { ko: 'The Last Light에서 자꾸 뒤를 돌아본 이유', en: 'Why I kept looking back in The Last Light', ja: '『The Last Light』で何度も振り返った理由' },
      body: {
        ko: '숲에 들어가서 처음 한 일은 방금 건넌 다리를 다시 비춰 보는 것이었다. 등불을 앞으로 돌리면 발밑의 널빤지가 하나씩 사라졌다. 다리가 사라진 걸까, 그냥 안 보이는 걸까?\n\n답을 확인하려고 뒷걸음질을 쳤다. 어둠 속에서도 나무가 삐걱거렸다. 그때부터는 눈앞의 빛만큼이나 발소리에 귀를 기울이게 됐다.\n\n아쉬운 건 뒤쪽 동굴이다. 바닥이 전부 돌이라 어디를 걸어도 똑같은 소리가 났다. 다리에서 배운 요령을 한 번 더 써 보고 싶었다.',
        en: 'The first thing I did in the forest was turn my lantern back toward the bridge I’d just crossed. Every time I faced forward, the planks vanished one by one. Was the bridge gone, or could I just no longer see it?\n\nI took a step backward to find out. The wood creaked in the dark. From then on, I paid as much attention to my footsteps as I did to the light.\n\nI missed that sound in the caves. The entire floor was stone, so every step sounded the same. I wanted one more chance to use what the bridge had taught me.',
        ja: '森に入って最初にしたのは、渡ったばかりの橋をもう一度照らすことだった。ランタンを前に向けると、足元の板が一枚ずつ消える。橋が消えたのか、見えなくなっただけなのか。\n\n確かめたくて一歩下がると、暗闇で木がきしんだ。それからは灯りを頼りにしながら、足音にも耳を澄ますようになった。\n\n少し惜しかったのは後半の洞窟だ。床がどこも石で、歩いても同じ音しかしない。橋で覚えたことをもう一度試してみたかった。'
      }
    },
    {
      id: 'sample-map', date: '2026-12-01', category: { ko: '일상', en: 'Everyday life', ja: '日々のこと' },
      title: { ko: '산책길에 그린 지도에는 빵집이 두 번 나온다', en: 'The bakery appears twice on my map', ja: '散歩の地図にパン屋が二度出てくる' },
      body: {
        ko: '친구에게 산책 코스를 알려 주려고 영수증 뒷면에 지도를 그렸다. 큰길에서 빵집을 끼고 돌고, 놀이터를 지나면 또 빵집이 나온다. 거기서 골목 하나만 더 가면 공원이다.\n\n“빵집이 두 군데나 있어?”\n\n같은 가게였다. 큰길 쪽에는 유리 진열장이, 골목 쪽에는 밀가루 포대가 쌓인 파란 뒷문이 있다. 내 머릿속에서는 두 풍경이 한 건물로 이어진 적이 없었다.',
        en: 'I drew my walking route on the back of a receipt for a friend. Turn at the bakery on the main road, pass the playground, and there’s a bakery again. The park is one alley farther on.\n\n“There are two bakeries?”\n\nIt was the same shop. On the main road it had a glass display case. In the alley it had a blue door stacked high with sacks of flour. In my head, those two views had never belonged to the same building.',
        ja: '友だちに散歩道を教えようと、レシートの裏に地図を描いた。大通りのパン屋を曲がり、遊び場を過ぎると、またパン屋がある。そこからもう一本先の路地に公園がある。\n\n「パン屋が二軒もあるの？」\n\n同じ店だった。大通りに面したガラスのショーケースと、路地に面した青い裏口の前に積まれた小麦粉の袋。頭の中で、この二つの風景が同じ建物につながったことはなかった。'
      }
    }
  ],
  experience: [
    {
      period: '20XX.03 – 20XX.09', sample: true,
      title: { ko: '팀 스튜디오', en: 'Team Studio', ja: 'チームスタジオ' },
      role: { ko: '게임 기획', en: 'Game design', ja: 'ゲーム企画' },
      description: {
        ko: '퍼즐의 난이도 순서를 정하고 개발팀과 첫 구간의 레벨을 조정했습니다.',
        en: 'I arranged the puzzles by difficulty and worked with the development team to fine-tune the opening level.',
        ja: 'パズルを難易度順に並べ、開発チームと一緒に序盤のレベルを調整しました。'
      }
    },
    {
      period: '20XX.01 – 20XX.02', sample: true,
      title: { ko: '게임잼', en: 'Game jam', ja: 'ゲームジャム' },
      role: { ko: '기획 및 프로그래밍', en: 'Design and programming', ja: '企画・プログラミング' },
      description: {
        ko: '팀원들과 배달 경로를 구상하고 자전거 조작과 시간 제한을 구현했습니다.',
        en: 'I mapped out delivery routes with my teammates and implemented the bicycle controls and time limit.',
        ja: 'チームで配達ルートを考え、自転車の操作と制限時間の仕組みを実装しました。'
      }
    }
  ]
};

