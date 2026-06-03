export interface Istudent{
    fname: string;
    lname: string;
    email: string;
    contact: string;
    stdid: string;
    isActive: boolean;
}

export interface IresStudent{
    msg:string;
    data:Istudent;
}