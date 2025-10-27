import Cachorro from "./Cachorro";
import Gato from "./Gato";

const cachorro = new Cachorro("Thor", 5);
const gato = new Gato("Mimi", 3);

cachorro.apresentar();
cachorro.latir();

gato.apresentar();
gato.miar();
