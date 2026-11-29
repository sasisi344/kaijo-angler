import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.string().url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({
    pattern: ['**/*.{md,mdx}', '!fishing-facility/**', '!tactics/**', '!column/**'],
    base: 'src/content/blog',
  }),
  schema: ({ image }) => z.object({
    publishDate: z.date().or(z.string()).optional(),
    updateDate: z.date().or(z.string()).optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: image().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    status: z.enum(['closed', 'suspended']).optional(),

    metadata: metadataDefinition(),
  }),
});

// YAML の日付（引用符なしは Date になる）を YYYY-MM-DD の文字列にそろえる
const ymdDate = z
  .union([z.date(), z.string()])
  .transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10)))
  .pipe(z.string().regex(/^\d{4}-\d{2}-\d{2}$/));

// 記事のよくある質問（2026-11-29 ユーザー承認で追加）。本文の <Faq> が表示し、記事ページが FAQPage の構造化データにする。
// 正本: .agents/skills/faq-rules.md
const faqDefinition = () =>
  z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
        group: z.string().optional(), // 本文の途中に分けて置くときの名前（<Faq group="...">）
        link: z.object({ text: z.string(), href: z.string() }).optional(), // 詳しく書いた記事
      })
    )
    .optional();

const fishingFacilityCollection = defineCollection({
  loader: glob({ 
    pattern: '**/*.{md,mdx}', 
    base: 'src/content/blog/fishing-facility',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '').replace(/[\\/]index$/, '').replace(/\\/g, '/'),
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.date().or(z.string()).optional(),
    publishDate: z.date().or(z.string()).optional(),
    updated: z.date().or(z.string()).optional(),
    lastmod: z.date().or(z.string()).optional(),
    draft: z.boolean().optional(),
    slug: z.string().optional(),
    category: z.string().optional(),
    prefecture: z.string().optional(),
    region: z.string().optional(),
    facilityType: z.enum(['sea-pond', 'sea-park', 'raft', 'other']).optional(),
    tags: z.array(z.string()).optional(),
    description: z.string().optional(),
    excerpt: z.string().optional(),
    image: image().optional(),
    featureimage: image().optional(),
    status: z.enum(['closed', 'suspended']).optional(),
    metadata: metadataDefinition(),
    faq: faqDefinition(),
    google_maps: z.object({
      map_url: z.string().optional(),
      place_id: z.string().optional(),
      plus_code: z.string().optional(),
      latitude: z.number().optional(),
      longitude: z.number().optional(),
      address: z.string().optional(),
      phone: z.string().optional(),
      business_hours: z.string().optional(),
      website_url: z.string().optional(),
      rating: z.number().optional(),
    }).optional(),
    facility_details: z.object({
      average_price: z.string().optional(),
      target_fish: z.array(z.string()).optional(),
      reservation: z.string().optional(),
      // 診断・分析用の構造化項目。不明は未記入（推測で埋めない）
      stocked_fish: z.array(z.string()).optional(),
      wild_fish: z.array(z.string()).optional(),
      price_min: z.number().optional(),
      price_max: z.number().optional(),
      price_type: z.enum(['entry-only', 'pond-1day', 'course']).optional(),
      includes_gear: z.boolean().optional(),
      beginner_friendly: z.boolean().optional(),
      family_friendly: z.boolean().optional(),
      hands_free: z.boolean().optional(),
      needs_ferry: z.boolean().optional(),
      ferry_info: z.string().optional(),
      access_minutes: z.number().optional(),
      reservation_type: z.enum(['required', 'recommended', 'not_required', 'first_come']).optional(),
      reservation_url: z.string().optional(),
      sns: z.object({
        x: z.string().optional(),
        instagram: z.string().optional(),
        facebook: z.string().optional(),
      }).optional(),
      rod_length_limit: z.number().optional(), // 竿の長さ上限(m)。制限なし/不明は未記入
      rod_count_limit: z.number().optional(), // 1人あたりの竿の本数上限。制限なし/不明は未記入
      verified_at: z.string().optional(), // YYYY-MM-DD。公式で確認した日
      // 期間のある休業（冬季休業など。2026-11-19追加）。閉業・再開未定の休止は status を使う
      // 地図はビルド時に期間だけを受け取り、閲覧日（日本時間）と比べて休業中を判定する
      seasonal_closures: z.array(z.object({
        from: ymdDate, // 休業の初日
        to: ymdDate.optional(), // 休業の最終日。書かない=再開日未定
        reopen: ymdDate.optional(), // 再開予定日（to の翌日と違うときだけ）
        reason: z.string().optional(), // 例: 冬季休業
        source_url: z.string().optional(), // 公式の告知URL、または「電話確認」
        verified_at: z.string().optional(), // YYYY-MM-DD
      })).optional(),
      // はじめての人向けの事実。安心度は src/utils/first-timer.ts で計算する（ここには書かない）
      // キーを書かない=未確認、none/空配列=確認した上でない
      first_timer: z.object({
        rental_items: z.array(z.enum(['rod', 'reel', 'rig', 'bait', 'tamo', 'bucket', 'cooler'])).optional(),
        rental_price: z.number().optional(), // 円。入場料に含むなら0
        rental_note: z.string().optional(),
        lending: z.array(z.enum(['life_jacket', 'cooler', 'tamo', 'gloves', 'rain_gear'])).optional(),
        staff_support: z.array(z.enum(['instruction', 'bait', 'landing', 'unhook'])).optional(),
        catch_assurance: z.enum(['guarantee', 'souvenir', 'none']).optional(),
        catch_note: z.string().optional(),
        processing: z.enum(['free', 'paid', 'none']).optional(),
        beginner_plan: z.string().optional(),
        source_url: z.string().optional(), // 公式ページURL、または「電話確認」
        verified_at: z.string().optional(), // YYYY-MM-DD
      }).optional(),
      amenities: z.object({
        rental_tackle: z.boolean().or(z.string()).optional(),
        bait_sale: z.boolean().or(z.string()).optional(),
        toilet: z.string().optional(),
        parking: z.string().optional(),
        processing: z.boolean().or(z.string()).optional(),
        bbq_area: z.boolean().or(z.string()).optional(),
      }).optional(),
    }).optional(),
  }),
});

