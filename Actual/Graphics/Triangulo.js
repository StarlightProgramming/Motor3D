export class Triangulo{
    constructor(a = 0, b = 0, c = 0, na, nb, nc){
        this.A = a;
        this.B = b;
        this.C = c;
        this.normales = {A: na, B: nb, C: nc};
    }

}