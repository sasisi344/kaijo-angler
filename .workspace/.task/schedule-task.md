# スケジュールタスク（データ待ち・判定待ち・手動作業待ち）

今すぐ実行できないタスクを一元管理する。2026-10-06 に旧 `measurement-task.md`（効果測定）と、`next-task.md` から移した「進行待ちタスク」を統合した。すぐ実行できるタスクは[[next-task]]、週次PPDCAの起票は[[weekly-task]]、手動作業は[[subtask]]を参照。完了したら[x]にして`archive/task/`へ移す。

- **パートA（S1〜S5）**: GSCの結果・データ・手動作業を待っている「実施タスク」
- **パートB（M1〜M9）**: GSC/GA4の将来データが揃わないと判定できない「効果測定」。各項目に「測定対象・判定に必要なデータ・判定基準・取得タイミング」を持たせる

最終更新: 2026-11-24（S5 追加）

---

## パートA：実施タスク（結果待ち・データ待ち）

### S1. 関東ランキング「海上 釣り堀 ランキング 関東」の受け皿化（2026-10-04・w41 PPDCA）

優先処理を指示済み（2026-10-04）。詳細な根拠は[[weekly-task]]のw41 PPDCA（Problem欄）・下記 M2のw41メモ参照。

- **問題**: 同クエリは3か月で375表示・順位6.2（w41は19表示・順位5.0・1クリック）だが、本命の `column/ranking/kanto-tokai/` は3か月で17表示・順位8.2のみ（`kansai` は同期間1,299表示・91クリック）
- **仮説**: 表示の大半が別URL（`fishing-facility/east-japan/` 等）に出ており、関東ランキング記事が検索結果で拾われていない
- **完了条件**: 表示先URLが特定され、`kanto-tokai` の受け皿化（リンク強化または title/見出し調整）が反映済み
- **検証（Check）**: 下記 M2（効果測定）。w41〜w44 の4週合算で `kanto-tokai` の表示・クリックと、クエリの順位・CTR を確認

進捗:

- [ ] 1. 【手動・GSC】クエリ「海上 釣り堀 ランキング 関東」で絞り込み →「ページ」タブで表示先URLと表示・クリックを確認（GSC 7日・3か月の両方）
- [x] 2. 被リンク強化（2026-10-04）: `kanto-tokai` への内部リンクが2本のみ（`kansai` は10本）だったため、ランキング掲載施設6記事（miura-kaiou／jogashima-js-fishing／kaijo-tsuribori-maruya／bakucho-mihama-fishing-park／fishing-park-toi／ikadatsuri-tokai）のアクセス節直後と、`east-japan/index`・`center-japan/index` ハブに導線を追加（計8本増、合計10本）。title・見出しは未変更
- [x] 2a. 陸上・屋内3施設（横浜釣り堀王国／九十九里海釣りセンター／晴れパークたてやま）への内部リンク追加（2026-10-06）: `kanto-tokai` 冒頭に「対象外だが陸上・屋内はこちら」の注記（リンクのみ・「海上釣り堀のみ」の訴求は維持、lastmod更新）、近隣施設4記事（miura-kaiou／jogashima-js-fishing → 横浜釣り堀王国、futomi-flower-isotsuri-center／original-maker-sea-fishing-park → 九十九里・館山）に1文ずつ追加。title・見出しは未変更
- [ ] 2b. 表示先に応じて対応（1の結果待ち）: 別URLなら `kanto-tokai` への内部リンク・アンカー強化／`kanto-tokai` 自体が出ていなければ title・description・見出しに「関東 ランキング」を明示（順位が良い既存クエリは壊さない。`kansai` は「関西 海上 釣り堀 ランキング」順位3.5を維持した調整が前例）
- [ ] 3. 変更後に GSC の再インデックス登録（[[subtask]]項目4。2a の変更分も対象）

#### S1-a. 関東・東海のまとめ記事を別に用意するか決める（1の結果待ち）

関東・東海のおすすめ施設ランキング記事をそのまま使って、別に「関東と東海のおすすめ施設」まとめ記事を用意するべきか、現在の構成で足りないなら追加するかを決める。

