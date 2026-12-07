// catalog.js に登録されたデータを読み込み、既存の app.js に渡す。
'use strict';
(async()=>{
  const load=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error(src+' を読み込めません'));document.head.append(s)});
  try{
    globalThis.STUDY_CARD_DATA=Object.create(null);
    await load('cards/catalog.js');
    const catalog=globalThis.STUDY_CATALOG;
    await Promise.all(catalog.flatMap(s=>s.decks.map(d=>load(d.file))));
    window.STUDY_SUBJECTS=catalog.map(s=>({id:s.id,name:s.name,decks:s.decks.map(d=>{
      const cards=globalThis.STUDY_CARD_DATA[s.id+'/'+d.id];
      if(!Array.isArray(cards))throw new Error('カードデータが見つかりません: '+d.file);
      return {id:d.id,name:d.name,cards};
    })}));
    await load('app.js');
  }catch(err){document.getElementById('main').textContent='データの読み込みに失敗しました。オンラインで再読み込みしてください。 '+err.message;console.error(err)}
})();
