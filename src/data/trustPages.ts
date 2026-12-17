import type { Locale } from '../i18n/config';

export const trustSlugs = ['about', 'editorial-policy', 'sources', 'disclaimer'] as const;
export type TrustSlug = (typeof trustSlugs)[number];

export type TrustReference = { label: string; url: string };

export type TrustSection =
  | { kind: 'paragraphs'; heading?: string; paragraphs: string[] }
  | { kind: 'bullets'; heading?: string; items: string[] }
  | { kind: 'numbered'; heading?: string; items: Array<{ title: string; body: string }> }
  | { kind: 'table'; heading?: string; headers: string[]; rows: string[][]; note?: string }
  | { kind: 'references'; heading?: string; items: TrustReference[] };

export type TrustPageContent = {
  navLabel: string;
  eyebrow: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  lead: string;
  updated: string;
  sections: TrustSection[];
};

export type NoticeKind = 'type' | 'compatibility' | 'statistics' | 'diagnostics';

export type TrustNoticeContent = {
  eyebrow: string;
  title: string;
  items: string[];
};

export type TrustLocaleContent = {
  pages: Record<TrustSlug, TrustPageContent>;
  notices: Record<NoticeKind, TrustNoticeContent>;
  footerHeading: string;
  relatedHeading: string;
  updatedLabel: string;
  lastUpdated: string;
};

const UPDATED = '2026-12-16';

const REFERENCE_LINKS = {
  myersBriggs: { label: 'The Myers & Briggs Foundation', url: 'https://www.myersbriggs.org/' },
  jpMbti: { label: '日本MBTI協会', url: 'https://www.mbti.or.jp/' },
  sixteenPersonalities: { label: '16Personalities', url: 'https://www.16personalities.com/ja' },
};