- **所見（2026-10-06）**: 関東は `east-japan/index`（まとめ・TOP3・陸上屋内3施設掲載済み）＋ `kanto-tokai` ランキングの2面が既にあり、新規まとめ記事はカニバリの恐れ。S1の1（GSC表示先URL）の結果を見てから判断する
- [ ] 決定

#### S1-b. 関東で競合から弱いと判定されている点の構造チェック（任意・S1の後）

海上アングラーが他所に負けていた理由は「関東限定」であることと、関東の施設すべてをフォローしきれていなかったことだった。抜けていた3施設は記事化済み（アーカイブ: `archive/task/kanto-3facilities-article.md`）。関東で他にも競合から弱く判定されている点があるはずなので、再度構造チェックを行い、弱みを強みに変える。

- [ ] 構造チェックの実施

---

### S2. GoThere 追加改善

詳細・前提条件は[[gothere-task]]参照。GoThere本体・宿泊/レンタカーの出し分け・クリック計測、フェリー必須フラグの検討、クリック実績の初回計測は完了済み（[[travel-task]]・[[gothere-task]]参照）。2026-09-20PDCAで以下2点とも`gothere_click`母数不足（過去28日8件）により**判定不能・持ち越し確定**。GA4カスタムディメンション`placement`/`facility_id`は同日登録済みのため、次回PDCA以降は設置面別データが取得可能。

1. [ ] GoThere 2箇所目の設置（本文中盤）— 設置面別のGA4実績から判断
2. [ ] Geolocation APIによる出発地の自動取得（任意）— アクセスガイドの手動選択式の実績から判断

---

### S3. `column/travel/`クラスタ：残タスク（2026-08-31分析／[[travel-task]]で大部分完了）

GSC検証の結果、「仮説B向け専用コンテンツが存在しない」という前提は誤りと判明。着地先修正・内部リンク100%化・アクセスガイド新設（setouchi-access-guide／access-kyushu）、および「内部リンクゼロの9記事」問題（実際は被リンク不足5記事）への対応は完了済み（[[travel-task]]・2026-09-03対応、詳細は`.workspace/reports/2026-09-internal-link-audit.md`）。残るのは以下のみ。

- [ ] 301リダイレクトの新旧URL分裂解消（[[weekly-task]]参照、データ待ち）
- [ ] 地方×ハブ都市モデルの新規面展開（紀伊半島・関東・東海への横展開）は、[[weekly-task]]の9月第3週PDCA（travel-task Phase4-2効果測定）の結果を見てから着手判断
- [x] `column/travel/`クラスタの他記事にも被リンクゼロ問題がないか横展開で確認（2026-10-04実施）: 被リンクゼロの記事は**なし**。ただし被リンク1本のみが6記事（`january-minamiise-onsen-trip`／`may-toshijima-toba-trip`＝ise-shima-access-guideのみ、`march-yuasa-yura-soy-sauce-trip`＝access-kinkiのみ、`november-izu-autumn-leaves-trip`＝access-tokaiのみ、`september-silver-week-quiet-spots-guide`＝may-holiday-tsuribori-reservationのみ、`wakayama-kii-trip`＝ensei-guideのみ）。必要なら関連記事・施設記事からの追加リンクを検討

### S4. 冬の記事2本を 2026-11-05 に投稿する（2026-11-02 ユーザー決定、hq:H-34）

2026-11-02 に作成・コミット済み（`1eb2826`、未プッシュ）。公開日（`publishDate`・`lastmod`）はどちらも `2026-11-05` に設定済み。このサイトは未来の公開日でも記事を隠さないので、**プッシュした時点で公開される**。11/05 より前にプッシュしない。

| 記事 | 種別 |
|---|---|
| `column/trivia/winter-kaijo-tsuribori-guide`（冬の海上釣り堀はなぜ狙い目？） | 新規 |
| `column/trivia/december-cold-weather-gear-guide`（海上釣り堀の冬の防寒具） | 再構築（同じコミットに、リンク文言を直した5記事・`AffiliateCard` の nofollow 修正・物販 `tackle/workman-aegis-winter-suit` を含む） |

