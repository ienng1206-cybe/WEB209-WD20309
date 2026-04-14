export interface IUser{
    id:number,
    email:string,
    password:string
}
export type AddUser=Omit<IUser,"id">