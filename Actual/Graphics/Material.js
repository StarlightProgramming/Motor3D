import { Color } from "../Math/Color.js";
export class Material{
    constructor(color = new Color(),  textura = null) {
        this.color = color;
        this.textura = textura;
    }

    changeColor(color){
        this.color = color;
    }
    changeTextura(textura){
        this.textura = textura;
    }
}