- [x] 1. 公開日を 11/05 にした変更（2記事の frontmatter とこの S4）をコミットする（2026-11-04 コミット、未プッシュ）
- [x] 2. 11/05 に `pnpm run build` が通ることを確認して `main` をプッシュ（デプロイ）（2026-11-05、IndexNow のキーも同時に）
- [x] 3. 本番で2記事が表示され、防寒具の記事の商品カードに赤い「IDが見つかりません」が出ていないことを確認（2026-11-05）
- [x] 4. GSC で2記事の URL の登録をリクエスト（[[subtask]]）（2026-11-05 ユーザー。IndexNow も同日送信、202）
- [x] 5. 完了したら hq の `backlog.md` の H-34 を完了にする（2026-11-05）

### S5. 休業告知の定期確認（KA-PORTAL-09、2026-11-24 ユーザー決定・予定化）

手順は `_inbox/2026-11-21-KA-PORTAL-09-closure-ops.md`、deploy の承認の範囲は `CLAUDE.md`「休業情報だけの deploy」。対象は `seasonal_closures` のある施設と、台帳 `.data-set/winter-facility-status.md` で「要確認」の施設。電話確認はしない。公式に告知がなければ現状のまま置く。一覧のスクリプトは作らず、この表で回す。

- [x] **12/02**: 12月の定期確認。直島（12/16〜）の14日前。ひるが（12/21〜、14日前は12/07）・あかぐり（12/25〜、14日前は12/11）もまとめて見る → **12/03 済・変更なし**（直島: 公式の休園日「年末年始（12月16日～翌年1月14日）」で一致。ひるが: 公式ブログ 12/1 の記事「休園日のお知らせ　12月2日、9日、16日、21日以降全て」で開始日が一致。終わりの日の告知はまだないので 3/27 のまま置く。あかぐり: おおい町の利用期間が「12月1日から12月24日」「3月1日から」なので 12/25〜2月末の休園で一致。記事を直していないので deploy と `/api/facilities.json` の確認はなし）。同日、ユーザーから町の PC 版 URL をもらい、あかぐりの `source_url`（「筆者確認」→ https://www.town.ohi.fukui.jp/1003/64/p10033.html ）・`verified_at`（12/03）と公式リンク3か所を直して公開（93e0cf1）。本番の `/api/facilities.json` で verified_at 2026-12-03・期間 12/25〜2/28 を確認
- [ ] **2027-01-07**: 1月の定期確認。直島の終了（1/14）の7日前
- [ ] **2027-02-21**: 2月の定期確認。あかぐりの終了（2/28）の7日前
- [ ] **2027-03-20**: 3月の定期確認。ひるがの終了（3/27）の7日前
- [ ] **2027-04-17**: 4月の定期確認。丹生の終了（4/24）の7日前。阿納・新上五島の終了（4/30、7日前は4/23）もまとめて見る。翌冬の告知が出ていないかも見る（なければ何も入れない）
- **完了条件**: 各回、確認した施設・変更の有無・公開後の `/api/facilities.json` の確認結果を、その行に1行で残す。4月の回で、5月以降の日付を決める

---

## パートB：効果測定（データ待ち・判定待ち）

> **w41 以降の読み方**: GSC は7日単位。単週では判定せず **w41〜w44 の4週合算**で判定する（w41 の GSC は前回が3か月のため WoW 不可。w40÷13 の週平均と比較）。詳細は `access-data/CLAUDE.md`。

### M1. GA4 `affiliate_id`別クリックの確認（新規・Tier1の効果測定）

- **測定対象**: `affiliatecard_click`の商品（セット）別クリック数。`affiliate_id`は2026-09-30登録のため、この日以降のデータのみ
- **取得タイミング**: W41〜W42（1〜2週分が溜まってから）
- **判定に必要なデータ**: GA4探索レポートで`affiliate_id`×`placement`×`facility_id`のイベント数
- **判定基準**: 上位クリック商品と魚種の対応を確認 → [[subtask]]項目6（タックル再編成）の入れ替え優先度・項目3手順4の配置優先度に反映
- 補足: 9/20時点で`affiliatecard_click`は過去28日15件と少ないため、母数が足りなければ期間を延ばす
- **w41メモ（2026-10-04）**: w41 のエクスポートに `affiliate_id` 列がなく判定不能。`affiliatecard_click` は9イベント／8日（w40は12）。エクスポートへの列追加は[[weekly-task]]のw41 Tier2で起票
- **w42メモ（2026-10-11）**: w42 も `affiliate_id` 列なしで判定不能（2週連続）。`affiliatecard_click` は7イベント／7日（施設記事7ページ各1、コラムは0）。列追加は [[next-task]] 項目2 に昇格。判定は w43 取り込み時
- **10月月次（2026-11-01）**: 10月 24件。`airlegato-lifejacket` 9・`standard-sebiki-set` 4・魚種セット各2 → タックル再編成で救命具は外さない。`placement` は23件が空（記事側の `<TackleCard>` の大半に指定がない）→ 付与を11月タスクに。**判定済み**。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M2. ranking 2記事（kansai / kanto-tokai）の「釣り堀」表現調整の効果

