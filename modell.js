export default class Modell{
#lista  =   ['orange','green','green', 'orange', 'green','green','green','green','green'];
#allapot;
    constructor(){

}

setAllapot(index){
if(this.#lista[index] === 'orange'){
    this.#lista[index] = 'green';
}else if(this.#lista[index] === 'green'){
    this.#lista[index] = 'orange';
}
}
getAllapot(){
    return this.#allapot;
}
getLista(){
    return this.#lista;
}
vegeVan(){
    let vege = true;
    for (let index = 0; index < this.#lista.length; index++) {
        if(this.#lista[index] === 'orange'){
            vege = false;
        }
        
    }
    this.#allapot = vege;
console.log(this.#allapot);
    }
}