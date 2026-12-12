export interface Census {
  _id?: string;
  people: number;
  street: string;
  city: string;
  state: string;
  zip: string;
  year: number;
  censusTaker: string;
}