- **測定対象**: 2026-09-29にdescription・冒頭を調整した`column/ranking/kansai`・`kanto-tokai`
- **取得タイミング**: W41以降のGSC
- **判定に必要なデータ**: 「釣り堀 大阪」「釣り堀 関西」「釣り堀 関東」等の一般語クエリの表示回数・順位・CTR、および既存の上位クエリ「関西 海上 釣り堀 ランキング」（4.3位）が維持されているか
- **判定基準**: 一般語の表示回数・順位が改善、かつ既存上位クエリが悪化していなければ他地域ランキングへ横展開。悪化していれば元に戻す
- **w41メモ（2026-10-04）**: 7日では判定不能（一般語クエリの表示は「釣り堀 大阪」1・「関西 釣り堀」1・「大阪 釣り堀」3 程度）。`kansai` は表示99・順位7.2・CTR10.1%、「関西 海上 釣り堀 ランキング」は順位3.5で既存上位クエリは維持。`kanto-tokai` は w41 のページ CSV に行がない。過去も表示がほぼなく（3か月17表示、w40）、クエリ「海上 釣り堀 ランキング 関東」（3か月375表示・順位6.2）の表示は別URLに出ている可能性が高い。**`kanto-tokai` の変更効果は表示が少なく判定不能**のため、表示先URLの確認を先に行う（[[weekly-task]]のw41 Tier2）。判定は w44（4週合算）
- **w42メモ（2026-10-11）**: `kansai` 11クリック／101表示・順位5.9（w41: 10／99・7.2）、「関西 海上 釣り堀 ランキング」は45表示・順位2.36・9クリック（w41 順位3.5）で既存上位クエリは改善。「海上 釣り堀 ランキング 関東」25表示・順位6.4・1クリック（w41: 19表示・5.0）、`kanto-tokai` はページ CSV に行なし。判定は w44
- **10月月次（2026-11-01、10/02〜10/29 の28日）**: `kansai` 72クリック／549表示・CTR13.1%・順位6.3（前28日 32／459・7.0%・8.6）、「関西 海上 釣り堀 ランキング」順位2.2で維持。一般語（「釣り堀 大阪」順位37.7 等）は圏外のまま → 表現は戻さず、横展開は保留。関東のクエリの表示先は `/fishing-facility/east-japan/`（10月 38表示・順位7.1）→ S1-a は `east-japan` を受け皿にする方向。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M3. W29で悪化と判定された施設記事の再判定（残3件）

- **対象**: `umizuri-port-tajiri`・`matsunase-fishing-park`・`tsuri-ikada-fukaura`（`kariyawan-fishing-center`は悪化継続確認済み）
- **取得タイミング**: 次回GSC取得（301リダイレクトの新旧URL分裂は2026-09-20時点で実質解消しクリーンな再測定が可能）
- **備考**: `matsunase-fishing-park`はコミット`7a3d9d0`で内容差別化済み、個別保留は解消
- **w41メモ（2026-10-04）**: w41（7日）と w40÷13 の週平均の比較。`umizuri-port-tajiri` 3クリック／69表示（平均2.8／58）で横ばい以上、`kariyawan-fishing-center` 2／18（平均1.1／33）、`tsuri-ikada-fukaura` 0／17（0.6／32）、`matsunase-fishing-park` は w41 に行なし（平均0.7／14）。表示が小さく単週では判定せず、w44（4週合算）で再判定
- **w42メモ（2026-10-11）**: `umizuri-port-tajiri` 0クリック／44表示・順位16.3（w41: 3／69・11.9、悪化）、`kariyawan-fishing-center` 0／28（2／18）、`tsuri-ikada-fukaura` 1／19（0／17）、`matsunase-fishing-park` 0／2。`umizuri-port-tajiri` の順位低下は w43 でも続くか確認。判定は w44（4週合算）
- **10月月次（2026-11-01、28日比較）**: `umizuri-port-tajiri` 11／206 → 4／212（順位13.3）、`kariyawan-fishing-center` 7／110 → 2／125 で悪化継続 → 本文見直しの候補。`tsuri-ikada-fukaura` 2／110 → 5／111 で改善。`matsunase-fishing-park` は表示13で対象外。**判定済み**。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M4. 旧URL（`/blog/`）統合の進捗