const tacticsCollection = defineCollection({
  loader: glob({ 
    pattern: '**/*.{md,mdx}', 
    base: 'src/content/blog/tactics',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '').replace(/[\\/]index$/, '').replace(/\\/g, '/'),
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    publishDate: z.date().or(z.string()).optional(),
    category: z.string().optional(),
    draft: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
    description: z.string().optional(),
    excerpt: z.string().optional(),
    image: image().optional(),
    faq: faqDefinition(),
  }),
});

const columnCollection = defineCollection({
  loader: glob({ 
    pattern: '**/*.{md,mdx}', 
    base: 'src/content/blog/column',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '').replace(/[\\/]index$/, '').replace(/\\/g, '/'),
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    publishDate: z.date().or(z.string()).optional(),
    category: z.string().optional(),
    draft: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
    description: z.string().optional(),
    image: image().optional(),
    faq: faqDefinition(),
  }),
});

const affiliatesCollection = defineCollection({
  loader: glob({ pattern: '**/*.{json,yaml}', base: 'src/content/affiliates' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    html: z.string().optional(), // SiteStripe or other HTML code
    link: z.string().url().optional(), // Amazon or Primary link
    rakuten_link: z.string().url().optional(), // Rakuten specific link
    yahoo_link: z.string().url().optional(), // Yahoo specific link
    image: z.string().optional(), // Individual image
    description: z.string().optional(),
    targetFish: z.array(z.string()).default([]),
    methods: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    brand: z.string().optional(),
    search_query: z.string().optional(),
    isRecommended: z.boolean().default(false),
  }),
});

export const collections = {
  post: postCollection,
  'fishing-facility': fishingFacilityCollection,
  tactics: tacticsCollection,
  column: columnCollection,
  affiliates: affiliatesCollection,
};
