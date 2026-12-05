
import { Mesh } from "./Mesh.js";
import { Vector3 } from "../Math/Vector3D.js";
import { Triangulo } from "./Triangulo.js";
import { UV } from "../Math/Uv.js";

export class Primitivas {

    // Crea las coordenadas UV de un triángulo.
    uv(a, b, c) {
        return [
            new UV(a[0], a[1]),
            new UV(b[0], b[1]),
            new UV(c[0], c[1])
        ];
    }

    // Agrega un triángulo con normales y UV.
    agregarTrianguloUV(mesh, a, b, c, normal, uv) {
        mesh.agregarTriangulo(new Triangulo(
            a, b, c,
            normal, normal, normal,
            uv[0], uv[1], uv[2]
        ));
    }

    cubo(tamaño) {
        const size = tamaño / 2;
        let mesh = new Mesh();

        for (let x = -1; x <= 1; x += 2) {
            for (let y = -1; y <= 1; y += 2) {
                for (let z = -1; z <= 1; z += 2) {
                    mesh.agregarVertice(
                        new Vector3(x * size, y * size, z * size)
                    );
                }
            }
        }

        for (let i = 0; i < 8; i++) {
            for (let l = i + 1; l < 8; l++) {
                let dif = 0;

                if (mesh.vertices[i].x != mesh.vertices[l].x) dif++;
                if (mesh.vertices[i].y != mesh.vertices[l].y) dif++;
                if (mesh.vertices[i].z != mesh.vertices[l].z) dif++;

                if (dif == 1) mesh.agregarArista([i, l]);
            }
        }

        const A = [0, 0], B = [1, 0];
        const C = [1, 1], D = [0, 1];

        const caras = [
            // Z negativa
            [2, 6, 4, [0, 0, -1], [A, B, C]],
            [2, 4, 0, [0, 0, -1], [A, C, D]],

            // Y positiva
            [3, 7, 6, [0, 1, 0], [A, B, C]],
            [3, 6, 2, [0, 1, 0], [A, C, D]],

            // X positiva
            [6, 7, 5, [1, 0, 0], [A, B, C]],
            [6, 5, 4, [1, 0, 0], [A, C, D]],

            // Z positiva
            [7, 3, 1, [0, 0, 1], [A, B, C]],
            [7, 1, 5, [0, 0, 1], [A, C, D]],

            // X negativa
            [3, 2, 0, [-1, 0, 0], [A, B, C]],
            [3, 0, 1, [-1, 0, 0], [A, C, D]],

            // Y negativa
            [0, 4, 5, [0, -1, 0], [A, B, C]],
            [0, 5, 1, [0, -1, 0], [A, C, D]]
        ];

        for (const [a, b, c, n, uv] of caras) {
            const normal = new Vector3(...n);
            this.agregarTrianguloUV(mesh, a, b, c, normal, this.uv(...uv));
        }

        return mesh;
    }

    tetraedro(tamaño) {
        const size = tamaño / 2;
        let mesh = new Mesh();

        let A = new Vector3(-size, -size, size);
        let B = new Vector3(size, -size, size);
        let C = new Vector3(0, -size, -size);
        let D = new Vector3(0, size, 0);

        mesh.agregarVertice(A);
        mesh.agregarVertice(B);
        mesh.agregarVertice(C);
        mesh.agregarVertice(D);

        mesh.agregarArista([0, 1]);
        mesh.agregarArista([0, 2]);
        mesh.agregarArista([0, 3]);
        mesh.agregarArista([1, 2]);
        mesh.agregarArista([1, 3]);
        mesh.agregarArista([2, 3]);

        let n1 = C.subtract(D).cross(A.subtract(D));
        let n2 = B.subtract(D).cross(C.subtract(D));
        let n3 = A.subtract(D).cross(B.subtract(D));
        let n4 = B.subtract(C).cross(A.subtract(C));

        const uv = this.uv([0.5, 0], [0, 1], [1, 1]);

        const caras = [
            [3, 2, 0, n1],
            [3, 1, 2, n2],
            [3, 0, 1, n3],
            [2, 1, 0, n4]
        ];

        for (const [a, b, c, n] of caras) {
            this.agregarTrianguloUV(mesh, a, b, c, n, uv);
        }

        return mesh;
    }

