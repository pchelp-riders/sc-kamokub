// SC 科目B (旧 午後) answer-sheet definitions. No model answers are stored here.
// Field line: <設問番号><(小問)><label>|<s = short, t = text, g = grid>|<char limit, blank if none>|<hint>
const EXAMS = { '05a': '令和5年秋', '06h': '令和6年春', '06a': '令和6年秋', '07h': '令和7年春', '07a': '令和7年秋' };
// Full names for the source credit that IPA requires.
const SOURCES = { '05a': '令和5年度 秋期', '06h': '令和6年度 春期', '06a': '令和6年度 秋期', '07h': '令和7年度 春期', '07a': '令和7年度 秋期' };

const PLAN = [
  ['1週目（主力）', ['06a2', '05a2', '06h2']],
  ['2週目（主力）', ['05a3', '05a4', '06a1']],
  ['3週目（控え・Web）', ['06h3', '06h1', '05a1']],
  ['4週目（150分通し・4問から2問）', ['07h1', '07h2', '07h3', '07h4']],
  ['5週目（150分通し・4問から2問）', ['07a1', '07a2', '07a3', '07a4']],
  ['予備', ['06a3', '06a4', '06h4']],
];

const QUESTIONS = {
  '05a1': { title: 'Webアプリケーションプログラムの開発', pages: 5, ask: 5, fields: `
1(1)|s||記号
1(2)対策|t|30
2方法|t|50
3(1)処理の内容|t|60
3(2)取得する方法|t|50
3(3)できること|t|40
4仕組み|t|40` },

  '05a2': { title: 'セキュリティ対策の見直し（無線LAN）', pages: 9, ask: 8, fields: `
1(1)a|s
1(1)b|s
1(2)c|t|40
1(2)d|t|40
1(3)Webブラウザの動き|t|60
2(1)悪用方法|t|40
2(2)e|s
3(1)プロトコル|s
3(2)f|s
3(3)g|t|20
3(4)理由|t|40
3(5)変更内容|t|70
3(6)h|s
3(7)表3|s||項番を全て
3(7)表4|s||項番を全て` },

  '05a3': { title: '継続的インテグレーションサービスのセキュリティ', pages: 7, ask: 6, fields: `
1|s||記号を全て
2(1)不正ログインの方法|t|50
2(2)|s||記号
2(3)|s||記号
2(4)方法|t|35
2(5)仕組み|t|40
2(6)a|s||記号
3(1)予想される攻撃|t|40
3(2)必要な対応|t|20
3(3)利点|t|20
3(4)影響|t|20
3(4)対応|t|20` },

  '05a4': { title: 'リスクアセスメント', pages: 9, ask: 9, fields: `
1ア|s||項番を全て
1イ|s||大・中・小
1ウ|s||A・B・C・D
1エ|t
2(1)あ|t
2(2)い|t
2(2)う|s||項番を全て
2(2)え|s||大・中・小
2(2)お|s||高・中・低
2(2)か|s||A・B・C・D
2(2)き|t
3a|s||項番を全て
3b|s||項番を全て` },

  '06h1': { title: 'APIセキュリティ', pages: 10, ask: 10, fields: `
1a|s
2(1)b|s||整数
2(2)データ|t|20
2(2)検証の内容|t|20
2(3)追加すべき処理|t|40
2(4)c|s||表2中の用語
2(5)d|t|30
3(1)仕組み|t|35
3(2)e|s||図5中から
3(2)f|s||図5中から
3(3)パターン|s||図5の記述形式
3(4)利点|t|25
3(4)実施すべき内容|t|25` },

  '06h2': { title: 'サイバー攻撃への対策（VPN・DDoS）', pages: 9, ask: 9, fields: `
1(1)a|t
1(2)弊害|t|25
1(3)b|s||DNS-F か DNS-K
1(3)c|s||DNS-F か DNS-K
2(1)d|t
2(1)e|t
2(2)注意喚起の内容|t
3(1)突破する方法|t|30
3(2)突破されない理由|t|40
4(1)外部のサービス|t|20
4(2)軽減できる理由|t|40` },

  '06h3': { title: 'Webセキュリティ', pages: 9, ask: 9, fields: `
1(1)|s||項番
1(2)手順|t
2(1)攻撃の手順|t
2(2)a|s||○ か ×
2(2)b|s||○ か ×
2(2)c|s||○ か ×
2(2)d|s||○ か ×
3(1)攻撃手法|t|30
3(2)追加すべき処理|t|60
4(1)理由|t|35
4(2)方法|t
4(3)方法|t
4(4)追加すべき処理|t|35` },

  '06h4': { title: 'Webアプリケーションプログラム（Java）', pages: 11, ask: 10,
    note: '設問2(3)の「システム運用担当者」は、IPAが不備で成立しないとしたため解答欄がありません。1ページ目は正誤表です。', fields: `
1(1)a|s||記号
1(2)b|s||表3中から
1(3)c|s||No.
2(1)d|s||行番号
2(2)e|s
2(3)システム開発者 情報|t||列名を全て
2(3)システム開発者 場所|s||記号
2(4)f|s
2(5)g|t
2(6)h|s
2(7)|s||記号` },

  '06a1': { title: 'インシデントレスポンス（ログ分析）', pages: 10, ask: 10, fields: `
1(1)a|s||ホスト名
1(2)b|s||ホスト名
1(3)c|s||アカウント名
1(4)d|s|10
1(5)対策の内容|t
1(6)調査の内容|t
1(7)調査の内容|t
1(8)一つ目|t
1(8)二つ目|t
2e|t
2f|t` },

  '06a2': { title: 'ドメイン名変更（メール）', pages: 10, ask: 9, fields: `
1(1)a|s
1(2)b|s
2c|s|10|英字
3(1)|s||記号
3(2)d|s||記号
4(1)攻撃の方法|t
4(2)メールの内容|t
4(2)続きの攻撃|t
4(3)e|s||記号
5(1)見直しの内容|t
5(2)SPF 失敗する理由|t
5(2)DKIM 失敗する理由|t` },

  '06a3': { title: 'クレジットカード情報の漏えい', pages: 8, ask: 8, fields: `
1a|s
1b|s
1c|s
1d|s
1e|s
2(1)書換え後の画面|t||本番は図示。ここでは文字で書く
2(2)パラメータ名|s
2(2)値|s
2(3)処理内容|t
3(1)取得する方法|t
3(2)f|t` },

  '06a4': { title: 'セキュリティ診断', pages: 10, ask: 10, fields: `
1(1)a|s||記号
1(2)b|s||URL
1(3)c|t
1(4)d|t
1(5)e|t
1(5)f|t
2g|t
2h|t
3i|t
3j|t
3k|t
3l|t` },

  '07h1': { title: 'サプライチェーンのリスク対策', pages: 8, ask: 7, fields: `
1(1)考え方|t
1(2)明記すべき事項|t|50
2(1)配置方法|t
2(2)加えた変更|t
2(3)項番|s
2(3)修正内容|t
3(1)ア|s||項番
3(1)イ|s||項番
3(1)ウ|s||項番
3(1)エ|s||項番
3(2)a|t
3(2)b|t
3(2)c|t
4理由|t
5(1)d|s||図2中の名称
5(2)（あ）の利点|t|40
5(2)（い）の利点|t|40` },

  '07h2': { title: '脆弱性管理', pages: 10, ask: 9, fields: `
1a|s||記号
1b|s||記号
1c|s||記号
1d|s||記号
1e|s||記号
2f|t|20
2g|t|20
3(1)h〜k|s||記号
3(2)検知する方法|t
3(3)採用した対策|t|20
4(1)WA-1 評価根拠|t
4(1)WB-1 評価根拠|t
4(2)|s||項番
5(1)現状値 理由|t|40
5(1)EPSS値 理由|t|40
5(2)l|t|15
5(3)妥当である理由|t|30
6m|s
6n|s
6o|s
6p|s
6q|s
6r|s
6s|s
6t|s` },

  '07h3': { title: 'スマートフォン用アプリケーションプログラムの開発', pages: 9, ask: 8, fields: `
1(1)取得する方法|t
1(2)取得する方法|t
1(3)ダウンロードする方法|t
1(4)URLの例|t
2(1)値|t
2(2)a|s||記号
2(2)b|s||記号
2(2)c|s||記号
2(2)d|s||記号
2(2)e|s||記号
2(2)f|s||記号
2(2)g|s||記号
2(2)h|s||記号
2(3)設定の内容|t
3i|s||記号
4(1)問題点|t|20
4(2)実装する機能|t` },

  '07h4': { title: 'IT資産管理及び脆弱性管理', pages: 9, ask: 8, fields: `
1サーバ名|s
1変更内容|t|30
2(1)a|t|30
2(1)b|t|30
2(2)c|s|10|英字
2(3)あ|s||X・Y・Z
2(3)い|s||X・Y・Z
2(3)う|s||X・Y・Z
2(4)d|s||記号
2(4)e|s||記号
2(4)f|s||記号
2(4)g|s||記号
2(4)h|s||記号
3(1)調査方法|t|40
3(2)調査方法|t|40
3(3)継続利用する場合|t|35
3(3)継続利用しない場合|t|35
4(1)|s|4
4(2)|s||記号
4(3)|t|20
4(4)項番1の改善策|t|60
4(4)項番2の改善策|t|40` },

  '07a1': { title: 'コンサルティング業務で利用するSaaS', pages: 6, ask: 6, fields: `
1a|s||できる・できない
1b|s||できる・できない
2(1)機能名|s
2(2)c|s
2(3)d|t
2(4)e|t
2(4)f|t
2(4)g|t
2(5)工夫の内容|t
3(1)h|t
3(2)i|s||機能名
3(3)処理の内容|t
4j|t` },

  '07a2': { title: '暗号資産交換業におけるセキュリティ', pages: 7, ask: 7, fields: `
1|s||記号を全て
2手法|t
3(1)(i)と(ii)の間|t
3(1)(vi)と(vii)の間|t
3(2)a|s
3(3)対策|t
4(1)問題点|t
4(2)b|s||記号
4(2)c|s||記号
4(2)d|s||記号
4(2)e|s||記号
4(2)あ|s||記号
4(2)い|s||記号
4(3)根拠|t
4(4)書換え後の内容|t` },

  '07a3': { title: '情報システムのセキュリティ強化', pages: 11, ask: 10, fields: `
1(1)a|s|10|英字
1(2)b|s|5|英字
1(2)c|s|5|英字
2d|s||記号
2e|s||記号
3設定内容|t
4(1)f|t
4(2)追加する宛先|t
5(1)g|t
5(2)施策|t` },

  '07a4': { title: '製造業におけるセキュリティ管理', pages: 10, ask: 9, fields: `
1a|s|5
1b|s|5
2(1)c|s
2(1)d|s
2(1)e|s
2(2)権限の設定|g||○ か ×
3f|t
3g|t
4(1)h|t
4(1)i|t
4(2)j|t
4(2)k|t
4(2)l|t`,
    grid: { cols: ['読込権限', '書込権限', '権限変更権限'],
      rows: ['総務部総務課', '総務部情報システム課', '営業部', '製造部設計課', '製造部製造課', '製造部品質保証課'] } },
};

