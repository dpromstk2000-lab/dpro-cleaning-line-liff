(function (global) {
  'use strict';
  global.DPRO_CLEANING_TUTORIAL = Object.freeze({
    id: 'CLEANING_FIRST10_V1_1',
    storageKey: 'dpro_tutorial_cleaning_v1_1_state',
    standard: 'V1.1',
    guideUrl: 'tutorial-guide.html?v=cleaning-tutorial-v1-1',
    steps: Object.freeze([
      {id:1, route:'demo-guide.html', href:'demo-guide.html?v=cleaning-18', target:'.hero-actions .button-ghost', fallback:'.hero-actions', title:'まず全体の流れを確認', body:'公開デモは6つの業務画面をつないで確認します。まず店頭受付から「預かる→返す」までの全体像を見ます。', note:'「次へ」は受付画面へ移動します。商品操作やデータ更新は行いません。'},
      {id:2, route:'reception.html', href:'reception.html?v=cleaning-18', target:'#adminKey', fallback:'.system-strip', title:'デモ接続を確認', body:'デモ管理コード1234と店舗コード cleaning_demo を確認します。チュートリアルは値を書き換えたり接続ボタンを押したりしません。', note:'入力済みのデモ値を確認するだけです。'},
      {id:3, route:'reception.html', href:'reception.html?v=cleaning-18', target:'#customerSearch', fallback:'#searchButton', title:'お客様を検索', body:'氏名・会員番号・電話番号でお客様を検索する場所です。実在する個人情報ではなく架空のデモデータだけを使います。', note:'検索操作そのものは利用者が行います。'},
      {id:4, route:'reception.html', href:'reception.html?v=cleaning-18', target:'#addItemButton', fallback:'#items', title:'預かり品を追加', body:'複数の預かり品、加工・オプション、仕上がり予定日、状態メモを登録する場所です。', note:'「次へ」は＋品物を追加を自動クリックしません。'},
      {id:5, route:'reception.html', href:'reception.html?v=cleaning-18', target:'#submitButton', fallback:'#summaryTotal', title:'受付内容を最終確認', body:'数量・オプション・受付合計を確認し、実際の受付完了ボタンがどこにあるかを確認します。', note:'チュートリアルは受付完了を実行せず、注文を作成しません。'},
      {id:6, route:'item-photo-ipad.html', href:'item-photo-ipad.html?v=cleaning-18', target:'#searchInput', fallback:'.capture-layout', title:'品物の状態を写真で残す', body:'受付番号などで注文を選び、品物選択→カメラ/ライブラリ→写真種別→登録の流れを確認します。', note:'カメラ・ファイル選択・アップロード・登録は自動実行しません。'},
      {id:7, route:'staff.html', href:'staff.html?v=cleaning-18', target:'.board-shell', fallback:'.summary-grid', title:'作業工程を追う', body:'受付・検品・洗浄・仕上げ・受取待ちなど、工程ごとの進み方と注意状態を作業ボードで追います。', note:'ステータス変更、再洗い、完了操作は自動実行しません。'},
      {id:8, route:'member.html', href:'member.html?token=demo-cleaning-member-003&v=cleaning-18', target:'.member-card', fallback:'.order-list', title:'お客様側の仕上がりを確認', body:'LINE会員証側で受付番号、仕上がり予定、進捗、受取可能状態、履歴を確認します。', note:'会員デモ用tokenの初回受け渡しと画面自身のURL整理を妨げません。'},
      {id:9, route:'owner-ipad.html', href:'owner-ipad.html?v=cleaning-18', target:'.workspace', fallback:'.summary-grid', title:'受け渡し前に品物と支払いを照合', body:'注文・品物・支払い・お客様確認を照合し、誤渡しを防いで受け渡しを完了する画面です。', note:'支払い選択、確認チェック、受け渡し完了は自動実行しません。'},
      {id:10, route:'owner-followup.html', href:'owner-followup.html?v=cleaning-18', target:'#list', fallback:'.summary', title:'未受取・長期保管を確認', body:'受取待ち、長期保管、未精算など、受け渡し後も残る案件をまとめて確認する最後の画面です。', note:'通知・更新・完了などの業務操作は自動実行しません。'}
    ])
  });
})(window);