    piramide(tamaño) {
        const size = tamaño / 2;
        let mesh = new Mesh();

        let A = new Vector3(-size, -size, -size);
        let B = new Vector3(-size, -size, size);
        let C = new Vector3(size, -size, -size);
        let D = new Vector3(size, -size, size);
        let E = new Vector3(0, size, 0);

        mesh.agregarVertice(A);
        mesh.agregarVertice(B);
        mesh.agregarVertice(C);
        mesh.agregarVertice(D);
        mesh.agregarVertice(E);

        mesh.agregarArista([4, 0]);
        mesh.agregarArista([4, 1]);
        mesh.agregarArista([4, 2]);
        mesh.agregarArista([4, 3]);
        mesh.agregarArista([0, 1]);
        mesh.agregarArista([0, 2]);
        mesh.agregarArista([1, 3]);
        mesh.agregarArista([2, 3]);

        let n1 = C.subtract(E).cross(A.subtract(E));
        let n2 = D.subtract(E).cross(C.subtract(E));
        let n3 = B.subtract(E).cross(D.subtract(E));
        let n4 = A.subtract(E).cross(B.subtract(E));
        let n5 = D.subtract(A).cross(B.subtract(A));

        const uvLateral = this.uv([0.5, 0], [0, 1], [1, 1]);
        const uvBase1 = this.uv([0, 0], [1, 0], [1, 1]);
        const uvBase2 = this.uv([0, 0], [1, 1], [0, 1]);

        const caras = [
            [4, 2, 0, n1, uvLateral],
            [4, 3, 2, n2, uvLateral],
            [4, 1, 3, n3, uvLateral],
            [4, 0, 1, n4, uvLateral],
            [0, 2, 3, n5, uvBase1],
            [0, 3, 1, n5, uvBase2]
        ];

        for (const [a, b, c, n, uv] of caras) {
            this.agregarTrianguloUV(mesh, a, b, c, n, uv);
        }

        return mesh;
    }

    prisma_rectangular(xt, yt, zt) {
        let mesh = new Mesh();

        for (let x = -1; x <= 1; x += 2) {
            for (let y = -1; y <= 1; y += 2) {
                for (let z = -1; z <= 1; z += 2) {
                    mesh.agregarVertice(
                        new Vector3(x * xt / 2, y * yt / 2, z * zt / 2)
                    );
                }
            }
        }

        for (let i = 0; i < 8; i++) {
            for (let l = i + 1; l < 8; l++) {
                let dif = 0;

                if (mesh.vertices[i].x != mesh.vertices[l].x) dif++;
                if (mesh.vertices[i].y != mesh.vertices[l].y) dif++;
                if (mesh.vertices[i].z != mesh.vertices[l].z) dif++;

                if (dif == 1) mesh.agregarArista([i, l]);
            }
        }

        let n1 = mesh.vertices[6].subtract(mesh.vertices[2]).cross(mesh.vertices[4].subtract(mesh.vertices[2]));
        let n2 = mesh.vertices[6].subtract(mesh.vertices[3]).cross(mesh.vertices[2].subtract(mesh.vertices[3]));
        let n3 = mesh.vertices[7].subtract(mesh.vertices[6]).cross(mesh.vertices[2].subtract(mesh.vertices[6]));
        let n4 = mesh.vertices[1].subtract(mesh.vertices[7]).cross(mesh.vertices[5].subtract(mesh.vertices[7]));
        let n5 = mesh.vertices[0].subtract(mesh.vertices[3]).cross(mesh.vertices[1].subtract(mesh.vertices[3]));
        let n6 = mesh.vertices[5].subtract(mesh.vertices[0]).cross(mesh.vertices[1].subtract(mesh.vertices[0]));

        const A = [0, 0], B = [1, 0];
        const C = [1, 1], D = [0, 1];

        const caras = [
            [2, 6, 4, n1, [A, B, C]],
            [2, 4, 0, n1, [A, C, D]],

            [3, 7, 6, n2, [A, B, C]],
            [3, 6, 2, n2, [A, C, D]],

            [6, 7, 5, n3, [A, B, C]],
            [6, 5, 4, n3, [A, C, D]],

            [7, 3, 1, n4, [A, B, C]],
            [7, 1, 5, n4, [A, C, D]],

            [3, 2, 0, n5, [A, B, C]],
            [3, 0, 1, n5, [A, C, D]],

            [0, 4, 5, n6, [A, B, C]],
            [0, 5, 1, n6, [A, C, D]]
        ];

        for (const [a, b, c, n, uv] of caras) {
            this.agregarTrianguloUV(mesh, a, b, c, n, this.uv(...uv));
        }

        return mesh;
    }

