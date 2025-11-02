export interface OrderRequest {
   clientFullName: string;
   tel: string;
   deliveryDate: string;
   items: any[];
   atelier: boolean;
   totalPrice: number;
}
