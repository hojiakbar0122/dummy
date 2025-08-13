export interface IProduct {
  id: number
  name:string
  cuisine: number
  image:string
}

export interface IResponse {
  recipes: IProduct[],
  limit: number,
  total: number,
  skip:number
}