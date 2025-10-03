export default class viewElem{
#szuloElem;
#obj;
#elem;
#index;
    constructor(szuloElem, obj,index){
        this.#szuloElem = szuloElem;
        this.#obj = obj;
        this.#index =index;
        this.megjelenit();
        this.#elem = this.#szuloElem.lastElementChild;
        this.esemenykezelo();
    }

    megjelenit(){
let text = `<div style="background-color:${this.#obj}"> </div>`

this.#szuloElem.insertAdjacentHTML("beforeend", text);
}
    esemenykezelo() {
    this.#elem.addEventListener("click", (event) => {
      console.log("katt", { detail: this.#index });
       const esemeny = new CustomEvent('katt', {
        detail: { index: this.#index }});
      window.dispatchEvent(esemeny);
    });
  }
}