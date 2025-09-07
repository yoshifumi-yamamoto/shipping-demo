export type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  qty: number;
  location: string;
};

export const inventory: InventoryItem[] = [
  { id: "INV-001", name: "USB-C ケーブル 1m", sku: "USBC-1M-BK", qty: 34, location: "A-01" },
  { id: "INV-002", name: "ワイヤレスマウス", sku: "WM-202", qty: 12, location: "B-12" },
  { id: "INV-003", name: "マグカップ", sku: "MUG-RED", qty: 85, location: "C-03" },
  { id: "INV-004", name: "Tシャツ L", sku: "TS-L-WH", qty: 22, location: "D-02" },
  { id: "INV-005", name: "スマホスタンド", sku: "PH-STND", qty: 9, location: "A-07" },
];