function parseFields(q) {
  return q.fields.trim().split('\n').map((line) => {
    const [head, type, limit, hint] = line.split('|');
    const m = head.match(/^(\d)(\(\d\))?(.*)$/);
    return { id: head, setsumon: +m[1], sub: m[2] || '', label: m[3], type, limit: limit ? +limit : 0, hint: hint || '' };
  });
}

// One character per answer box, line breaks not counted.
const countChars = (s) => [...s.replace(/[\r\n]/g, '')].length;

const fmtTime = (ms) => {
  const t = Math.floor(Math.abs(ms) / 1000);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

// Values: {fieldId: string}; grid values: {rowIndex_colIndex: '○'|'×'} under the field id.
function buildReport(id, values, elapsed, limitMin) {
  const q = QUESTIONS[id];
  const out = [`【支援士 科目B】${EXAMS[id.slice(0, 3)]} 問${id[3]}（${q.title}）`,
    `所要時間 ${fmtTime(elapsed)}（制限${limitMin}分${limitMin === 150 ? '・2問分' : ''}）`, ''];
  for (const f of parseFields(q)) {
    const name = `設問${f.setsumon}${f.sub}${f.label ? ' ' + f.label : ''}`;
    if (f.type === 'g') {
      out.push(`${name}：${q.grid.cols.join('／')}`);
      q.grid.rows.forEach((r, i) => out.push(`　${r}：${q.grid.cols.map((_, j) => values[f.id]?.[`${i}_${j}`] || '－').join('／')}`));
      continue;
    }
    const v = (values[f.id] || '').trim();
    const n = countChars(v);
    out.push(`${name}：${v || '（空欄）'}${v && f.limit ? `［${n}/${f.limit}字${n > f.limit ? '・超過' : ''}］` : ''}`);
  }
  out.push('', '採点してください');
  return out.join('\n');
}

if (typeof module !== 'undefined') module.exports = { EXAMS, SOURCES, PLAN, QUESTIONS, parseFields, countChars, fmtTime, buildReport };
