export interface SiteSupervisor {
  siteId: number;
  siteName: string;
}

export interface SiteStock {
  itemName: string;
  quantity: number;
}
export interface StockRequest {
  itemName: string;
  quantity: number;
  status: string;
  approvedBy: string;
  createdBy: string;
  createdAt: Date;
}
export interface MasterStockItem {
  stockItemID: number;
  itemName: string;
}
export interface CreateStockRequest {
  stockItemID: number;
  quantity: number;
}