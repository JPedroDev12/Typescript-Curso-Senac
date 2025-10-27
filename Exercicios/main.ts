import Animal from "./Animal";
import Cachorro from "./Cachorro";
import Gato from "./Gato";
import Vaca from "./Vaca";

const animais: Animal[] = [
    new Cachorro("Astolfo"),
    new Gato("Mia"),
    new Vaca("Carma"),
    new Animal("Jaguatirica")
];

for (let animal of animais) {
    console.log(`O ${animal.nome} fala: `);
    animal.fala();    
}