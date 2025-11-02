export interface OrderUpdateReq {
   clientFullName: string;
   tel: string;
   deliveryDate: string;
   items: any[];
   atelier: boolean;
   state: string;
   totalPrice: number;
}