- **測定対象**: 新旧URLペア103施設のクリック・表示回数の旧URL側比率（W40時点: クリック比率80.1%→40.8%）
- **重点**: 旧URL側が増えた6施設（`waita-sea-fishing-pier`・`kashikojima-fishing-park-kaiyuen`・`mukai-pearl-marine`・`wakasa-takahama-sea-fishing-park`・`asamushi-sea-fishing-park`・`shimanami-kaido-fishing-park`）
- **前提**: [[subtask]]項目1（GSCインデックス登録リクエスト。Tier1の49件は手動チェック済み、Tier2は未着手）と項目4（更新済み記事の再インデックス）の実施後に測定
- **判定基準**: 旧URL側クリックが減少し新URL側へ移行していれば完了。増え続ける施設は削除ツールでの一時非表示を検討
- **w41メモ（2026-10-04）**: 7日で旧 `/blog/` URL（`/blog/intelligence/` を除く）はクリック5／227（2.2%）・表示44／4,801（0.9%）。重点6施設は旧URL側の行がすべてなし（新URL側のみ）。w44 まで同水準なら**完了としてクローズ**（w40 の40.8%は3か月累計のため直接比較しない）
- **w42メモ（2026-10-11）**: 旧 `/blog/` URL（`intelligence` 除く）はクリック1／201（0.5%）・表示26／4,987（0.5%）で w41（2.2%・0.9%）より低下。重点6施設の旧URL行はなし。w44 まで同水準ならクローズ
- **10月月次（2026-11-01、28日比較）**: 旧 `/blog/`（`intelligence` 除く）クリック比率 0.8%→0.8%、表示比率 0.8%→0.5%。**完了（クローズ）**。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M5. 施設名単体クエリのCTR0%（仮説の検証）

- **仮説**: 「パールマリン」「海上釣り堀海遊」「高橋渡船」「あっとしー明石」等はタイトルに施設名が入っており、タイトルでは改善せずローカルパック（マップ枠）や公式サイトにクリックを奪われている
- **検証手順**: [[subtask]]項目5（対象57件、順位9位以内のA層11件を最優先）に従い、実際に検索して見え方を確認。判定は同項目の判定メモ欄に記入
- **補足**: サイト平均CTR4.6%は安定しているため緊急性は低い
- **10月月次（2026-11-01）**: M9 でタイトルを直しても CTR が伸びなかった `totto-park-koshima`・`sendai-port-central-park-sea-square` から見え方を確認する。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M6. 観光×海上釣り堀マネタイズ施策のgo/no-go判断

- **測定対象**: `gothere_click`（過去28日で8件・母数不足）の設置面別・施設別内訳（GA4カスタムディメンション`placement`/`facility_id`は2026-09-20登録済み）
- **取得タイミング**: あと1〜2週
- **判定後に動くタスク**（判定待ちの持ち越し）:
  - GoThere 2箇所目設置（本文中盤）／Geolocation APIによる出発地自動取得（上記 S2・[[gothere-task]]）
  - `column/travel/`の新規エリア展開（紀伊半島・関東・東海）着手判断（上記 S3）
  - `column/travel/`他記事（`kanagawa-miura-trip`・`hamanako-unagi-trip`等）の被リンクゼロ横展開確認（上記 S3）
