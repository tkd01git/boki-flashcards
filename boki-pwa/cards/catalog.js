// 科目・デッキの登録表。新規デッキはここにファイルパスを登録。
globalThis.STUDY_CATALOG = [
  {
    "id": "boki",
    "name": "日商簿記2級",
    "decks": [
      {
        "id": "commercial",
        "name": "商業簿記",
        "file": "cards/boki/commercial.js"
      },
      {
        "id": "industrial",
        "name": "工業簿記",
        "file": "cards/boki/industrial.js"
      }
    ]
  },
  {
    "id": "industry-geography",
    "name": "産業地理・生産量ランキング",
    "decks": [
      {
        "id": "geo-1",
        "name": "国内・農業",
        "file": "cards/geography/japan/agriculture.js"
      },
      {
        "id": "geo-2",
        "name": "国内・林業（きのこ）",
        "file": "cards/geography/japan/forestry.js"
      },
      {
        "id": "geo-3",
        "name": "国内・水産業",
        "file": "cards/geography/japan/fisheries.js"
      },
      {
        "id": "geo-4",
        "name": "世界・農業",
        "file": "cards/geography/world/agriculture.js"
      },
      {
        "id": "geo-5",
        "name": "世界・畜産",
        "file": "cards/geography/world/livestock.js"
      },
      {
        "id": "geo-6",
        "name": "世界・水産業",
        "file": "cards/geography/world/fisheries.js"
      },
      {
        "id": "geo-7",
        "name": "世界・金属資源",
        "file": "cards/geography/world/metals.js"
      },
      {
        "id": "geo-8",
        "name": "世界・エネルギー",
        "file": "cards/geography/world/energy.js"
      },
      {
        "id": "geo-9",
        "name": "世界・製造業",
        "file": "cards/geography/world/manufacturing.js"
      },
      {
        "id": "geo-10",
        "name": "世界・食品加工",
        "file": "cards/geography/world/food-processing.js"
      },
      {
        "id": "geo-11",
        "name": "世界・林業・木材加工",
        "file": "cards/geography/world/forestry.js"
      },
      {
        "id": "geo-12",
        "name": "世界・非金属鉱物",
        "file": "cards/geography/world/industrial-minerals.js"
      }
    ]
  }
];