const ja: TrustLocaleContent = {
  lastUpdated: UPDATED,
  updatedLabel: '最終更新日',
  relatedHeading: 'サイト情報',
  footerHeading: 'サイト情報',
  notices: {
    type: {
      eyebrow: 'Before you read',
      title: 'このページを読む前に',
      items: [
        'タイプ名（建築家・提唱者など）は 16Personalities の呼び名で、公式MBTI®の用語ではありません。',
        '掲載している割合は当サイトが整理した参考値であり、日本人口全体の統計ではありません。',
        'タイプは能力や優劣を表すものではなく、相手のタイプを決めつけるためにも使えません。',
      ],
    },
    compatibility: {
      eyebrow: 'About the score',
      title: '相性スコアについて',
      items: [
        '表示しているスコアは、共通する文字の数や当サイトのタイプ分類をもとに独自に算出した目安です。科学的に検証された指標や公式の相性理論ではありません。',
        '公式団体は「関係において、より良い・成功しやすいタイプの組み合わせはない」と説明しています。スコアで相手や関係を決めつけず、違いを話し合うきっかけとしてご利用ください。',
      ],
    },
    statistics: {
      eyebrow: 'About the data',
      title: '数値データについて',
      items: [
        '掲載している割合は、公開されているオンライン診断の集計値などを参考に整理した参考値です。無作為抽出の調査ではなく、回答者の年代・地域・利用する診断によって結果は変わります。',
        '日本人口全体の正確な割合や、タイプの優劣を示すものではありません。',
      ],
    },
    diagnostics: {
      eyebrow: 'Before you start',
      title: 'ご利用にあたって',
      items: [
        'このチェックは当サイトが用意した自己理解のためのツールで、公式MBTI®や16Personalitiesとは関係ありません。',
        '結果は診断や適性判定ではありません。つらい状態が続くときは、自己判断せず専門家や相談窓口にご相談ください。',
      ],
    },
  },
  pages: {
    about: {
      navLabel: 'このサイトについて',
      eyebrow: 'About',
      title: 'このサイトについて',
      seoTitle: 'このサイトについて',
      seoDescription: 'MBTI診断ガイドの目的、提供内容、公式団体との関係、運営の姿勢を紹介します。',
      lead: 'MBTI診断ガイドは、16タイプの性格フレームワークを「自分と他人を理解するための手がかり」として、無料でやさしく学べる独立系の情報サイトです。',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'サイトの目的',
          paragraphs: [
            'MBTIや16タイプ診断に触れた人が、断片的な情報やランキングに振り回されず、根拠と限界を踏まえて自分のペースで活用できるようにすることを目指しています。',
            '性格タイプは能力や優劣を決めるものではなく、ものの見方や判断の癖を言葉にするための一つのレンズです。当サイトは、タイプで人を決めつけるためではなく、自己理解と対話のきっかけを届けるために運営しています。',
          ],
        },
        {
          kind: 'bullets',
          heading: '提供している内容',
          items: [
            '16タイプの特徴・強み・課題・認知機能・仕事や恋愛の傾向',
            'タイプ同士の相性（120通り）と、タイプ別の比較',
            'キャリア・職場・人間関係・自己成長に関する読みもの',
            '無料のセルフチェック（公式のMBTI®診断ではありません）',
            'キャラクター分析や統計など、楽しみながら知るコンテンツ',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '公式団体・他社との関係',
          paragraphs: [
            '当サイトは、MBTI®の権利者、The Myers-Briggs Company、Myers & Briggs Foundation、日本MBTI協会、16Personalities のいずれとも提携・後援関係にありません。',
            '「MBTI」「MBTI®」は MBTI Trust, Inc. の登録商標です。当サイトでは、16タイプの枠組みを解説するための一般的な名称として使っています。',
          ],
        },
        {
          kind: 'bullets',
          heading: '運営の姿勢',
          items: [
            '公式の説明・公開資料・研究と、コミュニティで広まった解釈を分けて書く',
            '確認できない数字や効果を断定しない',
            'タイプで人を評価・選別・決めつける使い方をしない',
            '誤りや古くなった情報は、編集方針に沿って見直す',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '言語',
          paragraphs: [
            '日本語をはじめ、英語・韓国語・スペイン語・簡体字中国語・ロシア語の6言語で提供しています。日本語版を基準に、順次各言語へ展開しています。',
          ],
        },
      ],
    },
    'editorial-policy': {
      navLabel: '編集方針',
      eyebrow: 'Editorial Policy',
      title: '編集方針',
      seoTitle: '編集方針',
      seoDescription: 'MBTI診断ガイドの記事・ページを、どのような根拠と方針で作成しているかをまとめています。',
      lead: '当サイトの記事・ページが、何を根拠に、どのような考え方で作られているかをまとめています。',
      updated: UPDATED,
      sections: [
        {
          kind: 'numbered',
          heading: '基本姿勢',
          items: [
            {
              title: '公式・研究・コミュニティの解釈を分ける',
              body: '公式MBTI®の説明、16Personalities など別サービスの枠組み、研究で分かっていること、コミュニティで広まった解釈を混ぜずに示します。',
            },
            {
              title: '出典を確かめ、確認できないことは断定しない',
              body: '事実として書く内容は、公式サイトや公開資料など確認できる情報に基づけます。出典が見つからない数字・研究・効果は、確定情報として扱いません。',
            },
            {
              title: 'タイプを評価や決めつけに使わない',
              body: '知能・容姿・犯罪傾向などの優劣をタイプで決めつける内容や、相手のタイプを本人の同意なく断定する内容は扱いません。',
            },
            {
              title: '読者が次の一歩を選べる形にする',
              body: '「このタイプはこうだから」で終わらせず、困りごとを整理する視点や、試してみられる小さな行動、話し方の例を添えます。',
            },
            {
              title: '心身の不調をタイプで説明しない',
              body: 'うつ病・不安障害などの診断や治療の代わりにはなりません。つらい状態が続くときは、医療機関や専門の相談窓口を頼るよう案内します。',
            },
          ],
        },
        {
          kind: 'paragraphs',
          heading: '執筆・翻訳・確認の流れ',
          paragraphs: [
            '記事は編集部で企画・執筆し、必要に応じて翻訳や下書きにツールを併用します。公開前に、公式資料との整合性、断定しすぎていないか、日本語として自然かを確認します。',
            '多言語版は日本語版をもとに翻訳・調整しています。表現やデータの更新は、日本語版から順に行います。',
            '主要なページには更新日を表示し、内容の見直しを行った際に更新します。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '引用・出典の表記',
          paragraphs: [
            '公式団体の説明を参照した場合は、関連ページの末尾や「データと出典」に参照元を記載します。研究に言及する場合は、著者・年などの情報を可能な範囲で示します。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '訂正について',
          paragraphs: [
            '内容の誤りや古くなった情報に気づかれた場合は、X（@mbti_compat）までご連絡ください。確認のうえ、必要に応じて訂正・更新します。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '広告・外部サービスの扱い',
          paragraphs: [
            '当サイト内で外部サービスを紹介する場合は、広告・紹介であることを明示します。現在のセルフチェックは当サイトで用意したもので、外部の有料診断へ誘導するものではありません。',
          ],
        },
      ],
    },
    sources: {
      navLabel: 'データと出典',
      eyebrow: 'Data & Sources',
      title: 'データと出典',
      seoTitle: 'データと出典',
      seoDescription: '当サイトで使っている数値・分類・相性スコアの扱いと、主な参照元をまとめています。',
      lead: '当サイトで使っている数値・分類・スコアの扱いと、主な参照元をまとめています。',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: '数値データの扱い',
          paragraphs: [
            '当サイトで紹介する人口比（例：INFP 16.44% など）は、公開されているオンライン診断の集計値などを参考に整理した「参考値」です。無作為抽出の調査ではなく、回答者の年代・地域・利用する診断によって結果は変わります。日本人口全体の正確な割合を示すものではありません。',
            '現在、個々の数値の原典情報が十分に整理できていないものがあります。一次資料の確認が取れ次第、出典と算出方法を明記して更新します。',
            '数値はタイプの優劣や可能性を決める根拠ではなく、「同じタイプの人でも分布に幅がある」ことを知る手がかりとして扱ってください。',
          ],
        },
        {
          kind: 'table',
          heading: '項目ごとの扱いと参照先',
          headers: ['項目', '当サイトでの扱い', '主な参照先'],
          rows: [
            [
              'タイプ名・ニックネーム（建築家・提唱者など）',
              '16Personalities で使われている呼び名。公式MBTI®の用語ではない',
              '16Personalities',
            ],
            [
              '4つの指標（E/I・S/N・T/F・J/P）と16タイプ',
              'ユングのタイプ論をもとにした一般的な枠組み。公式MBTI®の実施・判定は有資格者のもとで行われる',
              'Myers & Briggs Foundation / 日本MBTI協会',
            ],
            [
              '認知機能（Ni・Ne・Si・Se・Ti・Te・Fi・Fe）',
              'タイプコミュニティで広く使われる4機能の並べ方。公式のタイプ・ダイナミクスでは第3機能の向きを固定していない',
              'Myers & Briggs Foundation',
            ],
            [
              '相性スコア・相性ランキング',
              '共通する文字数や当サイトのタイプ説明をもとにした独自の目安。科学的検証や公式の相性理論ではない',
              'Myers & Briggs Foundation / 日本MBTI協会',
            ],
            [
              '職業・キャリアの傾向',
              '一般的な傾向の紹介。適性検査ではない',
              'Myers & Briggs Foundation',
            ],
            ['セルフチェック（93/145/200題）', '当サイトが用意した自己理解用のチェック。公式MBTI®でも16Personalitiesでもない', '当サイト'],
            ['記事中の調査・研究への言及', '参照元を記事末尾などに記載。確認できないものは断定しない', '各記事の出典'],
          ],
        },
        {
          kind: 'paragraphs',
          heading: '相性スコアについて',
          paragraphs: [
            '相性ページのスコア（総合・恋愛・友情・職場）は、共通する文字の数や当サイトのタイプ分類をもとに算出した目安です。心理学の研究で効果が確認された指標ではありません。',
            'Myers & Briggs Foundation は、関係においてより良い・成功しやすいタイプの組み合わせはないと説明しており、日本MBTI協会もMBTIで相性を判定しないとしています。スコアは二人の関係を決めるものではなく、違いを話し合うきっかけとして読んでください。',
          ],
        },
        {
          kind: 'references',
          heading: '主な参照元',
          items: [REFERENCE_LINKS.myersBriggs, REFERENCE_LINKS.jpMbti, REFERENCE_LINKS.sixteenPersonalities],
        },
      ],
    },
    disclaimer: {
      navLabel: '免責事項',
      eyebrow: 'Disclaimer',
      title: '免責事項',
      seoTitle: '免責事項',
      seoDescription: 'MBTI診断ガイドの免責事項。公式団体との関係、診断・医療ではないこと、情報の正確性について記載しています。',
      lead: '当サイトを利用する前に、以下の点をご確認ください。',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: '公式団体とは無関係です',
          paragraphs: [
            '当サイトは独立して運営されており、MBTI®の権利者、The Myers-Briggs Company、Myers & Briggs Foundation、日本MBTI協会、16Personalities とは提携・後援・監修などの関係はありません。',
            '「MBTI」「MBTI®」は MBTI Trust, Inc. の登録商標です。',
          ],
        },
        {
          kind: 'bullets',
          heading: '診断・医療・専門的助言ではありません',
          items: [
            '当サイトのコンテンツとセルフチェックは、自己理解の参考情報であり、医学的・心理学的診断、治療、カウンセリング、キャリア相談、法的・金銭的助言ではありません。',
            '心身の不調や強い不安、人間関係の悩みが続く場合は、自己判断せず、医療機関や公的な相談窓口、専門家に相談してください。',
            'DV・暴力・ハラスメントなどの危険がある場合は、安全を優先し、関係機関へ相談してください。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '正確性・完全性の保証はありません',
          paragraphs: [
            '内容の正確性・最新性の維持に努めますが、誤りや古い情報を含む可能性があります。数値や相性スコアは参考値であり、結果を保証するものではありません。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '判断と責任',
          paragraphs: [
            '当サイトの情報を利用して行った判断や行動、およびその結果について、当サイトは責任を負いかねます。大切な決断は、信頼できる人や専門家にも相談してください。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '外部リンク・商標',
          paragraphs: [
            '外部サイトの内容について当サイトは責任を負いません。MBTI® は MBTI Trust, Inc. の登録商標です。その他の名称・サービス名は各社の商標です。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '内容の変更',
          paragraphs: [
            '当サイトの内容・方針は予告なく変更されることがあります。重要な変更は本ページまたは編集方針ページに反映します。',
          ],
        },
      ],
    },
  },
};

const en: TrustLocaleContent = {
  lastUpdated: UPDATED,
  updatedLabel: 'Last updated',
  relatedHeading: 'Site information',
  footerHeading: 'Site information',
  notices: {
    type: {
      eyebrow: 'Before you read',
      title: 'Before you read this page',
      items: [
        'Type nicknames (such as Architect or Advocate) are 16Personalities labels, not official MBTI® terminology.',
        'Population percentages shown here are reference figures compiled by this site, not statistics for the whole population.',
        'A type does not measure ability or worth, and should not be used to decide someone else’s type for them.',
      ],
    },
    compatibility: {
      eyebrow: 'About the score',
      title: 'About compatibility scores',
      items: [
        'Scores on this page are our own estimate, calculated from shared letters and our type profiles. They are not a scientifically validated measure or an official compatibility theory.',
        'The Myers & Briggs Foundation states that no pairing of types is “better” or more likely to succeed in relationships. Please do not use a score to judge a partner or a relationship; treat it as a prompt for talking about differences.',
      ],
    },
    statistics: {
      eyebrow: 'About the data',
      title: 'About the numbers',
      items: [
        'The percentages shown here are reference figures compiled from publicly available online-test aggregates and similar sources. They are not a random-sample survey; results vary by age, region and the test used.',
        'They do not represent an exact share of the population, nor do they indicate that one type is better than another.',
      ],
    },
    diagnostics: {
      eyebrow: 'Before you start',
      title: 'Before you start',
      items: [
        'This check is a self-reflection tool provided by this site. It is not affiliated with official MBTI® or 16Personalities.',
        'Results are not a diagnosis or an aptitude assessment. If distress persists, please consult a qualified professional or support service.',
      ],
    },
  },
  pages: {
    about: {
      navLabel: 'About',
      eyebrow: 'About',
      title: 'About this site',
      seoTitle: 'About',
      seoDescription: 'The purpose of MBTI Type Guide, what we offer, our independence from official bodies, and how we work.',
      lead: 'MBTI Type Guide is an independent, free reference site that presents the 16-type personality framework as a lens for understanding yourself and others.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'Our purpose',
          paragraphs: [
            'We want people who encounter MBTI and 16-type tests to look past fragments and rankings, and use the framework at their own pace with a clear sense of its evidence and limits.',
            'A personality type does not measure ability or worth. It is one lens for putting words to habits of attention and judgment. This site exists to support self-reflection and conversation, not to put people in boxes.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'What we offer',
          items: [
            'Profiles of the 16 types: traits, strengths, growth areas, cognitive functions, work and love tendencies',
            'Type-to-type compatibility (120 pairings) and type comparisons',
            'Articles on careers, workplace, relationships and personal growth',
            'A free self-check (not the official MBTI® assessment)',
            'Character analyses and statistics for light-hearted exploration',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Independence and trademarks',
          paragraphs: [
            'This site is not affiliated with or endorsed by the owners of the MBTI® trademark, The Myers-Briggs Company, the Myers & Briggs Foundation, the Japan MBTI Association, or 16Personalities.',
            '“MBTI” and “MBTI®” are registered trademarks of MBTI Trust, Inc. We use the name generically to describe the 16-type framework.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'How we work',
          items: [
            'We separate official explanations, public research, and interpretations that spread in online communities',
            'We do not state figures or effects as fact when we cannot verify them',
            'We do not use type to rank, screen or stereotype people',
            'We review errors and outdated information according to our editorial policy',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Languages',
          paragraphs: [
            'The site is available in six languages: Japanese, English, Korean, Spanish, Simplified Chinese and Russian. The Japanese edition is the base, with other languages following progressively.',
          ],
        },
      ],
    },
    'editorial-policy': {
      navLabel: 'Editorial Policy',
      eyebrow: 'Editorial Policy',
      title: 'Editorial policy',
      seoTitle: 'Editorial Policy',
      seoDescription: 'How MBTI Type Guide researches, writes, translates and reviews its pages.',
      lead: 'How our articles and pages are sourced, written and reviewed.',
      updated: UPDATED,
      sections: [
        {
          kind: 'numbered',
          heading: 'Our principles',
          items: [
            {
              title: 'Separate official, research and community views',
              body: 'We distinguish official MBTI® explanations, frameworks from other services such as 16Personalities, findings from research, and interpretations that spread in communities.',
            },
            {
              title: 'Check sources and avoid overclaiming',
              body: 'Statements of fact are based on verifiable information such as official sites and public documents. Numbers, studies or effects without a source are not presented as settled facts.',
            },
            {
              title: 'Never use type to rank or label people',
              body: 'We do not publish content that ranks intelligence, looks or criminal tendency by type, or that assigns a type to someone without their consent.',
            },
            {
              title: 'Help readers choose a next step',
              body: 'We do not stop at “this type is like this”. We add ways to sort through the problem, small actions to try, and sample phrasing.',
            },
            {
              title: 'Do not explain health conditions by type',
              body: 'Our content is not a substitute for diagnosis or treatment of depression, anxiety or other conditions. When distress persists, we point readers to medical care and qualified support.',
            },
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Writing, translation and review',
          paragraphs: [
            'Articles are planned and written by the editorial team, with translation and drafting tools used where helpful. Before publishing, we check consistency with official sources, whether claims are too strong, and whether the text reads naturally.',
            'Translated editions are adapted from the Japanese edition. Updates to wording and data start with the Japanese edition.',
            'Key pages show an update date, which is revised when the content is reviewed.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Citations and sources',
          paragraphs: [
            'When we refer to official explanations, we list the source at the end of the page or on the Data & Sources page. When research is mentioned, we give author and year where possible.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Corrections',
          paragraphs: [
            'If you notice an error or outdated information, please contact us on X (@mbti_compat). We will check it and correct or update the page as needed.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Ads and external services',
          paragraphs: [
            'If we mention an external service, we will make clear that it is a promotion or recommendation. The current self-check is provided by this site and does not funnel users to paid external assessments.',
          ],
        },
      ],
    },
    sources: {
      navLabel: 'Data & Sources',
      eyebrow: 'Data & Sources',
      title: 'Data and sources',
      seoTitle: 'Data & Sources',
      seoDescription: 'How MBTI Type Guide treats numbers, categories and compatibility scores, and our main references.',
      lead: 'How we treat the numbers, categories and scores on this site, and where our main references come from.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'How we treat numbers',
          paragraphs: [
            'Population percentages on this site (for example, INFP 11.6% in the US online sample) are reference figures compiled from publicly available online-test aggregates and similar sources. They are not a random-sample survey; results vary by age, region and the test used. They do not show an exact share of the whole population.',
            'Some figures still lack a fully documented original source. Once primary sources are confirmed, we will update the pages with sources and calculation notes.',
            'Please treat these numbers not as proof of a type’s worth or potential, but as a reminder that people of the same type vary widely.',
          ],
        },
        {
          kind: 'table',
          heading: 'How each item is handled',
          headers: ['Item', 'How this site treats it', 'Main reference'],
          rows: [
            [
              'Type names and nicknames (Architect, Advocate, etc.)',
              'Labels used by 16Personalities; not official MBTI® terminology',
              '16Personalities',
            ],
            [
              'The four dichotomies (E/I, S/N, T/F, J/P) and 16 types',
              'A general framework based on Jung’s type theory. Official MBTI® assessment and interpretation are administered by qualified practitioners',
              'Myers & Briggs Foundation / Japan MBTI Association',
            ],
            [
              'Cognitive functions (Ni, Ne, Si, Se, Ti, Te, Fi, Fe)',
              'The four-function stack notation widely used in type communities. Official type dynamics do not fix the direction of the tertiary function',
              'Myers & Briggs Foundation',
            ],
            [
              'Compatibility scores and rankings',
              'Our own estimate based on shared letters and our type descriptions. Not scientifically validated and not an official theory of compatibility',
              'Myers & Briggs Foundation / Japan MBTI Association',
            ],
            [
              'Career tendencies',
              'An introduction to general tendencies. Not an aptitude test',
              'Myers & Briggs Foundation',
            ],
            [
              'Self-check (93/145/200 questions)',
              'A self-reflection check provided by this site. Not official MBTI® and not 16Personalities',
              'This site',
            ],
            [
              'Research mentioned in articles',
              'Sources are listed at the end of the article. Unverified claims are not stated as fact',
              'Each article’s references',
            ],
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'About compatibility scores',
          paragraphs: [
            'Scores on compatibility pages (overall, love, friendship, work) are an estimate calculated from shared letters and our own type profiles. They are not a measure validated by psychological research.',
            'The Myers & Briggs Foundation states that no pairing of types is better or more likely to succeed in relationships, and the Japan MBTI Association says MBTI does not judge compatibility. Read scores not as a verdict on a relationship, but as a starting point for talking about differences.',
          ],
        },
        {
          kind: 'references',
          heading: 'Main references',
          items: [REFERENCE_LINKS.myersBriggs, REFERENCE_LINKS.jpMbti, REFERENCE_LINKS.sixteenPersonalities],
        },
      ],
    },
    disclaimer: {
      navLabel: 'Disclaimer',
      eyebrow: 'Disclaimer',
      title: 'Disclaimer',
      seoTitle: 'Disclaimer',
      seoDescription: 'Disclaimer for MBTI Type Guide: independence from official bodies, not a diagnosis or medical advice, and accuracy notes.',
      lead: 'Please read the following before using this site.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'Not affiliated with official bodies',
          paragraphs: [
            'This site is independently operated and has no partnership, endorsement, sponsorship or editorial supervision relationship with the owners of the MBTI® trademark, The Myers-Briggs Company, the Myers & Briggs Foundation, the Japan MBTI Association, or 16Personalities.',
            '“MBTI” and “MBTI®” are registered trademarks of MBTI Trust, Inc.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'Not a diagnosis, medical or professional advice',
          items: [
            'Content and self-checks on this site are general information for self-reflection. They are not medical or psychological diagnosis, treatment, counseling, career advice, or legal or financial advice.',
            'If you experience persistent distress, strong anxiety or relationship problems, please consult a medical institution, public support service or qualified professional rather than deciding on your own.',
            'If you are in danger from domestic violence, abuse or harassment, prioritize your safety and contact the appropriate support service.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'No guarantee of accuracy or completeness',
          paragraphs: [
            'We work to keep content accurate and current, but it may contain errors or outdated information. Percentages and compatibility scores are reference figures and do not guarantee any outcome.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Decisions and responsibility',
          paragraphs: [
            'This site accepts no responsibility for decisions or actions taken based on its information, or for their outcomes. For important decisions, also consult people you trust or a qualified professional.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'External links and trademarks',
          paragraphs: [
            'This site is not responsible for the content of external sites. MBTI® is a registered trademark of MBTI Trust, Inc. Other names and service names are trademarks of their respective owners.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Changes to content',
          paragraphs: [
            'Content and policies on this site may change without notice. Significant changes will be reflected on this page or the Editorial Policy page.',
          ],
        },
      ],
    },
  },
};

const ko: TrustLocaleContent = {
  lastUpdated: UPDATED,
  updatedLabel: '최종 업데이트',
  relatedHeading: '사이트 정보',
  footerHeading: '사이트 정보',
  notices: {
    type: {
      eyebrow: 'Before you read',
      title: '이 페이지를 읽기 전에',
      items: [
        '유형 이름(건축가, 옹호자 등)은 16Personalities의 명칭이며 공식 MBTI® 용어가 아닙니다.',
        '표시된 비율은 이 사이트가 정리한 참고값이며, 전체 인구의 통계가 아닙니다.',
        '유형은 능력이나 우열을 나타내지 않으며, 다른 사람의 유형을 임의로 단정하는 데 쓸 수 없습니다.',
      ],
    },
    compatibility: {
      eyebrow: 'About the score',
      title: '궁합 점수에 대하여',
      items: [
        '점수는 공통된 글자 수와 이 사이트의 유형 분류를 바탕으로 자체 산출한 참고값입니다. 과학적으로 검증된 지표나 공식 궁합 이론이 아닙니다.',
        '공식 단체는 관계에서 더 좋거나 성공하기 쉬운 유형 조합은 없다고 설명합니다. 점수로 상대나 관계를 단정하지 말고, 차이를 이야기하는 계기로 활용해 주세요.',
      ],
    },
    statistics: {
      eyebrow: 'About the data',
      title: '수치 데이터에 대하여',
      items: [
        '비율은 공개된 온라인 진단 집계 등을 참고해 정리한 참고값입니다. 무작위 표본 조사가 아니며, 응답자의 연령·지역·사용한 진단에 따라 달라집니다.',
        '전체 인구의 정확한 비율이나 유형의 우열을 나타내지 않습니다.',
      ],
    },
    diagnostics: {
      eyebrow: 'Before you start',
      title: '이용 안내',
      items: [
        '이 체크는 이 사이트가 준비한 자기 이해용 도구이며 공식 MBTI®나 16Personalities와 관련이 없습니다.',
        '결과는 진단이나 적성 판정이 아닙니다. 힘든 상태가 계속되면 전문가나 상담 창구에 문의하세요.',
      ],
    },
  },
  pages: {
    about: {
      navLabel: '사이트 소개',
      eyebrow: 'About',
      title: '사이트 소개',
      seoTitle: '사이트 소개',
      seoDescription: 'MBTI 진단 가이드의 목적, 제공 내용, 공식 단체와의 관계, 운영 방침을 소개합니다.',
      lead: 'MBTI 진단 가이드는 16유형 성격 프레임워크를 나와 타인을 이해하는 단서로 활용할 수 있도록 무료로 알기 쉽게 전하는 독립 정보 사이트입니다.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: '사이트의 목적',
          paragraphs: [
            'MBTI나 16유형 진단을 접한 사람이 단편적인 정보나 순위에 휘둘리지 않고, 근거와 한계를 알고 자기 속도로 활용할 수 있도록 돕는 것을 목표로 합니다.',
            '성격 유형은 능력이나 우열을 정하는 것이 아니라, 사고방식과 판단의 습관을 언어로 표현하기 위한 하나의 렌즈입니다. 이 사이트는 유형으로 사람을 단정하기 위해서가 아니라, 자기 이해와 대화의 계기를 전하기 위해 운영됩니다.',
          ],
        },
        {
          kind: 'bullets',
          heading: '제공하는 내용',
          items: [
            '16유형의 특징·강점·과제·인지 기능·일과 연애 경향',
            '유형 간 궁합(120가지)과 유형별 비교',
            '커리어·직장·인간관계·자기 성장 읽을거리',
            '무료 셀프 체크(공식 MBTI® 진단이 아님)',
            '캐릭터 분석과 통계 등 즐기며 알아보는 콘텐츠',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '공식 단체·타사와의 관계',
          paragraphs: [
            '이 사이트는 MBTI® 권리자, The Myers-Briggs Company, Myers & Briggs Foundation, 일본 MBTI 협회, 16Personalities 어느 곳과도 제휴·후원 관계가 없습니다.',
            '“MBTI”, “MBTI®”는 MBTI Trust, Inc.의 등록 상표입니다. 이 사이트에서는 16유형 프레임워크를 설명하기 위한 일반 명칭으로 사용합니다.',
          ],
        },
        {
          kind: 'bullets',
          heading: '운영 방침',
          items: [
            '공식 설명·공개 자료·연구와 온라인 커뮤니티에서 퍼진 해석을 구분해 씁니다',
            '확인할 수 없는 수치나 효과를 단정하지 않습니다',
            '유형으로 사람을 평가·선별·단정하지 않습니다',
            '오류나 오래된 정보는 편집 방침에 따라 검토합니다',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '언어',
          paragraphs: [
            '일본어를 비롯해 영어·한국어·스페인어·중국어 간체·러시아어 6개 언어로 제공합니다. 일본어판을 기준으로 다른 언어로 순차 확장합니다.',
          ],
        },
      ],
    },
    'editorial-policy': {
      navLabel: '편집 정책',
      eyebrow: 'Editorial Policy',
      title: '편집 정책',
      seoTitle: '편집 정책',
      seoDescription: 'MBTI 진단 가이드의 글과 페이지를 어떤 근거와 방침으로 작성하는지 정리했습니다.',
      lead: '이 사이트의 글과 페이지가 어떤 근거와 생각으로 만들어지는지 정리했습니다.',
      updated: UPDATED,
      sections: [
        {
          kind: 'numbered',
          heading: '기본 방침',
          items: [
            {
              title: '공식·연구·커뮤니티 해석을 구분합니다',
              body: '공식 MBTI® 설명, 16Personalities 등 다른 서비스의 틀, 연구에서 밝혀진 것, 커뮤니티에서 퍼진 해석을 섞지 않고 제시합니다.',
            },
            {
              title: '출처를 확인하고 확인할 수 없는 것은 단정하지 않습니다',
              body: '사실로 쓰는 내용은 공식 사이트나 공개 자료 등 확인 가능한 정보에 기반합니다. 출처를 찾을 수 없는 수치·연구·효과는 확정 정보로 다루지 않습니다.',
            },
            {
              title: '유형을 평가나 단정에 쓰지 않습니다',
              body: '지능·외모·범죄 성향 등의 우열을 유형으로 단정하는 내용이나, 상대의 동의 없이 유형을 단정하는 내용은 다루지 않습니다.',
            },
            {
              title: '독자가 다음 한 걸음을 고를 수 있게 합니다',
              body: '“이 유형은 이렇다”로 끝내지 않고, 고민을 정리하는 관점과 시도해 볼 작은 행동, 말하기 예시를 덧붙입니다.',
            },
            {
              title: '심신의 불편을 유형으로 설명하지 않습니다',
              body: '우울증·불안 장애 등의 진단이나 치료를 대신하지 않습니다. 힘든 상태가 계속되면 의료 기관이나 전문 상담 창구를 이용하도록 안내합니다.',
            },
          ],
        },
        {
          kind: 'paragraphs',
          heading: '작성·번역·확인 흐름',
          paragraphs: [
            '글은 편집부가 기획·작성하며 필요에 따라 번역이나 초안 작성에 도구를 함께 사용합니다. 공개 전에 공식 자료와의 일관성, 과도한 단정 여부, 자연스러운 문장인지 확인합니다.',
            '다국어판은 일본어판을 바탕으로 번역·조정합니다. 표현과 데이터 업데이트는 일본어판부터 진행합니다.',
            '주요 페이지에는 업데이트 날짜를 표시하고 내용을 검토할 때 갱신합니다.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '인용·출처 표기',
          paragraphs: [
            '공식 단체의 설명을 참조한 경우 관련 페이지 끝이나 ‘데이터와 출처’에 참조처를 적습니다. 연구를 언급할 때는 저자·연도 등을 가능한 범위에서 표시합니다.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '정정 안내',
          paragraphs: [
            '내용의 오류나 오래된 정보를 발견하시면 X(@mbti_compat)로 알려 주세요. 확인 후 필요에 따라 정정·업데이트합니다.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '광고·외부 서비스',
          paragraphs: [
            '외부 서비스를 소개하는 경우 광고·소개임을 명시합니다. 현재의 셀프 체크는 이 사이트에서 제공하는 것이며 외부 유료 진단으로 유도하지 않습니다.',
          ],
        },
      ],
    },
    sources: {
      navLabel: '데이터와 출처',
      eyebrow: 'Data & Sources',
      title: '데이터와 출처',
      seoTitle: '데이터와 출처',
      seoDescription: '이 사이트에서 쓰는 수치·분류·궁합 점수의 취급과 주요 참조처를 정리했습니다.',
      lead: '이 사이트에서 쓰는 수치·분류·점수의 취급과 주요 참조처를 정리했습니다.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: '수치 데이터 취급',
          paragraphs: [
            '이 사이트에서 소개하는 인구 비율(예: 한국 표본 ISTJ 10.7% 등)은 공개된 온라인 진단 집계 등을 참고해 정리한 ‘참고값’입니다. 무작위 표본 조사가 아니며, 응답자의 연령·지역·이용한 진단에 따라 결과가 달라집니다. 전체 인구의 정확한 비율을 보여 주지 않습니다.',
            '현재 일부 수치는 원출처 정보가 충분히 정리되지 않았습니다. 1차 자료가 확인되는 대로 출처와 산출 방법을 명시해 업데이트합니다.',
            '수치는 유형의 우열이나 가능성을 정하는 근거가 아니라, 같은 유형 안에서도 분포에 폭이 있다는 것을 알기 위한 단서로 사용해 주세요.',
          ],
        },
        {
          kind: 'table',
          heading: '항목별 취급과 참조처',
          headers: ['항목', '이 사이트에서의 취급', '주요 참조처'],
          rows: [
            ['유형 이름·별칭(건축가·옹호자 등)', '16Personalities에서 쓰는 명칭. 공식 MBTI® 용어가 아님', '16Personalities'],
            ['4가지 지표(E/I·S/N·T/F·J/P)와 16유형', '융의 유형론을 바탕으로 한 일반적 틀. 공식 MBTI® 실시·판정은 자격을 갖춘 전문가가 진행', 'Myers & Briggs Foundation / 일본 MBTI 협회'],
            ['인지 기능(Ni·Ne·Si·Se·Ti·Te·Fi·Fe)', '유형 커뮤니티에서 널리 쓰는 4기능 배열. 공식 유형 역동에서는 3차 기능의 방향을 고정하지 않음', 'Myers & Briggs Foundation'],
            ['궁합 점수·궁합 순위', '공통 글자 수와 이 사이트의 유형 설명을 바탕으로 한 독자적 기준. 과학적 검증이나 공식 궁합 이론이 아님', 'Myers & Briggs Foundation / 일본 MBTI 협회'],
            ['직업·커리어 경향', '일반적 경향 소개. 적성 검사가 아님', 'Myers & Briggs Foundation'],
            ['셀프 체크(93/145/200문항)', '이 사이트가 준비한 자기 이해용 체크. 공식 MBTI®도 16Personalities도 아님', '이 사이트'],
            ['기사 중 조사·연구 언급', '참조처를 기사 끝 등에 기재. 확인할 수 없는 것은 단정하지 않음', '각 기사의 출처'],
          ],
        },
        {
          kind: 'paragraphs',
          heading: '궁합 점수에 대하여',
          paragraphs: [
            '궁합 페이지의 점수(종합·연애·우정·직장)는 공통 글자 수와 이 사이트의 유형 분류를 바탕으로 산출한 기준입니다. 심리학 연구로 효과가 확인된 지표가 아닙니다.',
            'Myers & Briggs Foundation은 관계에서 더 좋거나 성공하기 쉬운 유형 조합은 없다고 설명하며, 일본 MBTI 협회도 MBTI로 궁합을 판정하지 않는다고 밝히고 있습니다. 점수는 두 사람의 관계를 정하는 것이 아니라 차이를 이야기하는 계기로 읽어 주세요.',
          ],
        },
        {
          kind: 'references',
          heading: '주요 참조처',
          items: [REFERENCE_LINKS.myersBriggs, REFERENCE_LINKS.jpMbti, REFERENCE_LINKS.sixteenPersonalities],
        },
      ],
    },
    disclaimer: {
      navLabel: '면책 조항',
      eyebrow: 'Disclaimer',
      title: '면책 조항',
      seoTitle: '면책 조항',
      seoDescription: 'MBTI 진단 가이드의 면책 조항. 공식 단체와의 관계, 진단·의료가 아니라는 점, 정보 정확성에 대해 기재합니다.',
      lead: '이 사이트를 이용하기 전에 아래 내용을 확인해 주세요.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: '공식 단체와 무관합니다',
          paragraphs: [
            '이 사이트는 독립적으로 운영되며 MBTI® 권리자, The Myers-Briggs Company, Myers & Briggs Foundation, 일본 MBTI 협회, 16Personalities와 제휴·후원·감수 등의 관계가 없습니다.',
            '“MBTI”, “MBTI®”는 MBTI Trust, Inc.의 등록 상표입니다.',
          ],
        },
        {
          kind: 'bullets',
          heading: '진단·의료·전문적 조언이 아닙니다',
          items: [
            '이 사이트의 콘텐츠와 셀프 체크는 자기 이해를 위한 참고 정보이며, 의학적·심리학적 진단, 치료, 상담, 커리어 상담, 법률·금전적 조언이 아닙니다.',
            '심신의 불편이나 강한 불안, 인간관계 고민이 계속되면 스스로 판단하지 말고 의료 기관이나 공공 상담 창구, 전문가에게 상담하세요.',
            '가정폭력·폭력·괴롭힘 등의 위험이 있다면 안전을 우선하고 관련 기관에 상담하세요.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '정확성·완전성을 보장하지 않습니다',
          paragraphs: [
            '내용의 정확성과 최신성을 유지하도록 노력하지만 오류나 오래된 정보가 포함될 수 있습니다. 수치와 궁합 점수는 참고값이며 결과를 보장하지 않습니다.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '판단과 책임',
          paragraphs: [
            '이 사이트의 정보를 이용해 내린 판단과 행동 및 그 결과에 대해 이 사이트는 책임을 지지 않습니다. 중요한 결정은 신뢰할 수 있는 사람이나 전문가와도 상담하세요.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '외부 링크·상표',
          paragraphs: [
            '외부 사이트의 내용에 대해 이 사이트는 책임을 지지 않습니다. MBTI®는 MBTI Trust, Inc.의 등록 상표입니다. 기타 명칭·서비스명은 각 사의 상표입니다.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '내용 변경',
          paragraphs: [
            '이 사이트의 내용과 방침은 예고 없이 변경될 수 있습니다. 중요한 변경은 이 페이지나 편집 정책 페이지에 반영합니다.',
          ],
        },
      ],
    },
  },
};

const es: TrustLocaleContent = {
  lastUpdated: UPDATED,
  updatedLabel: 'Última actualización',
  relatedHeading: 'Información del sitio',
  footerHeading: 'Información del sitio',
  notices: {
    type: {
      eyebrow: 'Before you read',
      title: 'Antes de leer esta página',
      items: [
        'Los nombres de tipo (Arquitecto, Abogado, etc.) son etiquetas de 16Personalities, no terminología oficial de MBTI®.',
        'Los porcentajes mostrados son cifras de referencia recopiladas por este sitio, no estadísticas de toda la población.',
        'Un tipo no mide la capacidad ni el valor de una persona y no debe usarse para decidir el tipo de otra persona.',
      ],
    },
    compatibility: {
      eyebrow: 'About the score',
      title: 'Sobre la puntuación de compatibilidad',
      items: [
        'Las puntuaciones son una estimación propia calculada a partir de las letras compartidas y nuestros perfiles de tipo. No son una medida validada científicamente ni una teoría oficial de compatibilidad.',
        'The Myers & Briggs Foundation afirma que no hay combinaciones de tipos mejores ni con más probabilidad de éxito en las relaciones. No uses la puntuación para juzgar a tu pareja o la relación; tómala como una invitación a hablar de las diferencias.',
      ],
    },
    statistics: {
      eyebrow: 'About the data',
      title: 'Sobre los datos numéricos',
      items: [
        'Los porcentajes son cifras de referencia elaboradas a partir de agregados públicos de tests en línea y fuentes similares. No proceden de una encuesta con muestra aleatoria; varían según edad, región y test utilizado.',
        'No representan una proporción exacta de la población ni indican que un tipo sea mejor que otro.',
      ],
    },
    diagnostics: {
      eyebrow: 'Before you start',
      title: 'Antes de empezar',
      items: [
        'Este test es una herramienta de autoconocimiento de este sitio y no está afiliado al MBTI® oficial ni a 16Personalities.',
        'El resultado no es un diagnóstico ni una evaluación de aptitud. Si el malestar persiste, consulta a un profesional o a un servicio de apoyo.',
      ],
    },
  },
  pages: {
    about: {
      navLabel: 'Acerca de',
      eyebrow: 'About',
      title: 'Acerca de este sitio',
      seoTitle: 'Acerca de',
      seoDescription: 'Propósito de MBTI Type Guide, qué ofrecemos, nuestra independencia de las entidades oficiales y cómo trabajamos.',
      lead: 'MBTI Type Guide es un sitio independiente y gratuito que presenta el marco de los 16 tipos de personalidad como una lente para comprenderse a uno mismo y a los demás.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'Nuestro propósito',
          paragraphs: [
            'Queremos que quienes se acercan al MBTI o a los tests de 16 tipos vayan más allá de fragmentos y rankings, y usen el marco a su ritmo con conciencia de su evidencia y sus límites.',
            'Un tipo de personalidad no mide la capacidad ni el valor. Es una lente para poner nombre a hábitos de atención y juicio. Este sitio existe para apoyar la reflexión y la conversación, no para encasillar a las personas.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'Qué ofrecemos',
          items: [
            'Perfiles de los 16 tipos: rasgos, fortalezas, áreas de crecimiento, funciones cognitivas y tendencias en trabajo y amor',
            'Compatibilidad entre tipos (120 combinaciones) y comparaciones entre tipos',
            'Artículos sobre carrera, trabajo, relaciones y crecimiento personal',
            'Un autotest gratuito (no es la evaluación oficial MBTI®)',
            'Análisis de personajes y estadísticas para explorar de forma amena',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Independencia y marcas registradas',
          paragraphs: [
            'Este sitio no está afiliado ni respaldado por los titulares de la marca MBTI®, The Myers-Briggs Company, la Myers & Briggs Foundation, la Asociación MBTI de Japón ni 16Personalities.',
            '«MBTI» y «MBTI®» son marcas registradas de MBTI Trust, Inc. Usamos el nombre de forma genérica para describir el marco de los 16 tipos.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'Cómo trabajamos',
          items: [
            'Separamos las explicaciones oficiales, la investigación pública y las interpretaciones difundidas en comunidades',
            'No presentamos como hechos cifras o efectos que no podemos verificar',
            'No usamos el tipo para clasificar, seleccionar ni estereotipar a personas',
            'Revisamos errores y datos desactualizados según nuestra política editorial',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Idiomas',
          paragraphs: [
            'El sitio está disponible en seis idiomas: japonés, inglés, coreano, español, chino simplificado y ruso. La edición japonesa es la base y las demás se actualizan progresivamente.',
          ],
        },
      ],
    },
    'editorial-policy': {
      navLabel: 'Política editorial',
      eyebrow: 'Editorial Policy',
      title: 'Política editorial',
      seoTitle: 'Política editorial',
      seoDescription: 'Cómo MBTI Type Guide investiga, escribe, traduce y revisa sus páginas.',
      lead: 'Cómo se fundamentan y elaboran nuestros artículos y páginas.',
      updated: UPDATED,
      sections: [
        {
          kind: 'numbered',
          heading: 'Principios',
          items: [
            {
              title: 'Separar lo oficial, lo científico y lo comunitario',
              body: 'Distinguimos las explicaciones oficiales del MBTI®, los marcos de otros servicios como 16Personalities, los hallazgos de la investigación y las interpretaciones populares en comunidades.',
            },
            {
              title: 'Verificar fuentes y no afirmar lo incierto',
              body: 'Lo que presentamos como hecho se basa en información verificable, como sitios oficiales y documentos públicos. Las cifras, estudios o efectos sin fuente no se tratan como hechos establecidos.',
            },
            {
              title: 'No usar el tipo para jerarquizar ni etiquetar',
              body: 'No publicamos contenidos que ordenen inteligencia, apariencia o tendencia delictiva por tipo, ni que asignen un tipo a alguien sin su consentimiento.',
            },
            {
              title: 'Ayudar al lector a dar un siguiente paso',
              body: 'No nos quedamos en «este tipo es así»: añadimos formas de ordenar el problema, pequeñas acciones para probar y ejemplos de cómo decirlo.',
            },
            {
              title: 'No explicar problemas de salud por el tipo',
              body: 'No sustituimos el diagnóstico ni el tratamiento de depresión, ansiedad u otras condiciones. Si el malestar persiste, orientamos a atención médica y servicios de apoyo.',
            },
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Redacción, traducción y revisión',
          paragraphs: [
            'El equipo editorial planifica y escribe los artículos, con apoyo de herramientas de traducción o borradores cuando resulta útil. Antes de publicar revisamos la coherencia con fuentes oficiales, que no haya afirmaciones excesivas y que el texto se lea con naturalidad.',
            'Las ediciones en otros idiomas se adaptan de la edición japonesa. Las actualizaciones de texto y datos comienzan por la versión japonesa.',
            'Las páginas principales muestran una fecha de actualización, que se revisa cuando se actualiza el contenido.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Citas y fuentes',
          paragraphs: [
            'Cuando nos referimos a explicaciones oficiales, indicamos la fuente al final de la página o en «Datos y fuentes». Cuando mencionamos investigaciones, damos autor y año cuando es posible.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Correcciones',
          paragraphs: [
            'Si detectas un error o información desactualizada, escríbenos en X (@mbti_compat). Lo comprobaremos y corregiremos o actualizaremos la página si es necesario.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Publicidad y servicios externos',
          paragraphs: [
            'Si mencionamos un servicio externo, indicaremos que se trata de una promoción o recomendación. El autotest actual lo ofrece este sitio y no dirige a evaluaciones externas de pago.',
          ],
        },
      ],
    },
    sources: {
      navLabel: 'Datos y fuentes',
      eyebrow: 'Data & Sources',
      title: 'Datos y fuentes',
      seoTitle: 'Datos y fuentes',
      seoDescription: 'Cómo tratamos las cifras, categorías y puntuaciones de compatibilidad, y nuestras principales referencias.',
      lead: 'Cómo tratamos las cifras, categorías y puntuaciones de este sitio, y cuáles son nuestras principales referencias.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'Cómo tratamos las cifras',
          paragraphs: [
            'Los porcentajes de población de este sitio (por ejemplo, ENFP 13,6 % en la muestra de España) son cifras de referencia elaboradas a partir de agregados públicos de tests en línea y fuentes similares. No proceden de una encuesta aleatoria; varían según edad, región y test. No muestran una proporción exacta de toda la población.',
            'Algunas cifras aún carecen de una fuente original completamente documentada. Cuando confirmemos fuentes primarias, actualizaremos las páginas con la fuente y el método de cálculo.',
            'No interpretes estas cifras como prueba del valor o potencial de un tipo, sino como recordatorio de que las personas de un mismo tipo varían mucho.',
          ],
        },
        {
          kind: 'table',
          heading: 'Tratamiento de cada elemento',
          headers: ['Elemento', 'Cómo lo trata este sitio', 'Referencia principal'],
          rows: [
            ['Nombres y apodos de tipo (Arquitecto, Abogado, etc.)', 'Etiquetas de 16Personalities; no son terminología oficial de MBTI®', '16Personalities'],
            ['Las cuatro dicotomías (E/I, S/N, T/F, J/P) y los 16 tipos', 'Marco general basado en la teoría de tipos de Jung. La evaluación oficial MBTI® la aplican profesionales cualificados', 'Myers & Briggs Foundation / Asociación MBTI de Japón'],
            ['Funciones cognitivas (Ni, Ne, Si, Se, Ti, Te, Fi, Fe)', 'Notación de cuatro funciones muy usada en comunidades. La dinámica oficial de tipos no fija la dirección de la función terciaria', 'Myers & Briggs Foundation'],
            ['Puntuaciones y rankings de compatibilidad', 'Estimación propia a partir de letras compartidas y nuestras descripciones. No validada científicamente ni oficial', 'Myers & Briggs Foundation / Asociación MBTI de Japón'],
            ['Tendencias profesionales', 'Presentación de tendencias generales. No es un test de aptitud', 'Myers & Briggs Foundation'],
            ['Autotest (93/145/200 preguntas)', 'Herramienta de autoconocimiento de este sitio. No es MBTI® oficial ni 16Personalities', 'Este sitio'],
            ['Investigación mencionada en artículos', 'Las fuentes figuran al final del artículo. Lo no verificado no se afirma como hecho', 'Fuentes de cada artículo'],
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Sobre la puntuación de compatibilidad',
          paragraphs: [
            'Las puntuaciones (general, amor, amistad, trabajo) son una estimación calculada a partir de letras compartidas y nuestra clasificación de tipos. No son una medida validada por la investigación psicológica.',
            'The Myers & Briggs Foundation afirma que no hay combinaciones de tipos mejores ni con más probabilidad de éxito, y la Asociación MBTI de Japón señala que el MBTI no determina la compatibilidad. Lee las puntuaciones no como un veredicto, sino como un punto de partida para hablar de las diferencias.',
          ],
        },
        {
          kind: 'references',
          heading: 'Referencias principales',
          items: [REFERENCE_LINKS.myersBriggs, REFERENCE_LINKS.jpMbti, REFERENCE_LINKS.sixteenPersonalities],
        },
      ],
    },
    disclaimer: {
      navLabel: 'Aviso legal',
      eyebrow: 'Disclaimer',
      title: 'Aviso legal',
      seoTitle: 'Aviso legal',
      seoDescription: 'Aviso legal de MBTI Type Guide: independencia de entidades oficiales, no es diagnóstico ni consejo médico y notas de precisión.',
      lead: 'Lee lo siguiente antes de usar este sitio.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'Sin relación con entidades oficiales',
          paragraphs: [
            'Este sitio se opera de forma independiente y no mantiene relación de alianza, respaldo, patrocinio ni supervisión editorial con los titulares de la marca MBTI®, The Myers-Briggs Company, la Myers & Briggs Foundation, la Asociación MBTI de Japón ni 16Personalities.',
            '«MBTI» y «MBTI®» son marcas registradas de MBTI Trust, Inc.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'No es diagnóstico ni consejo médico o profesional',
          items: [
            'Los contenidos y autotests de este sitio son información general para la reflexión personal. No son diagnóstico médico o psicológico, tratamiento, orientación psicológica, asesoría laboral ni jurídica o financiera.',
            'Si sufres malestar persistente, ansiedad intensa o problemas relacionales, consulta a un centro médico, servicio público de apoyo o profesional cualificado en lugar de decidir por tu cuenta.',
            'Si estás en peligro por violencia doméstica, maltrato o acoso, prioriza tu seguridad y contacta con un servicio de apoyo.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Sin garantía de exactitud ni integridad',
          paragraphs: [
            'Nos esforzamos por mantener la información precisa y actualizada, pero puede contener errores o datos desfasados. Los porcentajes y puntuaciones de compatibilidad son referencias y no garantizan resultados.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Decisiones y responsabilidad',
          paragraphs: [
            'Este sitio no asume responsabilidad por decisiones o acciones tomadas a partir de su información ni por sus resultados. Para decisiones importantes, consulta también a personas de confianza o a un profesional.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Enlaces externos y marcas',
          paragraphs: [
            'Este sitio no es responsable del contenido de sitios externos. MBTI® es una marca registrada de MBTI Trust, Inc. Otros nombres y servicios son marcas de sus respectivos titulares.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Cambios en el contenido',
          paragraphs: [
            'El contenido y las políticas de este sitio pueden cambiar sin previo aviso. Los cambios importantes se reflejarán en esta página o en la Política editorial.',
          ],
        },
      ],
    },
  },
};

const zh: TrustLocaleContent = {
  lastUpdated: UPDATED,
  updatedLabel: '最后更新',
  relatedHeading: '站点信息',
  footerHeading: '站点信息',
  notices: {
    type: {
      eyebrow: 'Before you read',
      title: '阅读本页前请了解',
      items: [
        '类型名称（如建筑师、提倡者等）来自 16Personalities，并非官方 MBTI® 术语。',
        '页面中的比例为本站整理的参考值，并非整体人口的统计数据。',
        '类型不代表能力高低或优劣，也不能用来擅自判断他人的类型。',
      ],
    },
    compatibility: {
      eyebrow: 'About the score',
      title: '关于契合度分数',
      items: [
        '页面分数是本站依据共同字母数量与类型分类自行计算的参考值，并非经科学验证的指标或官方契合度理论。',
        '官方机构表示，在关系中并不存在“更好”或“更容易成功”的类型组合。请不要用分数评判对方或关系，而把它当作讨论彼此差异的契机。',
      ],
    },
    statistics: {
      eyebrow: 'About the data',
      title: '关于数值数据',
      items: [
        '页面比例是参考公开在线测评汇总等资料整理的参考值，并非随机抽样调查，会因年龄、地区和所用测评而不同。',
        '它不代表整体人口的精确比例，也不表示类型之间的优劣。',
      ],
    },
    diagnostics: {
      eyebrow: 'Before you start',
      title: '使用前须知',
      items: [
        '本测试是本站提供的自我了解工具，与官方 MBTI® 及 16Personalities 无关。',
        '结果不是诊断或适性判定。若持续感到痛苦，请咨询专业人士或相关咨询机构。',
      ],
    },
  },
  pages: {
    about: {
      navLabel: '关于本站',
      eyebrow: 'About',
      title: '关于本站',
      seoTitle: '关于本站',
      seoDescription: 'MBTI 测评指南的宗旨、提供内容、与官方机构的关系及运营原则。',
      lead: 'MBTI 测评指南是一个独立、免费的信息站点，希望把 16 型人格框架作为理解自己与他人的线索，以易懂的方式呈现。',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: '站点宗旨',
          paragraphs: [
            '我们希望接触 MBTI 或 16 型测评的人，不被碎片信息和排行榜牵着走，而是在了解依据与局限之后，按自己的节奏使用这一框架。',
            '人格类型不决定能力或优劣，它只是一种把注意力与判断习惯说清楚的视角。本站存在的意义是支持自我理解与沟通，而不是用类型给人贴标签。',
          ],
        },
        {
          kind: 'bullets',
          heading: '提供的内容',
          items: [
            '16 型的特征、优势、课题、认知功能、工作与恋爱倾向',
            '类型之间的契合度（120 组）与类型对比',
            '职业、职场、人际关系与自我成长相关文章',
            '免费自测（并非官方 MBTI® 测评）',
            '角色分析与统计等轻松了解类型的内容',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '与官方机构及其他公司的关系',
          paragraphs: [
            '本站与 MBTI® 权利人、The Myers-Briggs Company、Myers & Briggs Foundation、日本 MBTI 协会及 16Personalities 均无合作或赞助关系。',
            '“MBTI”“MBTI®”是 MBTI Trust, Inc. 的注册商标。本站将其作为解释 16 型框架的通用名称使用。',
          ],
        },
        {
          kind: 'bullets',
          heading: '运营原则',
          items: [
            '区分官方说明、公开资料与研究，以及社区中流传的解读',
            '对无法核实的数字或效果不作断定',
            '不用类型评价、筛选或断定他人',
            '依据编辑方针对错误和过时信息进行复核',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '语言',
          paragraphs: [
            '本站提供日语、英语、韩语、西班牙语、简体中文和俄语六种语言。以日语版为基准，逐步更新其他语言版本。',
          ],
        },
      ],
    },
    'editorial-policy': {
      navLabel: '编辑方针',
      eyebrow: 'Editorial Policy',
      title: '编辑方针',
      seoTitle: '编辑方针',
      seoDescription: 'MBTI 测评指南的文章与页面依据什么原则和资料编写。',
      lead: '说明本站文章与页面依据什么资料、以什么思路编写。',
      updated: UPDATED,
      sections: [
        {
          kind: 'numbered',
          heading: '基本原则',
          items: [
            {
              title: '区分官方、研究与社区的解读',
              body: '区分官方 MBTI® 的说明、16Personalities 等其他服务的框架、研究已知的结论，以及社区中流传的解读，不将它们混为一谈。',
            },
            {
              title: '核实来源，不作无法确认的断定',
              body: '作为事实陈述的内容依据官方网站或公开资料等可核实信息。找不到来源的数字、研究或效果，不作为确定信息使用。',
            },
            {
              title: '不把类型用于评价或妄断',
              body: '不发布以类型判断智力、外貌、犯罪倾向等优劣的内容，也不在未经本人同意时断定他人类型。',
            },
            {
              title: '让读者能够选择下一步',
              body: '不止于“这种类型就是这样”，还提供梳理困扰的视角、可以尝试的小行动和表达示例。',
            },
            {
              title: '不用类型解释身心疾病',
              body: '本站内容不能替代抑郁、焦虑等疾病的诊断或治疗。若痛苦持续，会提示读者寻求医疗机构或专业咨询。',
            },
          ],
        },
        {
          kind: 'paragraphs',
          heading: '写作、翻译与审核流程',
          paragraphs: [
            '文章由编辑部策划和撰写，必要时会借助工具进行翻译或起草。发布前会检查与官方资料是否一致、表述是否过于绝对、文字是否自然。',
            '多语言版本以日语版为基础翻译调整，表述与数据更新从日语版开始。',
            '主要页面显示更新日期，内容复核后会同步更新。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '引用与来源标注',
          paragraphs: [
            '引用官方机构说明时，会在页面末尾或“数据与来源”页列出出处。提及研究时，尽可能注明作者、年份等信息。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '关于更正',
          paragraphs: [
            '如发现内容错误或过时信息，请通过 X（@mbti_compat）联系我们。确认后会视情况进行更正或更新。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '广告与外部服务',
          paragraphs: [
            '如介绍外部服务，会明确标注为广告或推荐。目前的自我测试由本站提供，不会引导至外部付费测评。',
          ],
        },
      ],
    },
    sources: {
      navLabel: '数据与来源',
      eyebrow: 'Data & Sources',
      title: '数据与来源',
      seoTitle: '数据与来源',
      seoDescription: '本站如何使用数值、分类与契合度分数，以及主要参考来源。',
      lead: '说明本站如何使用数值、分类与分数，以及主要参考来源。',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: '数值数据的处理',
          paragraphs: [
            '本站介绍的人口比例（例如中国样本 INFP 10.63%、ESFJ 10.16% 等）是参考公开在线测评汇总等资料整理的“参考值”，并非随机抽样调查，会因回答者年龄、地区和所用测评而不同，不代表整体人口的精确比例。',
            '目前部分数值的原始出处尚未完整整理。待核实一次资料后，会注明出处与计算方法并更新页面。',
            '请不要把这些数值当作判断类型优劣或潜力的依据，而把它看作“同一类型内部也存在分布差异”的提示。',
          ],
        },
        {
          kind: 'table',
          heading: '各项内容的处理与参考来源',
          headers: ['项目', '本站的处理方式', '主要参考来源'],
          rows: [
            ['类型名称与别称（建筑师、提倡者等）', '16Personalities 使用的称呼，并非官方 MBTI® 术语', '16Personalities'],
            ['四个维度（E/I、S/N、T/F、J/P）与 16 型', '基于荣格类型论的通用框架。官方 MBTI® 的实施与判定由具备资质的人员进行', 'Myers & Briggs Foundation / 日本 MBTI 协会'],
            ['认知功能（Ni、Ne、Si、Se、Ti、Te、Fi、Fe）', '类型社区广泛使用的四功能排列。官方类型动力学并未固定第三功能的方向', 'Myers & Briggs Foundation'],
            ['契合度分数与排名', '依据共同字母数量与本站类型说明自行计算的参考值，非科学验证或官方契合度理论', 'Myers & Briggs Foundation / 日本 MBTI 协会'],
            ['职业与生涯倾向', '介绍一般倾向，并非适性测验', 'Myers & Briggs Foundation'],
            ['自测（93/145/200 题）', '本站提供的自我了解测试，既非官方 MBTI® 也非 16Personalities', '本站'],
            ['文章中提到的调查与研究', '在文章末尾等位置标明出处，无法核实的不作断定', '各文章出处'],
          ],
        },
        {
          kind: 'paragraphs',
          heading: '关于契合度分数',
          paragraphs: [
            '契合度页面的分数（综合、恋爱、友情、职场）是依据共同字母数量与本站类型分类计算的参考值，并非经心理学研究验证的指标。',
            'Myers & Briggs Foundation 表示不存在更好或更容易成功的类型组合，日本 MBTI 协会也说明 MBTI 不用于判定契合度。请把分数当作讨论差异的起点，而不是对关系的结论。',
          ],
        },
        {
          kind: 'references',
          heading: '主要参考来源',
          items: [REFERENCE_LINKS.myersBriggs, REFERENCE_LINKS.jpMbti, REFERENCE_LINKS.sixteenPersonalities],
        },
      ],
    },
    disclaimer: {
      navLabel: '免责声明',
      eyebrow: 'Disclaimer',
      title: '免责声明',
      seoTitle: '免责声明',
      seoDescription: 'MBTI 测评指南免责声明：与官方机构无关、非诊断或医疗建议，以及信息准确性说明。',
      lead: '使用本站前，请先阅读以下内容。',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: '与官方机构无关',
          paragraphs: [
            '本站独立运营，与 MBTI® 权利人、The Myers-Briggs Company、Myers & Briggs Foundation、日本 MBTI 协会及 16Personalities 不存在合作、赞助、监制等关系。',
            '“MBTI”“MBTI®”是 MBTI Trust, Inc. 的注册商标。',
          ],
        },
        {
          kind: 'bullets',
          heading: '不是诊断、医疗或专业建议',
          items: [
            '本站内容与自测仅供自我了解参考，不是医学或心理学诊断、治疗、心理咨询、职业咨询、法律或财务建议。',
            '若身心不适、强烈焦虑或人际困扰持续存在，请不要自行判断，应咨询医疗机构、公共咨询窗口或专业人士。',
            '如面临家暴、暴力或骚扰等危险，请优先保障安全并联系相关机构。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '不保证准确性与完整性',
          paragraphs: [
            '本站努力保持内容准确、及时，但仍可能包含错误或过时信息。比例与契合度分数仅为参考值，不保证任何结果。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '判断与责任',
          paragraphs: [
            '对于依据本站信息作出的判断、行动及其结果，本站不承担责任。重要决定请同时咨询可信赖的人或专业人士。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '外部链接与商标',
          paragraphs: [
            '本站不对第三方网站内容负责。MBTI® 是 MBTI Trust, Inc. 的注册商标，其他名称与服务名称为各自所有者的商标。',
          ],
        },
        {
          kind: 'paragraphs',
          heading: '内容变更',
          paragraphs: [
            '本站内容与方针可能不经预告变更。重要变更会在本页或编辑方针页面说明。',
          ],
        },
      ],
    },
  },
};

const ru: TrustLocaleContent = {
  lastUpdated: UPDATED,
  updatedLabel: 'Последнее обновление',
  relatedHeading: 'Информация о сайте',
  footerHeading: 'Информация о сайте',
  notices: {
    type: {
      eyebrow: 'Before you read',
      title: 'Перед чтением этой страницы',
      items: [
        'Названия типов (Архитектор, Адвокат и т. д.) — это обозначения 16Personalities, а не официальная терминология MBTI®.',
        'Указанные проценты — справочные значения, собранные этим сайтом, а не статистика всего населения.',
        'Тип не измеряет способности или ценность человека, и его нельзя использовать, чтобы определять тип другого человека за него.',
      ],
    },
    compatibility: {
      eyebrow: 'About the score',
      title: 'О баллах совместимости',
      items: [
        'Баллы на этой странице — наша собственная оценка, рассчитанная по общим буквам и нашим описаниям типов. Это не научно подтверждённый показатель и не официальная теория совместимости.',
        'Myers & Briggs Foundation отмечает, что не существует «лучших» или более успешных сочетаний типов в отношениях. Не используйте балл, чтобы судить о партнёре или отношениях; воспринимайте его как повод обсудить различия.',
      ],
    },
    statistics: {
      eyebrow: 'About the data',
      title: 'О числовых данных',
      items: [
        'Проценты на сайте — справочные значения, составленные по открытым сводкам онлайн-тестов и похожим источникам. Это не случайная выборка; результаты зависят от возраста, региона и использованного теста.',
        'Они не отражают точную долю населения и не указывают на превосходство одних типов над другими.',
      ],
    },
    diagnostics: {
      eyebrow: 'Before you start',
      title: 'Перед началом',
      items: [
        'Этот тест — инструмент самопознания от нашего сайта. Он не связан с официальным MBTI® и 16Personalities.',
        'Результат не является диагнозом или оценкой пригодности. Если тяжёлое состояние сохраняется, обратитесь к специалисту или в службу поддержки.',
      ],
    },
  },
  pages: {
    about: {
      navLabel: 'О сайте',
      eyebrow: 'About',
      title: 'О сайте',
      seoTitle: 'О сайте',
      seoDescription: 'Цели MBTI Type Guide, что мы предлагаем, независимость от официальных организаций и принципы работы.',
      lead: 'MBTI Type Guide — независимый бесплатный справочный сайт, который представляет модель 16 типов личности как способ лучше понять себя и других.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'Наша цель',
          paragraphs: [
            'Мы хотим, чтобы люди, столкнувшиеся с MBTI и тестами 16 типов, не ограничивались обрывками информации и рейтингами, а использовали модель в своём темпе, понимая её основания и ограничения.',
            'Тип личности не определяет способности или ценность человека. Это лишь один способ описать привычки внимания и суждения. Сайт создан для самопознания и диалога, а не для того, чтобы навешивать ярлыки.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'Что мы предлагаем',
          items: [
            'Описания 16 типов: черты, сильные стороны, зоны роста, когнитивные функции, тенденции в работе и любви',
            'Совместимость типов (120 пар) и сравнения типов',
            'Статьи о карьере, работе, отношениях и личностном росте',
            'Бесплатный самотест (не официальная оценка MBTI®)',
            'Разбор персонажей и статистика для лёгкого знакомства с типами',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Независимость и товарные знаки',
          paragraphs: [
            'Сайт не связан и не поддерживается правообладателями товарного знака MBTI®, The Myers-Briggs Company, Myers & Briggs Foundation, Японской ассоциацией MBTI или 16Personalities.',
            '«MBTI» и «MBTI®» — зарегистрированные товарные знаки MBTI Trust, Inc. Мы используем название в общем смысле для описания модели 16 типов.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'Принципы работы',
          items: [
            'Разделяем официальные объяснения, открытые исследования и трактовки, распространённые в сообществах',
            'Не утверждаем как факт цифры и эффекты, которые не можем проверить',
            'Не используем тип для оценки, отбора или стереотипизации людей',
            'Пересматриваем ошибки и устаревшую информацию согласно редакционной политике',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Языки',
          paragraphs: [
            'Сайт доступен на шести языках: японском, английском, корейском, испанском, китайском (упрощённом) и русском. Базовой является японская версия, остальные обновляются постепенно.',
          ],
        },
      ],
    },
    'editorial-policy': {
      navLabel: 'Редакционная политика',
      eyebrow: 'Editorial Policy',
      title: 'Редакционная политика',
      seoTitle: 'Редакционная политика',
      seoDescription: 'Как MBTI Type Guide исследует, пишет, переводит и проверяет свои страницы.',
      lead: 'На какие источники и принципы опираются наши статьи и страницы.',
      updated: UPDATED,
      sections: [
        {
          kind: 'numbered',
          heading: 'Основные принципы',
          items: [
            {
              title: 'Разделять официальное, научное и мнения сообществ',
              body: 'Мы различаем официальные объяснения MBTI®, модели других сервисов вроде 16Personalities, выводы исследований и трактовки, распространённые в сообществах.',
            },
            {
              title: 'Проверять источники и не утверждать непроверенное',
              body: 'Факты основываются на проверяемой информации: официальных сайтах и открытых документах. Цифры, исследования и эффекты без источника не подаются как установленные.',
            },
            {
              title: 'Не использовать тип для оценок и ярлыков',
              body: 'Мы не публикуем материалы, ранжирующие интеллект, внешность или склонность к преступлениям по типам, и не определяем тип человека без его согласия.',
            },
            {
              title: 'Помогать читателю выбрать следующий шаг',
              body: 'Мы не останавливаемся на «этот тип такой». Мы добавляем способы разобраться в ситуации, небольшие действия и примеры формулировок.',
            },
            {
              title: 'Не объяснять расстройства типом',
              body: 'Материалы не заменяют диагностику и лечение депрессии, тревоги и других состояний. При стойком недомогании мы направляем к врачам и специалистам.',
            },
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Написание, перевод и проверка',
          paragraphs: [
            'Статьи планирует и пишет редакция; для перевода и черновиков при необходимости используются инструменты. Перед публикацией мы проверяем согласованность с официальными источниками, отсутствие чрезмерных утверждений и естественность текста.',
            'Иноязычные версии адаптируются с японской. Обновления формулировок и данных начинаются с японской версии.',
            'На ключевых страницах указывается дата обновления, которая пересматривается при проверке материала.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Цитирование и источники',
          paragraphs: [
            'Ссылаясь на официальные объяснения, мы указываем источник в конце страницы или на странице «Данные и источники». Упоминая исследования, по возможности приводим автора и год.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Исправления',
          paragraphs: [
            'Если вы заметили ошибку или устаревшую информацию, напишите нам в X (@mbti_compat). Мы проверим и при необходимости исправим или обновим страницу.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Реклама и внешние сервисы',
          paragraphs: [
            'Если мы упоминаем внешний сервис, то ясно обозначаем, что это реклама или рекомендация. Нынешний самотест предоставляется нашим сайтом и не ведёт на платные внешние оценки.',
          ],
        },
      ],
    },
    sources: {
      navLabel: 'Данные и источники',
      eyebrow: 'Data & Sources',
      title: 'Данные и источники',
      seoTitle: 'Данные и источники',
      seoDescription: 'Как MBTI Type Guide обращается с числами, категориями и баллами совместимости, и основные источники.',
      lead: 'Как мы обращаемся с числами, категориями и баллами на сайте, и наши основные источники.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'Как мы обращаемся с числами',
          paragraphs: [
            'Проценты населения на сайте (например, INFP 13,3% в российской онлайн-выборке) — справочные значения, составленные по открытым сводкам онлайн-тестов и похожим источникам. Это не случайная выборка; результаты зависят от возраста, региона и теста. Они не показывают точную долю всего населения.',
            'Для части значений первоисточник пока недостаточно задокументирован. После подтверждения первичных источников мы обновим страницы, указав источник и способ расчёта.',
            'Воспринимайте эти числа не как доказательство ценности или потенциала типа, а как напоминание, что люди одного типа сильно различаются.',
          ],
        },
        {
          kind: 'table',
          heading: 'Как обрабатывается каждый элемент',
          headers: ['Элемент', 'Как это подаётся на сайте', 'Основной источник'],
          rows: [
            ['Названия и прозвища типов (Архитектор, Адвокат и т. д.)', 'Обозначения 16Personalities; не официальная терминология MBTI®', '16Personalities'],
            ['Четыре шкалы (E/I, S/N, T/F, J/P) и 16 типов', 'Общая модель на основе типологии Юнга. Официальную оценку MBTI® проводят квалифицированные специалисты', 'Myers & Briggs Foundation / Японская ассоциация MBTI'],
            ['Когнитивные функции (Ni, Ne, Si, Se, Ti, Te, Fi, Fe)', 'Распространённая в сообществах запись четырёх функций. Официальная типодинамика не фиксирует направленность третичной функции', 'Myers & Briggs Foundation'],
            ['Баллы и рейтинги совместимости', 'Собственная оценка по общим буквам и нашим описаниям типов. Не научно подтверждена и не официальна', 'Myers & Briggs Foundation / Японская ассоциация MBTI'],
            ['Карьерные тенденции', 'Обзор общих тенденций. Не тест способностей', 'Myers & Briggs Foundation'],
            ['Самотест (93/145/200 вопросов)', 'Инструмент самопознания от нашего сайта. Не официальный MBTI® и не 16Personalities', 'Наш сайт'],
            ['Исследования, упомянутые в статьях', 'Источники указываются в конце статьи. Непроверенное не утверждается как факт', 'Источники каждой статьи'],
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'О баллах совместимости',
          paragraphs: [
            'Баллы на страницах совместимости (общий, любовь, дружба, работа) — оценка по общим буквам и нашей классификации типов. Это не показатель, подтверждённый психологическими исследованиями.',
            'Myers & Briggs Foundation указывает, что не существует лучших или более успешных сочетаний типов, а Японская ассоциация MBTI отмечает, что MBTI не определяет совместимость. Читайте баллы не как приговор отношениям, а как повод обсудить различия.',
          ],
        },
        {
          kind: 'references',
          heading: 'Основные источники',
          items: [REFERENCE_LINKS.myersBriggs, REFERENCE_LINKS.jpMbti, REFERENCE_LINKS.sixteenPersonalities],
        },
      ],
    },
    disclaimer: {
      navLabel: 'Отказ от ответственности',
      eyebrow: 'Disclaimer',
      title: 'Отказ от ответственности',
      seoTitle: 'Отказ от ответственности',
      seoDescription: 'Отказ от ответственности MBTI Type Guide: независимость от официальных организаций, не диагноз и не медицинский совет, примечания о точности.',
      lead: 'Пожалуйста, ознакомьтесь со следующим перед использованием сайта.',
      updated: UPDATED,
      sections: [
        {
          kind: 'paragraphs',
          heading: 'Не связаны с официальными организациями',
          paragraphs: [
            'Сайт управляется независимо и не имеет партнёрских, спонсорских, рекомендательных или редакторских отношений с правообладателями товарного знака MBTI®, The Myers-Briggs Company, Myers & Briggs Foundation, Японской ассоциацией MBTI или 16Personalities.',
            '«MBTI» и «MBTI®» — зарегистрированные товарные знаки MBTI Trust, Inc.',
          ],
        },
        {
          kind: 'bullets',
          heading: 'Не диагноз, не медицина и не профессиональный совет',
          items: [
            'Материалы и самотесты на сайте — общая информация для самопознания. Они не являются медицинской или психологической диагностикой, лечением, консультацией, карьерным, юридическим или финансовым советом.',
            'Если недомогание, сильная тревога или проблемы в отношениях сохраняются, не решайте сами — обратитесь в медицинское учреждение, государственную службу поддержки или к специалисту.',
            'При опасности домашнего насилия, жестокого обращения или преследования в первую очередь позаботьтесь о безопасности и обратитесь в соответствующую службу.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Без гарантии точности и полноты',
          paragraphs: [
            'Мы стремимся поддерживать точность и актуальность материалов, но возможны ошибки и устаревшие сведения. Проценты и баллы совместимости являются справочными и не гарантируют результат.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Решения и ответственность',
          paragraphs: [
            'Сайт не несёт ответственности за решения и действия, предпринятые на основе его информации, и за их последствия. По важным вопросам также консультируйтесь с доверенными людьми или специалистом.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Внешние ссылки и товарные знаки',
          paragraphs: [
            'Сайт не отвечает за содержание внешних сайтов. MBTI® — зарегистрированный товарный знак MBTI Trust, Inc. Остальные названия и сервисы являются товарными знаками их владельцев.',
          ],
        },
        {
          kind: 'paragraphs',
          heading: 'Изменения содержания',
          paragraphs: [
            'Содержание и политика сайта могут меняться без предупреждения. Существенные изменения отражаются на этой странице или на странице редакционной политики.',
          ],
        },
      ],
    },
  },
};

export const trustContent: Record<Locale, TrustLocaleContent> = {
  ja,
  en,
  ko,
  es,
  zh,
  ru,
};