- 関連: [[project-monetization-tourism]]
- **w41メモ（2026-10-04）**: GA4 エクスポートに `gothere_click` の行がなく、発火ゼロか未出力か不明（[[weekly-task]]のw41 Tier2で切り分け）。出発地の参考として w41 の市区町村別セッションは大阪68・名古屋21・広島19・京都18・福岡15・東京23区計約45（(not set) 140、Singapore 28 はボット疑いで除外）。GoThere の出発地プリセットの優先順は大阪→名古屋→広島→京都→福岡が候補
- **w42メモ（2026-10-11）**: w42 も `gothere_click` の行ゼロ（9/26〜10/10の16日間でゼロ）。発火確認を [[next-task]] 項目2 に統合。出発地: 大阪81・名古屋27・福岡22・東京23区計約49・京都14・横浜12・神戸12・広島11（Singapore 11 は除外）。プリセットの優先順は大阪→名古屋→福岡→東京→京都が候補（福岡が広島を逆転）
- **10月月次（2026-11-01）**: `gothere_click` 10月2件（姫路・聖徳丸、`facility-article`）。発火は確認できたが件数が少ない → **no-go（現状維持）**。11月も同水準なら S2・S3 の観光の拡張は凍結。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M7. VC（ASP）管理画面での宿泊/レンタカー成約数確認

- 管理画面ログインが必要なため未実施。手動確認が必要（M6の判断材料）

### M8. 診断アプリ・「今週末はここ！」枠の効果（新規・[[diagnosis-app-task]]）

- **測定対象**: 診断完了率（`diagnosis_start`→`diagnosis_complete`）、結果クリック率、結果経由の`gothere_click`・`affiliatecard_click`・VC成約
- **取得タイミング**: 公開から2〜4週間後
- **判定基準**: 診断経由の施設記事遷移後の`gothere_click`率が通常記事経由を上回れば、全記事への導線展開（フェーズ3）へ。完了率が低ければ質問数を削減
- **10月月次（2026-11-01）**: `diagnosis_*` イベントなし（実装前）。公開後に測定。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M9. 2026-09-21・09-23 の施設改善（タイトル/メタ・FAQ・情報最新化）の効果（新規・w41）

- **測定対象**: 2026-09-21 のCTR0%×page1相当10施設のタイトル/メタ改善、2026-09-23 の5施設（`kaijo-tsuribori-kaiyu`・`family-tsuribori-tsutteminde`・`totto-park-koshima`・`shinojima-tsuri-tengoku`・`naoetsu-port-3rd-east-breakwater`）の情報最新化・FAQ新設、および `tsuyu-rainy-day-strategy`・`sendai-port-central-park-sea-square`（[[weekly-task]]のw41 Tier2）。実施内容は[`archive/task/weak-query-improvement-list.md`](../archive/task/weak-query-improvement-list.md)
- **ベースライン**: w37・w40 の3か月 CTR（例: `kaijo-tsuribori-kaiyu` 0.9%・`totto-park-koshima` 1.3%・`sendai-port-central-park-sea-square` 3.4%・`tsuyu-rainy-day-strategy` 4.8%）。w41 単週は `kaijo-tsuribori-kaiyu` 0.7%（表示136）・`totto-park-koshima` 1.1%（表示181）でまだ改善なし
- **w42メモ（2026-10-11）**: `kaijo-tsuribori-kaiyu` 0クリック／151表示・順位10.3（w41: 1／136）、`totto-park-koshima` 3／171・順位9.1・CTR1.8%（w41: 2／181・1.1%）、`family-tsuribori-tsutteminde` 1／57（4／64）、`shinojima-tsuri-tengoku` 0／16（0／5）、`naoetsu-port-3rd-east-breakwater` 0／2、`sendai-port-central-park-sea-square` 3／173・順位10.2・CTR1.7%（5／179・CTR2.8%）、`tsuyu-rainy-day-strategy` 0／25（3／113）。いずれも改善確認できず。判定は w44
- **取得タイミング**: w44（w41〜w44 の4週合算）。再インデックス前の期間が混ざるため、[[subtask]]項目4（再インデックス）の実施日を確認してから判定
- **判定基準**: 4週合算の CTR がベースラインより改善していれば施策を他施設へ横展開。改善しなければタイトルではなく本文・検索意図側（ローカルパック等）の仮説に切り替え（M5と合流）
- **10月月次（2026-11-01、10/02〜10/29 と前28日）**: CTR `kaijo-tsuribori-kaiyu` 1.2→1.8%、`family-tsuribori-tsutteminde` 2.0→3.5%、`totto-park-koshima` 1.6→1.4%、`sendai-port-central-park-sea-square` 2.1→2.5%、`tsuyu-rainy-day-strategy` 3.9→8.2%。雨の日は改善、施設は順位9〜10位で CTR1〜3.5% にとどまる → タイトルの横展開はせず M5 に合流。**判定済み**。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M10. 筆者ペルソナ変更のリライト（2026-10-28 フェーズ2・3）の効果（新規・[[persona-rewrite-plan]]）