    prisma_triangular(xt, yt, zt) {
        let mesh = new Mesh();

        for (let x = -1; x <= 1; x += 1) {
            let y = 1;
            if (x == -1 || x == 1) y = -1;

            for (let z = -1; z <= 1; z += 2) {
                mesh.agregarVertice(
                    new Vector3(x * xt / 2, y * yt / 2, z * zt / 2)
                );
            }
        }

        mesh.agregarArista([0, 2]);
        mesh.agregarArista([0, 1]);
        mesh.agregarArista([0, 4]);
        mesh.agregarArista([1, 3]);
        mesh.agregarArista([1, 5]);
        mesh.agregarArista([2, 3]);
        mesh.agregarArista([2, 4]);
        mesh.agregarArista([3, 4]);

        let n1 = mesh.vertices[4].subtract(mesh.vertices[2]).cross(mesh.vertices[0].subtract(mesh.vertices[2]));
        let n2 = mesh.vertices[1].subtract(mesh.vertices[3]).cross(mesh.vertices[5].subtract(mesh.vertices[3]));
        let n3 = mesh.vertices[3].subtract(mesh.vertices[2]).cross(mesh.vertices[5].subtract(mesh.vertices[2]));
        let n4 = mesh.vertices[5].subtract(mesh.vertices[2]).cross(mesh.vertices[4].subtract(mesh.vertices[2]));
        let n5 = mesh.vertices[2].subtract(mesh.vertices[3]).cross(mesh.vertices[0].subtract(mesh.vertices[3]));
        let n6 = mesh.vertices[0].subtract(mesh.vertices[3]).cross(mesh.vertices[1].subtract(mesh.vertices[3]));
        let n7 = mesh.vertices[4].subtract(mesh.vertices[0]).cross(mesh.vertices[5].subtract(mesh.vertices[0]));
        let n8 = mesh.vertices[5].subtract(mesh.vertices[0]).cross(mesh.vertices[1].subtract(mesh.vertices[0]));

        const uvTri = this.uv([0.5, 0], [0, 1], [1, 1]);
        const uvRect1 = this.uv([0, 0], [1, 0], [1, 1]);
        const uvRect2 = this.uv([0, 0], [1, 1], [0, 1]);

        const caras = [
            [2, 4, 0, n1, uvTri],
            [3, 1, 5, n2, uvTri],
            [2, 3, 5, n3, uvRect1],
            [2, 5, 4, n4, uvRect2],
            [3, 2, 0, n5, uvRect1],
            [3, 0, 1, n6, uvRect2],
            [0, 4, 5, n7, uvRect1],
            [0, 5, 1, n8, uvRect2]
        ];

        for (const [a, b, c, n, uv] of caras) {
            this.agregarTrianguloUV(mesh, a, b, c, n, uv);
        }

        return mesh;
    }

    octaedro(xt, yt, zt) {
        let mesh = new Mesh();

        for (let x = -1; x <= 1; x += 1) {
            if (x == 0) {
                for (let y = -1; y <= 1; y += 2) {
                    mesh.agregarVertice(new Vector3(0, y * yt / 2, 0));
                }
            } else {
                for (let z = -1; z <= 1; z += 2) {
                    mesh.agregarVertice(new Vector3(x * xt / 2, 0, z * zt / 2));
                }
            }
        }

        mesh.agregarArista([2, 0]);
        mesh.agregarArista([2, 1]);
        mesh.agregarArista([2, 4]);
        mesh.agregarArista([2, 5]);
        mesh.agregarArista([3, 0]);
        mesh.agregarArista([3, 1]);
        mesh.agregarArista([3, 4]);
        mesh.agregarArista([3, 5]);
        mesh.agregarArista([0, 1]);
        mesh.agregarArista([1, 4]);
        mesh.agregarArista([4, 5]);
        mesh.agregarArista([5, 0]);

        const caras = [
            [2, 4, 0],
            [2, 5, 4],
            [2, 1, 5],
            [2, 0, 1],
            [0, 4, 3],
            [1, 0, 3],
            [4, 5, 3],
            [5, 1, 3]
        ];

        for (const [a, b, c] of caras) {
            const normal = mesh.vertices[b]
                .subtract(mesh.vertices[a])
                .cross(mesh.vertices[c].subtract(mesh.vertices[a]))
                .normalize();

            const uv = this.uv([0.5, 0], [0, 1], [1, 1]);

            this.agregarTrianguloUV(mesh, a, b, c, normal, uv);
        }

        return mesh;
    }
}
