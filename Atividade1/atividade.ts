export default class Champion {

    private name: string;
    private energy: number;
    private attack: number;
    private defense: number;
    private race: string;
    private charClass: string;
    private stamina: number;
    private mana: number;
    private powerAttack: number;
    private intellect: number;
    private armor: number;

    constructor(
    name: string,
    energy: number,
    attack: number,
    defense: number,
    race: string,
    charClass: string,
    stamina: number,
    mana: number,
    powerAttack: number,
    intellect: number,
    armor: number
    ) {
        this.name = name;
        this.energy = energy;
        this.attack = attack;
        this.defense = defense;
        this.race = race;
        this.charClass = charClass;
        this.stamina = stamina;
        this.mana = mana;
        this.powerAttack = powerAttack;
        this.intellect = intellect;
        this.armor = armor;
    }

    public getName(): string {
        return this.name;
    }

    public setNome(name: string): void{
        this.name = name;
    }
    
    public getEnergy(): number {
        return this.energy;
    }

    public setEnergy(energy: number): void {
        if(energy >= 0){
            this.energy = energy;
        }
        else{
            console.log("Energia Zerada");
        }
    }

    public getAttack(): number {
        return this.attack;
    }

    public setAttack(attack: number): void {
        if(attack >= 0){
            this.attack = attack;
        }
        else {
            console.log("Ataque Zerado");
        }
    }
    
    public getDefense(): number {
        return this.defense;
    }
    
    public setDefense(defense: number): void {
        if(defense >= 0){
            this.defense = defense;
        }
        else{
            console.log("Sem Defesa");
        }
    }

    public getRace(): string {
        return this.race;
    }

    public setRace(race: string): void {
        this.race = race;
    }

    public getCharClass(): string {
        return this.charClass;
    }

    public setCharClass(charClass: string): void {
        this.charClass = charClass;
    }

    public getStamina(): number {
        return this.stamina;
    }

    public setStamina(stamina: number): void {
        if(stamina >= 0){
            this.stamina = stamina;
        }
        else{
            console.log("Sem Estamina");
        }
    }
    
    public getMana(): number{
        return this.mana;
    }
    
    public setMana(mana: number): void{
        if(mana >= 0){
            this.mana = mana;
        }
        else{
            console.log("Mana Esgotada");
        }
    }
    public getPowerAttack(): number {
        return this.powerAttack;
    }
    public setPowerAtack(powerAttack: number): void {
        if(powerAttack >= 0){
            this.powerAttack = powerAttack;
        }
    }

    public getIntellect(): number {
        return this.intellect;
    }
    
    public setIntellect(intellect: number): void {
        if(intellect >= 0) {
            this.intellect = intellect;
        }
        else{
            console.log("Intelecto Zerado");
        }
    }

    public getArmor(): number {
        return this.armor;
    }

    public setArmor(armor: number): void {
        if(armor >= 0) {
            this.armor = armor;
        }
        else{
            console.log("Sem Armadura");
        }
    }

    public checkChampion(): void {
        console.log(`Personagem: ${this.name}`);
        console.log(`Energia: ${this.energy}`);
        console.log(`Ataque: ${this.attack}`);
        console.log(`Defesa: ${this.defense}`);
        console.log(`Raça: ${this.race}`);
        console.log(`Classe: ${this.charClass}`);
        console.log(`Estamina: ${this.stamina}`);
        console.log(`Mana: ${this.mana}`);
        console.log(`Poder de Ataque: ${this.powerAttack}`);
        console.log(`Intelecto: ${this.intellect}`);
        console.log(`Armadura: ${this.armor}`);
    }

}