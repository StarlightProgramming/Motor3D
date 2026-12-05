import { Mesh } from "./Mesh.js";
import { Vector3 } from "../Math/Vector3D.js";
import { Triangulo } from "./Triangulo.js";
import { Vector2 } from "../../Proceso/Actual/Math/Vector2D.js";

export class Primitivas{
    cubo(tamaño){
        const size = tamaño/2;
        let mesh = new Mesh();

        for (let x = -1; x <= 1; x+= 2)
        {
            for (let y = -1; y <= 1; y+= 2)
            {
                for (let z = -1; z <= 1; z+= 2)
                {
                    mesh.agregarVertice(new Vector3(x * size, y * size, z * size));
                }
            }
        }

        for (let i = 0; i < 8; i++)
        {
            for(let l = i+1; l < 8; l++)
            {
                let dif = 0;
                if (mesh.vertices[i].x != mesh.vertices[l].x)
                {
                    dif++;
                }
                if (mesh.vertices[i].y != mesh.vertices[l].y)
                {
                    dif++;
                }
                if (mesh.vertices[i].z != mesh.vertices[l].z)
                {
                    dif++;
                }
                if(dif == 1)
                {
                    mesh.agregarArista([i, l]);
                }
            }
        }
        
        {//triangulos
            mesh.agregarTriangulo(new Triangulo(2, 6, 4, new Vector3(0, 0, -1), new Vector3(0, 0, -1), new Vector3(0, 0, -1)));
            mesh.agregarTriangulo(new Triangulo(2, 4, 0, new Vector3(0, 0, -1), new Vector3(0, 0, -1), new Vector3(0, 0, -1)));
            mesh.agregarTriangulo(new Triangulo(3, 7, 6, new Vector3(0, 1, 0), new Vector3(0, 1, 0), new Vector3(0, 1, 0)));
            mesh.agregarTriangulo(new Triangulo(3, 6, 2, new Vector3(0, 1, 0), new Vector3(0, 1, 0), new Vector3(0, 1, 0)));
            mesh.agregarTriangulo(new Triangulo(6, 7, 5, new Vector3(1, 0, 0), new Vector3(1, 0, 0), new Vector3(1, 0, 0)));
            mesh.agregarTriangulo(new Triangulo(6, 5, 4, new Vector3(1, 0, 0), new Vector3(1, 0, 0), new Vector3(1, 0, 0)));
            mesh.agregarTriangulo(new Triangulo(7, 3, 1, new Vector3(0, 0, 1), new Vector3(0, 0, 1), new Vector3(0, 0, 1)));
            mesh.agregarTriangulo(new Triangulo(7, 1, 5, new Vector3(0, 0, 1), new Vector3(0, 0, 1), new Vector3(0, 0, 1)));
            mesh.agregarTriangulo(new Triangulo(3, 2, 0, new Vector3(-1, 0, 0), new Vector3(-1, 0, 0), new Vector3(-1, 0, 0)));
            mesh.agregarTriangulo(new Triangulo(3, 0, 1, new Vector3(-1, 0, 0), new Vector3(-1, 0, 0), new Vector3(-1, 0, 0)));
            mesh.agregarTriangulo(new Triangulo(0, 4, 5, new Vector3(0, -1, 0), new Vector3(0, -1, 0), new Vector3(0, -1, 0)));
            mesh.agregarTriangulo(new Triangulo(0, 5, 1, new Vector3(0, -1, 0), new Vector3(0, -1, 0), new Vector3(0, -1, 0)));
        }
    //                 3 -------- 7
    //               /|         /|
    //              / |        / |
    //             2 -------- 6  |
    //             |  |       |  |
    //             |  1 ------|--5
    //             | /        | /
    //             |/         |/
    //             0 -------- 4
        return mesh;
    }
    tetraedro(tamaño){
        const size = tamaño/2;
        let mesh = new Mesh();

        let A = new Vector3(-1 * size, -1 * size, 1 * size);
        let B = new Vector3(1 * size, -1 * size, 1 * size);
        let C = new Vector3(0, -1 * size, -1 * size);
        let D = new Vector3(0, 1 * size, 0);

        mesh.agregarVertice(A);
        mesh.agregarVertice(B);
        mesh.agregarVertice(C);
        mesh.agregarVertice(D);
        /*
        -1, -1, 1  // izquierda, abajo , lejos
        1, -1, 1   // derecha  , abajo , lejos
        0, -1, -1  // centro   , abajo , cerca
        0, 1, 0    // centro   , arriba, medio
        */
        mesh.agregarArista([0, 1]);
        mesh.agregarArista([0, 2]);
        mesh.agregarArista([0, 3]);
        mesh.agregarArista([1, 2]);
        mesh.agregarArista([1, 3]);
        mesh.agregarArista([2, 3]);
    
        let n1 = C.subtract(D).cross(A.subtract(D)); //b-a c-a
        let n2 = B.subtract(D).cross(C.subtract(D));
        let n3 = A.subtract(D).cross(B.subtract(D));
        let n4 = B.subtract(C).cross(A.subtract(C));

        mesh.agregarTriangulo(new Triangulo(3, 2, 0, n1, n1, n1));
        mesh.agregarTriangulo(new Triangulo(3, 1, 2, n2, n2, n2));
        mesh.agregarTriangulo(new Triangulo(3, 0, 1, n3, n3, n3));
        mesh.agregarTriangulo(new Triangulo(2, 1, 0, n4, n4, n4));
        return mesh;
    }
    piramide(tamaño){
        const size = tamaño/2;
        let mesh = new Mesh();
        
        let A = new Vector3(-1 * size, -1 * size, -1 * size);
        let B = new Vector3(-1 * size, -1 * size, 1 * size);
        let C = new Vector3(1 * size, -1 * size, -1 * size);
        let D = new Vector3(1 * size, -1 * size, 1 * size);
        let E = new Vector3(0, 1 * size, 0);

        mesh.agregarVertice(A);
        mesh.agregarVertice(B);
        mesh.agregarVertice(C);
        mesh.agregarVertice(D);
        mesh.agregarVertice(E);
        /*
        -1, -1, -1   // izquierda, abajo , cerca   0
        -1, -1,  1   // izquierda, abajo , lejos   1
            1, -1, -1   // derecha  , abajo , cerca   2
            1, -1,  1   // derecha  , abajo , lejos   3
            0,  1,  0   // centro   , centro, medio   4
        */
        mesh.agregarArista([4, 0]);
        mesh.agregarArista([4, 1]);
        mesh.agregarArista([4, 2]);
        mesh.agregarArista([4, 3]);
        mesh.agregarArista([0, 1]);
        mesh.agregarArista([0, 2]);
        mesh.agregarArista([1, 3]);
        mesh.agregarArista([2, 3]);
        
        let n1 =  C.subtract(E).cross(A.subtract(E));
        let n2 =  D.subtract(E).cross(C.subtract(E));
        let n3 =  B.subtract(E).cross(D.subtract(E));
        let n4 =  A.subtract(E).cross(B.subtract(E));
        let n5 =  D.subtract(A).cross(B.subtract(A));

        mesh.agregarTriangulo(new Triangulo(4, 2, 0, n1, n1, n1));
        mesh.agregarTriangulo(new Triangulo(4, 3, 2, n2, n2, n2));
        mesh.agregarTriangulo(new Triangulo(4, 1, 3, n3, n3, n3));
        mesh.agregarTriangulo(new Triangulo(4, 0, 1, n4, n4, n4));
        mesh.agregarTriangulo(new Triangulo(0, 2, 3, n5, n5, n5));
        mesh.agregarTriangulo(new Triangulo(0, 3, 1, n5, n5, n5));
        return mesh;
    }
    prisma_rectangular(xt, yt, zt){
        let mesh = new Mesh();

        for (let x = -1; x <= 1; x+= 2)
        {
            for (let y = -1; y <= 1; y+= 2)
            {
                for (let z = -1; z <= 1; z+= 2)
                {
                    mesh.agregarVertice(new Vector3(x * xt/2, y * yt/2, z * zt/2));
                }
            }
        }

        for (let i = 0; i < 8; i++)
        {
            for(let l = i+1; l < 8; l++)
            {
                let dif = 0;
                if (mesh.vertices[i].x != mesh.vertices[l].x)
                {
                    dif++;
                }
                if (mesh.vertices[i].y != mesh.vertices[l].y)
                {
                    dif++;
                }
                if (mesh.vertices[i].z != mesh.vertices[l].z)
                {
                    dif++;
                }
                if(dif == 1)
                {
                    mesh.agregarArista([i, l]);
                }
            }
        }

        let n1 = mesh.vertices[6].subtract(mesh.vertices[2]).cross(mesh.vertices[4].subtract(mesh.vertices[2]));
        let n2 = mesh.vertices[6].subtract(mesh.vertices[3]).cross(mesh.vertices[2].subtract(mesh.vertices[3]));
        let n3 = mesh.vertices[7].subtract( mesh.vertices[6]).cross( mesh.vertices[2].subtract( mesh.vertices[6]));
        let n4 = mesh.vertices[1].subtract( mesh.vertices[7]).cross( mesh.vertices[5].subtract( mesh.vertices[7]));
        let n5 = mesh.vertices[0].subtract( mesh.vertices[3]).cross( mesh.vertices[1].subtract( mesh.vertices[3]));
        let n6 = mesh.vertices[5].subtract( mesh.vertices[0]).cross( mesh.vertices[1].subtract( mesh.vertices[0]));
        
        {//triangulos
            mesh.agregarTriangulo(new Triangulo(2, 6, 4, n1, n1, n1));
            mesh.agregarTriangulo(new Triangulo(2, 4, 0, n1, n1, n1));

            mesh.agregarTriangulo(new Triangulo(3, 7, 6, n2, n2, n2));
            mesh.agregarTriangulo(new Triangulo(3, 6, 2, n2, n2, n2));

            mesh.agregarTriangulo(new Triangulo(6, 7, 5, n3, n3, n3));
            mesh.agregarTriangulo(new Triangulo(6, 5, 4, n3, n3, n3));

            mesh.agregarTriangulo(new Triangulo(7, 3, 1, n4, n4, n4));
            mesh.agregarTriangulo(new Triangulo(7, 1, 5, n4, n4, n4));

            mesh.agregarTriangulo(new Triangulo(3, 2, 0, n5, n5, n5));
            mesh.agregarTriangulo(new Triangulo(3, 0, 1, n5, n5, n5));

            mesh.agregarTriangulo(new Triangulo(0, 4, 5, n6, n6, n6));
            mesh.agregarTriangulo(new Triangulo(0, 5, 1, n6, n6, n6));
        }
    //                 3 -------- 7
    //               /|         /|
    //              / |        / |
    //             2 -------- 6  |
    //             |  |       |  |
    //             |  1 ------|--5
    //             | /        | /
    //             |/         |/
    //             0 -------- 4
        return mesh;
    }
    prisma_triangular(xt, yt, zt){
        let mesh = new Mesh();

        for (let x = -1; x <= 1; x+= 1)
        {
            let y = 1;
            if(x == -1 || x == 1) y = -1;
            for (let z = -1; z <= 1; z+= 2)
            {
                mesh.agregarVertice(new Vector3(x * xt/2, y * yt/2, z * zt/2));
            }
        }
        /*
        -1 | -1 | -1 ||  izquierda, abajo , cerca  ||  0
        -1 | -1 |  1 ||  izquierda, abajo , lejos  ||  1
            0 |  1 | -1 ||  centro   , arriba, cerca  ||  2
            0 |  1 |  1 ||  centro   , arriba, lejos  ||  3
            1 | -1 | -1 ||  derecha  , abajo , cerca  ||  4
            1 | -1 |  1 ||  derecha  , abajo , lejos  ||  5
        */

        mesh.agregarArista([0, 2]);
        mesh.agregarArista([0, 1]);
        mesh.agregarArista([0, 4]);
        mesh.agregarArista([1, 3]);
        mesh.agregarArista([1, 5]);
        mesh.agregarArista([2, 3]);
        mesh.agregarArista([2, 4]);
        mesh.agregarArista([3, 4]);
        
        let n1 = mesh.vertices[4].subtract( mesh.vertices[2]).cross( mesh.vertices[0].subtract( mesh.vertices[2]));
        let n2 = mesh.vertices[1].subtract( mesh.vertices[3]).cross( mesh.vertices[5].subtract( mesh.vertices[3]));
        let n3 = mesh.vertices[3].subtract( mesh.vertices[2]).cross( mesh.vertices[5].subtract( mesh.vertices[2]));
        let n4 = mesh.vertices[5].subtract( mesh.vertices[2]).cross( mesh.vertices[4].subtract( mesh.vertices[2]));
        let n5 = mesh.vertices[2].subtract( mesh.vertices[3]).cross( mesh.vertices[0].subtract( mesh.vertices[3]));
        let n6 = mesh.vertices[0].subtract( mesh.vertices[3]).cross( mesh.vertices[1].subtract( mesh.vertices[3]));
        let n7 = mesh.vertices[4].subtract( mesh.vertices[0]).cross( mesh.vertices[5].subtract( mesh.vertices[0]));
        let n8 = mesh.vertices[5].subtract( mesh.vertices[0]).cross( mesh.vertices[1].subtract( mesh.vertices[0]));

        
        mesh.agregarTriangulo(new Triangulo(2, 4, 0, n1, n1, n1));
        mesh.agregarTriangulo(new Triangulo(3, 1, 5, n2, n2, n2));
        mesh.agregarTriangulo(new Triangulo(2, 3, 5, n3, n3, n3));
        mesh.agregarTriangulo(new Triangulo(2, 5, 4, n4, n4, n4));
        mesh.agregarTriangulo(new Triangulo(3, 2, 0, n5, n5, n5));
        mesh.agregarTriangulo(new Triangulo(3, 0, 1, n6, n6, n6));
        mesh.agregarTriangulo(new Triangulo(0, 4, 5, n7, n7, n7));
        mesh.agregarTriangulo(new Triangulo(0, 5, 1, n8, n8, n8));
    //                 3 ------- 7
    //               /|         /|
    //              / |        / |
    //             2 -------- 6  |
    //             |  |       |  |
    //             |  1 ------|--5
    //             | /        | /
    //             |/         |/
    //             0 -------- 4
        return mesh;
    }
    octaedro (xt, yt, zt){
        let mesh = new Mesh();
        
        for (let x = -1; x <= 1; x+= 1)
        {
            if(x == 0)
            {
                for (let y = -1; y <= 1; y+= 2)
                {
                    mesh.agregarVertice(new Vector3(0, y * yt/2, 0));
                }
            }
            else
            {
                for (let z = -1; z <= 1; z+= 2)
                {
                    mesh.agregarVertice(new Vector3(x * xt/2, 0, z * zt/2));
                }
            }
        }
        /*
        -1,  0, -1   // izquierda, centro, cerca   0
        -1,  0,  1   // izquierda, centro, lejos   1
            0, -1,  0   // centro   , abajo , medio   2
            0,  1,  0   // centro   , arriba, medio   3
            1,  0, -1   // derecha  , centro, cerca   4
            1,  0,  1   // derecha  , centro, lejos   5
        */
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
        
        let n1 = mesh.vertices[4].subtract( mesh.vertices[2]).cross( mesh.vertices[0].subtract( mesh.vertices[2]));
        let n2 = mesh.vertices[5].subtract( mesh.vertices[2]).cross( mesh.vertices[4].subtract( mesh.vertices[2]));
        let n3 = mesh.vertices[1].subtract( mesh.vertices[2]).cross( mesh.vertices[5].subtract( mesh.vertices[2]));
        let n4 = mesh.vertices[0].subtract( mesh.vertices[2]).cross( mesh.vertices[1].subtract( mesh.vertices[2]));
        let n5 = mesh.vertices[4].subtract( mesh.vertices[0]).cross( mesh.vertices[3].subtract( mesh.vertices[0]));
        let n6 = mesh.vertices[0].subtract( mesh.vertices[1]).cross( mesh.vertices[3].subtract( mesh.vertices[1]));
        let n7 = mesh.vertices[5].subtract( mesh.vertices[4]).cross( mesh.vertices[3].subtract( mesh.vertices[4]));
        let n8 = mesh.vertices[1].subtract( mesh.vertices[5]).cross( mesh.vertices[3].subtract( mesh.vertices[5]));
        
        mesh.agregarTriangulo(new Triangulo(2, 4, 0));
        mesh.agregarTriangulo(new Triangulo(2, 5, 4));
        mesh.agregarTriangulo(new Triangulo(2, 1, 5));
        mesh.agregarTriangulo(new Triangulo(2, 0, 1));
        mesh.agregarTriangulo(new Triangulo(0, 4, 3));
        mesh.agregarTriangulo(new Triangulo(1, 0, 3));
        mesh.agregarTriangulo(new Triangulo(4, 5, 3));
        mesh.agregarTriangulo(new Triangulo(5, 1, 3));
        return mesh;
    }
    
    
}