- **測定対象**: フェーズ2（煽り語・見出しラベルの削除。title を変えた8本を含む191本）と、フェーズ3（施設記事15本に「釣り人の目で見た〜と口コミの評価」節を追加。`sendai-port-central-park-sea-square`・`totto-park-koshima`・`kaijo-tsuribori-kaiyu`・`nanko-fishing-park`・`itoman-ikada-tsurigu-no-zousan`・`kamoike-sea-fishing-park`・`shibushi-bay-daikoku-dolphin-land`・`anatani-aitai-fishing`・`mukai-pearl-marine`・`maizuru-shinkai-park`・`fukuoka-city-sea-fishing-park`・`family-tsuribori-tsutteminde`・`seapark-nyu`・`kaijo-tsuribori-at-sea`・`wakayama-marinacity-fishing-park`）
- **ベースライン**: w41〜w44 の4週合算の、上記15本と title を変えた8本の表示・CTR・平均順位（施設名クエリ）。`kaijo-tsuribori-kaiyu`・`totto-park-koshima`・`family-tsuribori-tsutteminde`・`sendai-port-central-park-sea-square` は M9 と対象が重なるので、M9 の判定（w44）を先に済ませてから比べる
- **取得タイミング**: w48（w45〜w48 の4週合算）
- **判定基準**: 順位が落ちていなければ（平均順位の悪化が1位以内）、フェーズ5（残りの施設記事）を同じ型で進める。CTR が上がった記事があれば、口コミの評価点を書いたことが検索結果での見え方に効いたかを確認する。順位が2位以上落ちた記事は、追加した節が長すぎて結論が遠くなっていないかを見直す
- **フェーズ4（2026-10-28）**: 釣法・コラム10本（`column/travel/fish-shipping-guide`・`tactics/gear/harris-importance`・`column/ranking/kansai`・`column/travel/cooler-box-guide`・`column/trivia/hook-size-science`・`column/trivia/cloudy-day-advantage`・`column/ranking/chugoku-shikoku`・`column/trivia/tana-basics`・`tactics/fish-strategy/madai/theory`・`tactics/fish-strategy/buri/theory`）に「私なら」の1文を追加、`tactics/fish-strategy` の11本の失敗談を「よくある失敗」の形に書き直し。同じ w48 で、順位が落ちていないかだけを見る
- **ベースライン（2026-11-01 記録）**: 10/02〜10/29 の15本合計 258クリック／5,960表示・CTR4.3%・順位9.1（GSC 暫定。H-32 の確定値で差し替え可）。[monthly-analysis-2026-10.md](monthly-analysis-2026-10.md)

### M11. 冬の収益最大化の効果（新規・[[winter-monetization-plan]]）

- **測定対象**: GA4 PV/セッション、`affiliatecard_click`（`placement`・`affiliate_id` 別）、AdSense の月額、冬クエリのクリック・表示、P1・W1〜W5 と更新した旅行記事・タックル記事のクリック・表示
- **判定に必要なデータ**: 月次 API（`monthly/2026/m11` 以降）、AdSense（`hq/data/`）、昨冬の GSC（`2026-11-05-lastwinter-{date,page,query}/`）
- **判定基準**: 12月・1月に計画 §3 の目標と比べる。日平均セッションが90を割り、かつ冬記事の合計クリックが昨冬の月平均56に届かないなら、冬の記事を増やさず検索以外の入口を考える。カードは、`affiliate_id` ごとに月3クリック未満なら差し替える
- **取得タイミング**: 12/05 ごろ（m11）、2027-01 上旬（m12）、2027-02 上旬（m01）。判定は 2027-02 に確定
- **ベースライン（2026-11-05 記録）**: 10月 AdSense 730円・PV/セッション 1.13・`affiliatecard_click` 24件・`placement` 空 23/24。昨冬のクリック/日は 2025-11 18.8 → 2026-01 13.4（−29%）
- **注意**: 昨冬は WordPress 時代でサイトの規模が違う。絶対値では比べず、季節の形だけに使う

