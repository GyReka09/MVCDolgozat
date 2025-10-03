
import Modell from "./modell.js";
import view from "./view.js";
import viewElem from "./viewElem.js";

export default class Kontroller{
  #modell;
    #view;
    #elem;
    constructor(){
        this.#elem = document.querySelector("article");
        this.#modell  = new Modell();
        this.#view = new view(this.#elem, this.#modell.getLista());
        this.init();
    }

    init(){
    window.addEventListener('katt', (event)=>{
        this.kivalasztott(event.detail.index);
    });
}
  kivalasztott(index) {
    console.log(index);
   this.#modell.setAllapot(index);
    console.log(this.#modell.getLista());
    this.#elem.innerHTML = "";
    this.#view = new view(this.#elem, this.#modell.getLista());
    this.#modell.vegeVan();
    console.log(this.#modell.getAllapot());
    if(this.#modell.getAllapot() === true){
      alert(`kész vége szia`)
    }
    
  }
}