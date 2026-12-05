export class Triangulo{
    constructor(a = 0, b = 0, c = 0, na, nb, nc, uvA, uvB, uvC){
        this.A = a;
        this.B = b;
        this.C = c;
        this.normales = {A: na, B: nb, C: nc};
        this.uvs = {A: uvA, B: uvB, C: uvC};
    }

} 