### M12. 全国ポータル化（KA-PORTAL-01〜10）の公開後比較（新規・[[next-task]] 9／PORTAL09）

- **起点**: 2026-11-20 の deploy（`40f2e9c`：比較欄・地域ランキングから条件検索・近い順の補修・計測の追加）。01・03・04 の基本機能はそれ以前に公開済みだが、計測パラメーターがそろったこの日を起点にする
- **測定対象**: GSC の完全一致「海上釣り堀」の表示・クリック・平均順位・表示URL（`/`・`/fishing-facility/` が出るか）、地域語（「海上釣り堀 関西」等）、GA4 の `facility_search`（`date_mode`・`show_closed`・`excluded_closed`）、`facility_ranking_search`（`area`）、`facility_search_click`、`facility_near_me`、検索→施設記事の遷移、公式への遷移
- **判定に必要なデータ**: GSC 28日（2026-11-21〜12-18）と前28日（10-24〜11-20）を同じ条件で。GA4 はイベント数のまま扱い、人数・予約数とは呼ばない
- **判定基準**: 「海上釣り堀」で `/` か `/fishing-facility/` が表示URLに出ていれば前進。表示が少なく判断できなければ 56〜84日（2027-01-15／02-12）まで延ばす
- **取得タイミング**: 2026-12-19 以降（28日）。必要なら 2027-01-15、2027-02-12
- **事前作業**: GA4 管理画面で `date_mode`・`show_closed`・`excluded_closed`・`area` をカスタムディメンションに登録（未登録だとレポートで使えない。[[subtask]] に手動作業として載せる）
- **運用点検（09 の完了条件）**: 休業告知の更新担当・確認のきっかけ・記事修正→再ビルド→公開 JSON 確認の流れを決めて記録する。測定予定の登録だけで 09 を完了にしない

### M13. 記事の手動広告枠の効果（新規・hq:H-41 の横展開、2026-12-03 ユーザー指示）

- **起点**: 2026-12-03 の deploy（`ArticleAds.astro`。`/column/`・`/fishing-facility/`・`/tactics/` の記事に、最初の H2 の直後のディスプレイ `kaijo-disp`・途中の記事内広告 `kaijo-kiji1`（最大2枠）・最後の H2 の前の `kaijo-kiji2`・記事の後の Multiplex `kaijo-multi`）。それまでは自動広告だけ
- **位置の見直し**（12/03 ユーザー指示。ブランチ `ads-pos-kaijo`、deploy した日をこの測定の起点にし直す）: 記事内広告は、ディスプレイから「まとめ」までの文字数で 0〜2 枠に決め、区間を等分した位置に近い H2 の前に置く（前の広告から 1,200字・まとめまで 1,000字あける）。最後の H2 の前の枠はやめ、Multiplex を「まとめ」の節の直後に移した。最初の版は、ディスプレイから次の記事内広告までが長く、最後に広告が3つ続いていた
- **測定対象**: AdSense のサイト別（収益・PV・表示回数／PV・ページRPM・表示1,000回あたりの収益・視認可能率・クリック）と、広告ユニット別・自動広告と手動設定の比較。GA4 の `affiliatecard_click`（広告がカードのクリックを奪っていないか）
- **基準（m11、自動広告だけ）**: 546円・PV 2,799・表示回数／PV 2.77・ページRPM 195円・表示1,000回あたり 70円・視認可能率 70.75%・クリック 78（`hq/data/2026/m11/adsense-sites.csv`）
- **判定基準**: ページRPM が上がり、`affiliatecard_click` が下がっていなければ効いた。手動枠の視認可能率が低い枠（浜名湖では Multiplex 30%・途中の2つ目 36%）は外す候補。Multiplex の視認可能率は「最後まで読んだ割合」の目安として読む（12/03 ユーザー）
- **取得タイミング**: 2026-12-31 以降（28日。ユニット別はユーザーが AdSense の画面から）。12月はシーズンオフで PV が動くので、PV より率で見る
