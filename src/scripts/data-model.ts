export interface Recipe {
    id: number,
    title:string,
    chef: string,
    description: string,
    sezione:"mine" | "family",
}