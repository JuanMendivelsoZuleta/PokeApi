export class Pokemon {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly height: number,
    public readonly weight: number,
    public readonly types: string[],
    public readonly image: string,
    public readonly stats:{
       hp: number,
       attack: number,
       defense: number,
       speed: number
    }
  ) {}
}
